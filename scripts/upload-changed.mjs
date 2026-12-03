/**
 * Uploads only the files that are new or have changed since the last upload.
 *
 * - A manifest on the server records a SHA-256 fingerprint for each uploaded file.
 * - Files in _astro/ have content-based names. If the manifest has no entry for one, it is
 *   skipped when the server already has a copy of the same size. This keeps the first run
 *   small, and stops finished videos being sent again after an interrupted upload.
 * - Assets go first and pages last, so a page never points to a file that isn't there yet.
 * - Files that are about to be overwritten are marked in the manifest first. If the upload
 *   is interrupted, the next run sends them again.
 * - Nothing on the server is ever deleted, and nothing is retried automatically.
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { Readable, Writable } from 'node:stream';

export const MANIFEST = '.kieran-portfolio-manifest.json';

const isAsset = (file) => file.startsWith('_astro/');
const rank = (file) => (isAsset(file) ? 0 : file.endsWith('.html') ? 2 : 1);

/** Every file in the build, keyed by its web path (always with forward slashes). */
function readLocalFiles(outDir, skip) {
  const files = new Map();
  const walk = (dir, prefix) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const name = prefix + entry.name;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full, `${name}/`);
      } else if (entry.name === '.htaccess') {
        throw new Error(`${name} is in the upload folder. It would replace the host's own settings, so nothing was uploaded.`);
      } else if (!skip.has(name)) {
        const data = readFileSync(full);
        files.set(name, { full, size: data.length, hash: createHash('sha256').update(data).digest('hex') });
      }
    }
  };
  walk(outDir, '');
  return files;
}

async function readManifest(client, remotePath) {
  const chunks = [];
  const sink = new Writable({
    write(chunk, _encoding, done) {
      chunks.push(chunk);
      done();
    },
  });
  await client.downloadTo(sink, remotePath);
  try {
    const { files } = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    return files && typeof files === 'object' ? files : undefined;
  } catch {
    return undefined; // Unreadable: treated as missing, so files are compared or sent again.
  }
}

/**
 * The client must already be connected, in the site's folder, with the safety checks done.
 * @param client a connected basic-ftp client
 * @param options.outDir the built site
 * @param options.marker the marker file's name (sent last, and also first in a new folder)
 * @param options.existing the listing of the site's folder
 * @param options.all send every file, whether or not it has changed
 */
export async function uploadChanged(client, { outDir, marker, existing, all = false, log = console.log }) {
  const local = readLocalFiles(outDir, new Set([marker, MANIFEST]));
  const base = (await client.pwd()).replace(/\/+$/, '');
  const remote = (file) => `${base}/${file}`;
  const onServer = new Set(existing.map((item) => item.name));

  // Only ask for things the folder listing says are there, to avoid needless server errors.
  const previous = (onServer.has(MANIFEST) && (await readManifest(client, remote(MANIFEST)))) || {};
  const assetSizes = new Map();
  if (onServer.has('_astro')) {
    for (const item of await client.list(remote('_astro'))) {
      if (item.isFile) assetSizes.set(`_astro/${item.name}`, item.size);
    }
  }

  const isCurrent = (file, { size, hash }) => {
    if (all) return false;
    if (!isAsset(file)) return previous[file] === hash;
    // null marks an overwrite that may not have finished, so it never counts as current.
    return assetSizes.get(file) === size && (previous[file] === undefined || previous[file] === hash);
  };
  const changed = [...local]
    .filter(([file, info]) => !isCurrent(file, info))
    .sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b));

  if (changed.length === 0) {
    log('Nothing has changed, so nothing was uploaded.');
    return { uploaded: [], skipped: local.size };
  }

  const bytes = changed.reduce((total, [, info]) => total + info.size, 0);
  log(`${changed.length} new or changed (${(bytes / 1024 / 1024).toFixed(1)} MB), ${local.size - changed.length} unchanged.`);

  const saveManifest = (files) =>
    client.uploadFrom(Readable.from([Buffer.from(JSON.stringify({ version: 1, files }))]), remote(MANIFEST));

  // Mark anything about to be overwritten. New assets are left out: a finished copy can be
  // recognised by its size next time, and a partial one won't match.
  const pending = { ...previous };
  for (const [file] of changed) {
    if (isAsset(file) && !assetSizes.has(file)) delete pending[file];
    else pending[file] = null;
  }
  // In a new folder the marker goes first. Otherwise, after an interrupted first upload, the
  // safety check would mistake these files for a different website.
  if (!onServer.has(marker)) await client.uploadFrom(path.join(outDir, marker), remote(marker));
  await saveManifest(pending);

  // Folders holding a file that finished uploading exist already. Others are created when
  // needed, including those of unfinished (null) files, which may never have been created.
  const finished = Object.keys(previous).filter((file) => previous[file]);
  const knownDirs = new Set(['.', ...finished.map((file) => path.posix.dirname(file))]);
  if (onServer.has('_astro')) knownDirs.add('_astro');

  for (const [file, info] of changed) {
    const dir = path.posix.dirname(file);
    if (!knownDirs.has(dir)) {
      await client.ensureDir(remote(dir));
      await client.cd(base || '/');
      knownDirs.add(dir);
    }
    log(`  ${file}`);
    await client.uploadFrom(info.full, remote(file));
  }

  await saveManifest(Object.fromEntries([...local].map(([file, info]) => [file, info.hash])));
  await client.uploadFrom(path.join(outDir, marker), remote(marker));
  return { uploaded: changed.map(([file]) => file), skipped: local.size - changed.length };
}

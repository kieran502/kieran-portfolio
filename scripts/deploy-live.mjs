import { writeFileSync } from 'node:fs';
import { Writable } from 'node:stream';
import { Client } from 'basic-ftp';
import { uploadChanged } from './upload-changed.mjs';

const marker = '.kieran-portfolio-live';
const { CPANEL_FTPS_HOST: host, CPANEL_FTPS_USER: user, CPANEL_FTPS_PASSWORD: password } = process.env;

if (!host || !user || !password) {
  throw new Error('Set the three CPANEL_FTPS secrets before running this workflow.');
}

const client = new Client(60_000);
try {
  await client.access({ host, user, password, secure: true });
  // The dedicated cPanel account must be rooted at the live domain's document root.
  await client.cd('/');
  const existing = await client.list();
  const filenames = new Set(existing.map((entry) => entry.name));
  if (filenames.has('.kieran-portfolio-review') || !filenames.has('index.html')) {
    throw new Error('The FTPS account must point to the existing live portfolio folder.');
  }

  let homepage = '';
  await client.downloadTo(new Writable({
    write(chunk, _encoding, done) {
      homepage += chunk.toString('utf8');
      done();
    },
  }), 'index.html');
  if (!homepage.includes('Kieran Sawyer')) {
    throw new Error('The FTPS folder homepage does not match the portfolio.');
  }

  if (process.env.UPLOAD_LIVE_SITE === 'true') {
    writeFileSync(`dist/${marker}`, 'Live portfolio at https://kieran.sawyertech.uk/\n');
    await uploadChanged(client, { outDir: 'dist', marker, existing });
  } else {
    console.log('FTPS login and existing portfolio homepage verified. No files uploaded.');
  }
} finally {
  client.close();
}


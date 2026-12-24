const viewer = document.querySelector('#viewer');
const statusMessage = document.querySelector('#status');
const initialFinishes = () => ({ body: 'body_midnight_black', front: 'facia_midnight_black' });
let model = 'A3', selected = initialFinishes(), ready = false;

function apply() {
  if (ready) viewer.variantName = selected.body + '|' + selected.front;
  for (const type of ['body', 'front']) {
    const item = CONFIG[model][type].find(x => x.id === selected[type]);
    document.getElementById(type + '-label').textContent = item.label;
    document.querySelectorAll('#' + type + ' button').forEach(b =>
      b.setAttribute('aria-pressed', String(b.dataset.variant === item.id)));
  }
}

function render() {
  for (const type of ['body', 'front']) {
    const box = document.getElementById(type);
    box.replaceChildren();
    for (const item of CONFIG[model][type]) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch';
      b.dataset.variant = item.id;
      b.title = item.label;
      b.setAttribute('aria-label', item.label);
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = '';
      b.append(img);
      b.addEventListener('click', () => { selected[type] = item.id; apply(); });
      box.append(b);
    }
  }
  apply();
}

function changeModel(next) {
  model = next;
  ready = false;
  selected = initialFinishes();
  statusMessage.textContent = 'Loading ' + model + ' 3D model…';
  document.querySelectorAll('[data-model]').forEach(b =>
    b.setAttribute('aria-pressed', String(b.dataset.model === model)));
  viewer.setAttribute('src', 'assets/glb/' + model + '.glb');
  render();
}

viewer.addEventListener('load', () => {
  ready = true;
  apply();
  statusMessage.textContent = model + ' ready';
});
viewer.addEventListener('error', () => {
  ready = false;
  statusMessage.textContent = 'The 3D model could not load. Please reload to try again.';
});
document.querySelectorAll('[data-model]').forEach(b =>
  b.addEventListener('click', () => { if (model !== b.dataset.model) changeModel(b.dataset.model); }));
document.querySelector('#reset').addEventListener('click', () => { selected = initialFinishes(); apply(); });

changeModel('A3');
setTimeout(() => {
  if (!customElements.get('model-viewer')) {
    statusMessage.textContent = 'The 3D viewer could not load. Please reload to try again.';
  }
}, 12000);

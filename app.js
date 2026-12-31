// ئەم دوو دێڕە پڕ بکەرەوە
const SUPA_URL = 'https://nasehhaso.supabase.co';
const SUPA_KEY = 'sb_publishable_XXXX';
const $ = s => document.querySelector(s);
let filter = 'all';
let homes = [];

async function api(path, options = {}) {
  const r = await fetch(SUPA_URL + '/rest/v1/' + path, {
    ...options,
    headers: {apikey: SUPA_KEY, 'Content-Type': 'application/json'}
  });
  if (!r.ok) throw new Error(await r.text());
  return r;
}
async function load() {
  try {
    homes = await (await api('homes?select=*&order=id.desc&limit=50')).json();
    show();
  } catch (e) { alert('خانووەکان نەهێنران، ئینتەرنێت بپشکنە'); }
}

const photoLabel = document.createElement('label');
photoLabel.textContent = 'وێنەی خانوو یان زەوی';
const photoInput = document.createElement('input');
photoInput.type = 'file';
photoInput.accept = 'image/*';
photoLabel.append(photoInput);
$('#form h2').after(photoLabel);

function shrink(file) {
  return new Promise((ok, fail) => {
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, 800 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = img.width * s;
      c.height = img.height * s;
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      ok(c.toDataURL('image/jpeg', 0.6));
    };
    img.onerror = fail;
    img.src = URL.createObjectURL(file);
  });
}
function el(tag, text, cls) {
  const e = document.createElement(tag);
  e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
function show() {
  const q = $('#search').value.trim();
  const found = homes.filter(h =>
    (filter === 'all' || h.type === filter) && (h.title + ' ' + h.area).includes(q));
  $('#list').replaceChildren(...found.map(h => {
    const card = el('article', '', h.type);
    if (h.photo) {
      const img = el('img', '');
      img.src = h.photo;
      img.alt = h.title;
      img.style.cssText = 'width:100%;border-radius:8px';
      card.append(img);
    }
    const call = el('a', 'پەیوەندی');
    call.href = 'tel:' + h.phone;
    const row = el('div', '', 'row');
    row.append(call);
    card.append(
      el('p', '$' + Number(h.price).toLocaleString('en-US') + (h.type === 'rent' ? ' مانگانە' : ''), 'price'),
      el('h3', h.title),
      el('p', h.area, 'soft'),
      el('p', `${h.size} مەتر، ${h.rooms} ژووری نووستن`, 'soft'),
      row);
    return card;
  }));
  if (!found.length) $('#list').append(el('p', 'هیچ خانوویەک نییە. دوگمەی زیادکردن دابگرە.'));
}
$('#search').oninput = show;
$('#filters').onclick = e => {
  if (!e.target.dataset.f) return;
  filter = e.target.dataset.f;
  document.querySelectorAll('#filters button').forEach(b => b.classList.toggle('on', b === e.target));
  show();
};
$('#add').onclick = () => $('#sheet').showModal();
$('#close').onclick = () => $('#sheet').close();
$('#form').onsubmit = async e => {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('[type=submit]');
  const home = Object.fromEntries(new FormData(form));
  btn.disabled = true;
  try {
    const file = photoInput.files[0];
    if (file) home.photo = await shrink(file);
    await api('homes', {method: 'POST', body: JSON.stringify(home)});
    form.reset(); $('#sheet').close(); await load();
  } catch (err) { alert('پاشەکەوت نەکرا، دووبارە هەوڵ بدەرەوە'); }
  btn.disabled = false;
};
load();

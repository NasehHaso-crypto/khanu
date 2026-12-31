const KEY = 'khanu-homes';
const $ = s => document.querySelector(s);
let filter = 'all';
let homes = [
  {id:1,title:'خانووی نموونە',area:'بەختیاری، هەولێر',type:'sale',price:185000,size:200,rooms:4,phone:'07500000000'},
  {id:2,title:'شوقەی نموونە',area:'سەرچنار، سلێمانی',type:'rent',price:450,size:120,rooms:2,phone:'07700000000'}
];
try { homes = JSON.parse(localStorage.getItem(KEY)) || homes; } catch (e) {}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(homes)); }
  catch (e) { alert('پاشەکەوت نەکرا'); }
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
    const call = el('a', 'پەیوەندی');
    call.href = 'tel:' + h.phone;
    const del = el('button', 'سڕینەوە');
    del.onclick = () => {
      if (!confirm('دڵنیایت دەیسڕیتەوە؟')) return;
      homes = homes.filter(x => x.id !== h.id);
      save(); show();
    };
    const row = el('div', '', 'row');
    row.append(call, del);
    card.append(
      el('p', '$' + Number(h.price).toLocaleString('en-US') + (h.type === 'rent' ? ' مانگانە' : ''), 'price'),
      el('h3', h.title),
      el('p', h.area, 'soft'),
      el('p', `${h.size} مەتر، ${h.rooms} ژووری نووستن`, 'soft'),
      row);
    return card;
  }));
  if (!found.length) $('#list').append(el('p', 'هیچ خانوویەک نەدۆزرایەوە. گەڕانەکە بگۆڕە یان خانوویەک زیاد بکە.'));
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
$('#form').onsubmit = e => {
  e.preventDefault();
  homes.unshift({id: Date.now(), ...Object.fromEntries(new FormData(e.target))});
  save(); e.target.reset(); $('#sheet').close(); show();
};
show();

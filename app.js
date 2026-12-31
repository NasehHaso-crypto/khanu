const KEY = "khanu_items_v1";
const $ = (s) => document.querySelector(s);
const list = $("#list");
const sheet = $("#sheet");
const form = $("#form");

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

function save(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

let filter = "all";
let query = "";

function render() {
  if (!list) return;
  const items = load().filter((it) => {
    const okType = filter === "all" || it.type === filter;
    const hay = `${it.title || ""} ${it.area || ""}`.toLowerCase();
    const okQ = !query || hay.includes(query.toLowerCase());
    return okType && okQ;
  });

  if (!items.length) {
    list.innerHTML = `<p style="opacity:.75;text-align:center;padding:24px;">هیچ خانوویەک نییە</p>`;
    return;
  }

  list.innerHTML = items
    .map(
      (it) => `
      <article class="card">
        <h3>${escapeHtml(it.title)}</h3>
        <p>${escapeHtml(it.area)} — ${it.type === "rent" ? "کرێ" : "فرۆشتن"}</p>
        <p>نرخ: $${escapeHtml(it.price)} | ڕووبەر: ${escapeHtml(it.size)} م² | ژوور: ${escapeHtml(it.rooms)}</p>
        <p>مۆبایل: <a href="tel:${escapeHtml(it.phone)}">${escapeHtml(it.phone)}</a></p>
      </article>`
    )
    .join("");
}

function escapeHtml(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

$("#add")?.addEventListener("click", () => sheet?.showModal?.());
$("#close")?.addEventListener("click", () => sheet?.close?.());

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const item = Object.fromEntries(fd.entries());
  const items = load();
  items.unshift(item);
  save(items);
  form.reset();
  sheet?.close?.();
  render();
});

$("#search")?.addEventListener("input", (e) => {
  query = e.target.value.trim();
  render();
});

document.querySelectorAll("#filters button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#filters button").forEach((b) => b.classList.remove("on"));
    btn.classList.add("on");
    filter = btn.dataset.f || "all";
    render();
  });
});

document.addEventListener("DOMContentLoaded", () => {
  render();
  if (document.getElementById("owner-contact")) return;
  const box = document.createElement("div");
  box.id = "owner-contact";
  box.style.cssText =
    "position:fixed;bottom:84px;left:12px;right:12px;z-index:9999;display:flex;gap:8px;background:rgba(17,24,39,0.95);padding:6px;border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,.35);backdrop-filter:blur(8px);";
  box.innerHTML =
    '<a href="tel:+9647501995235" style="flex:1;text-align:center;text-decoration:none;background:#16a34a;color:#fff;padding:9px 8px;border-radius:9px;font-weight:700;font-size:13px;white-space:nowrap;">پەیوەندی · 07501995235</a>' +
    '<a href="https://wa.me/9647501995235" target="_blank" rel="noopener" style="flex:0 0 auto;text-align:center;text-decoration:none;background:#2563eb;color:#fff;padding:9px 14px;border-radius:9px;font-weight:700;font-size:13px;white-space:nowrap;">واتسئاپ</a>';
  document.body.appendChild(box);
});

const SUPABASE_URL = "https://qzpfqezyprnuqdmxopqk.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Ij3hv4JRF_zj3nPfwYVSTA_QEf_iM0H";
const BUCKET_NAME = "property-images";
const DEFAULT_PHONE = "07501995235";

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const listEl = document.getElementById("list");
const searchEl = document.getElementById("search");
const filtersEl = document.getElementById("filters");
const addBtn = document.getElementById("add");
const sheetEl = document.getElementById("sheet");
const formEl = document.getElementById("form");

let properties = [];
let activeFilter = "all";

function formatPrice(price) {
  const num = Number(price) || 0;
  return num.toLocaleString("en-US") + " $";
}

function cleanPhone(phone) {
  return String(phone || "").replace(/[^\d+]/g, "");
}

function toWhatsAppNumber(phone) {
  let digits = cleanPhone(phone).replace(/^\+/, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = "964" + digits.slice(1);
  if (digits.length === 10 && digits.startsWith("7")) digits = "964" + digits;
  return digits;
}

function renderProperties() {
  const q = (searchEl?.value || "").trim().toLowerCase();

  const filtered = properties.filter((item) => {
    const matchesType = activeFilter === "all" || item.type === activeFilter;
    const displayPhone = (item.phone || "").trim() || DEFAULT_PHONE;
    const matchesText =
      !q ||
      (item.title || "").toLowerCase().includes(q) ||
      (item.area || "").toLowerCase().includes(q) ||
      displayPhone.toLowerCase().includes(q);
    return matchesType && matchesText;
  });

  if (!listEl) return;

  if (!filtered.length) {
    listEl.innerHTML = `<p class="empty">هیچ خانوویەک نەدۆزرایەوە.</p>`;
    return;
  }

  listEl.innerHTML = filtered
    .map((item) => {
      const displayPhone = (item.phone || "").trim() || DEFAULT_PHONE;
      const rawPhone = cleanPhone(displayPhone);
      const waNumber = toWhatsAppNumber(displayPhone);
      const titleEsc = (item.title || "").replace(/"/g, "&quot;");

      return `
      <article class="card">
        ${item.image_url ? `<img src="${item.image_url}" alt="${titleEsc}" loading="lazy">` : ""}
        <div class="card-body">
          <h3>${item.title || ""}</h3>
          <p class="meta">${item.area || ""} • ${item.type === "rent" ? "کرێ" : "فرۆشتن"}</p>
          <p class="price">${formatPrice(item.price)}</p>
          <p class="details">
            ${item.size ? `ڕووبەر: ${item.size} م²` : ""} ${item.rooms ? ` • ژوور: ${item.rooms}` : ""}
          </p>
          <div class="actions">
            <a class="btn call" href="tel:${rawPhone}">پەیوەندی (${displayPhone})</a>
            <a class="btn wa" href="https://wa.me/${waNumber}" target="_blank" rel="noopener">واتسئەپ</a>
          </div>
        </div>
      </article>
    `;
    })
    .join("");
}

async function loadProperties() {
  if (listEl) {

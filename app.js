const SUPABASE_URL = "https://qzpfqezyprnuqdmxopqk.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Ij3hv4JRF_zj3nPfwYVSTA_QEf_iM0H";
const BUCKET_NAME = "property-images";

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

function renderProperties() {
  const q = (searchEl?.value || "").trim().toLowerCase();

  const filtered = properties.filter((item) => {
    const matchesType = activeFilter === "all" || item.type === activeFilter;
    const matchesText =
      !q ||
      (item.title || "").toLowerCase().includes(q) ||
      (item.area || "").toLowerCase().includes(q) ||
      (item.phone || "").toLowerCase().includes(q);
    return matchesType && matchesText;
  });

  if (!listEl) return;

  if (!filtered.length) {
    listEl.innerHTML = `<p class="empty">هیچ خانوویەک نەدۆزرایەوە.</p>`;
    return;
  }

  listEl.innerHTML = filtered
    .map((item) => {
      const rawPhone = cleanPhone(item.phone);
      const waNumber = rawPhone.replace(/^\+/, "");
      const titleEsc = (item.title || "").replace(/"/g, "&quot;");

      return `
      <article class="card">
        ${item.image_url ? `<img src="${item.image_url}" alt="${titleEsc}" loading="lazy">` : ""}
        <div class="card-body">
          <h3>${item.title || ""}</h3>
          <p class="meta">${item.area || ""} • ${item.type === "rent" ? "کرێ" : "فرۆشتن"}</p>
          <p class="price">${formatPrice(item.price)}</p>
          <p class="details">
            ${item.size ? `ڕووبەر: ${item.size} م²` : ""}
            ${item.rooms ? ` • ژوور: ${item.rooms}` : ""}
          </p>
          <div class="actions">
            ${
              rawPhone
                ? `<a class="btn call" href="tel:${rawPhone}">پەیوەندی (${item.phone})</a>
                   <a class="btn wa" href="https://wa.me/${waNumber}" target="_blank" rel="noopener">واتسئەپ</a>`
                : ""
            }
          </div>
        </div>
      </article>
    `;
    })
    .join("");
}

async function loadProperties() {
  if (listEl) {
    listEl.innerHTML = `<p class="loading">چاوەڕێ بە...</p>`;
  }

  const { data, error } = await sb
    .from("properties")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    if (listEl) {
      listEl.innerHTML = `<p class="error">هەڵە لە هێنانی داتا: ${error.message}</p>`;
    }
    return;
  }

  properties = data || [];
  renderProperties();
}

async function uploadImage(file) {
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { error } = await sb.storage
    .from(BUCKET_NAME)
    .upload(fileName, file, { upsert: false });

  if (error) throw error;

  const { data } = sb.storage.from(BUCKET_NAME).getPublicUrl(fileName);
  return data.publicUrl;
}

addBtn?.addEventListener("click", () => {
  sheetEl?.showModal ? sheetEl.showModal() : sheetEl?.setAttribute("open", "");
});

searchEl?.addEventListener("input", renderProperties);

filtersEl?.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-f]");
  if (!btn) return;
  activeFilter = btn.dataset.f;
  filtersEl.querySelectorAll("button").forEach((b) => b.classList.remove("on"));
  btn.classList.add("on");
  renderProperties();
});

formEl?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const fd = new FormData(formEl);
  const file = fd.get("image");
  let imageUrl = null;

  try {
    if (file && file.size > 0) {
      imageUrl = await uploadImage(file);
    }

    const payload = {
      title: String(fd.get("title") || "").trim(),
      area: String(fd.get("area") || "").trim(),
      type: String(fd.get("type") || "sale"),
      price: Number(fd.get("price") || 0),
      size: fd.get("size") ? Number(fd.get("size")) : null,
      rooms: fd.get("rooms") ? Number(fd.get("rooms")) : null,
      phone: String(fd.get("phone") || "").trim() || null,
      image_url: imageUrl,
    };

    const { error } = await sb.from("properties").insert([payload]);
    if (error) throw error;

    formEl.reset();
    sheetEl?.close ? sheetEl.close() : sheetEl?.removeAttribute("open");
    await loadProperties();
  } catch (err) {
    console.error(err);
    alert("کێشەیەک لە زیادکردنی خانووەکە ڕوویدا: " + err.message);
  }
});

loadProperties();

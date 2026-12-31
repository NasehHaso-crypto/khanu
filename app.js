document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("owner-contact")) return;
  const box = document.createElement("div");
  box.id = "owner-contact";
  box.style.cssText =
    "position:fixed;bottom:16px;left:16px;right:16px;z-index:9999;display:flex;gap:10px;justify-content:center;background:#111827;padding:10px 12px;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.35);";
  box.innerHTML =
    '<a href="tel:+9647501995235" style="flex:1;text-align:center;text-decoration:none;background:#16a34a;color:#fff;padding:10px 12px;border-radius:10px;font-weight:700;">پەیوەندی: 07501995235</a>' +
    '<a href="https://wa.me/9647501995235" target="_blank" rel="noopener" style="flex:1;text-align:center;text-decoration:none;background:#2563eb;color:#fff;padding:10px 12px;border-radius:10px;font-weight:700;">واتسئاپ</a>';
  document.body.appendChild(box);
});

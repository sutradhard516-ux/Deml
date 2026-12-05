// ===== Shop WhatsApp number (country code ke saath, bina + ke) =====
const WHATSAPP_NUMBER = "919876543210";

// Mobile menu
const toggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Animated counters
const counters = document.querySelectorAll("[data-count]");
const runCounter = (el) => {
  const target = Number(el.dataset.count);
  const start = performance.now();
  const duration = 1500;
  const tick = (now) => {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(target * p).toLocaleString("en-IN");
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { runCounter(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  counters.forEach((c) => io.observe(c));
} else {
  counters.forEach((c) => (c.textContent = Number(c.dataset.count).toLocaleString("en-IN")));
}

// Inquiry form -> WhatsApp message
const form = document.getElementById("inquiryForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const device = String(data.get("device") || "");
  const problem = String(data.get("message") || "").trim();

  msg.className = "form-msg";
  if (name.length < 2) {
    msg.textContent = "Kripya apna naam likhein.";
    msg.classList.add("error");
    return;
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    msg.textContent = "Kripya sahi 10 digit mobile number likhein.";
    msg.classList.add("error");
    return;
  }

  const text =
    `*New Repair Inquiry (Website)*\n` +
    `Naam: ${name}\n` +
    `Mobile: ${phone}\n` +
    `Device: ${device}\n` +
    `Problem: ${problem || "-"}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  msg.textContent = "Dhanyavaad! WhatsApp khul raha hai, bas Send dabayein.";
  msg.classList.add("success");
  form.reset();
});

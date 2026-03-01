// Helpers
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

/* ---------------------------
   Theme (Dark mode)
---------------------------- */
const themeBtn = $("#themeBtn");
const savedTheme = localStorage.getItem("theme");

if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);

function updateThemeIcon() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  themeBtn.textContent = isDark ? "☀️" : "🌙";
}
updateThemeIcon();

themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "" : "dark";

  if (next) {
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  } else {
    document.documentElement.removeAttribute("data-theme");
    localStorage.removeItem("theme");
  }
  updateThemeIcon();
});

/* ---------------------------
   Mobile drawer menu
---------------------------- */
const burger = $("#burger");
const drawer = $("#drawer");
const closeDrawer = $("#closeDrawer");
const drawerBackdrop = $("#drawerBackdrop");

function openDrawer() {
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
}
function hideDrawer() {
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
}
burger.addEventListener("click", openDrawer);
closeDrawer.addEventListener("click", hideDrawer);
drawerBackdrop.addEventListener("click", hideDrawer);

$$(".drawer__link").forEach(a => a.addEventListener("click", hideDrawer));

/* ---------------------------
   Smooth scroll button
---------------------------- */
$("#scrollToClasses").addEventListener("click", () => {
  $("#classes").scrollIntoView({ behavior: "smooth" });
});

/* ---------------------------
   Class filter
---------------------------- */
const chips = $$(".chip");
const cards = $$(".class-card");

chips.forEach(chip => {
  chip.addEventListener("click", () => {
    chips.forEach(c => c.classList.remove("is-active"));
    chip.classList.add("is-active");

    const filter = chip.dataset.filter;
    cards.forEach(card => {
      const tags = card.dataset.tags || "";
      const show = filter === "all" || tags.includes(filter);
      card.classList.toggle("is-hidden", !show);
    });
  });
});

/* ---------------------------
   Pricing toggle (monthly/yearly)
---------------------------- */
const billingToggle = $("#billingToggle");
let yearly = false;

function setBillingUI() {
  billingToggle.classList.toggle("is-yearly", yearly);

  $$(".price__num").forEach(el => {
    const price = yearly ? el.dataset.year : el.dataset.month;
    el.textContent = `$${price}`;
  });

  $("#starterSuffix").textContent = yearly ? "/yr" : "/mo";
  $("#proSuffix").textContent = yearly ? "/yr" : "/mo";
  $("#privateSuffix").textContent = yearly ? "/yr" : "/mo";
}

billingToggle.addEventListener("click", () => {
  yearly = !yearly;
  setBillingUI();
});
setBillingUI();

/* ---------------------------
   Forms
---------------------------- */
const trialForm = $("#trialForm");
const trialMsg = $("#trialMsg");

trialForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(trialForm);
  const name = data.get("name");

  trialMsg.textContent = `Thanks ${name}! Your trial request is saved (demo). We'll email you soon.`;
  trialForm.reset();
});

const contactForm = $("#contactForm");
const contactMsg = $("#contactMsg");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const name = data.get("name");
  const interest = data.get("interest");

  contactMsg.textContent = `Thanks ${name}! We received your message about "${interest}" (demo). We'll reply soon.`;
  contactForm.reset();
});

/* ---------------------------
   Copy helpers
---------------------------- */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    alert("Copied!");
  } catch {
    prompt("Copy this:", text);
  }
}

$("#copySchedule").addEventListener("click", () => {
  const lines = $$("#scheduleBody tr").map(tr => {
    const tds = $$("td", tr).map(td => td.textContent.trim());
    return `${tds[0]} • ${tds[1]} • ${tds[2]} (${tds[3]})`;
  });
  copyText(["SereneFlow Yoga Schedule:", ...lines].join("\n"));
});

$("#copyWhatsApp").addEventListener("click", () => {
  const msg = "Hi! 👋 I’m interested in your online small-group yoga classes. Can you share available class slots and pricing? My goal is: _____.";
  copyText(msg);
});

$("#copyEmail").addEventListener("click", () => {
  const msg = `Subject: Interested in Online Yoga Classes

Hi SereneFlow Yoga Team,
I’m interested in your online small-group yoga classes. Please share available class timings and pricing plans.
My goal is: _____.

Thanks!`;
  copyText(msg);
});

/* ---------------------------
   Footer year
---------------------------- */
$("#year").textContent = new Date().getFullYear();
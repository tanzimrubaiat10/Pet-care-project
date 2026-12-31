document.documentElement.classList.add("js");

const BUSINESS = {
  name: "Maya's Pet Care LLC",
  phoneDisplay: "+1 000-000-0000",
  phoneTel: "+10000000000",
  whatsapp: "10000000000",
  email: "hello@mayaspetcare.com",
  instagram: "https://www.instagram.com/Mayas_petcare/",
  facebook: "https://www.facebook.com/search/top?q=Maya%27s%20%20Pet%20Care%20LLC",
  DenverFamilies: 25,
  facebookReviews: 19,
  recommendPercent: 100,
};

const SERVICES = {
  overnight: "Overnight Pet & House Sitting",
  dropin: "Drop-In Pet Visit",
  walk: "Personalized Dog Walking",
  meet: "Meet & Greet",
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const siteEl = $("#site");
const isNarrow = () => !window.matchMedia("(min-width: 1024px)").matches;
const topOf = (el) => el.getBoundingClientRect().top + window.scrollY;

$$("[data-link]").forEach((a) => {
  const map = {
    tel: `tel:${BUSINESS.phoneTel}`,
    whatsapp: `https://wa.me/${BUSINESS.whatsapp}`,
    email: `mailto:${BUSINESS.email}`,
    instagram: BUSINESS.instagram,
    facebook: BUSINESS.facebook,
  };
  a.href = map[a.dataset.link];
  if (/^https/.test(a.href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
});
$$("[data-text='phone']").forEach((el) => (el.textContent = BUSINESS.phoneDisplay));
$$("[data-text='email']").forEach((el) => (el.textContent = BUSINESS.email));
$$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

function scrollToId(id) {
  const target = id === "home" ? null : document.getElementById(id);
  const headerH = $(".site-header").offsetHeight;
  const top = target ? topOf(target) - headerH + 2 : 0;
  window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
}
siteEl.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute("href").slice(1);
  if (!id) return;
  e.preventDefault();
  scrollToId(id);
});
$("#mobileNav").addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  e.preventDefault();
  closeMobileNav();
  setTimeout(() => scrollToId(a.getAttribute("href").slice(1)), 250);
});

const header = $(".site-header");
const stickyCta = $("#stickyCta");
const toTop = $("#toTop");
const decos = $$("[data-parallax]");
const navLinks = $$(".main-nav a");
const sections = navLinks.map((a) => document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);

let ticking = false;
function onScroll() {
  const y = window.scrollY;
  header.classList.toggle("is-solid", y > 30);
  stickyCta.classList.toggle("is-visible", y > 420);
  toTop.classList.toggle("is-visible", y > 700);
  if (!reduceMotion) decos.forEach((d) => (d.style.transform = `translateY(${y * Number(d.dataset.parallax)}px)`));
  const mark = y + header.offsetHeight + 80;
  let current = sections[0];
  sections.forEach((s) => { if (topOf(s) <= mark) current = s; });
  navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === `#${current.id}`));
  ticking = false;
}
window.addEventListener("scroll", () => {
  if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
$(".scroll-cue").addEventListener("click", () => scrollToId("trust"));

const mobileNav = $("#mobileNav");
const menuBtn = $("#menuBtn");
function openMobileNav() {
  mobileNav.classList.add("is-open");
  mobileNav.setAttribute("aria-hidden", "false");
  menuBtn.setAttribute("aria-expanded", "true");
  setTimeout(() => $(".close-nav").focus(), 50);
}
function closeMobileNav() {
  if (!mobileNav.classList.contains("is-open")) return;
  mobileNav.classList.remove("is-open");
  mobileNav.setAttribute("aria-hidden", "true");
  menuBtn.setAttribute("aria-expanded", "false");
}
menuBtn.addEventListener("click", openMobileNav);
$(".close-nav").addEventListener("click", () => { closeMobileNav(); menuBtn.focus(); });

function animateCount(el) {
  const end = Number(el.dataset.count);
  if (reduceMotion) { el.textContent = end; return; }
  const start = performance.now();
  const dur = 1400;
  const tick = (t) => {
    const p = Math.min(1, (t - start) / dur);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
$$("[data-count]").forEach((el) => {
  const key = el.dataset.countKey;
  if (key && BUSINESS[key] != null) el.dataset.count = BUSINESS[key];
});
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("is-in");
    $$("[data-count]", en.target).forEach(animateCount);
    if (en.target.matches("[data-count]")) animateCount(en.target);
    io.unobserve(en.target);
  });
}, { threshold: 0.15 });
$$(".reveal, .timeline, .trust-strip").forEach((el) => io.observe(el));

const finePointer = window.matchMedia("(pointer: fine)").matches;
if (finePointer && !reduceMotion) {
  $$("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (isNarrow()) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty("--ry", `${x * 4}deg`);
      card.style.setProperty("--rx", `${-y * 4}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--rx", "0deg");
    });
  });
  $$("[data-magnetic]").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      if (isNarrow()) return;
      const r = btn.getBoundingClientRect();
      btn.style.setProperty("--mx", `${(e.clientX - r.left - r.width / 2) * 0.18}px`);
      btn.style.setProperty("--my", `${(e.clientY - r.top - r.height / 2) * 0.3}px`);
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.setProperty("--mx", "0px");
      btn.style.setProperty("--my", "0px");
    });
  });
}

$$(".img-frame img").forEach((img) => {
  const fail = () => img.closest(".img-frame").classList.add("is-broken");
  if (img.complete && img.naturalWidth === 0) fail();
  img.addEventListener("error", fail);
});

$("#bioToggle").addEventListener("click", (e) => {
  const panel = $("#bioPanel");
  const open = !panel.classList.contains("is-open");
  panel.classList.toggle("is-open", open);
  e.currentTarget.setAttribute("aria-expanded", String(open));
  e.currentTarget.querySelector("span").textContent = open ? "Show Less" : "Get to Know Maya";
});

(() => {
  const track = $("#carouselTrack");
  const slides = $$(".slide", track);
  const prev = $("#carPrev");
  const next = $("#carNext");
  const dotsWrap = $("#carDots");
  let index = 0;

  const perView = () => (window.matchMedia("(min-width: 1024px)").matches ? 3 : window.matchMedia("(min-width: 700px)").matches ? 2 : 1);
  const maxIndex = () => Math.max(0, slides.length - perView());

  function renderDots() {
    dotsWrap.innerHTML = "";
    for (let i = 0; i <= maxIndex(); i++) {
      const d = document.createElement("button");
      d.type = "button";
      d.setAttribute("aria-label", `Go to slide ${i + 1}`);
      d.addEventListener("click", () => go(i));
      dotsWrap.appendChild(d);
    }
  }
  function go(i) {
    index = Math.max(0, Math.min(maxIndex(), i));
    const step = slides[0].offsetWidth + 16;
    track.style.transform = `translateX(${-index * step}px)`;
    prev.disabled = index === 0;
    next.disabled = index === maxIndex();
    $$("button", dotsWrap).forEach((d, n) => d.setAttribute("aria-current", String(n === index)));
    slides.forEach((s, n) => (s.inert = n < index || n >= index + perView()));
  }
  prev.addEventListener("click", () => go(index - 1));
  next.addEventListener("click", () => go(index + 1));
  $(".carousel").addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") go(index - 1);
    if (e.key === "ArrowRight") go(index + 1);
  });
  let sx = null;
  track.addEventListener("pointerdown", (e) => (sx = e.clientX));
  track.addEventListener("pointerup", (e) => {
    if (sx == null) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    sx = null;
  });
  window.addEventListener("resize", () => { renderDots(); go(index); });
  renderDots();
  go(0);
})();

(() => {
  const items = $$(".g-item");
  const lb = $("#lightbox");
  const img = $("#lbImg");
  const cap = $("#lbCap");
  const count = $("#lbCount");
  let i = 0;
  let lastFocus = null;

  function show(n) {
    i = (n + items.length) % items.length;
    const src = items[i].querySelector("img");
    img.src = src.src;
    img.alt = src.alt;
    cap.textContent = items[i].querySelector(".g-cap").textContent;
    count.textContent = `${i + 1} / ${items.length}`;
  }
  function open(n) {
    lastFocus = document.activeElement;
    show(n);
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    $(".lb-close").focus();
  }
  function close() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    lastFocus?.focus();
  }
  items.forEach((it, n) => {
    it.addEventListener("click", () => open(n));
    it.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(n); }
    });
  });
  $(".lb-close").addEventListener("click", close);
  $(".lb-prev").addEventListener("click", () => show(i - 1));
  $(".lb-next").addEventListener("click", () => show(i + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
  let sx = null;
  img.addEventListener("pointerdown", (e) => (sx = e.clientX));
  img.addEventListener("pointerup", (e) => {
    if (sx == null) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
    sx = null;
  });
})();

$$(".faq-q").forEach((q) => {
  q.addEventListener("click", () => {
    const willOpen = q.getAttribute("aria-expanded") !== "true";
    $$(".faq-q").forEach((other) => {
      other.setAttribute("aria-expanded", "false");
      document.getElementById(other.getAttribute("aria-controls")).classList.remove("is-open");
    });
    if (willOpen) {
      q.setAttribute("aria-expanded", "true");
      document.getElementById(q.getAttribute("aria-controls")).classList.add("is-open");
    }
  });
});

(() => {
  const modal = $("#booking");
  const form = $("#bookingForm");
  const steps = $$(".form-step", form);
  const bars = $$(".progress span");
  const label = $("#progressLabel");
  const backBtn = $("#bkBack");
  const nextBtn = $("#bkNext");
  const foot = $(".modal-foot");
  const success = $("#bkSuccess");
  const STEP_NAMES = ["Service", "Your Pets", "Dates & Details", "Care Notes", "Review"];
  let step = 0;
  let lastFocus = null;

  const val = (name) => (form.elements[name]?.value || "").trim();
  const service = () => form.querySelector('input[name="service"]:checked')?.value;

  function today() {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 10);
  }
  form.elements.startDate.min = today();
  form.elements.endDate.min = today();
  form.elements.startDate.addEventListener("change", () => (form.elements.endDate.min = val("startDate") || today()));

  function applyServiceFields() {
    const s = service();
    $$("[data-for]", form).forEach((el) => {
      const show = el.dataset.for.split(" ").includes(s);
      el.classList.toggle("is-hidden", !show);
    });
    $("#startLabel").textContent = s === "overnight" ? "Requested start date" : s === "meet" ? "Preferred meeting date" : "Requested date";
    $("#timeLabel").textContent = s === "overnight" ? "Preferred arrival time" : "Preferred visit time";
  }
  form.addEventListener("change", (e) => { if (e.target.name === "service") applyServiceFields(); });

  function render() {
    steps.forEach((s, n) => s.classList.toggle("is-active", n === step));
    bars.forEach((b, n) => b.classList.toggle("is-done", n <= step));
    label.textContent = `Step ${step + 1} of 5 · ${STEP_NAMES[step]}`;
    backBtn.disabled = step === 0;
    nextBtn.querySelector("span").textContent = step === 4 ? "Send My Booking Request" : "Continue";
    $(".modal-body").scrollTop = 0;
    if (step === 4) buildSummary();
  }

  function setErr(name, msg) {
    const field = form.elements[name]?.closest(".field");
    if (!field) return;
    field.classList.toggle("has-error", Boolean(msg));
    const err = $(".err", field);
    if (err) err.textContent = msg || "";
    if (msg) form.elements[name].setAttribute("aria-invalid", "true");
    else form.elements[name].removeAttribute("aria-invalid");
  }

  function validate() {
    const stepErr = $(".form-error", steps[step]);
    if (stepErr) stepErr.textContent = "";
    const errors = [];
    const need = (name, msg) => { if (!val(name)) { setErr(name, msg); errors.push(name); } else setErr(name, ""); };

    if (step === 0 && !service()) {
      stepErr.textContent = "Please choose a service to continue.";
      return false;
    }
    if (step === 1) {
      need("ownerName", "Please enter your full name.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val("email"))) { setErr("email", "Please enter a valid email address."); errors.push("email"); } else setErr("email", "");
      if (val("phone").replace(/\D/g, "").length < 10) { setErr("phone", "Please enter a phone number with at least 10 digits."); errors.push("phone"); } else setErr("phone", "");
      need("petNames", "Please tell Maya your pet's name(s).");
      need("petType", "Please choose a pet type.");
      const n = Number(val("petCount"));
      if (!Number.isInteger(n) || n < 1 || n > 20) { setErr("petCount", "Enter a number between 1 and 20."); errors.push("petCount"); } else setErr("petCount", "");
    }
    if (step === 2) {
      need("startDate", "Please choose a date.");
      if (val("startDate") && val("startDate") < today()) { setErr("startDate", "The date can't be in the past."); errors.push("startDate"); }
      if (service() === "overnight") {
        need("endDate", "Please choose an end date.");
        if (val("endDate") && val("startDate") && val("endDate") < val("startDate")) { setErr("endDate", "End date can't be before the start date."); errors.push("endDate"); }
      } else setErr("endDate", "");
      need("location", "Please share a general area or ZIP code.");
    }
    if (step === 4 && !form.elements.confirm.checked) {
      stepErr.textContent = "Please confirm the details before preparing your request.";
      return false;
    }
    if (errors.length) form.elements[errors[0]].focus();
    return errors.length === 0;
  }

  function rows() {
    const s = service();
    return [
      { title: "Service", step: 0, items: [["Service", SERVICES[s] || "—"]] },
      { title: "Pet Owner & Pets", step: 1, items: [
        ["Name", val("ownerName")], ["Email", val("email")], ["Phone", val("phone")],
        ["Pet name(s)", val("petNames")], ["Pet type", val("petType")], ["Number of pets", val("petCount")],
        ["Age(s)", val("petAge")], ["Special needs", val("specialNeeds")],
      ] },
      { title: "Booking Details", step: 2, items: [
        ["Start date", val("startDate")], ...(s === "overnight" ? [["End date", val("endDate")]] : []),
        ["Preferred time", val("visitTime")], ...(s === "dropin" || s === "walk" ? [["Frequency", val("frequency")]] : []),
        ["Area / ZIP", val("location")], ["Instructions", val("instructions")],
      ] },
      { title: "Care Requirements", step: 3, items: [
        ["Feeding", val("feeding")], ["Medication", val("medication")], ["Behavior", val("behavior")],
        ["Emergency contact", val("emergency")], ["Veterinarian", val("vet")], ["Household notes", val("household")],
      ] },
    ].map((b) => ({ ...b, items: b.items.filter(([, v]) => v) }));
  }

  function buildSummary() {
    const box = $("#summary");
    box.innerHTML = "";
    rows().forEach((b) => {
      const block = document.createElement("section");
      block.className = "summary-block";
      const head = document.createElement("header");
      const h = document.createElement("h4");
      h.textContent = b.title;
      const edit = document.createElement("button");
      edit.type = "button";
      edit.textContent = "Edit";
      edit.setAttribute("aria-label", `Edit ${b.title}`);
      edit.addEventListener("click", () => { step = b.step; render(); });
      head.append(h, edit);
      const dl = document.createElement("dl");
      (b.items.length ? b.items : [["", "No details added"]]).forEach(([k, v]) => {
        const dt = document.createElement("dt");
        dt.textContent = k;
        const dd = document.createElement("dd");
        dd.textContent = v;
        dl.append(dt, dd);
      });
      block.append(head, dl);
      box.appendChild(block);
    });
  }

  function buildMessage() {
    const lines = [`Hi Maya! I'd like to request pet care.`, ""];
    rows().forEach((b) => {
      if (!b.items.length) return;
      lines.push(`— ${b.title.toUpperCase()} —`);
      b.items.forEach(([k, v]) => lines.push(`${k}: ${v}`));
      lines.push("");
    });
    lines.push("I understand this is a request and not a confirmed booking until Maya responds.");
    return lines.join("\n");
  }

  function prepare() {
    const msg = buildMessage();
    const subject = `Booking Request: ${SERVICES[service()]} — ${val("petNames")}`;
    $("#sendWhatsApp").href = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(msg)}`;
    $("#sendEmail").href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
    $("#copyRequest").onclick = async () => {
      try { await navigator.clipboard.writeText(msg); $("#copyNote").textContent = "Request copied to your clipboard."; }
      catch { $("#copyNote").textContent = "Copy isn't available here — please use WhatsApp or email."; }
    };
    form.classList.add("is-hidden");
    foot.classList.add("is-hidden");
    $(".progress").classList.add("is-hidden");
    label.textContent = "Ready to send";
    success.classList.add("is-active");
    $("#sendWhatsApp").focus();
  }

  nextBtn.addEventListener("click", () => {
    if (!validate()) return;
    if (step < 4) { step++; render(); } else prepare();
  });
  backBtn.addEventListener("click", () => { if (step > 0) { step--; render(); } });
  $("#bkEdit").addEventListener("click", () => {
    success.classList.remove("is-active");
    form.classList.remove("is-hidden");
    foot.classList.remove("is-hidden");
    $(".progress").classList.remove("is-hidden");
    step = 4;
    render();
  });
  form.addEventListener("submit", (e) => e.preventDefault());

  function open(pre) {
    lastFocus = document.activeElement;
    closeMobileNav();
    if (pre && SERVICES[pre]) form.querySelector(`input[value="${pre}"]`).checked = true;
    success.classList.remove("is-active");
    form.classList.remove("is-hidden");
    foot.classList.remove("is-hidden");
    $(".progress").classList.remove("is-hidden");
    step = pre && SERVICES[pre] ? 1 : 0;
    applyServiceFields();
    render();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    setTimeout(() => (step === 0 ? form.querySelector('input[name="service"]:checked, input[name="service"]') : form.elements.ownerName).focus(), 80);
  }
  function close() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    lastFocus?.focus();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-book]");
    if (!t) return;
    e.preventDefault();
    open(t.dataset.book);
  });
  $$("[data-close-modal]").forEach((b) => b.addEventListener("click", close));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal.classList.contains("is-open")) close();
      else closeMobileNav();
    }
    if (e.key === "Tab" && modal.classList.contains("is-open")) {
      const f = $$("button:not([disabled]), a[href], input, select, textarea", modal.querySelector(".modal-dialog"))
        .filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  form.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || ["TEXTAREA", "BUTTON"].includes(e.target.tagName)) return;
    if (e.isComposing || e.keyCode === 229) return;
    e.preventDefault();
    nextBtn.click();
  });
})();

document.addEventListener("keydown", (e) => {
  if (e.key !== "Tab") return;
  const box = $("#lightbox.is-open") || $("#mobileNav.is-open");
  if (!box) return;
  const f = $$("button, a[href]", box);
  const i = f.indexOf(document.activeElement);
  e.preventDefault();
  f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
});
window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => { if (e.matches) closeMobileNav(); });

onScroll();

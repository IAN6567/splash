// Main site behavior
const data = window.__PS_DATA__ || { services: [], events: [], reviews: [] };

// DOM helpers
const q = (sel) => document.querySelector(sel);
const qa = (sel) => Array.from(document.querySelectorAll(sel));

// Init
document.addEventListener("DOMContentLoaded", () => {
  renderYear();
  renderServices();
  renderEvents("all");
  setupEventFilters();
  setupNavToggle();
  renderReviews();
  setupReviewNav();
  populateServiceSelect();
  setupForm();
});

function renderYear() {
  const y = new Date().getFullYear();
  const el = q("#year");
  if (el) el.textContent = y;
}

// Services
function renderServices() {
  const container = q("#servicesGrid");
  container.innerHTML = "";
  data.services.forEach((s) => {
    const card = document.createElement("article");
    card.className = "service-card";
    card.innerHTML = `
      <h3>${escapeHtml(s.title)}</h3>
      <p>${escapeHtml(s.desc)}</p>
    `;
    container.appendChild(card);
  });
}

// Events
function renderEvents(filter = "all") {
  const container = q("#eventsGrid");
  container.innerHTML = "";
  const list = data.events.filter((ev) =>
    filter === "all" ? true : ev.status === filter
  );
  if (list.length === 0) {
    container.innerHTML = '<p style="color:var(--muted)">No events found.</p>';
    return;
  }
  list.forEach((ev) => {
    const card = document.createElement("article");
    card.className = "event-card";
    card.innerHTML = `
      <div class="event-thumb" aria-hidden="true">${escapeHtml(ev.thumb)}</div>
      <div class="event-info">
        <h4>${escapeHtml(ev.title)}</h4>
        <p>${formatDate(ev.date)} • ${escapeHtml(ev.location)}</p>
        <p style="color:var(--muted); margin-top:0.45rem;">Status: ${escapeHtml(
          ev.status
        )}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

function setupEventFilters() {
  qa(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      qa(".chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.filter || "all";
      renderEvents(f);
    });
  });
}

// Reviews carousel (simple)
let reviewIndex = 0;
function renderReviews() {
  const container = q("#reviewCard");
  const r = data.reviews[reviewIndex] || { name: "", text: "", role: "" };
  container.innerHTML = `
    <h4>${escapeHtml(
      r.name
    )} <span style="color:var(--muted); font-weight:600; font-size:0.9rem;"> — ${escapeHtml(
    r.role
  )}</span></h4>
    <p style="margin-top:0.6rem;">${escapeHtml(r.text)}</p>
  `;
}

function setupReviewNav() {
  q("#prevReview").addEventListener("click", () => {
    reviewIndex = (reviewIndex - 1 + data.reviews.length) % data.reviews.length;
    renderReviews();
  });
  q("#nextReview").addEventListener("click", () => {
    reviewIndex = (reviewIndex + 1) % data.reviews.length;
    renderReviews();
  });
}

// Navigation toggle for small screens
function setupNavToggle() {
  const toggle = q("#navToggle");
  const nav = q("#primaryNav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  // Close when a link is clicked
  qa("#primaryNav a").forEach((a) =>
    a.addEventListener("click", () => nav.classList.remove("open"))
  );
}

// Populate service select
function populateServiceSelect() {
  const sel = q("#service");
  data.services.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s.title;
    opt.textContent = s.title;
    sel.appendChild(opt);
  });
}

// Form handling - opens mailto and supports saving drafts to localStorage
function setupForm() {
  const form = q("#contactForm");
  const feedback = q("#formFeedback");
  const saveBtn = q("#saveDraft");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    feedback.textContent = "";

    const formData = new FormData(form);
    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const phone = formData.get("phone")?.toString().trim();
    const service = formData.get("service")?.toString().trim();
    const date = formData.get("date")?.toString().trim();
    const message = formData.get("message")?.toString().trim();

    if (!name || !email || !service) {
      feedback.style.color = "#ffbebe";
      feedback.textContent =
        "Please complete your name, email, and choose a service.";
      return;
    }

    // Build mailto
    const to = "info@pulsesound.example";
    const subject = encodeURIComponent(`Service Request: ${service} — ${name}`);
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "-"}`,
      `Service: ${service}`,
      `Event date: ${date || "-"}`,
      "",
      "Message:",
      `${message || "-"}`,
      "",
      "(Sent from PulseSound website)",
    ];
    const body = encodeURIComponent(bodyLines.join("\n"));
    const mailto = `mailto:${to}?subject=${subject}&body=${body}`;

    // Open email client
    window.location.href = mailto;

    // Friendly feedback
    feedback.style.color = "var(--accent)";
    feedback.textContent =
      "An email draft has been opened in your mail app. If nothing happened, copy the message and email info@pulsesound.example";
    // Optionally save a small record locally
    saveLocalDraft({
      name,
      email,
      phone,
      service,
      date,
      message,
      ts: Date.now(),
    });
  });

  saveBtn.addEventListener("click", () => {
    const formData = new FormData(form);
    const draft = Object.fromEntries(formData.entries());
    draft.ts = Date.now();
    saveLocalDraft(draft);
    feedback.style.color = "var(--accent)";
    feedback.textContent = "Draft saved locally. You can continue later.";
  });
}

function saveLocalDraft(draft) {
  try {
    const existing = JSON.parse(localStorage.getItem("ps_drafts") || "[]");
    existing.unshift(draft);
    localStorage.setItem("ps_drafts", JSON.stringify(existing.slice(0, 5))); // keep last 5
  } catch (err) {
    // ignore
  }
}

// Utilities
function formatDate(iso) {
  if (!iso) return "";
  try {
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch (e) {
    return iso;
  }
}

function escapeHtml(str) {
  if (typeof str !== "string") return str;
  return str.replace(
    /[&<>"']/g,
    (m) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[
        m
      ])
  );
}

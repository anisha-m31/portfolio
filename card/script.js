/* ==========================================================================
   CUSTOMIZE ME
   Edit every value below — this is the only place personal data lives.
   Leave a field as "" (empty string) to hide/disable that button or icon.
   ========================================================================== */

const profile = {
  name: "Anisha Mattikalli",
  role: "Computer Science Student at GIT",

  // Contact
  phone: "+919380494175",
  email: "anishamattikalli@gmail.com",
  website: "https://anisha-mattikalli.vercel.app/",
  resume: "",             // e.g. "https://drive.google.com/your-cv-link"

  // Socials — full URLs
  whatsapp: "https://wa.me/919380494175",
  instagram: "https://www.instagram.com/_anishaa.m/",
  github: "https://github.com/anisha-m31",
  linkedin: "https://www.linkedin.com/in/anisha-mattikalli-68734b386/",

  // Used only inside the generated .vcf file
  vcard: {
    firstName: "Anisha",
    lastName: "Mattikalli",
    organization: "GIT",
    title: "Computer Science Student",
  },
};

/* ==========================================================================
   Wiring — no need to edit below this line
   ========================================================================== */

function setLink(id, href) {
  const el = document.getElementById(id);
  if (!el) return;
  if (!href) {
    el.setAttribute("aria-disabled", "true");
    el.style.opacity = "0.35";
    el.style.pointerEvents = "none";
    return;
  }
  el.setAttribute("href", href);
}

function wireLinks() {
  setLink("social-whatsapp", profile.whatsapp);
  setLink("social-call", profile.phone ? `tel:${profile.phone}` : "");
  setLink("social-github", profile.github);
  setLink("social-linkedin", profile.linkedin);

  setLink("btn-website", profile.website);
  // btn-resume: link will be added later via profile.resume
  if (profile.resume) setLink("btn-resume", profile.resume);
}

function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  } else {
    return new Promise((resolve, reject) => {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        textarea.style.top = "-9999px";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        const successful = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (successful) resolve();
        else reject();
      } catch (err) {
        reject(err);
      }
    });
  }
}

function wireEmail() {
  const btn = document.getElementById("btn-email");
  if (!btn || !profile.email) return;

  btn.setAttribute("href", `mailto:${profile.email}`);

  btn.addEventListener("click", function (e) {
    e.preventDefault();
    copyToClipboard(profile.email)
      .then(() => {
        showToast("📋 Email copied: " + profile.email);
      })
      .catch(() => {
        showToast("✉️ " + profile.email);
      });

    // Open Gmail web compose in a new tab, fallback to mailto if blocked
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;
    const win = window.open(gmailUrl, "_blank");
    if (!win || win.closed || typeof win.closed === "undefined") {
      window.location.href = `mailto:${profile.email}`;
    }
  });
}

function buildVCard() {
  const { firstName, lastName, organization, title } = profile.vcard;
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${lastName};${firstName};;;`,
    `FN:${profile.name}`,
    organization ? `ORG:${organization}` : "",
    title ? `TITLE:${title}` : "",
    profile.phone ? `TEL;TYPE=CELL:${profile.phone}` : "",
    profile.email ? `EMAIL:${profile.email}` : "",
    profile.website ? `URL:${profile.website}` : "",
    "END:VCARD",
  ].filter(Boolean);

  return lines.join("\n");
}

function downloadVCard() {
  const vcf = buildVCard();
  const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${profile.name.replace(/\s+/g, "_")}.vcf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function init() {
  wireLinks();
  wireEmail();

  const saveBtn = document.getElementById("btn-save");
  if (saveBtn) saveBtn.addEventListener("click", downloadVCard);

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", init);
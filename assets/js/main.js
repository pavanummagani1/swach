/* ============================================================
   SWACH FARM — main.js
   Nav, smooth scroll, scroll reveal, sticky header,
   back-to-top, and smart enquiry form (Formspree -> WhatsApp).
   ============================================================ */
(function () {
  "use strict";

  /* ---------- CONFIG ----------
     1) To receive enquiries by EMAIL: create a free form at
        https://formspree.io, then paste your endpoint below
        (e.g. "https://formspree.io/f/abcdwxyz").
     2) If left as the placeholder, the form automatically falls
        back to opening WhatsApp with the message pre-filled — so
        it works out of the box with zero setup.
  ----------------------------------------------------------- */
  var FORMSPREE_ENDPOINT = "https://formspree.io/f/your-form-id"; // <-- replace to enable email delivery
  var WHATSAPP_NUMBER = "918978808540"; // international format, no +

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Current year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Sticky header shadow ---------- */
  var header = document.getElementById("header");
  var toTop = document.getElementById("toTop");
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (toTop) toTop.classList.toggle("show", y > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Mobile navigation ---------- */
  var nav = document.getElementById("nav");
  var navToggle = document.getElementById("navToggle");
  var backdrop;

  function ensureBackdrop() {
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.className = "nav-backdrop";
      document.body.appendChild(backdrop);
      backdrop.addEventListener("click", closeNav);
    }
    return backdrop;
  }
  function openNav() {
    if (!nav) return;
    nav.classList.add("open");
    ensureBackdrop().classList.add("show");
    if (navToggle) navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeNav() {
    if (!nav) return;
    nav.classList.remove("open");
    if (backdrop) backdrop.classList.remove("show");
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      nav.classList.contains("open") ? closeNav() : openNav();
    });
  }
  // close on link click + ESC
  $$(".nav__link").forEach(function (link) {
    link.addEventListener("click", closeNav);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- FAQ: single-open accordion (progressive) ---------- */
  var faqItems = $$(".faq__item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  /* ---------- Enquiry form ---------- */
  var form = document.getElementById("enquiryForm");
  var note = document.getElementById("formNote");
  var submitBtn = document.getElementById("submitBtn");

  function setNote(msg, type) {
    if (!note) return;
    note.textContent = msg;
    note.className = "form__note" + (type ? " " + type : "");
  }

  function fieldValid(el) {
    if (!el) return true;
    var ok = el.checkValidity() && el.value.trim() !== "" || !el.required;
    if (el.required && el.value.trim() === "") ok = false;
    if (el.type === "email" && el.value.trim() !== "") ok = el.checkValidity();
    el.classList.toggle("invalid", !ok);
    return ok;
  }

  function buildWhatsAppURL(data) {
    var lines = [
      "*New Enquiry — Swach Farm*",
      "Name: " + data.name,
      "Phone: " + data.phone,
      data.email ? "Email: " + data.email : "",
      data.product ? "Interested in: " + data.product : "",
      "Message: " + data.message
    ].filter(Boolean);
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
  }

  if (form) {
    // live-clear the invalid state as the user types
    $$("#enquiryForm input, #enquiryForm textarea").forEach(function (el) {
      el.addEventListener("input", function () { el.classList.remove("invalid"); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = $("#name"), phone = $("#phone"), email = $("#email"), message = $("#message");
      var validName = fieldValid(name);
      var validPhone = fieldValid(phone);
      var validEmail = fieldValid(email);
      var validMsg = fieldValid(message);

      if (!(validName && validPhone && validEmail && validMsg)) {
        setNote("Please fill in your name, a valid phone number, and your message.", "err");
        var firstBad = $("#enquiryForm .invalid");
        if (firstBad) firstBad.focus();
        return;
      }

      var data = {
        name: name.value.trim(),
        phone: phone.value.trim(),
        email: email.value.trim(),
        product: ($("#product") && $("#product").value) || "",
        message: message.value.trim()
      };

      var useFormspree = FORMSPREE_ENDPOINT && FORMSPREE_ENDPOINT.indexOf("your-form-id") === -1;

      if (useFormspree) {
        // Send by email via Formspree
        if (submitBtn) { submitBtn.disabled = true; }
        setNote("Sending your enquiry…", "");
        fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { "Accept": "application/json" },
          body: new FormData(form)
        }).then(function (res) {
          if (res.ok) {
            form.reset();
            setNote("✅ Thank you! Your enquiry has been sent. We'll call you back shortly.", "ok");
          } else {
            setNote("Couldn't send via email — opening WhatsApp instead…", "err");
            window.open(buildWhatsAppURL(data), "_blank");
          }
        }).catch(function () {
          setNote("Network issue — opening WhatsApp instead…", "err");
          window.open(buildWhatsAppURL(data), "_blank");
        }).finally(function () {
          if (submitBtn) submitBtn.disabled = false;
        });
      } else {
        // Zero-setup fallback: hand off to WhatsApp with the message pre-filled
        var url = buildWhatsAppURL(data);
        setNote("✅ Opening WhatsApp to send your enquiry…", "ok");
        window.open(url, "_blank");
        form.reset();
      }
    });
  }
})();

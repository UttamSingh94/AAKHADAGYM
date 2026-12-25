/**
 * Aakhada Gym — Main Interactive Script
 * Pure Vanilla JavaScript | GitHub Pages Ready | Zero Dependencies
 */

(function () {
  "use strict";

  // Enable progressive-enhancement scroll reveal styles
  document.documentElement.classList.add("js-ready");

  const WHATSAPP_NUMBER = "918789525102";

  const WHATSAPP_MESSAGES = {
    general:
      "Hello Aakhada Gym, I would like to know more about your gym facilities.",
    membership:
      "Hello Aakhada Gym, I am interested in your membership plans. Please share the available packages and pricing.",
    "membership-1":
      "Hello Aakhada Gym, I am interested in your 1-month membership. Please share the pricing and details.",
    "membership-3":
      "Hello Aakhada Gym, I am interested in your 3-month membership. Please share the pricing and details.",
    "membership-6":
      "Hello Aakhada Gym, I am interested in your 6-month membership. Please share the pricing and details.",
    "membership-12":
      "Hello Aakhada Gym, I am interested in your 12-month membership. Please share the pricing and details.",
    "personal-training":
      "Hello Aakhada Gym, I am interested in personal training. Please share the details.",
    "steam-bath":
      "Hello Aakhada Gym, I would like to know more about your Steam Bath facility.",
    "ice-bath":
      "Hello Aakhada Gym, I would like to know more about your Ice Bath facility.",
    "sauna-bath":
      "Hello Aakhada Gym, I would like to know more about your Sauna Bath facility.",
    "strength-training":
      "Hello Aakhada Gym, I would like to know more about your Strength Training facility.",
    "weight-training":
      "Hello Aakhada Gym, I would like to know more about your Weight Training facility.",
    "cardio-training":
      "Hello Aakhada Gym, I would like to know more about your Cardio Training facility.",
    "functional-training":
      "Hello Aakhada Gym, I would like to know more about your Functional Training facility.",
    "fitness-guidance":
      "Hello Aakhada Gym, I would like to know more about your Fitness Guidance options.",
    "strength-building":
      "Hello Aakhada Gym, I am interested in your Strength Building program. Please share details.",
    "muscle-building":
      "Hello Aakhada Gym, I am interested in your Muscle Building program. Please share details.",
    "fat-loss":
      "Hello Aakhada Gym, I am interested in your Fat Loss Training program. Please share details.",
    "cardio-fitness":
      "Hello Aakhada Gym, I am interested in your Cardio Fitness program. Please share details.",
    "functional-fitness":
      "Hello Aakhada Gym, I am interested in your Functional Fitness program. Please share details."
  };

  function buildWhatsAppUrl(message) {
    return (
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message)
    );
  }

  /* ------------------------------------------------------------------------
   * 1. WHATSAPP LINK BINDINGS (Proper URL Encoding)
   * ------------------------------------------------------------------------ */
  function initWhatsAppLinks() {
    var waLinks = document.querySelectorAll("[data-wa]");
    waLinks.forEach(function (link) {
      var key = link.getAttribute("data-wa");
      var custom = link.getAttribute("data-wa-message");
      var message = custom || WHATSAPP_MESSAGES[key] || WHATSAPP_MESSAGES.general;
      link.setAttribute("href", buildWhatsAppUrl(message));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });
  }

  /* ------------------------------------------------------------------------
   * 2. STICKY HEADER & ACTIVE NAV HIGHLIGHT
   * ------------------------------------------------------------------------ */
  function initHeader() {
    var header = document.getElementById("site-header");
    if (header && !header.classList.contains("is-solid")) {
      var onScroll = function () {
        if (window.scrollY > 36) {
          header.classList.add("is-scrolled");
        } else {
          header.classList.remove("is-scrolled");
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    // Highlight current page in desktop and mobile navigation
    var currentFile =
      window.location.pathname.split("/").pop() || "index.html";
    if (currentFile === "") currentFile = "index.html";

    var navLinks = document.querySelectorAll(".nav-link, .mobile-drawer__link");
    navLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      if (href === currentFile) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  /* ------------------------------------------------------------------------
   * 3. MOBILE NAVIGATION DRAWER
   * ------------------------------------------------------------------------ */
  function initMobileNav() {
    var drawer = document.getElementById("mobile-drawer");
    var openBtn = document.getElementById("mobile-menu-open");
    var closeBtn = document.getElementById("mobile-menu-close");
    var backdrop = document.getElementById("mobile-drawer-backdrop");
    if (!drawer || !openBtn) return;

    function openDrawer() {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("no-scroll");
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("no-scroll");
    }

    openBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);

    // Close menu after selecting a page link
    var links = drawer.querySelectorAll("a");
    links.forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
        openBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
   * 4. SCROLL REVEAL
   * ------------------------------------------------------------------------ */
  function initScrollReveal() {
    var elements = document.querySelectorAll("[data-reveal]");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
   * 5. FAQ ACCORDION
   * ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    var items = document.querySelectorAll(".faq-item");
    if (!items.length) return;

    items.forEach(function (item) {
      var btn = item.querySelector(".faq-question");
      if (!btn) return;

      btn.addEventListener("click", function () {
        var isOpen = item.classList.contains("is-open");

        // Close other items for cleaner reading
        items.forEach(function (other) {
          if (other !== item) {
            other.classList.remove("is-open");
            var otherBtn = other.querySelector(".faq-question");
            if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
          }
        });

        item.classList.toggle("is-open", !isOpen);
        btn.setAttribute("aria-expanded", String(!isOpen));
      });
    });
  }

  /* ------------------------------------------------------------------------
   * 6. GALLERY FILTER & LIGHTBOX
   * ------------------------------------------------------------------------ */
  function initGallery() {
    var filterBtns = document.querySelectorAll(".filter-btn");
    var items = Array.prototype.slice.call(
      document.querySelectorAll(".gallery-item")
    );
    var lightbox = document.getElementById("gallery-lightbox");

    if (filterBtns.length && items.length) {
      filterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var filter = btn.getAttribute("data-filter");
          filterBtns.forEach(function (b) {
            b.classList.remove("is-active");
            b.setAttribute("aria-pressed", "false");
          });
          btn.classList.add("is-active");
          btn.setAttribute("aria-pressed", "true");

          items.forEach(function (item) {
            var category = item.getAttribute("data-category");
            var match = filter === "all" || category === filter;
            item.classList.toggle("is-hidden", !match);
          });
        });
      });
    }

    if (!lightbox || !items.length) return;

    var lbImg = document.getElementById("lightbox-img");
    var lbCat = document.getElementById("lightbox-cat");
    var lbTitle = document.getElementById("lightbox-title");
    var lbClose = document.getElementById("lightbox-close");
    var lbPrev = document.getElementById("lightbox-prev");
    var lbNext = document.getElementById("lightbox-next");
    var activeIndex = 0;
    var lastTrigger = null;

    function getVisibleItems() {
      return items.filter(function (el) {
        return !el.classList.contains("is-hidden");
      });
    }

    function showSlide(visibleList, index) {
      if (!visibleList.length) return;
      activeIndex = (index + visibleList.length) % visibleList.length;
      var target = visibleList[activeIndex];
      var img = target.querySelector("img");
      if (!img) return;
      lbImg.src = img.getAttribute("src");
      lbImg.alt = img.getAttribute("alt") || "";
      lbCat.textContent = target.getAttribute("data-label") || "";
      lbTitle.textContent = target.getAttribute("data-title") || "";
    }

    function openLightbox(triggerEl) {
      var visible = getVisibleItems();
      var idx = visible.indexOf(triggerEl);
      if (idx === -1) return;
      lastTrigger = triggerEl;
      showSlide(visible, idx);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      if (lastTrigger) lastTrigger.focus();
    }

    items.forEach(function (item) {
      item.addEventListener("click", function () {
        openLightbox(item);
      });
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) {
      lbPrev.addEventListener("click", function () {
        showSlide(getVisibleItems(), activeIndex - 1);
      });
    }
    if (lbNext) {
      lbNext.addEventListener("click", function () {
        showSlide(getVisibleItems(), activeIndex + 1);
      });
    }

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showSlide(getVisibleItems(), activeIndex - 1);
      if (e.key === "ArrowRight") showSlide(getVisibleItems(), activeIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
   * 7. CONTACT WHATSAPP ENQUIRY COMPOSER (No Server Storage)
   * ------------------------------------------------------------------------ */
  function initWhatsAppComposer() {
    var form = document.getElementById("whatsapp-enquiry-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nameInput = document.getElementById("enquiry-name");
      var topicSelect = document.getElementById("enquiry-topic");
      var messageInput = document.getElementById("enquiry-message");

      var name = nameInput ? nameInput.value.trim() : "";
      var topic = topicSelect ? topicSelect.value : "General Enquiry";
      var note = messageInput ? messageInput.value.trim() : "";

      var parts = ["Hello Aakhada Gym,"];
      if (name) {
        parts.push("My name is " + name + ".");
      }
      parts.push("I would like to enquire about: " + topic + ".");
      if (note) {
        parts.push("Message: " + note);
      }

      var url = buildWhatsAppUrl(parts.join(" "));
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initWhatsAppLinks();
    initHeader();
    initMobileNav();
    initScrollReveal();
    initFaqAccordion();
    initGallery();
    initWhatsAppComposer();
  });
})();

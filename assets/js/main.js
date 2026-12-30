/* Sadaf Fatima — portfolio interactions (no dependencies) */
(() => {
  "use strict";

  const config = window.PORTFOLIO_CONFIG || {};
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------
     1. Footer year
  ------------------------------------------------------------------ */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------
     2. Header state, scroll progress and active navigation
  ------------------------------------------------------------------ */
  const header = $(".site-header");
  const progressBar = $(".scroll-line span");
  const navLinks = $$(".desktop-nav a[href^='#']");
  const sections = $$("main section[id]");
  let scrollTicking = false;

  const updateScrollUI = () => {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 24);

    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }

    // Scroll-spy: the section crossing the upper-middle of the viewport wins.
    const probe = y + window.innerHeight * 0.35;
    let currentId = "";
    for (const section of sections) {
      if (section.offsetTop <= probe) currentId = section.id;
    }
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    scrollTicking = false;
  };

  const requestScrollUI = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollUI);
  };
  window.addEventListener("scroll", requestScrollUI, { passive: true });
  window.addEventListener("resize", requestScrollUI);
  updateScrollUI();

  /* ------------------------------------------------------------------
     3. Mobile navigation
  ------------------------------------------------------------------ */
  const menuToggle = $(".menu-toggle");
  const mobileMenu = $("#mobileMenu");
  const body = document.body;

  const setMenu = (open, returnFocus = false) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (header) header.classList.toggle("menu-open", open);
    body.classList.toggle("nav-open", open);
    mobileMenu.hidden = !open;

    // Keep keyboard focus inside the open menu instead of tabbing into hidden page content.
    const mainEl = $("main");
    const footerEl = $(".site-footer");
    if (mainEl) mainEl.inert = open;
    if (footerEl) footerEl.inert = open;

    if (open) {
      const firstLink = $("a", mobileMenu);
      if (firstLink) window.setTimeout(() => firstLink.focus(), 60);
    } else if (returnFocus) {
      menuToggle.focus();
    }
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenu(!isOpen, isOpen);
    });

    mobileMenu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false, true);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1080 && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------
     4. Reveal on scroll
  ------------------------------------------------------------------ */
  const revealEls = $$(".reveal");
  if (revealEls.length) {
    if (!("IntersectionObserver" in window) || reduceMotion.matches) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ------------------------------------------------------------------
     5. Project filtering
  ------------------------------------------------------------------ */
  const filterButtons = $$(".filter-btn");
  const projectCards = $$(".project-card");
  const filterCount = $("#projectCount");
  const featuredGrid = $("#featuredGrid");
  const moreBuilds = $("#moreBuilds");
  const totalProjects = projectCards.length;

  const applyFilter = (filter) => {
    let shown = 0;
    let archiveShown = 0;
    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.hidden = !match;
      if (match) {
        shown += 1;
        if (card.classList.contains("archive-card")) archiveShown += 1;
        if (!reduceMotion.matches && typeof card.animate === "function") {
          card.animate(
            [
              { opacity: 0, transform: "translateY(14px) scale(.985)" },
              { opacity: 1, transform: "translateY(0) scale(1)" }
            ],
            { duration: 380, easing: "cubic-bezier(.22,.8,.24,1)" }
          );
        }
      }
    });

    // The layout switches to a tidy row of three when filtered to one platform.
    if (featuredGrid) featuredGrid.dataset.filter = filter;
    if (moreBuilds) moreBuilds.hidden = archiveShown === 0;

    filterButtons.forEach((button) => {
      const active = button.dataset.filter === filter;
      button.setAttribute("aria-pressed", String(active));
    });

    if (filterCount) {
      const label = filter === "all" ? "builds" : filter === "web" ? "web builds" : "Android builds";
      filterCount.textContent = `Showing ${shown} of ${totalProjects} ${label}`;
    }
  };

  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => applyFilter(button.dataset.filter || "all"));
    });
    applyFilter("all");
  }

  /* ------------------------------------------------------------------
     6. Contact form
        - If config.contactEndpoint is set: POST JSON to that endpoint.
        - Otherwise: open a pre-filled GitHub issue for review.
  ------------------------------------------------------------------ */
  const form = $("#contactForm");
  if (form) {
    const fields = {
      name: $("#name"),
      email: $("#email"),
      projectType: $("#projectType"),
      budget: $("#budget"),
      message: $("#message"),
      company: $("#company")
    };
    const submitBtn = $("#submitBtn");
    const submitLabel = $(".btn-label", submitBtn);
    const statusEl = $("#formStatus");
    const hintEl = $("#formHint");
    const charCount = $("#charCount");
    const maxMessage = fields.message ? Number(fields.message.getAttribute("maxlength")) || 1500 : 1500;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let lastFallbackUrl = "";
    let isSending = false;

    const endpoint = typeof config.contactEndpoint === "string" ? config.contactEndpoint.trim() : "";
    const issueBase = config.githubIssueUrl || "https://github.com/sadaf-fatima-dev/my-portfolio/issues/new";
    const profileUrl = config.githubProfileUrl || "https://github.com/sadaf-fatima-dev";

    if (hintEl) {
      if (endpoint) {
        hintEl.innerHTML =
          'Your details are only used to reply to this inquiry. Prefer GitHub? <a href="' +
          profileUrl +
          '" target="_blank" rel="noopener noreferrer">Visit my GitHub profile</a>.';
      } else {
        hintEl.innerHTML =
          '<strong>How this works:</strong> submitting opens a pre-filled brief in a new GitHub tab. Review it, then press “Submit new issue” with your GitHub account to send it. <a href="' +
          profileUrl +
          '" target="_blank" rel="noopener noreferrer">Visit my GitHub profile</a>.';
      }
    }

    const setStatus = (message, type = "") => {
      if (!statusEl) return;
      statusEl.className = "form-status" + (type ? ` is-${type}` : "");
      statusEl.innerHTML = message;
    };

    const setFieldError = (field, message) => {
      if (!field) return;
      const wrap = field.closest(".field");
      const errorEl = wrap ? $(".field-error", wrap) : null;
      if (wrap) wrap.classList.toggle("has-error", Boolean(message));
      field.setAttribute("aria-invalid", message ? "true" : "false");
      if (errorEl) errorEl.textContent = message || "";
    };

    const validateField = (key) => {
      const field = fields[key];
      if (!field) return "";
      const value = field.value.trim();

      if (key === "name") {
        if (!value) return "Please enter your name.";
        if (value.length < 2) return "Name should be at least 2 characters.";
      }
      if (key === "email") {
        if (!value) return "Please enter your email address.";
        if (!emailPattern.test(value)) return "Please enter a valid email address.";
      }
      if (key === "projectType") {
        if (!value) return "Please choose a project type.";
      }
      if (key === "message") {
        if (!value) return "Please tell me a little about the project.";
        if (value.length < 20) return "A little more detail helps — at least 20 characters.";
        if (value.length > maxMessage) return `Please keep the message under ${maxMessage} characters.`;
      }
      return "";
    };

    const validateAll = () => {
      const keys = ["name", "email", "projectType", "message"];
      let firstInvalid = null;
      keys.forEach((key) => {
        const error = validateField(key);
        setFieldError(fields[key], error);
        if (error && !firstInvalid) firstInvalid = fields[key];
      });
      if (firstInvalid) firstInvalid.focus();
      return !firstInvalid;
    };

    ["name", "email", "projectType", "message"].forEach((key) => {
      const field = fields[key];
      if (!field) return;
      field.addEventListener("blur", () => setFieldError(field, validateField(key)));
      field.addEventListener("input", () => {
        if (field.closest(".field")?.classList.contains("has-error")) {
          setFieldError(field, validateField(key));
        }
      });
      field.addEventListener("change", () => {
        if (field.closest(".field")?.classList.contains("has-error")) {
          setFieldError(field, validateField(key));
        }
      });
    });

    const updateCounter = () => {
      if (!charCount || !fields.message) return;
      charCount.textContent = `${fields.message.value.length} / ${maxMessage}`;
    };
    if (fields.message) {
      fields.message.addEventListener("input", updateCounter);
      updateCounter();
    }

    const buildIssueUrl = () => {
      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const type = fields.projectType.value;
      const budget = fields.budget.value || "Not specified";
      const message = fields.message.value.trim();

      const title = `Project inquiry — ${type} — ${name}`;
      const body = [
        "Hi Sadaf,",
        "",
        message,
        "",
        "—",
        `Name: ${name}`,
        `Email: ${email}`,
        `Project type: ${type}`,
        `Budget: ${budget}`,
        "",
        "Sent from the portfolio contact form."
      ].join("\n");

      const params = new URLSearchParams({ title, body });
      return `${issueBase}?${params.toString()}`;
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (isSending) return;

      // Honeypot: silently stop obvious bots.
      if (fields.company && fields.company.value.trim() !== "") return;

      lastFallbackUrl = "";
      if (!validateAll()) {
        setStatus("Please fix the highlighted fields and try again.", "error");
        return;
      }

      if (!endpoint) {
        lastFallbackUrl = buildIssueUrl();
        const popup = window.open(lastFallbackUrl, "_blank");
        if (popup) {
          try {
            popup.opener = null;
          } catch (_) {
            /* Cross-origin window — nothing else to clear. */
          }
        }
        setStatus(
          'Your brief is ready. Review it in the new GitHub tab and press <strong>Submit new issue</strong> to send it. ' +
            'If the tab was blocked, <a href="' +
            lastFallbackUrl +
            '" target="_blank" rel="noopener noreferrer">open your pre-filled brief here</a>.',
          "success"
        );
        return;
      }

      isSending = true;
      if (submitBtn) submitBtn.disabled = true;
      if (submitBtn) submitBtn.setAttribute("aria-busy", "true");
      if (submitLabel) submitLabel.textContent = "Sending…";
      setStatus("Sending your brief…");

      try {
        const payload = {
          name: fields.name.value.trim(),
          email: fields.email.value.trim(),
          projectType: fields.projectType.value,
          budget: fields.budget.value || "Not specified",
          message: fields.message.value.trim(),
          _gotcha: fields.company ? fields.company.value : ""
        };
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error(`Request failed with ${response.status}`);

        form.reset();
        updateCounter();
        setStatus("Thanks — your brief has been sent. I'll reply by email.", "success");
      } catch (error) {
        setStatus(
          'Something went wrong while sending. Please try again, or reach out on <a href="' +
            profileUrl +
            '" target="_blank" rel="noopener noreferrer">GitHub</a>.',
          "error"
        );
      } finally {
        isSending = false;
        if (submitBtn) submitBtn.disabled = false;
        if (submitBtn) submitBtn.removeAttribute("aria-busy");
        if (submitLabel) submitLabel.textContent = "Send project brief";
      }
    });

    /* "Discuss a similar app" links pre-fill the Android option without
       overwriting anything the visitor has already typed. */
    let autoMessage = "";
    $$("[data-inquire]").forEach((link) => {
      link.addEventListener("click", () => {
        const project = link.dataset.inquire || "your Android project";
        if (fields.projectType) {
          fields.projectType.value = "Android App Development";
          setFieldError(fields.projectType, "");
        }
        if (fields.message && (fields.message.value.trim() === "" || fields.message.value === autoMessage)) {
          fields.message.value = `Hi Sadaf, I'd like to discuss an Android app similar to ${project}. Here's what I have in mind: `;
          autoMessage = fields.message.value;
          updateCounter();
          setFieldError(fields.message, "");
        }
        window.setTimeout(() => {
          if (fields.name) fields.name.focus({ preventScroll: true });
        }, 700);
      });
    });
  }

  /* ------------------------------------------------------------------
     7. Subtle pointer tilt on the hero work collage (fine pointers only)
  ------------------------------------------------------------------ */
  const heroVisual = $(".hero-visual");
  const heroStage = $(".hero-stage");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (heroVisual && heroStage && finePointer.matches && !reduceMotion.matches) {
    let tiltFrame = null;
    heroVisual.addEventListener("pointermove", (event) => {
      if (tiltFrame) return;
      tiltFrame = window.requestAnimationFrame(() => {
        const rect = heroVisual.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        heroStage.style.setProperty("--ry", `${(px * 5).toFixed(2)}deg`);
        heroStage.style.setProperty("--rx", `${(-py * 4).toFixed(2)}deg`);
        tiltFrame = null;
      });
    });
    heroVisual.addEventListener("pointerleave", () => {
      heroStage.style.setProperty("--ry", "0deg");
      heroStage.style.setProperty("--rx", "0deg");
    });
  }

  /* ------------------------------------------------------------------
     8. Graceful image fallback (keeps alt text visible if an image fails)
  ------------------------------------------------------------------ */
  $$("img").forEach((img) => {
    img.addEventListener("error", () => img.classList.add("img-error"), { once: true });
  });
})();

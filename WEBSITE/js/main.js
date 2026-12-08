/* ==========================================================================
   Portfolio Interactive Scripts — John Kenneth Marimon
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  /* ---------- Theme Toggle ---------- */
  const themeToggle = document.getElementById("themeToggle");
  const root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("jkm-theme", theme);
    } catch (err) {
      // Ignore storage errors in restricted browsing modes.
    }
    if (themeToggle) {
      const next = theme === "dark" ? "light" : "dark";
      themeToggle.setAttribute("aria-label", `Switch to ${next} theme`);
      themeToggle.setAttribute("title", `Switch to ${next} theme`);
    }
  }

  if (themeToggle) {
    applyTheme(root.getAttribute("data-theme") || "light");
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  /* ---------- Sticky Header Scroll State ---------- */
  const header = document.querySelector(".site-header");
  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  /* ---------- Mobile Menu Toggle ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  function setMobileMenu(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileNav.hidden = !open;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMobileMenu(false);
      }
    });
  }

  /* ---------- Active Nav Link on Scroll ---------- */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-link");

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${id}`);
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- Project Category Filtering ---------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      filterButtons.forEach((other) => {
        const active = other === btn;
        other.classList.toggle("active", active);
        other.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const category = card.dataset.category || "";
        const visible = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !visible);
        if (visible) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  /* ---------- Scroll Reveal Animations ---------- */
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.dataset.delay || 0);
          window.setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, delay);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Copy Email Helper ---------- */
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailLink = document.getElementById("emailLink");

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const emailText =
        (emailLink && emailLink.textContent.trim()) ||
        copyBtn.dataset.copy ||
        "";
      if (!emailText) return;

      try {
        await navigator.clipboard.writeText(emailText);
        const original = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        window.setTimeout(() => {
          copyBtn.textContent = original;
        }, 1800);
      } catch (err) {
        copyBtn.textContent = "Select & Copy";
      }
    });
  }

  /* ---------- Project Details Modal ---------- */
  const projectModal = document.getElementById("projectModal");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalTech = document.getElementById("modalTech");
  const modalStatus = document.getElementById("modalStatus");
  const modalClose = document.getElementById("modalClose");
  const modalDoneBtn = document.getElementById("modalDoneBtn");
  const viewButtons = document.querySelectorAll(".project-view-btn");
  let lastTriggerEl = null;

  const projectDetails = {};

  function openProjectModal(projectId, trigger) {
    const data = projectDetails[projectId];
    if (!projectModal || !data) return;

    lastTriggerEl = trigger || null;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalStatus.textContent = data.status;

    modalHighlights.innerHTML = "";
    data.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTech.innerHTML = "";
    data.tech.forEach((tech) => {
      const li = document.createElement("li");
      li.textContent = tech;
      modalTech.appendChild(li);
    });

    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.dataset.projectId, btn);
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener("click", closeProjectModal);
  if (projectModal) {
    projectModal.addEventListener("click", (event) => {
      if (event.target === projectModal) {
        closeProjectModal();
      }
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProjectModal();
    }
  });

  /* ---------- Floating Gmail Chatbox Widget ---------- */
  const TARGET_EMAIL = "johnkennethmarimon2@gmail.com";
  const chatLauncher = document.getElementById("chatLauncher");
  const chatPopup = document.getElementById("chatPopup");
  const chatPopupClose = document.getElementById("chatPopupClose");
  const chatWidgetForm = document.getElementById("chatWidgetForm");
  const widgetName = document.getElementById("widgetName");
  const widgetReplyEmail = document.getElementById("widgetReplyEmail");
  const widgetMessage = document.getElementById("widgetMessage");
  const widgetMailAppBtn = document.getElementById("widgetMailAppBtn");
  const widgetFeedback = document.getElementById("widgetFeedback");

  function setChatOpen(open) {
    if (!chatPopup || !chatLauncher) return;
    chatPopup.hidden = !open;
    chatLauncher.setAttribute("aria-expanded", String(open));
    if (open && widgetName) {
      window.setTimeout(() => widgetName.focus(), 60);
    }
  }

  if (chatLauncher && chatPopup) {
    chatLauncher.addEventListener("click", () => {
      setChatOpen(chatPopup.hidden);
    });
  }

  if (chatPopupClose) {
    chatPopupClose.addEventListener("click", () => {
      setChatOpen(false);
      if (chatLauncher) chatLauncher.focus();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && chatPopup && !chatPopup.hidden) {
      setChatOpen(false);
      if (chatLauncher) chatLauncher.focus();
    }
  });

  function buildWidgetMessage() {
    const name = widgetName ? widgetName.value.trim() : "";
    const replyEmail = widgetReplyEmail ? widgetReplyEmail.value.trim() : "";
    const message = widgetMessage ? widgetMessage.value.trim() : "";

    if (!message) {
      if (widgetFeedback) {
        widgetFeedback.textContent = "Please enter a message first.";
        widgetFeedback.classList.add("is-error");
      }
      if (widgetMessage) widgetMessage.focus();
      return null;
    }

    const subject = name ? `Portfolio Message from ${name}` : "Portfolio Inquiry";
    const lines = [];
    if (name) lines.push(`Name: ${name}`);
    if (replyEmail) lines.push(`Reply Email: ${replyEmail}`);
    if (lines.length > 0) lines.push("");
    lines.push(message);

    return {
      to: TARGET_EMAIL,
      subject,
      body: lines.join("\n"),
    };
  }

  if (chatWidgetForm) {
    chatWidgetForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const payload = buildWidgetMessage();
      if (!payload) return;

      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        payload.to
      )}&su=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;

      window.open(gmailUrl, "_blank", "noopener,noreferrer");

      if (widgetFeedback) {
        widgetFeedback.classList.remove("is-error");
        widgetFeedback.textContent = "Opening Gmail compose window...";
      }
    });
  }

  if (widgetMailAppBtn) {
    widgetMailAppBtn.addEventListener("click", () => {
      const payload = buildWidgetMessage();
      if (!payload) return;

      window.location.href = `mailto:${encodeURIComponent(payload.to)}?subject=${encodeURIComponent(
        payload.subject
      )}&body=${encodeURIComponent(payload.body)}`;

      if (widgetFeedback) {
        widgetFeedback.classList.remove("is-error");
        widgetFeedback.textContent = "Opening your default mail app...";
      }
    });
  }

  /* ---------- Footer Year ---------- */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();

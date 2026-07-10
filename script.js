/* ================================================
   NATIONAL COLLEGE OF EDUCATION – script.js
   ================================================ */

(function () {
  "use strict";

  /* ── LOADER ── */
  window.addEventListener("load", () => {
    setTimeout(() => {
      const loader = document.getElementById("loader");
      if (loader) loader.classList.add("fade-out");
    }, 2200);
  });

  /* ── NAVBAR SCROLL ── */
  const mainNav = document.getElementById("mainNav");
  const onScroll = () => {
    if (window.scrollY > 80) {
      mainNav && mainNav.classList.add("scrolled");
    } else {
      mainNav && mainNav.classList.remove("scrolled");
    }
    // Back to top visibility
    const btn = document.getElementById("backToTop");
    if (btn) btn.classList.toggle("show", window.scrollY > 400);
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ── ACTIVE NAV LINK ON SCROLL ── */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const observerNav = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + entry.target.id
            );
          });
        }
      });
    },
    { threshold: 0.35 }
  );
  sections.forEach((s) => observerNav.observe(s));

  /* ── HERO SLIDER ── */
  const heroSlides = document.querySelectorAll(".hero-slide");
  const heroDots = document.querySelectorAll(".hero-dot");
  let heroIndex = 0;
  let heroTimer;

  const goToSlide = (idx) => {
    heroSlides[heroIndex].classList.remove("active");
    heroDots[heroIndex].classList.remove("active");
    heroIndex = (idx + heroSlides.length) % heroSlides.length;
    heroSlides[heroIndex].classList.add("active");
    heroDots[heroIndex].classList.add("active");
  };

  const startHeroAuto = () => {
    heroTimer = setInterval(() => goToSlide(heroIndex + 1), 5000);
  };

  heroDots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      clearInterval(heroTimer);
      goToSlide(i);
      startHeroAuto();
    });
  });

  if (heroSlides.length > 0) startHeroAuto();

  /* ── COUNTER ANIMATION ── */
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute("data-target"), 10);
    const duration = 2000;
    const step = (target / duration) * 16;
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current);
    }, 16);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  document
    .querySelectorAll(".cc-num, .hstat-num, .ps-num")
    .forEach((el) => counterObserver.observe(el));

  /* ── SCROLL REVEAL ── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("revealed");
          }, 80 * (entry.target.dataset.delay || 0));
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document
    .querySelectorAll(".reveal-up, .reveal-left, .reveal-right")
    .forEach((el, i) => {
      // Stagger siblings
      const parent = el.parentElement;
      const siblings = parent
        ? [...parent.querySelectorAll(".reveal-up, .reveal-left, .reveal-right")]
        : [];
      const idx = siblings.indexOf(el);
      el.dataset.delay = idx;
      el.style.transitionDelay = idx * 0.08 + "s";
      revealObserver.observe(el);
    });

  /* ── VISION / MISSION / OVERVIEW TABS ── */
  const vmTabs = document.querySelectorAll(".vm-tab");
  const vmPanels = document.querySelectorAll(".vm-panel");

  vmTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      vmTabs.forEach((t) => t.classList.remove("active"));
      vmPanels.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      const target = document.getElementById("tab-" + tab.dataset.tab);
      if (target) target.classList.add("active");
    });
  });

  /* ── TESTIMONIAL SLIDER ── */
  const tSlides = document.querySelectorAll(".tslide");
  const tDots = document.querySelectorAll(".tdot");
  let tIndex = 0;
  let tTimer;

  const goToTest = (idx) => {
    tSlides[tIndex].classList.remove("active");
    tDots[tIndex].classList.remove("active");
    tIndex = (idx + tSlides.length) % tSlides.length;
    tSlides[tIndex].classList.add("active");
    tDots[tIndex].classList.add("active");
  };

  const startTestAuto = () => {
    tTimer = setInterval(() => goToTest(tIndex + 1), 6000);
  };

  const prevBtn = document.getElementById("tPrev");
  const nextBtn = document.getElementById("tNext");
  if (prevBtn)
    prevBtn.addEventListener("click", () => {
      clearInterval(tTimer);
      goToTest(tIndex - 1);
      startTestAuto();
    });
  if (nextBtn)
    nextBtn.addEventListener("click", () => {
      clearInterval(tTimer);
      goToTest(tIndex + 1);
      startTestAuto();
    });

  tDots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      clearInterval(tTimer);
      goToTest(i);
      startTestAuto();
    });
  });

  if (tSlides.length > 0) startTestAuto();

  /* ── BACK TO TOP ── */
  const backTop = document.getElementById("backToTop");
  if (backTop) {
    backTop.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    );
  }

  /* ── SMOOTH SCROLL FOR ANCHOR LINKS ── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top =
        target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: "smooth" });
      // Close mobile menu if open
      const collapse = document.getElementById("navMenu");
      if (collapse && collapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getInstance(collapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });

  /* ── ADMISSION FORM SUBMISSION ── */
  const admSubmit = document.querySelector(".btn-adm-submit");
  if (admSubmit) {
    admSubmit.addEventListener("click", function () {
      const inputs = this.closest(".admission-form-card").querySelectorAll(".adm-input");
      let valid = true;
      inputs.forEach((inp) => {
        if (!inp.value.trim()) {
          inp.style.borderColor = "#e74c3c";
          valid = false;
        } else {
          inp.style.borderColor = "";
        }
      });
      if (valid) {
        this.textContent = "✓ Enquiry Submitted!";
        this.style.background = "#2d8a4e";
        setTimeout(() => {
          this.innerHTML = 'Submit Enquiry <i class="fas fa-paper-plane ms-2"></i>';
          this.style.background = "";
          inputs.forEach((inp) => (inp.value = ""));
        }, 3000);
      }
    });
  }

  /* ── CONTACT FORM ── */
  const cfSubmit = document.querySelector(".btn-cf-submit");
  if (cfSubmit) {
    cfSubmit.addEventListener("click", function () {
      const inputs = this.closest(".contact-form-card").querySelectorAll(".cf-input");
      let valid = true;
      inputs.forEach((inp) => {
        if (!inp.value.trim()) {
          inp.style.borderColor = "#e74c3c";
          valid = false;
        } else {
          inp.style.borderColor = "";
        }
      });
      if (valid) {
        this.textContent = "✓ Message Sent!";
        this.style.background = "#2d8a4e";
        setTimeout(() => {
          this.innerHTML = 'Send Message <i class="fas fa-paper-plane ms-2"></i>';
          this.style.background = "";
          inputs.forEach((inp) => (inp.value = ""));
        }, 3000);
      }
    });
  }

  /* ── GLASSMORPHISM NAVBAR ON HERO ── */
  // Ensure navbar is transparent at top of hero
  if (window.scrollY < 80 && mainNav) {
    mainNav.classList.remove("scrolled");
  }

})();
// Simple interactions for Arunima's portfolio — vanilla JavaScript only.
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");

  // Mobile navigation opens and closes when the hamburger is clicked.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  // Close the mobile menu after selecting a section.
  navItems.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Highlight the navigation item for the section currently in view.
  const sections = document.querySelectorAll("main section[id]");
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => sectionObserver.observe(section));

  // Reveal content gently as it enters the screen.
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

  // Hero typing effect cycles through areas the student is exploring.
  const typingText = document.getElementById("typingText");
  const phrases = ["web development", "programming", "problem-solving", "creative projects"];
  let phraseIndex = 0;
  let letterIndex = phrases[0].length;
  let deleting = true;

  function typePhrase() {
    const currentPhrase = phrases[phraseIndex];
    if (deleting) {
      letterIndex--;
      typingText.textContent = currentPhrase.slice(0, letterIndex);
      if (letterIndex <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typePhrase, 350);
        return;
      }
    } else {
      const nextPhrase = phrases[phraseIndex];
      letterIndex++;
      typingText.textContent = nextPhrase.slice(0, letterIndex);
      if (letterIndex >= nextPhrase.length) {
        deleting = true;
        setTimeout(typePhrase, 1400);
        return;
      }
    }
    setTimeout(typePhrase, deleting ? 45 : 75);
  }
  setTimeout(typePhrase, 1400);

  // Light/dark theme toggle. The selection stays active for this page session.
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    themeToggle.textContent = isLight ? "☾" : "☼";
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  });

  // Show the back-to-top button after scrolling down.
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Certificate preview: these are placeholders until you add real certificate links.
  const modal = document.getElementById("certificateModal");
  const modalTitle = document.getElementById("modalTitle");
  document.querySelectorAll(".certificate-link").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      modalTitle.textContent = link.dataset.certificate;
      modal.hidden = false;
    });
  });
  modal.querySelectorAll("[data-close-modal]").forEach(control => {
    control.addEventListener("click", () => { modal.hidden = true; });
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") modal.hidden = true;
  });

  // Contact form validates locally, then opens the visitor's email application.
  // This does not send anything to a server. Replace the address with your own.
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");
  const emailDestination = "your.email@example.com";

  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
      formMessage.textContent = "Please complete all fields before continuing.";
      formMessage.className = "form-message error";
      return;
    }
    if (!emailPattern.test(email)) {
      formMessage.textContent = "Please enter a valid email address.";
      formMessage.className = "form-message error";
      return;
    }

    formMessage.textContent = "Opening your email app with the message prepared…";
    formMessage.className = "form-message";
    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent(`From: ${name}\nReply to: ${email}\n\n${message}`);
    window.location.href = `mailto:${emailDestination}?subject=${mailSubject}&body=${mailBody}`;
  });

  // Keep the footer year current.
  document.getElementById("year").textContent = new Date().getFullYear();
});

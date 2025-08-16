// Mobile Navigation
function initMobileNav() {
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    navMenu.classList.toggle("active");

    // Add body class to prevent scroll when menu is open
    document.body.classList.toggle("menu-open");
  });

  // Close mobile menu when clicking on a link
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("active");
      navMenu.classList.remove("active");
      document.body.classList.remove("menu-open");
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
      navToggle.classList.remove("active");
      navMenu.classList.remove("active");
      document.body.classList.remove("menu-open");
    }
  });
}

// Navbar Scroll Effect
function initNavbarScroll() {
  const navbar = document.getElementById("navbar");

  let lastScrollY = window.scrollY;
  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > 100) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Hide and show on scroll
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      navbar.style.transform = "translateY(-100%)";
    } else {
      navbar.style.transform = "translateY(0)";
    }

    lastScrollY = currentScrollY;
  });
}

// Create Morphing Shapes
function createMorphingShapes() {
  const shapes = [
    { top: "10%", left: "5%", delay: "0s" },
    { top: "60%", right: "10%", delay: "2s" },
    { bottom: "20%", left: "15%", delay: "4s" },
    { top: "30%", right: "5%", delay: "6s" },
  ];
  shapes.forEach((shapeData, index) => {
    const shape = document.createElement("div");
    shape.className = "morphing-shape";
    shape.style.animationDelay = shapeData.delay;

    Object.keys(shapeData).forEach((key) => {
      if (key !== "delay") {
        shape.style[key] = shapeData[key];
      }
    });
    document.body.appendChild(shape);
  });
}

// Create scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");

      // Animate stats counters
      if (entry.target.classList.contains("stats")) {
        animateCounters();
      }
    }
  });
}, observerOptions);

// Enhanced counter animation
function animateCounters() {
  const counters = document.querySelectorAll(".stat-number");

  counters.forEach((counter, index) => {
    counter.style.setProperty("--stat-index", index);
    const target = parseInt(counter.getAttribute("data-target"));
    const increment = target / 200;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      counter.textContent = Math.ceil(current);

      if (current >= target) {
        counter.textContent = target;
        clearInterval(timer);

        // Add completion animation
        counter.style.animation = "counterComplete 0.5s ease";
      }
    }, 10);
  });
}

// Enhanced testimonials slider
let currentTestimonial = 0;
const testimonials = document.querySelectorAll(".testimonial-card");
const dots = document.querySelectorAll(".dot");

function showTestimonial(index) {
  testimonials.forEach((testimonial, i) => {
    testimonial.classList.toggle("active", i === index);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  showTestimonial(currentTestimonial);
}

// FAQ functionality
function initFAQ() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item, index) => {
    item.style.setProperty("--faq-index", index);
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Close all FAQ items with animation
      faqItems.forEach((faq) => {
        faq.classList.remove("active");
        faq.style.transform = "translateX(0)";
      });

      // Open clicked item if it wasn't active
      if (!isActive) {
        item.classList.add("active");
        item.style.transform = "translateX(10px)";
      }
    });
  });
}

// Contact form
function initContactForm() {
  const form = document.querySelector(".contact-form");
  const inputs = form.querySelectorAll("input, textarea");

  // Add input index for stagger animations
  inputs.forEach((input, index) => {
    input.parentElement.style.setProperty("--input-index", index);
  });

  // Enhanced form validation and animation
  inputs.forEach((input) => {
    input.addEventListener("focus", () => {
      input.parentElement.classList.add("focused");
    });

    input.addEventListener("blur", () => {
      if (!input.value) {
        input.parentElement.classList.remove("focused");
      }
    });

    input.addEventListener("input", () => {
      if (input.value) {
        input.parentElement.classList.add("has-value");
      } else {
        input.parentElement.classList.remove("has-value");
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Add loading animation
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending...";
    submitBtn.style.animation = "buttonPulse 1s ease infinite";

    // Simulate form submission
    setTimeout(() => {
      submitBtn.textContent = "Message Sent!";
      submitBtn.style.animation = "none";
      submitBtn.style.background = "linear-gradient(135deg, #10b981, #059669)";

      // Reset form after delay
      setTimeout(() => {
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.style.background = "";
        inputs.forEach((input) => {
          input.parentElement.classList.remove("focused", "has-value");
        });
      }, 2000);
    }, 1500);
  });
}

// Initialize all functionality when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  createMorphingShapes();

  // Initialize scroll animations
  const sections = document.querySelectorAll("section");
  sections.forEach((section, index) => {
    section.style.setProperty("--section-index", index);
    observer.observe(section);
  });

  // Initialize testimonials slider
  setInterval(nextTestimonial, 5000);

  // Add click listeners to testimonial dots
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentTestimonial = index;
      showTestimonial(currentTestimonial);
    });
  });

  initFAQ();
  initMobileNav();
  initNavbarScroll();
  initContactForm();

  // Enhanced loading animation
  window.addEventListener("load", () => {
    // Create loading overlay
    const loadingOverlay = document.createElement("div");
    loadingOverlay.style.cssText = `
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #1e3a8a, #7c3aed);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.8s ease;
      `;

    const loader = document.createElement("div");
    loader.style.cssText = `
          width: 60px;
          height: 60px;
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-top: 3px solid #f97316;
          border-radius: 50%;
          animation: spin 1s linear infinite;
      `;

    loadingOverlay.appendChild(loader);
    document.body.appendChild(loadingOverlay);

    // Add spin animation
    const style = document.createElement("style");
    style.textContent = `
          @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
          }
      `;
    document.head.appendChild(style);

    // Remove loading overlay
    setTimeout(() => {
      loadingOverlay.style.opacity = "0";
      loadingOverlay.style.transform = "scale(1.1)";

      setTimeout(() => {
        document.body.removeChild(loadingOverlay);
        document.body.style.opacity = "1";
      }, 800);
    }, 1500);

    // Initialize page reveal animation
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 0.8s ease";

    // Enhanced cursor follower for larger screens
    if (window.innerWidth > 768) {
      const cursor = document.createElement("div");
      cursor.className = "cursor-follower";
      document.body.appendChild(cursor);

      let mouseX = 0,
        mouseY = 0;
      let cursorX = 0,
        cursorY = 0;

      document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.opacity = "0.7";
      });

      document.addEventListener("mouseleave", () => {
        cursor.style.opacity = "0";
      });

      // Smooth cursor following
      function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;

        cursor.style.left = cursorX + "px";
        cursor.style.top = cursorY + "px";

        requestAnimationFrame(animateCursor);
      }

      animateCursor();

      // Enhanced cursor interactions
      const interactiveElements = document.querySelectorAll(
        "a, button, .service-card, .portfolio-item, .team-member"
      );

      interactiveElements.forEach((element) => {
        element.addEventListener("mouseenter", () => {
          cursor.style.transform = "translate(-50%, -50%) scale(2)";
          cursor.style.background = "linear-gradient(135deg, #f97316, #7c3aed)";
        });

        element.addEventListener("mouseleave", () => {
          cursor.style.transform = "translate(-50%, -50%) scale(1)";
          cursor.style.background = "linear-gradient(135deg, #7c3aed, #f97316)";
        });
      });
    }

    // Add performance monitoring
    if ("performance" in window) {
      window.addEventListener("load", () => {
        const perfData = performance.getEntriesByType("navigation")[0];
        console.log(
          `Page loaded in ${perfData.loadEventEnd - perfData.loadEventStart}ms`
        );
      });
    }
  });
});

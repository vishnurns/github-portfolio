/* ══════════════════════════════════════════════════════════
   PORTFOLIO — script.js
   ══════════════════════════════════════════════════════════ */

'use strict';

// ─── Custom Cursor ────────────────────────────────────────
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

if (cursor && cursorFollower) {
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Smooth follower with requestAnimationFrame
  function animateCursor() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top  = followerY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Scale on interactive elements
  const interactives = document.querySelectorAll(
    'a, button, .skill-tag, .project-card, .contact-link, input, textarea'
  );
  interactives.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform         = 'translate(-50%,-50%) scale(2.5)';
      cursorFollower.style.transform = 'translate(-50%,-50%) scale(1.5)';
      cursorFollower.style.opacity   = '0.25';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform         = 'translate(-50%,-50%) scale(1)';
      cursorFollower.style.transform = 'translate(-50%,-50%) scale(1)';
      cursorFollower.style.opacity   = '0.5';
    });
  });
}

// ─── Navbar: scroll-based style + active link ─────────────
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateNavbar() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

function updateActiveLink() {
  const scrollPos = window.scrollY + window.innerHeight * 0.35;
  sections.forEach((section) => {
    const top    = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

window.addEventListener('scroll', () => {
  updateNavbar();
  updateActiveLink();
}, { passive: true });

updateNavbar();

// ─── Hamburger menu ───────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

if (hamburger && navLinksEl) {
  hamburger.addEventListener('click', () => {
    navLinksEl.classList.toggle('open');
    const isOpen = navLinksEl.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    // Animate hamburger → ✕
    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    }
  });

  // Close on link click
  navLinksEl.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
      hamburger.querySelectorAll('span').forEach((s) => {
        s.style.transform = '';
        s.style.opacity   = '';
      });
    });
  });
}

// ─── Typewriter role cycling ──────────────────────────────
const roles = [
  'Backend AI Engineer',
  'AI Agent Architect',
  'RAG Pipeline Builder',
  'Engineering Team Lead',
  'Cloud & DevOps Engineer',
];

const roleTextEl = document.getElementById('roleText');
let roleIndex    = 0;
let charIndex    = 0;
let isDeleting   = false;

function typeRole() {
  if (!roleTextEl) return;

  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    roleTextEl.textContent = currentRole.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeRole, 1800);
      return;
    }
  } else {
    roleTextEl.textContent = currentRole.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting  = false;
      roleIndex   = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 300);
      return;
    }
  }

  setTimeout(typeRole, isDeleting ? 50 : 80);
}

setTimeout(typeRole, 1000);

// ─── Animated stat counters ───────────────────────────────
function animateCounter(el) {
  const target   = parseInt(el.getAttribute('data-count'), 10);
  const duration = 1800;
  const step     = (target / duration) * 16;
  let current    = 0;

  const tick = () => {
    current += step;
    if (current >= target) {
      el.textContent = target;
      return;
    }
    el.textContent = Math.floor(current);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// ─── Intersection Observer: reveal + counters ────────────
const revealEls = document.querySelectorAll(
  '.about-grid, .skills-grid, .skill-category, .project-card, ' +
  '.timeline-item, .contact-grid, .section-header'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = Array.from(entry.target.parentElement.children);
        const delay    = siblings.indexOf(entry.target) * 80;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
);

revealEls.forEach((el) => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// Counters triggered once hero comes into view
const statNumbers = document.querySelectorAll('.stat-number[data-count]');
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);
statNumbers.forEach((el) => statsObserver.observe(el));

// ─── Contact form ─────────────────────────────────────────
const form       = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('[type="submit"]');
    const btnText   = submitBtn.querySelector('span');
    const original  = btnText.textContent;

    // Loading state
    submitBtn.disabled  = true;
    btnText.textContent = 'Sending…';
    submitBtn.style.opacity = '0.7';

    // Simulate async send (replace with real API call / formspree / emailjs)
    // Real email: vishnurns.official@gmail.com
    await new Promise((r) => setTimeout(r, 1400));

    // Reset
    submitBtn.disabled  = false;
    btnText.textContent = original;
    submitBtn.style.opacity = '';

    // Show success
    formStatus.className = 'form-status success';
    formStatus.textContent = '✓ Message sent! I\'ll get back to you soon.';

    form.reset();

    setTimeout(() => {
      formStatus.className = 'form-status';
      formStatus.textContent = '';
    }, 5000);
  });
}

// ─── Skill tag ripple ─────────────────────────────────────
document.querySelectorAll('.skill-tag').forEach((tag) => {
  tag.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect   = this.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height);

    ripple.style.cssText = `
      position:absolute; border-radius:50%;
      width:${size}px; height:${size}px;
      left:${e.clientX - rect.left - size/2}px;
      top:${e.clientY - rect.top - size/2}px;
      background:rgba(99,102,241,0.35);
      transform:scale(0); animation:ripple 0.5s ease-out;
      pointer-events:none;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});

// Inject ripple keyframe
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `@keyframes ripple { to { transform:scale(4); opacity:0; } }`;
document.head.appendChild(rippleStyle);

// ─── Smooth scroll for nav links ─────────────────────────
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const navHeight = navbar ? navbar.offsetHeight : 80;
      const top       = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ─── Code window typing animation ────────────────────────
(function animateCodeWindow() {
  const codeEl = document.querySelector('.code-block');
  if (!codeEl) return;

  const originalHTML = codeEl.innerHTML;
  codeEl.innerHTML   = '';

  let i = 0;
  const chars = originalHTML;

  // Reveal code character by character (on HTML level)
  function revealCode() {
    if (i <= chars.length) {
      codeEl.innerHTML = chars.slice(0, i);
      i += 3;
      setTimeout(revealCode, 8);
    }
  }

  // Start after a short delay
  setTimeout(revealCode, 800);
})();

// ─── Parallax orb on mouse move ──────────────────────────
document.addEventListener('mousemove', (e) => {
  const x   = (e.clientX / window.innerWidth  - 0.5) * 30;
  const y   = (e.clientY / window.innerHeight - 0.5) * 30;
  const orb1 = document.querySelector('.orb-1');
  const orb2 = document.querySelector('.orb-2');
  if (orb1) orb1.style.transform = `translate(${x * 0.6}px, ${y * 0.6}px)`;
  if (orb2) orb2.style.transform = `translate(${-x * 0.4}px, ${-y * 0.4}px)`;
});

// ─── Project card tilt ────────────────────────────────────
document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('mousemove', function (e) {
    const rect   = this.getBoundingClientRect();
    const x      = (e.clientX - rect.left) / rect.width  - 0.5;
    const y      = (e.clientY - rect.top)  / rect.height - 0.5;
    this.style.transform = `
      translateY(-6px)
      rotateX(${-y * 8}deg)
      rotateY(${x * 8}deg)
    `;
    this.style.transition = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', function () {
    this.style.transform  = '';
    this.style.transition = 'transform 0.4s ease';
  });
});

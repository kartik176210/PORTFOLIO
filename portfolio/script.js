// ===== Year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Custom cursor (desktop only) =====
const cursorDot = document.getElementById('cursorDot');
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  window.addEventListener('mousemove', (e) => {
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
  });
  document.querySelectorAll('a, button, .chip, .project').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorDot.style.width = '26px';
      cursorDot.style.height = '26px';
    });
    el.addEventListener('mouseleave', () => {
      cursorDot.style.width = '10px';
      cursorDot.style.height = '10px';
    });
  });
}

// ===== Scroll progress + nav background =====
const progress = document.getElementById('scrollProgress');
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  progress.style.width = scrolled + '%';
  nav.classList.toggle('scrolled', h.scrollTop > 40);
}, { passive: true });

// ===== Mobile menu =====
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ===== Reveal on scroll =====
const revealEls = document.querySelectorAll('.reveal, .project');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// ===== Skill bars animate when visible =====
const bars = document.querySelectorAll('.bars__fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
bars.forEach(b => barObserver.observe(b));

// ===== Hero title rotating words =====
const rotateItems = document.querySelectorAll('.rotate-item');
let rotateIndex = 0;
if (rotateItems.length) {
  rotateItems[0].classList.add('show');
  setInterval(() => {
    const current = rotateItems[rotateIndex];
    const nextIndex = (rotateIndex + 1) % rotateItems.length;
    const next = rotateItems[nextIndex];
    current.classList.remove('show');
    current.classList.add('hide-up');
    next.classList.add('show');
    setTimeout(() => current.classList.remove('hide-up'), 500);
    rotateIndex = nextIndex;
  }, 2600);
}

// ===== Typing effect in hero editor =====
const typingEl = document.getElementById('typingStatus');
const typingStrings = ['"open to opportunities"', '"building full-stack apps"', '"learning Express + SQL"'];
let tStr = 0, tChar = 0, deleting = false;

function typeLoop() {
  const current = typingStrings[tStr];
  if (!deleting) {
    tChar++;
    typingEl.textContent = current.slice(0, tChar);
    if (tChar === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    tChar--;
    typingEl.textContent = current.slice(0, tChar);
    if (tChar === 0) {
      deleting = false;
      tStr = (tStr + 1) % typingStrings.length;
    }
  }
  setTimeout(typeLoop, deleting ? 35 : 55);
}
if (typingEl) typeLoop();

// ===== Contact form -> Express backend =====
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const note = document.getElementById('formNote');
    const submitButton = form.querySelector('button[type="submit"]');
    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const message = document.getElementById('cMessage').value.trim();
    note.textContent = 'Sending your message...';
    note.classList.remove('is-error', 'is-success');
    submitButton.disabled = true;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Something went wrong.');
      }

      note.textContent = result.message;
      note.classList.add('is-success');
      form.reset();
    } catch (error) {
      note.textContent = `${error.message} You can still email Kartik directly at kartikthakur9462@gmail.com.`;
      note.classList.add('is-error');
    } finally {
      submitButton.disabled = false;
    }
  });
}

// ===== Smooth anchor scroll offset for fixed nav =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    if (this.getAttribute('aria-disabled') === 'true') {
      e.preventDefault();
      return;
    }
    const targetId = this.getAttribute('href');
    if (targetId.length < 2) return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  });
});

/* ==========================================================================
   Dark Purple + Blue Neon Glassmorphism Portfolio — Interactive 3D JS
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Toast Notification Helper
     ------------------------------------------------------------------------ */
  function showToast(message) {
    let toast = document.getElementById('app-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'app-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     2. Sticky Navbar & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const toggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navbar) {
      const onScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 24);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (toggle && navLinks) {
      toggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        toggle.classList.toggle('open', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
      });

      navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          navLinks.classList.remove('open');
          toggle.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          toggle.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. 3D Particle Constellation Background Canvas
     ------------------------------------------------------------------------ */
  function initParticleCanvas() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const fov = 420;
    const particleCount = prefersReducedMotion ? 26 : Math.min(75, Math.floor((width * height) / 18000));

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    if (!prefersReducedMotion) {
      window.addEventListener(
        'mousemove',
        (e) => {
          mouse.targetX = (e.clientX / width - 0.5) * 90;
          mouse.targetY = (e.clientY / height - 0.5) * 90;
        },
        { passive: true }
      );
    }

    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: (Math.random() - 0.5) * width * 1.4,
      y: (Math.random() - 0.5) * height * 1.4,
      z: Math.random() * 600 + 80,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      vz: (Math.random() - 0.5) * 0.65,
      radius: Math.random() * 2 + 1.2,
      color: i % 2 === 0 ? 'rgba(0, 210, 255,' : 'rgba(139, 92, 246,',
    }));

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      const projected = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;

          if (p.z < 60 || p.z > 700) p.vz *= -1;
          if (Math.abs(p.x) > width * 0.85) p.vx *= -1;
          if (Math.abs(p.y) > height * 0.85) p.vy *= -1;
        }

        const scale = fov / (fov + p.z);
        const px = width / 2 + (p.x - mouse.x) * scale;
        const py = height / 2 + (p.y - mouse.y) * scale;
        const alpha = Math.max(0.18, Math.min(0.95, scale * 1.15));

        projected.push({ px, py, scale, alpha, p });

        ctx.beginPath();
        ctx.arc(px, py, Math.max(0.8, p.radius * scale * 1.35), 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${alpha})`;
        ctx.fill();
      }

      // Connect nearby nodes in 2D projection
      const maxDist = 135;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * 0.24 * Math.min(a.alpha, b.alpha);
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.strokeStyle = `rgba(99, 165, 255, ${lineAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion && !document.hidden) {
        requestAnimationFrame(drawFrame);
      }
    }

    drawFrame();

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !prefersReducedMotion) {
        requestAnimationFrame(drawFrame);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Cursor Aura & 3D Tilt Cards
     ------------------------------------------------------------------------ */
  function init3DEffects() {
    if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;

    const aura = document.querySelector('.cursor-aura');
    if (aura) {
      window.addEventListener(
        'mousemove',
        (e) => {
          aura.style.opacity = '1';
          aura.style.left = `${e.clientX}px`;
          aura.style.top = `${e.clientY}px`;
        },
        { passive: true }
      );
      document.addEventListener('mouseleave', () => {
        aura.style.opacity = '0';
      });
    }

    const tiltElements = document.querySelectorAll('[data-tilt]');
    tiltElements.forEach((el) => {
      const strength = Number(el.getAttribute('data-tilt-strength')) || 10;

      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateY = ((x / rect.width) - 0.5) * strength * 2;
        const rotateX = -((y / rect.height) - 0.5) * strength * 2;

        el.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
        el.style.setProperty('--my', `${(y / rect.height) * 100}%`);
        el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Typing Effect for Home Hero Role
     ------------------------------------------------------------------------ */
  function initTypingRole() {
    const target = document.getElementById('typing-role');
    if (!target) return;

    const roles = [
      'Full-Stack Software Developer',
      'Python & Django Backend Engineer',
      'Java & SQL Systems Builder',
      'Interactive Frontend Architect',
    ];

    if (prefersReducedMotion) {
      target.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const current = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        target.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 55);
      } else {
        charIndex--;
        target.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 30);
      }
    }

    tick();
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal & Animated Skill Bars
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('[data-reveal]');
    const bars = document.querySelectorAll('.progress-fill[data-width]');

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add('revealed'));
      bars.forEach((bar) => {
        bar.style.width = bar.getAttribute('data-width') || '0%';
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            const nestedBars = entry.target.querySelectorAll('.progress-fill[data-width]');
            nestedBars.forEach((bar) => {
              bar.style.width = bar.getAttribute('data-width') || '0%';
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));

    // Fallback for standalone bars not inside [data-reveal]
    bars.forEach((bar) => {
      if (!bar.closest('[data-reveal]')) {
        bar.style.width = bar.getAttribute('data-width') || '0%';
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Category Filter Pills (Skills, Projects, Certifications)
     ------------------------------------------------------------------------ */
  function initFilters() {
    const filterBars = document.querySelectorAll('[data-filter-group]');
    filterBars.forEach((bar) => {
      const targetSelector = bar.getAttribute('data-filter-group');
      const items = document.querySelectorAll(targetSelector);
      const buttons = bar.querySelectorAll('.filter-btn');

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const filter = btn.getAttribute('data-filter');
          buttons.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');

          items.forEach((item) => {
            const categories = (item.getAttribute('data-category') || '').split(/\s+/);
            const show = filter === 'all' || categories.includes(filter);
            item.classList.toggle('is-hidden', !show);
          });
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Accessible Glass Modal (Projects & Certifications Details)
     ------------------------------------------------------------------------ */
  function initModal() {
    const overlay = document.getElementById('detail-modal');
    if (!overlay) return;

    const titleEl = overlay.querySelector('[data-modal-title]');
    const badgeEl = overlay.querySelector('[data-modal-badge]');
    const descEl = overlay.querySelector('[data-modal-desc]');
    const listEl = overlay.querySelector('[data-modal-list]');
    const tagsEl = overlay.querySelector('[data-modal-tags]');
    const actionsEl = overlay.querySelector('[data-modal-actions]');
    const closeBtn = overlay.querySelector('.modal-close');

    function closeModal() {
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
    }

    document.querySelectorAll('[data-modal-trigger]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const title = trigger.getAttribute('data-title') || '';
        const badge = trigger.getAttribute('data-badge') || '';
        const desc = trigger.getAttribute('data-desc') || '';
        const points = (trigger.getAttribute('data-points') || '').split('|').filter(Boolean);
        const tags = (trigger.getAttribute('data-tags') || '').split(',').map((t) => t.trim()).filter(Boolean);
        const github = trigger.getAttribute('data-github') || '';
        const demo = trigger.getAttribute('data-demo') || '';

        if (titleEl) titleEl.textContent = title;
        if (badgeEl) badgeEl.textContent = badge;
        if (descEl) descEl.textContent = desc;

        if (listEl) {
          listEl.innerHTML = '';
          points.forEach((pt) => {
            const li = document.createElement('li');
            li.textContent = pt;
            listEl.appendChild(li);
          });
        }

        if (tagsEl) {
          tagsEl.innerHTML = '';
          tags.forEach((tag) => {
            const span = document.createElement('span');
            span.className = 'tech-pill blue';
            span.textContent = tag;
            tagsEl.appendChild(span);
          });
        }

        if (actionsEl) {
          actionsEl.innerHTML = '';
          if (github) {
            const a = document.createElement('a');
            a.href = github;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.className = 'btn btn-glass btn-sm';
            a.textContent = 'View on GitHub';
            actionsEl.appendChild(a);
          }
          if (demo) {
            const a = document.createElement('a');
            a.href = demo;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.className = 'btn btn-neon btn-sm';
            a.textContent = 'Open Live Demo';
            actionsEl.appendChild(a);
          }
        }

        overlay.classList.add('open');
        overlay.setAttribute('aria-hidden', 'false');
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     9. Copy Buttons & Contact Form Validation
     ------------------------------------------------------------------------ */
  function initContactAndCopy() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.getAttribute('data-copy');
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
          showToast(`Copied to clipboard: ${value}`);
        } catch {
          showToast(`Copy value: ${value}`);
        }
      });
    });

    const form = document.getElementById('contact-form');
    if (!form) return;

    const statusBanner = document.getElementById('form-status');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const fields = [
        { id: 'name', msg: 'Please enter your name (at least 2 characters).', test: (v) => v.trim().length >= 2 },
        {
          id: 'email',
          msg: 'Please enter a valid email address.',
          test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
        },
        { id: 'subject', msg: 'Please enter a subject (at least 3 characters).', test: (v) => v.trim().length >= 3 },
        { id: 'message', msg: 'Please write a message (at least 10 characters).', test: (v) => v.trim().length >= 10 },
      ];

      fields.forEach(({ id, msg, test }) => {
        const input = document.getElementById(id);
        const err = document.getElementById(`${id}-error`);
        if (!input || !err) return;
        if (!test(input.value)) {
          err.textContent = msg;
          valid = false;
        } else {
          err.textContent = '';
        }
      });

      if (!valid) {
        showToast('Please fix the highlighted form fields.');
        return;
      }

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      const mailtoHref =
        `mailto:alex.rivera.dev@example.com?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

      if (statusBanner) {
        statusBanner.innerHTML =
          `<div class="glass-card" style="padding:1rem 1.25rem; border-color: rgba(52,211,153,0.5); margin-top:1rem;">` +
          `<strong style="color:#6ee7b7;">Message ready!</strong> ` +
          `<span style="color:var(--text-secondary);">Thank you, ${name.replace(/[<>&"']/g, '')}. ` +
          `Your message has been validated.</span> ` +
          `<a href="${mailtoHref}" class="btn btn-neon btn-sm" style="margin-top:0.75rem;">Send via Email App</a>` +
          `</div>`;
      }

      showToast('Message validated! Ready to send.');
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     10. Print Resume Button
     ------------------------------------------------------------------------ */
  function initResumeActions() {
    const printBtn = document.getElementById('print-resume-btn');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }
  }

  /* ------------------------------------------------------------------------
     Initialize All Modules on DOM Ready
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initParticleCanvas();
    init3DEffects();
    initTypingRole();
    initScrollReveal();
    initFilters();
    initModal();
    initContactAndCopy();
    initResumeActions();
  });
})();

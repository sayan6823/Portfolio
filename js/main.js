/* ==========================================================================
   Main Portfolio Interactions, Scroll-Spy, Skills Filter, Modal & Contact
   ========================================================================== */

(function initPortfolioApp() {
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scroll-progress');
  const cursorGlow = document.getElementById('cursor-glow');
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  // 0. GPU-Composited Cursor Spotlight (RAF-throttled translate3d)
  if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = -500;
    let mouseY = -500;
    let glowScheduled = false;

    window.addEventListener(
      'mousemove',
      (e) => {
        mouseX = e.clientX - 170;
        mouseY = e.clientY - 170;
        if (!glowScheduled) {
          glowScheduled = true;
          requestAnimationFrame(() => {
            glowScheduled = false;
            cursorGlow.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
          });
        }
      },
      { passive: true }
    );
  }

  // 1. Throttled Scroll Progress & Active Section Scroll-Spy (RAF-guarded)
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const allNavLinks = Array.from(document.querySelectorAll('.nav-link[data-section]'));
  let scrollScheduled = false;

  function updateOnScroll() {
    scrollScheduled = false;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollTop > 24);
    }

    let currentSection = 'home';
    for (let i = 0; i < sections.length; i++) {
      if (scrollTop >= sections[i].offsetTop - 140) {
        currentSection = sections[i].id;
      }
    }

    allNavLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === currentSection);
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollScheduled) {
        scrollScheduled = true;
        requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );
  updateOnScroll();

  // 2. Mobile Navigation Drawer
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // 4. Lightweight 3D Tilt on Hero Stage
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
    });
  });

  // 5. Render & Filter Skills
  const skillsGrid = document.getElementById('skills-grid');
  const skillTabs = document.querySelectorAll('.skill-tab[data-skill-filter]');

  if (skillsGrid && window.PORTFOLIO_DATA) {
    skillsGrid.innerHTML = window.PORTFOLIO_DATA.skillGroups
      .map(
        (group) => `
        <article class="glass-card skill-group-card" data-skill-category="${group.category}">
          <div class="skill-group-head">
            <h3>${group.title}</h3>
            <span class="skill-count">${group.items.length}</span>
          </div>
          <div class="skill-pills">
            ${group.items.map((item) => `<span class="skill-pill">${item}</span>`).join('')}
          </div>
        </article>
      `
      )
      .join('');

    skillTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.dataset.skillFilter;
        skillTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });

        skillsGrid.querySelectorAll('.skill-group-card').forEach((card) => {
          const match = filter === 'all' || card.dataset.skillCategory === filter;
          card.classList.toggle('skill-hidden', !match);
        });
      });
    });
  }

  // 6. Project Architecture Modal
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-description');
  const modalPipeline = document.getElementById('modal-pipeline');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTags = document.getElementById('modal-tags');

  function openProjectModal(projectId) {
    const project = window.PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
    if (!project || !modal) return;

    modalCategory.textContent = `${project.category} • ${project.version}`;
    modalTitle.textContent = `${project.title} — ${project.subtitle}`;
    modalDesc.textContent = project.summary;

    modalPipeline.innerHTML = project.pipeline
      .map((s) => `<div class="pipeline-step"><small>${s.step}</small><span>${s.label}</span></div>`)
      .join('');

    modalHighlights.innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join('');
    modalTags.innerHTML = project.tags.map((t) => `<span class="project-tag">${t}</span>`).join('');

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-modal]');
    if (trigger) {
      openProjectModal(trigger.dataset.openModal);
      return;
    }

    const card = e.target.closest('.project-card');
    if (card && !e.target.closest('button, a')) {
      openProjectModal(card.dataset.projectId);
    }
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });

  // 7. Toast Helper & Contact Form Handling
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3600);
  }

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !subject || !message) {
        showToast('Please fill in all fields before sending.');
        return;
      }

      showToast(`Thanks ${name}! Your message has been sent.`);
      contactForm.reset();
    });
  }

  document.querySelectorAll('[data-social-link]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(`${el.dataset.socialLink} profile opening soon.`);
    });
  });
})();

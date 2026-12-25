/* ==========================================================================
   Animated Projects Carousel + Hovering Zoom + Grid Toggle
   ========================================================================== */

(function initProjectsCarousel() {
  const track = document.getElementById('carousel-track');
  const dotsContainer = document.getElementById('carousel-dots');
  const counterEl = document.getElementById('carousel-counter');
  const progressFill = document.getElementById('autoplay-progress-fill');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const autoplayToggle = document.getElementById('carousel-autoplay-toggle');
  const iconPause = document.getElementById('icon-pause');
  const iconPlay = document.getElementById('icon-play');
  const wrapper = document.getElementById('carousel-wrapper');

  const carouselContainer = document.getElementById('carousel-container');
  const carouselControls = document.getElementById('carousel-controls');
  const gridView = document.getElementById('projects-grid-view');
  const viewCarouselBtn = document.getElementById('view-carousel-btn');
  const viewGridBtn = document.getElementById('view-grid-btn');

  if (!track || !window.PORTFOLIO_DATA) return;

  const projects = window.PORTFOLIO_DATA.projects;
  let currentIndex = 0;
  let isPlaying = true;
  let isHovered = false;
  let isCarouselInView = false;
  let progress = 0;
  const AUTOPLAY_DURATION = 4600;
  let lastTick = performance.now();

  function createProjectCardMarkup(project) {
    const tagsHtml = project.tags
      .map((tag) => `<span class="project-tag">${tag}</span>`)
      .join('');

    return `
      <article class="project-card" data-project-id="${project.id}">
        <div class="project-media">
          <div class="project-visual-zoom">
            ${project.artworkSvg}
          </div>
          <div class="project-media-overlay">
            <span class="project-category-badge">${project.category}</span>
            <span class="project-zoom-hint">Hover Zoom &bull; View Details</span>
          </div>
        </div>
        <div class="project-body">
          <div class="project-title-row">
            <div>
              <h3 class="project-title">${project.title}</h3>
              <p style="font-size: 0.85rem; color: var(--rose-deep); font-weight: 600;">${project.subtitle}</p>
            </div>
            <span class="project-version">${project.version}</span>
          </div>
          <p class="project-summary">${project.summary}</p>
          <div class="project-tags">${tagsHtml}</div>
          <div class="project-footer">
            <span class="project-metric-pill">&#9679; ${project.metric}</span>
            <button type="button" class="project-inspect-btn" data-open-modal="${project.id}">
              <span>Inspect Architecture</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderProjects() {
    track.innerHTML = projects
      .map((project) => `<div class="project-slide">${createProjectCardMarkup(project)}</div>`)
      .join('');

    gridView.innerHTML = projects
      .map((project) => createProjectCardMarkup(project))
      .join('');

    renderDots();
    updateCarouselPosition();
  }

  function getSlidesPerView() {
    return window.innerWidth <= 900 ? 1 : 2;
  }

  function getMaxIndex() {
    return Math.max(0, projects.length - getSlidesPerView());
  }

  function renderDots() {
    const totalPositions = getMaxIndex() + 1;
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalPositions; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `carousel-dot ${i === currentIndex ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Go to project slide ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateCarouselPosition() {
    const maxIdx = getMaxIndex();
    if (currentIndex > maxIdx) currentIndex = maxIdx;

    const firstSlide = track.querySelector('.project-slide');
    if (!firstSlide) return;

    const gap = 26;
    const slideWidth = firstSlide.getBoundingClientRect().width;
    const offset = currentIndex * (slideWidth + gap);
    track.style.transform = `translate3d(-${offset}px, 0, 0)`;

    const dots = dotsContainer.querySelectorAll('.carousel-dot');
    dots.forEach((dot, idx) => dot.classList.toggle('active', idx === currentIndex));

    const displayNum = String(currentIndex + 1).padStart(2, '0');
    const totalNum = String(maxIdx + 1).padStart(2, '0');
    counterEl.textContent = `${displayNum} / ${totalNum}`;
  }

  function goToSlide(index) {
    const maxIdx = getMaxIndex();
    if (index < 0) {
      currentIndex = maxIdx;
    } else if (index > maxIdx) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }
    progress = 0;
    updateCarouselPosition();
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  // Smooth GPU scaleX progress bar; only ticks when carousel is visible
  function animateAutoplay(now) {
    const dt = now - lastTick;
    lastTick = now;

    if (isPlaying && !isHovered && isCarouselInView && !carouselContainer.classList.contains('hidden')) {
      progress += dt;
      const ratio = Math.min(1, progress / AUTOPLAY_DURATION);
      progressFill.style.transform = `scaleX(${ratio})`;

      if (progress >= AUTOPLAY_DURATION) {
        nextSlide();
      }
    }

    requestAnimationFrame(animateAutoplay);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      isCarouselInView = entries[0].isIntersecting;
      lastTick = performance.now();
    }, { threshold: 0.1 });
    observer.observe(carouselContainer);
  } else {
    isCarouselInView = true;
  }

  prevBtn.addEventListener('click', prevSlide);
  nextBtn.addEventListener('click', nextSlide);

  autoplayToggle.addEventListener('click', () => {
    isPlaying = !isPlaying;
    iconPause.classList.toggle('hidden', !isPlaying);
    iconPlay.classList.toggle('hidden', isPlaying);
    if (!isPlaying) {
      progressFill.style.transform = 'scaleX(0)';
    }
  });

  wrapper.addEventListener('mouseenter', () => { isHovered = true; });
  wrapper.addEventListener('mouseleave', () => { isHovered = false; });

  let touchStartX = 0;
  wrapper.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  wrapper.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
  }, { passive: true });

  viewCarouselBtn.addEventListener('click', () => {
    viewCarouselBtn.classList.add('active');
    viewGridBtn.classList.remove('active');
    carouselContainer.classList.remove('hidden');
    carouselControls.classList.remove('hidden');
    gridView.classList.add('hidden');
    updateCarouselPosition();
  });

  viewGridBtn.addEventListener('click', () => {
    viewGridBtn.classList.add('active');
    viewCarouselBtn.classList.remove('active');
    carouselContainer.classList.add('hidden');
    carouselControls.classList.add('hidden');
    gridView.classList.remove('hidden');
  });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      renderDots();
      updateCarouselPosition();
    }, 120);
  });

  renderProjects();
  requestAnimationFrame(animateAutoplay);
})();

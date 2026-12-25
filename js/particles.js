/* ==========================================================================
   Refined Interactive Constellation Mesh (Hero Background)
   Soft Dusty Rose (#CB7087 / #A8586E) — Interactive yet non-intrusive
   ========================================================================== */

(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let particles = [];
  let ripples = [];
  let animationFrameId = null;
  let isVisible = true;

  const mouse = { x: null, y: null, radius: 175 };

  function createParticle(x, y) {
    return {
      x: x !== undefined ? x : Math.random() * width,
      y: y !== undefined ? y : Math.random() * height,
      vx: (Math.random() - 0.5) * 0.72,
      vy: (Math.random() - 0.5) * 0.72,
      r: Math.random() * 1.2 + 1.5
    };
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = Math.max(rect.width, window.innerWidth);
    height = Math.max(rect.height, 560);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(58, Math.max(28, Math.floor((width * height) / 17500)));
    particles = Array.from({ length: count }, () => createParticle());
  }

  function draw() {
    if (!isVisible && !prefersReducedMotion) {
      animationFrameId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    const maxDist = 148;
    const maxDistSq = maxDist * maxDist;
    const mouseRadiusSq = mouse.radius * mouse.radius;

    // Soft interactive click ripples
    for (let k = ripples.length - 1; k >= 0; k--) {
      const rp = ripples[k];
      rp.radius += 2.8;
      rp.alpha -= 0.018;
      if (rp.alpha <= 0) {
        ripples.splice(k, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(203, 112, 135, ${rp.alpha})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      if (!prefersReducedMotion) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) {
          p.x = 0;
          p.vx *= -1;
        } else if (p.x > width) {
          p.x = width;
          p.vx *= -1;
        }

        if (p.y < 0) {
          p.y = 0;
          p.vy *= -1;
        } else if (p.y > height) {
          p.y = height;
          p.vy *= -1;
        }
      }

      // Soft dusty-rose node (high enough contrast to notice, gentle behind text)
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(184, 90, 114, 0.44)';
      ctx.fill();

      // Particle-to-particle delicate links
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < maxDistSq) {
          const ratio = 1 - Math.sqrt(distSq) / maxDist;
          const alpha = ratio * 0.28;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(203, 112, 135, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Interactive pointer constellation links + smooth cursor repulsion
      if (mouse.x !== null && mouse.y !== null) {
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mdistSq = mdx * mdx + mdy * mdy;

        if (mdistSq < mouseRadiusSq) {
          const mdist = Math.sqrt(mdistSq) || 1;
          const ratio = 1 - mdist / mouse.radius;
          const alpha = ratio * 0.46;

          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(168, 88, 110, ${alpha})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();

          if (!prefersReducedMotion && mdist < 85) {
            p.x += (mdx / mdist) * 1.25;
            p.y += (mdy / mdist) * 1.25;
          }
        }
      }
    }

    // Subtle cursor anchor & ring
    if (mouse.x !== null && mouse.y !== null) {
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(168, 88, 110, 0.5)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 11, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(203, 112, 135, 0.32)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }

    if (!prefersReducedMotion) {
      animationFrameId = requestAnimationFrame(draw);
    }
  }

  window.addEventListener(
    'mousemove',
    (e) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      } else {
        mouse.x = null;
        mouse.y = null;
      }
    },
    { passive: true }
  );

  window.addEventListener('click', (e) => {
    if (e.target.closest('a, button, input, textarea, select')) return;
    const rect = canvas.getBoundingClientRect();
    if (
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom
    ) {
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      ripples.push({ x: cx, y: cy, radius: 6, alpha: 0.4 });
    }
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !prefersReducedMotion && !animationFrameId) {
          animationFrameId = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas.parentElement);
  }

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });
  window.addEventListener('load', resize);

  resize();
  draw();
})();

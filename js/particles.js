/* ==========================================================================
   Prominent & Interactive Constellation Mesh (Hero Background)
   Deep Plum-Berry (#5C2234 / #6B243A) & Rose (#CB7087) on #FFF1E4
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

  const mouse = { x: null, y: null, radius: 210 };

  function createParticle(x, y) {
    return {
      x: x !== undefined ? x : Math.random() * width,
      y: y !== undefined ? y : Math.random() * height,
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.9,
      r: Math.random() * 2 + 2.3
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

    const count = Math.min(78, Math.max(36, Math.floor((width * height) / 13500)));
    particles = Array.from({ length: count }, () => createParticle());
  }

  function draw() {
    if (!isVisible && !prefersReducedMotion) {
      animationFrameId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    const maxDist = 170;
    const maxDistSq = maxDist * maxDist;
    const mouseRadiusSq = mouse.radius * mouse.radius;

    // Draw interactive click ripples
    for (let k = ripples.length - 1; k >= 0; k--) {
      const rp = ripples[k];
      rp.radius += 3.2;
      rp.alpha -= 0.025;
      if (rp.alpha <= 0) {
        ripples.splice(k, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(142, 63, 84, ${rp.alpha})`;
      ctx.lineWidth = 2;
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

      // Crisp high-contrast node + halo
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(107, 36, 58, 0.9)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r + 3, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(203, 112, 135, 0.45)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Particle-to-particle links
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < maxDistSq) {
          const ratio = 1 - Math.sqrt(distSq) / maxDist;
          const alpha = ratio * 0.62;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(122, 46, 70, ${alpha})`;
          ctx.lineWidth = 1.45;
          ctx.stroke();
        }
      }

      // Prominent mouse web lines + dynamic cursor repulsion
      if (mouse.x !== null && mouse.y !== null) {
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mdistSq = mdx * mdx + mdy * mdy;

        if (mdistSq < mouseRadiusSq) {
          const mdist = Math.sqrt(mdistSq) || 1;
          const ratio = 1 - mdist / mouse.radius;
          const alpha = ratio * 0.92;

          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(92, 34, 52, ${alpha})`;
          ctx.lineWidth = 1.9;
          ctx.stroke();

          if (!prefersReducedMotion && mdist < 90) {
            p.x += (mdx / mdist) * 1.45;
            p.y += (mdy / mdist) * 1.45;
          }
        }
      }
    }

    // Cursor anchor & outer ring
    if (mouse.x !== null && mouse.y !== null) {
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 4.8, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(92, 34, 52, 0.92)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 15, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(203, 112, 135, 0.6)';
      ctx.lineWidth = 1.6;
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
      ripples.push({ x: cx, y: cy, radius: 6, alpha: 0.75 });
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

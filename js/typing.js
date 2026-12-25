/* ==========================================================================
   Dynamic Typing Animation ("And I'm a <Role>|")
   ========================================================================== */

(function initTypingAnimation() {
  const target = document.getElementById('typed-role');
  if (!target || !window.PORTFOLIO_DATA) return;

  const roles = window.PORTFOLIO_DATA.typingRoles;
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    target.textContent = roles[0];
    return;
  }

  function tick() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      charIndex++;
      target.textContent = currentRole.slice(0, charIndex);

      if (charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(tick, 1750);
        return;
      }

      const typeSpeed = 58 + Math.random() * 42;
      setTimeout(tick, typeSpeed);
    } else {
      charIndex--;
      target.textContent = currentRole.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tick, 320);
        return;
      }

      setTimeout(tick, 34);
    }
  }

  // Start immediately so hero feels alive on load
  tick();
})();

(() => {
  const menuButton = document.querySelector('.menu-button');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      mobileMenu.hidden = isOpen;
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuButton.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      });
    });
  }

  const carousels = [...document.querySelectorAll('[data-carousel]')];

  carousels.forEach(track => {
    const name = track.dataset.carousel;
    const cards = [...track.children];
    const dotsWrap = document.querySelector(`[data-carousel-dots="${name}"]`);
    const prev = document.querySelector(`[data-carousel-prev="${name}"]`);
    const next = document.querySelector(`[data-carousel-next="${name}"]`);

    if (!cards.length) return;

    const getStep = () => {
      const first = cards[0].getBoundingClientRect();
      const second = cards[1]?.getBoundingClientRect();
      if (!second) return first.width;
      return Math.max(1, second.left - first.left);
    };

    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      cards.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Перейти к слайду ${index + 1}`);
        dot.addEventListener('click', () => {
          track.scrollTo({ left: getStep() * index, behavior: 'smooth' });
        });
        dotsWrap.appendChild(dot);
      });
    }

    const updateDots = () => {
      if (!dotsWrap) return;
      const index = Math.round(track.scrollLeft / getStep());
      [...dotsWrap.children].forEach((dot, i) => {
        dot.classList.toggle('active', i === Math.max(0, Math.min(index, cards.length - 1)));
      });
    };

    prev?.addEventListener('click', () => {
      track.scrollBy({ left: -getStep(), behavior: 'smooth' });
    });
    next?.addEventListener('click', () => {
      track.scrollBy({ left: getStep(), behavior: 'smooth' });
    });

    track.addEventListener('scroll', () => requestAnimationFrame(updateDots), { passive: true });
    window.addEventListener('resize', updateDots, { passive: true });
    updateDots();
  });
})();

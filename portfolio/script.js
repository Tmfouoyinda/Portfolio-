
(() => {
  'use strict';

  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav-links');

  // Dans home.html les liens sont des <a> à l’intérieur de .nav-links
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));

  // Hamburger (si jamais présent dans une autre version)
  if (burger && nav) {
    const setExpanded = (expanded) => {
      burger.setAttribute('aria-expanded', String(expanded));
    };

    burger.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      burger.classList.toggle('toggle', isOpen);
      setExpanded(isOpen);
    });

    // Support clavier (Entrée / Espace)
    burger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        burger.click();
      }
    });

    // Fermer le menu au clic sur un lien
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        burger.classList.remove('toggle');
        setExpanded(false);
      });
    });
  }

  // Smooth scroll uniquement pour les ancres internes existantes
  navLinks.forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('#')) return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // Rendre la navigation cohérente tout de suite
      navLinks.forEach((l) => l.classList.remove('active'));
      anchor.classList.add('active');
    });
  });

  // Scroll spy (IntersectionObserver) -> active link
  const sections = Array.from(document.querySelectorAll('section[id]'));
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0];

        if (!visible) return;
        const id = visible.target.getAttribute('id');
        if (!id) return;

        navLinks.forEach((l) => {
          const isActive = l.getAttribute('href') === `#${id}`;
          l.classList.toggle('active', isActive);
        });
      },
      {
        root: null,
        // un peu au-dessus du viewport pour coller au scroll-margin-top
        rootMargin: '-80px 0px -60% 0px',
        threshold: [0.05, 0.1, 0.2, 0.35],
      }
    );

    sections.forEach((s) => observer.observe(s));
  } else {
    // Fallback si IntersectionObserver indisponible
    window.addEventListener('scroll', () => {
      const current = sections
        .filter((s) => s.offsetTop <= window.scrollY + 100)
        .sort((a, b) => b.offsetTop - a.offsetTop)[0];

      const id = current?.getAttribute('id');
      if (!id) return;

      navLinks.forEach((l) => {
        const isActive = l.getAttribute('href') === `#${id}`;
        l.classList.toggle('active', isActive);
      });
    });
  }
})();



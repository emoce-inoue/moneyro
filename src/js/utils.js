(() => {
  const viewport = document.querySelector('meta[name="viewport"]');
  const switchViewport = () => {
    const value = window.outerWidth > 360 ? 'width=device-width,initial-scale=1' : 'width=360';
    if (viewport.getAttribute('content') !== value) {
      viewport.setAttribute('content', value);
    }
  };
  window.addEventListener('resize', switchViewport);
  switchViewport();
})();

document.addEventListener('DOMContentLoaded', () => {
  const observerCallback = (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-inview');
      }
    });
  };
  const defaultObserverOptions = {
    threshold: 0.1,
  };
  const defaultObserver = new IntersectionObserver(observerCallback, defaultObserverOptions);
  const targetElements = document.querySelectorAll('.js-fade, .js-fadeup, .js-fadein');
  targetElements.forEach((target) => {
    defaultObserver.observe(target);
  });


  const links = document.querySelectorAll('.js-scroll-link');

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      const isSamePage = link.origin === location.origin && link.pathname === location.pathname && link.search === location.search;

      if (!isSamePage) {
        return;
      }

      const targetId = link.hash.substring(1);

      if (targetId === '') {
        if (!link.getAttribute('href').includes('#')) {
          return;
        }

        event.preventDefault();

        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        });
        return;
      }

      const targetElement = document.getElementById(targetId);

      if (!targetElement) {
        return;
      }

      event.preventDefault();

      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  });
});

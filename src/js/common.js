const mediaQuerySP = window.matchMedia('(max-width: 767px)');
const isSP = mediaQuerySP.matches;

const triggerMenu = () => {
  const openButton = document.querySelector('.l-header__open-button');
  const closeButton = document.querySelector('.l-header__close-button');
  const dialog = document.querySelector('.l-menu');
  const dialogInner = document.querySelector('.l-menu__content');

  if (!openButton || !closeButton || !dialog || !dialogInner) {
    return;
  }

  const openDialog = () => {
    if (!isSP || dialog.open) {
      return;
    }

    dialog.show();
    dialog.classList.add('l-menu--open');
    openButton.setAttribute('aria-expanded', 'true');
  };

  const closeDialog = () => {
    if (!dialog.open) {
      return;
    }

    dialog.classList.remove('l-menu--open');
    dialog.close();

    openButton.setAttribute('aria-expanded', 'false');
    openButton.focus();
  };

  const handleOutsideClick = (e) => {
    if (!dialog.open) {
      return;
    }

    if (e.target instanceof Element) {
      if (!dialogInner.contains(e.target)) {
        closeDialog();
      }
    }
  };

  const handleEscapeKey = (e) => {
    if (e.key === 'Escape' && dialog.open) {
      e.preventDefault();
      closeDialog();
    }
  };

  const handleResize = () => {
    if (!isSP && dialog.open) {
      dialog.close();
      dialog.classList.remove('l-menu--open');
      openButton.setAttribute('aria-expanded', 'false');
    }
  };

  dialog.addEventListener('click', handleOutsideClick);
  document.addEventListener('keydown', handleEscapeKey);

  openButton.addEventListener('click', openDialog);
  closeButton.addEventListener('click', closeDialog);

  dialog.querySelectorAll('a[href*="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      const isSamePage = link.origin === location.origin && link.pathname === location.pathname && link.search === location.search && link.hash !== '';

      if (isSamePage) {
        closeDialog();
      }
    });
  });

  mediaQuerySP.addEventListener('change', handleResize);
};

const triggerCta = () => {
  if (isSP) {
    const cta = document.querySelector('.p-top__cta');
    const hero = document.querySelector('.p-top__hero');
    const footer = document.querySelector('.l-footer');

    if (!cta || !hero || !footer) {
      return;
    }

    let isHeroVisible = false;
    let isFooterVisible = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === hero) {
            isHeroVisible = entry.isIntersecting;
          }

          if (entry.target === footer) {
            isFooterVisible = entry.isIntersecting;
          }
        });

        cta.classList.toggle('p-top__cta--active', !isHeroVisible && !isFooterVisible);
      },
      {
        threshold: 0,
      },
    );

    observer.observe(hero);
    observer.observe(footer);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  triggerMenu();
  triggerCta();
});

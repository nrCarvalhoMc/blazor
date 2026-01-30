const accordions = document.querySelectorAll('.accordion');

accordions.forEach((accordion) => {
  const header = accordion.querySelector('.accordion__header');
  const content = accordion.querySelector('.accordion__content');

  if (!header || !content) {
    return;
  }

  header.addEventListener('click', () => {
    if (header.disabled) {
      return;
    }

    const isOpen = accordion.classList.toggle('accordion--open');
    header.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    content.hidden = !isOpen;
  });
});

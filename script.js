const body = document.body;
const pageContent = document.querySelector('#page-content');
const cartButton = document.querySelector('.cart-btn');
const addButtons = document.querySelectorAll('.add-btn');
const newsletterForm = document.querySelector('.newsletter-form');
const formMessage = document.querySelector('.form-msg');
const zoomSections = document.querySelectorAll('.zoom-section');
const revealItems = document.querySelectorAll('.product, .categories .card, blockquote.card');
const interactiveButtons = document.querySelectorAll('.btn, .add-btn, .cart-btn');
const navLinks = document.querySelectorAll('nav a, .hero-actions a');

let cartCount = 0;

window.addEventListener('load', () => {
  body.classList.remove('is-loading');
});

const animateCart = () => {
  cartButton.classList.remove('bump');
  requestAnimationFrame(() => {
    cartButton.classList.add('bump');
  });
};

addButtons.forEach((button) => {
  button.addEventListener('click', () => {
    cartCount += 1;
    const name = button.dataset.name || 'item';
    cartButton.textContent = `Cart (${cartCount})`;
    cartButton.setAttribute('aria-label', `${cartCount} items in cart`);
    formMessage.textContent = `Added ${name} to cart!`;
    animateCart();
  });
});

newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = new FormData(newsletterForm).get('email');
  formMessage.textContent = `You're in, ${email}! We'll ping you before the next drop.`;
  newsletterForm.reset();
});

const sectionObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.2,
    rootMargin: '0px 0px -40px 0px',
  }
);

zoomSections.forEach((section) => {
  sectionObserver.observe(section);
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const delay = entry.target.dataset.revealDelay;
      if (delay) {
        entry.target.style.transitionDelay = `${delay}ms`;
      }
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item, index) => {
  item.classList.add('reveal-item');
  item.dataset.revealDelay = String((index % 4) * 60);
  revealObserver.observe(item);
});

interactiveButtons.forEach((button) => {
  button.classList.add('ripple-host');
  button.addEventListener('click', (event) => {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const rect = button.getBoundingClientRect();
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    button.append(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    pageContent.classList.add('route-transition');
    window.setTimeout(() => {
      pageContent.classList.remove('route-transition');
    }, 240);
  });
});

// GSAP and ScrollTrigger initialization
gsap.registerPlugin(ScrollTrigger);

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Scroll Animations
document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.animate');

  animatedElements.forEach((el) => {
    let x = 0;
    let y = 0;

    if (el.classList.contains('animate-up')) y = 50;
    if (el.classList.contains('animate-right')) x = -50;
    if (el.classList.contains('animate-left')) x = 50;

    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      duration: 1.2,
      opacity: 0,
      y: y,
      x: x,
      ease: 'power3.out'
    });
  });

  // Hero Animations (Certificate)
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from('.cert-title-top', { duration: 1.2, y: 30, opacity: 0 })
    .from('.cert-title-main', { duration: 1.5, y: 40, opacity: 0 }, '-=0.8')
    .from('.cert-body p', { duration: 1, y: 20, opacity: 0, stagger: 0.2 }, '-=1')
    .from('.hero-btns', { duration: 1, y: 20, opacity: 0 }, '-=0.5');

  // Plan Cards Stagger
  gsap.from('.plan-card', {
    scrollTrigger: {
      trigger: '.plans-grid',
      start: 'top 85%',
    },
    duration: 1,
    y: 50,
    opacity: 0,
    stagger: 0.2,
    ease: 'power3.out'
  });
});

// Smooth Scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetElement = document.querySelector(this.getAttribute('href'));
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Contact Form submission (Mock)
document.querySelector('form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('شکریہ! آپ کا پیغام کامیابی کے ساتھ موصول ہو گیا ہے۔ ہم جلد ہی آپ سے رابطہ کریں گے۔');
});

const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const iconHamburger = document.getElementById('icon-hamburger');
const iconClose = document.getElementById('icon-close');

if (menuBtn && mobileMenu && iconHamburger && iconClose) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('translate-x-full');
    iconHamburger.classList.toggle('hidden');
    iconClose.classList.toggle('hidden');
    
    // Prevent scrolling when menu is open
    if (!mobileMenu.classList.contains('translate-x-full')) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
  });
}

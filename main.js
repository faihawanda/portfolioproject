// memanggil icon dan navbar

let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

// typed js
const typed = new Typed('.multiple-text', {
      strings: ['Aspiring Software Engineer', 'App Development Enthusiast', 'Curious Explorer'],
      typeSpeed: 100,
      backSpeed: 100,
      backDelay: 100,
      loop: true
    });
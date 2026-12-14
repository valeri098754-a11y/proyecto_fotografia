//sidebar
const btnMenu = document.getElementById('btn-menu');
const navLinks = document.getElementById('nav-links');
const enlaces = document.querySelectorAll('.nav__links a');
//click y mover el menu
btnMenu.addEventListener('click', () => {
  navLinks.classList.toggle('activo');
});
//cerrae el menu automaticamente
enlaces.forEach((enlace) => {
  enlace.addEventListener('click', () => {
    navLinks.classList.remove('activo');
  });
});


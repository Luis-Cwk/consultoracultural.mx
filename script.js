function initNav() {
  const links = document.querySelectorAll('nav a');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === current);
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(form);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const subject = encodeURIComponent('Contacto de ' + name);
    const body = encodeURIComponent(
      'Nombre: ' + name + '\nEmail: ' + email + '\n\nMensaje:\n' + message
    );
    window.location.href = 'mailto:conny.guarneros@gmail.com?subject=' + subject + '&body=' + body;
    const success = document.getElementById('form-success');
    if (success) success.style.display = 'block';
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', function() {
  initNav();
  initContactForm();
});
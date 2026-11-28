const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-header nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add('visible'));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const projectForm = document.getElementById('project-form');
if (projectForm) {
  projectForm.addEventListener('submit', async event => {
    event.preventDefault();
    const data = new FormData(projectForm);
    const brief = `THEANTCOMPANY — PROJECT BRIEF\n\nName: ${data.get('name')}\nCompany: ${data.get('company') || 'Not specified'}\nService: ${data.get('service')}\n\nProject details:\n${data.get('details')}`;
    const note = document.getElementById('form-note');

    try {
      await navigator.clipboard.writeText(brief);
      if (note) note.textContent = 'Project brief copied. Email it to info@theantcompany.co.in to start the conversation.';
    } catch {
      if (note) note.textContent = 'Copy your project details and email them to info@theantcompany.co.in.';
    }
  });
}


const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});


const tabs = document.querySelectorAll('.tab');
const portfolioCards = document.querySelectorAll('.portfolio-card');

function filterPortfolio(filter) {
  portfolioCards.forEach(card => {
    const type = card.dataset.type;
    card.style.display = filter === 'all' || type === filter ? 'block' : 'none';
  });
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    filterPortfolio(tab.dataset.filter);
  });
});


filterPortfolio('all');


const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.style.background = 'rgba(8, 9, 20, 0.78)';
    navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.35)';
  } else {
    navbar.style.background = 'rgba(8, 9, 20, 0.55)';
    navbar.style.boxShadow = 'none';
  }
});


const certLinks = document.querySelectorAll('.cert-link');
const certModal = document.getElementById('cert-modal');
const certImg = document.getElementById('cert-img');
const certTitle = document.getElementById('cert-title');
const certClose = document.getElementById('cert-close');

function openCert(src, title) {
  certImg.src = src;
  certTitle.textContent = title;
  certModal.style.display = 'flex';
}

certLinks.forEach(link => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    openCert(link.dataset.img, link.textContent.trim());
  });
});

const achievementCards = document.querySelectorAll('.achievement-card[data-cert]');
achievementCards.forEach(card => {
  card.addEventListener('click', () => {
    const targetId = card.dataset.cert;
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const certLink = target.querySelector('.cert-link');
      if (certLink) {
        openCert(certLink.dataset.img, certLink.textContent.trim());
      }
    }
  });
});

certClose.addEventListener('click', () => {
  certModal.style.display = 'none';
});

window.addEventListener('click', (event) => {
  if (event.target === certModal) {
    certModal.style.display = 'none';
  }
});
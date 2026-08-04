document.getElementById('year').textContent = new Date().getFullYear();

const toggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
toggle.addEventListener('click', () => mobileNav.classList.toggle('is-open'));
mobileNav.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => mobileNav.classList.remove('is-open'))
);

const modal = document.getElementById('project-modal');
const modalTags = modal.querySelector('.modal-tags');
const modalTitle = modal.querySelector('.modal-title');
const modalDesc = modal.querySelector('.modal-desc');
const modalGallery = modal.querySelector('.modal-gallery');

function openProjectModal(card) {
  const tags = card.querySelector('.tags').innerHTML;
  const title = card.querySelector('h3').textContent;
  const desc = card.querySelector('.project-info p').textContent;
  const detail = card.querySelector('.project-detail');

  modalTags.innerHTML = tags;
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  modalGallery.innerHTML = detail ? detail.innerHTML : '';

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.style.display = show ? '' : 'none';
    });
  });
});

document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => openProjectModal(card));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProjectModal(card); }
  });
});

modal.querySelector('.modal-close').addEventListener('click', closeProjectModal);
modal.addEventListener('click', e => { if (e.target === modal) closeProjectModal(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.classList.contains('is-open')) closeProjectModal();
});

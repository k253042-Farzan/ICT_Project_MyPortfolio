document.addEventListener('DOMContentLoaded', ()=>{

  document.getElementById('year').textContent = new Date().getFullYear();

  const bars = document.querySelectorAll('.bar');
  bars.forEach(b=>{
    const val = b.getAttribute('data-value') || 0;
    const fill = b.querySelector('.bar-fill');
    setTimeout(()=> fill.style.width = val+'%', 300);
  });

  const certCards = document.querySelectorAll('.cert-card');
  const modal = document.getElementById('certModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalPreview = document.getElementById('modalPreview');
  const modalOpenBtn = document.getElementById('modalOpenBtn');
  const modalClose = document.querySelector('.modal-close');

  certCards.forEach(card => {
    const btn = card.querySelector('.view-cert');
    btn.addEventListener('click', () => {
      const title = card.dataset.title || 'Certificate';
      const link = card.dataset.link || '#';
      const img = card.querySelector('img')?.src || null;

      modalTitle.textContent = title;
      modalOpenBtn.href = link;

      modalPreview.innerHTML = '';
      if(img){
        const imgEl = document.createElement('img');
        imgEl.src = img;
        imgEl.alt = title;
        modalPreview.appendChild(imgEl);
      } else {
        const p = document.createElement('p');
        p.style.color = 'var(--muted)';
        p.style.padding = '18px';
        p.textContent = 'Preview not available. Click Open in Drive.';
        modalPreview.appendChild(p);
      }

      modal.classList.remove('hidden');
    });
  });

  modalClose.addEventListener('click', ()=> modal.classList.add('hidden'));
  modal.addEventListener('click', (e)=> { if(e.target === modal) modal.classList.add('hidden'); });

  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', e=>{
    e.preventDefault();
    status.textContent = 'Message sent (front-end only).';
    form.reset();
    setTimeout(()=> status.textContent = '', 3000);
  });

 const toggle = document.querySelector('.theme-toggle');
toggle.addEventListener('click', ()=>{
  document.body.classList.toggle('light-mode');
  if(document.body.classList.contains('light-mode')){
    toggle.textContent = '🌙'; // Moon icon when light
  } else {
    toggle.textContent = '🌓'; // Sun icon when dark
  }
});


});

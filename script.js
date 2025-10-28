// JS extraído do HTML original

// Preenche o ano do rodapé
document.addEventListener('DOMContentLoaded', function(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Timeline interatividade
  const events = document.querySelectorAll('.event');
  events.forEach(ev => {
    ev.addEventListener('click', () => {
      events.forEach(e=>e.classList.remove('active'));
      ev.classList.add('active');
      const idx = ev.getAttribute('data-index');
      console.log('Selecionado evento', idx);
    });
  });

  // Video modal
  const modal = document.getElementById('modal');
  const videoFrame = document.getElementById('videoFrame');
  const closeModal = document.getElementById('closeModal');

  document.querySelectorAll('.video-thumb').forEach(thumb=>{
    thumb.addEventListener('click', e=>{
      e.preventDefault();
      const url = thumb.getAttribute('data-video');
      let embed = url;
      if(url.includes('watch')){
        const id = url.split('v=')[1];
        embed = 'https://www.youtube.com/embed/' + id + '?autoplay=1';
      }
      if(videoFrame) videoFrame.src = embed;
      if(modal) modal.style.display = 'flex';
    });
  });

  if(closeModal){
    closeModal.addEventListener('click', ()=>{
      modal.style.display = 'none';
      videoFrame.src = '';
    });
  }

  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape' && modal){
      modal.style.display = 'none';
      videoFrame.src = '';
    }
  });
});

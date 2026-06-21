const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, {threshold:0.15});
  reveals.forEach(el=>io.observe(el));

  const video = document.getElementById('reelVideo');
  const playBtn = document.getElementById('reelPlayBtn');
  const icon = document.getElementById('reelIcon');

  const pauseIconPath = '<rect x="4" y="4" width="4" height="12" fill="#1A1A1A"/><rect x="12" y="4" width="4" height="12" fill="#1A1A1A"/>';
  const playIconPath = '<path d="M6 4L16 10L6 16V4Z" fill="#1A1A1A"/>';

  playBtn.addEventListener('click', ()=>{
    if(video.paused){
      video.play();
      icon.innerHTML = pauseIconPath;
      playBtn.setAttribute('aria-label','Призупинити відео');
    } else {
      video.pause();
      icon.innerHTML = playIconPath;
      playBtn.setAttribute('aria-label','Відтворити відео');
    }
  });

const btn = document.getElementById('playMusic');
const audio = document.getElementById('bgm');
btn.addEventListener('click', () => {
audio.play();
btn.style.display = 'none';
});
  
function createHeart(){
    const heart=document.createElement('div');
    heart.classList.add('heart');
    heart.style.left=Math.random()*100+'%';
    heart.style.bottom='-20px';
    heart.style.animationDuration=(3+Math.random()*3)+'s';
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),5000);
  }
  setInterval(createHeart,400);

  // Reveal sections on scroll
  const sections=document.querySelectorAll('.section, .final-message');
  window.addEventListener('scroll',()=>{
    const trigger=window.innerHeight*0.85;
    sections.forEach(sec=>{
      const top=sec.getBoundingClientRect().top;
      if(top<trigger) sec.classList.add('show');
    });
  });
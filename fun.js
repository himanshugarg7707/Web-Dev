// script.js
// Simple horizontal scroll for multiple Netflix-style rows

const buttons = document.querySelectorAll('.scroll-btn');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');
    const direction = btn.getAttribute('data-direction');
    const row = document.getElementById(targetId);
    const scrollAmount = 250; // pixels per click

    if(row){
      if(direction === 'left'){
        row.scrollBy({left: -scrollAmount, behavior: 'smooth'});
      } else {
        row.scrollBy({left: scrollAmount, behavior: 'smooth'});
      }
    }
  });
});

// Simple countdown to a target date from data-date attribute
(function(){
  function two(n){ return String(n).padStart(2,'0'); }

  function startCountdown(el){
    const dateStr = el.getAttribute('data-date');
    if(!dateStr) return;
    const target = new Date(dateStr);

    function tick(){
      const now = new Date();
      const ms = target - now;
      if(ms <= 0){
        el.textContent = 'Event is live!';
        clearInterval(timer);
        return;
      }
      const s = Math.floor(ms/1000);
      const days = Math.floor(s / 86400);
      const hours = Math.floor((s % 86400)/3600);
      const mins = Math.floor((s % 3600)/60);
      const secs = s % 60;
      el.textContent = days + 'd ' + two(hours) + 'h ' + two(mins) + 'm ' + two(secs) + 's';
    }
    tick();
    const timer = setInterval(tick, 1000);
  }

  document.addEventListener('DOMContentLoaded', function(){
    const el = document.getElementById('countdown');
    if(el) startCountdown(el);

    // year in footer
    const y = document.getElementById('year');
    if(y) y.textContent = String(new Date().getFullYear());
  });
})();

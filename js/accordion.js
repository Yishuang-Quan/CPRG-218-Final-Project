// Accessible Accordion using addEventListener (meets dynamic/interactive requirement)
(function(){
  function toggle(trigger){
    const expanded = trigger.getAttribute('aria-expanded') === 'true';
    const panelId = trigger.getAttribute('aria-controls');
    const panel = document.getElementById(panelId);
    trigger.setAttribute('aria-expanded', String(!expanded));
    if(panel){
      panel.hidden = expanded;
    }
  }

  function onKey(e){
    if(e.key === 'Enter' || e.key === ' '){
      e.preventDefault();
      e.currentTarget.click();
    }
  }

  document.addEventListener('DOMContentLoaded', function(){
    document.querySelectorAll('[data-accordion]').forEach(acc => {
      acc.querySelectorAll('.accordion-trigger').forEach(btn => {
        // init
        const panelId = btn.getAttribute('aria-controls');
        const panel = document.getElementById(panelId);
        if(panel && !panel.hasAttribute('hidden')){
          btn.setAttribute('aria-expanded', 'true');
        }else{
          btn.setAttribute('aria-expanded', 'false');
          if(panel) panel.hidden = true;
        }

        btn.addEventListener('click', () => toggle(btn));
        btn.addEventListener('keydown', onKey);
      });
    });
  });
})();

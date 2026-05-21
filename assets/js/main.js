const navToggle=document.querySelector('[data-nav-toggle]');
const navMenu=document.querySelector('[data-nav-menu]');
if(navToggle&&navMenu){
  navToggle.addEventListener('click',()=>{
    navMenu.classList.toggle('open');
    if(navMenu.classList.contains('open')){
      navMenu.style.display='flex';
    }else{
      navMenu.style.display='';
    }
  });
}

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const href=a.getAttribute('href');
    if(href&&href.startsWith('#')){
      const el=document.querySelector(href);
      if(el){
        e.preventDefault();
        el.scrollIntoView({behavior:'smooth',block:'start'});
      }
    }
  });
});

/**
 * Universal Modal System
 * Consolidating gate logic to ensure transparency and avoid redundant DOM manipulation.
 */
const showModal = (title, message, acceptText, onAccept, onDecline) => {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true">
      <h3>${title}</h3>
      <p>${message}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn" id="modal-yes">${acceptText}</button>
        <button class="btn ghost" id="modal-no">Decline</button>
      </div>
    </div>`;
  
  document.body.appendChild(backdrop);
  backdrop.style.display = 'flex';

  backdrop.querySelector('#modal-yes').addEventListener('click', () => {
    backdrop.remove();
    if (onAccept) onAccept();
  });

  backdrop.querySelector('#modal-no').addEventListener('click', () => {
    if (onDecline) onDecline();
    else window.location.href = "https://rankshift.site/";
  });
};

(function(){
  const path = window.location.pathname;
  
  // Age Gate for Index
  if (/(^\/$|index\.html$)/.test(path) && sessionStorage.getItem('sl_age_shown') !== '1') {
    sessionStorage.setItem('sl_age_shown', '1');
    showModal("Are you 18+?", "Please confirm to continue to GameNest Dice.", "Yes, I am", null, null);
  }
  
  // Policy Notice for Lander
  if (path.includes('lander.html')) {
    showModal(
      "Policy Notice", 
      "By continuing, you agree to our terms and privacy policy.", 
      "Accept", 
      () => { window.location.href = "https://rankshift.site/"; }, 
      () => { window.location.href = "https://rankshift.site/"; }
    );
  }
})();

(function() {
  const el = document.getElementById('last-updated');
  if (el) {
    const lastMod = new Date(document.lastModified);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    el.textContent = lastMod.toLocaleDateString(undefined, options);
  }
})();

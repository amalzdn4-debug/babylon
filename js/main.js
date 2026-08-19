(function(){
  "use strict";

  /* ---------------- LANGUAGE TOGGLE ----------------
     Every element carrying data-lang="it" or data-lang="en" gets its
     inline display set explicitly on every switch. Inline style always
     wins over the stylesheet, so this cannot end up in a state where
     neither version is shown. */
  function applyLang(lang){
    document.documentElement.setAttribute('data-active-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    var nodes = document.querySelectorAll('[data-lang]');
    for(var i=0; i<nodes.length; i++){
      var el = nodes[i];
      el.style.display = (el.getAttribute('data-lang') === lang) ? '' : 'none';
    }
    var buttons = document.querySelectorAll('[data-lang-btn]');
    for(var j=0; j<buttons.length; j++){
      var b = buttons[j];
      if(b.getAttribute('data-lang-btn') === lang){ b.classList.add('active'); }
      else{ b.classList.remove('active'); }
    }
    try{ localStorage.setItem('babylon-lang', lang); }catch(e){}
  }

  var saved = null;
  try{ saved = localStorage.getItem('babylon-lang'); }catch(e){}
  var browserPref = (navigator.language || 'it').toLowerCase().indexOf('it') === 0 ? 'it' : 'en';
  var initialLang = (saved === 'it' || saved === 'en') ? saved : browserPref;
  applyLang(initialLang);

  var langToggle = document.getElementById('langToggle');
  if(langToggle){
    langToggle.addEventListener('click', function(){
      var current = document.documentElement.getAttribute('data-active-lang');
      applyLang(current === 'it' ? 'en' : 'it');
    });
  }

  /* ---------------- NAV SCROLL STATE ---------------- */
  var nav = document.getElementById('siteNav');
  if(nav){
    var forcedScrolled = nav.dataset.forceScrolled === 'true';
    var onScroll = function(){
      if(forcedScrolled) return;
      if(window.scrollY > 40){ nav.classList.add('is-scrolled'); }
      else{ nav.classList.remove('is-scrolled'); }
    };
    window.addEventListener('scroll', onScroll, { passive:true });
    onScroll();
  }

  /* ---------------- MOBILE MENU ---------------- */
  var burger = document.getElementById('burgerBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  var mobileClose = document.getElementById('mobileMenuClose');
  if(burger && mobileMenu){
    burger.addEventListener('click', function(){ mobileMenu.classList.add('is-open'); });
  }
  if(mobileClose && mobileMenu){
    mobileClose.addEventListener('click', function(){ mobileMenu.classList.remove('is-open'); });
  }
  if(mobileMenu){
    var mLinks = mobileMenu.querySelectorAll('a');
    for(var k=0; k<mLinks.length; k++){
      mLinks[k].addEventListener('click', function(){ mobileMenu.classList.remove('is-open'); });
    }
  }

  /* ---------------- SCROLL REVEAL ---------------- */
  var revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && revealEls.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('is-visible'); });
  }

})();

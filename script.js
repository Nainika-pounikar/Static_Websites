/**
 * Edura — script.js
 * Sticky Navbar + Topbar hide · Smooth Scroll · Active Nav Links
 * Animated Counters · Scroll Fade-in · Form Validation · Back to Top
 */
'use strict';

/* ── 1. TOPBAR + NAVBAR ── */
(function(){
  var topbar  = document.getElementById('topbar');
  var navbar  = document.getElementById('navbar');
  var topH    = topbar ? topbar.offsetHeight : 44;

  function onScroll(){
    if(window.scrollY > topH){
      navbar.classList.add('scrolled-top');
    } else {
      navbar.classList.remove('scrolled-top');
    }
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  /* Hamburger */
  var ham    = document.getElementById('hamburger');
  var navUl  = document.getElementById('nav-links');
  if(ham && navUl){
    ham.addEventListener('click', function(){
      var open = navUl.classList.toggle('open');
      ham.setAttribute('aria-expanded', open);
      var sp = ham.querySelectorAll('span');
      if(open){
        sp[0].style.transform='rotate(45deg) translate(5px,5px)';
        sp[1].style.opacity='0';
        sp[2].style.transform='rotate(-45deg) translate(5px,-5px)';
      } else {
        sp[0].style.transform='';
        sp[1].style.opacity='';
        sp[2].style.transform='';
      }
    });
    navUl.querySelectorAll('.nav-link').forEach(function(l){
      l.addEventListener('click', function(){
        navUl.classList.remove('open');
        ham.setAttribute('aria-expanded','false');
        var sp = ham.querySelectorAll('span');
        sp[0].style.transform=''; sp[1].style.opacity=''; sp[2].style.transform='';
      });
    });
    document.addEventListener('click', function(e){
      if(!navbar.contains(e.target)){
        navUl.classList.remove('open');
        ham.setAttribute('aria-expanded','false');
      }
    });
  }
})();

/* ── 2. SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(function(a){
  a.addEventListener('click', function(e){
    var id = this.getAttribute('href');
    if(id==='#') return;
    var el = document.querySelector(id);
    if(!el) return;
    e.preventDefault();
    var navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')||'76',10);
    var topH = window.scrollY > 44 ? 0 : 44;
    var top  = el.getBoundingClientRect().top + window.scrollY - navH - (topH ? 0 : 0);
    window.scrollTo({top:top, behavior:'smooth'});
  });
});

/* ── 3. ACTIVE NAV ON SCROLL ── */
(function(){
  var sections = document.querySelectorAll('section[id]');
  var links    = document.querySelectorAll('.nav-link');
  if(!sections.length || !links.length) return;
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        var id = e.target.getAttribute('id');
        links.forEach(function(l){
          l.classList.remove('active');
          if(l.getAttribute('href')==='#'+id) l.classList.add('active');
        });
      }
    });
  },{rootMargin:'-40% 0px -50% 0px',threshold:0});
  sections.forEach(function(s){ obs.observe(s); });
})();

/* ── 4. SCROLL FADE-IN ANIMATIONS ── */
(function(){
  var els = document.querySelectorAll('.fade-in,.fade-in-left,.fade-in-right');
  if(!els.length) return;
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  },{threshold:0.1,rootMargin:'0px 0px -50px 0px'});
  els.forEach(function(el,i){
    el.style.transitionDelay = (i%5 * 80)+'ms';
    obs.observe(el);
  });
  // Trigger visible ones on load
  setTimeout(function(){
    els.forEach(function(el){
      var r = el.getBoundingClientRect();
      if(r.top < window.innerHeight) el.classList.add('visible');
    });
  },120);
})();

/* ── 5. ANIMATED COUNTERS ── */
(function(){
  var nums = document.querySelectorAll('.snum[data-target]');
  if(!nums.length) return;
  var started = false;
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting && !started){
        started = true;
        nums.forEach(function(el){
          var target = parseInt(el.dataset.target,10);
          var dur    = 1800;
          var start  = performance.now();
          (function tick(now){
            var t = Math.min((now-start)/dur,1);
            var ease = 1-Math.pow(1-t,3);
            el.textContent = Math.round(ease*target).toLocaleString('en-IN');
            if(t<1) requestAnimationFrame(tick);
            else el.textContent = target.toLocaleString('en-IN');
          })(performance.now());
        });
        obs.disconnect();
      }
    });
  },{threshold:0.4});
  var sec = document.querySelector('.stats-section');
  if(sec) obs.observe(sec);
})();

/* ── 6. CONTACT FORM VALIDATION ── */
(function(){
  var form = document.getElementById('contact-form');
  if(!form) return;
  var btn  = document.getElementById('submit-btn');
  var ok   = document.getElementById('cform-ok');

  function setErr(id,errId,msg){
    var el = document.getElementById(id);
    var er = document.getElementById(errId);
    if(el){ el.classList.add('err'); }
    if(er){ er.textContent = msg; }
  }
  function clrErr(id,errId){
    var el = document.getElementById(id);
    var er = document.getElementById(errId);
    if(el){ el.classList.remove('err'); }
    if(er){ er.textContent = ''; }
  }

  /* Live blur validation */
  var nameEl  = document.getElementById('f-name');
  var phoneEl = document.getElementById('f-phone');
  var emailEl = document.getElementById('f-email');

  if(nameEl) nameEl.addEventListener('blur',function(){
    if(!this.value.trim()||this.value.trim().length<2) setErr('f-name','err-name','Please enter your full name.');
    else clrErr('f-name','err-name');
  });
  if(phoneEl) phoneEl.addEventListener('blur',function(){
    var p = this.value.replace(/\s+/g,'');
    if(!p) setErr('f-phone','err-phone','Please enter your phone number.');
    else if(!/^(\+91)?[6-9]\d{9}$/.test(p)) setErr('f-phone','err-phone','Enter a valid 10-digit Indian mobile number.');
    else clrErr('f-phone','err-phone');
  });
  if(emailEl) emailEl.addEventListener('blur',function(){
    if(!this.value.trim()) setErr('f-email','err-email','Please enter your email.');
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value.trim())) setErr('f-email','err-email','Enter a valid email address.');
    else clrErr('f-email','err-email');
  });

  form.addEventListener('submit',function(e){
    e.preventDefault();
    var valid = true;
    var name  = nameEl  ? nameEl.value.trim()  : '';
    var phone = phoneEl ? phoneEl.value.replace(/\s+/g,'') : '';
    var email = emailEl ? emailEl.value.trim() : '';

    if(!name||name.length<2){ setErr('f-name','err-name','Please enter your full name.'); valid=false; }
    else clrErr('f-name','err-name');

    if(!phone){ setErr('f-phone','err-phone','Please enter your phone number.'); valid=false; }
    else if(!/^(\+91)?[6-9]\d{9}$/.test(phone)){ setErr('f-phone','err-phone','Enter a valid 10-digit Indian mobile number.'); valid=false; }
    else clrErr('f-phone','err-phone');

    if(!email){ setErr('f-email','err-email','Please enter your email.'); valid=false; }
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ setErr('f-email','err-email','Enter a valid email address.'); valid=false; }
    else clrErr('f-email','err-email');

    if(!valid) return;

    btn.disabled = true;
    btn.textContent = 'Sending...';
    setTimeout(function(){
      form.reset();
      btn.disabled = false;
      btn.innerHTML = 'Book My Free Session <i class="fas fa-arrow-right"></i>';
      if(ok){ ok.classList.add('show'); setTimeout(function(){ ok.classList.remove('show'); },6000); }
    },1500);
  });
})();

/* ── 7. BACK TO TOP ── */
(function(){
  var btn = document.getElementById('back-to-top');
  if(!btn) return;
  window.addEventListener('scroll',function(){
    btn.classList.toggle('show', window.scrollY > 500);
  },{passive:true});
  btn.addEventListener('click',function(){
    window.scrollTo({top:0,behavior:'smooth'});
  });
})();

/* ── 8. FOOTER SUBSCRIBE (prevent default) ── */
document.querySelectorAll('.footer-subscribe').forEach(function(f){
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var inp = f.querySelector('input');
    if(inp && inp.value) { inp.value=''; alert('Thank you for subscribing!'); }
  });
});

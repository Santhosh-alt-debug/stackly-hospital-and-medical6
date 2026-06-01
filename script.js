/* ═══════════════════════════════════════════════════════
   STACKLY HOSPITAL & MEDICAL — SHARED SCRIPT
   Multi-page version: each page is a separate .html file
   Browser back/forward works natively via real URLs
═══════════════════════════════════════════════════════ */
'use strict';

/* ── Current page name derived from filename ── */
const CURRENT_PAGE = (function() {
  const path = location.pathname.split('/').pop().replace('.html','') || 'index';
  return path === 'index' ? 'home' : path;
})();

/* ── Page URL map ── */
const PAGE_URL = {
  home:                 'index.html',
  services:             'services.html',
  doctors:              'doctors.html',
  about:                'about.html',
  contact:              'contact.html',
  login:                'login.html',
  signup:               'signup.html',
  '404':                '404.html',
  'dashboard-patient':  'dashboard-patient.html',
  'dashboard-research': 'dashboard-research.html',
};

/* ── Navigate between pages ── */
function navigateTo(page) {
  const url = PAGE_URL[page];
  if (!url) { window.location.href = '404.html'; return; }
  window.location.href = url;
}

/* ── Show 404 ── */
function show404() {
  window.location.href = '404.html';
}

/* ── Go Back — always returns to exact previous real URL ── */
function goBack() {
  if (history.length > 1) {
    history.back();
  } else {
    window.location.href = 'index.html';
  }
}

/* ── Call toast ── */
function showCallToast() {
  showToast('Call us toll-free: 1800-STACKLY  |  Emergency: +91 427 000 0000', 'success');
}

/* ── Splash: logo click → home ── */
function triggerSplash() {
  const splash = document.getElementById('splash');
  if (!splash) return;
  splash.classList.remove('hidden','exit');
  setTimeout(() => {
    splash.classList.add('exit');
    setTimeout(() => { window.location.href = 'index.html'; }, 600);
  }, 2400);
}

/* ── Hamburger ── */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const closeBtn  = document.getElementById('navCloseBtn');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.style.display = isOpen ? 'none' : '';
    if (closeBtn) { closeBtn.style.display = isOpen ? 'flex' : 'none'; }
  });
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.style.display = '';
      closeBtn.style.display = 'none';
    });
  }
  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-container')) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.style.display = '';
      if (closeBtn) closeBtn.style.display = 'none';
    }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBtn && closeBtn.click(); });
}

/* ── Navbar scroll ── */
function initNavScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const check = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
  check();
  window.addEventListener('scroll', check, { passive: true });
}

/* ── Set active nav link based on current page ── */
function initNavActive() {
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.getAttribute('data-page') === CURRENT_PAGE);
  });
}

/* ── Scroll reveal ── */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  const sel = '.qa-card,.spec-card,.doc-card,.tech-item,.testi-card,.why-point,.smg-card,.df-card,.tl-content,.asc,.ci-item,.dg-card,.dw-card,.auth-stat-card,.ih-stat-item';
  document.querySelectorAll(sel).forEach((el, i) => {
    el.classList.add('reveal');
    if (i % 3 === 1) el.classList.add('reveal-delay-1');
    if (i % 3 === 2) el.classList.add('reveal-delay-2');
    obs.observe(el);
  });
}

/* ── Counter animation (home only) ── */
function initCounters() {
  document.querySelectorAll('.stat-num[data-count]').forEach(el => {
    const target = parseInt(el.getAttribute('data-count'));
    const step = target / (2000 / 16);
    let cur = 0;
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(t); }
      el.textContent = Math.floor(cur).toLocaleString();
    }, 16);
  });
}

/* ── Dashboard date ── */
function setDashboardDate(id) {
  const el = document.getElementById(id);
  if (el) el.textContent = new Date().toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
}

/* ── Toast ── */
function showToast(message, type = 'success') {
  const existing = document.getElementById('stackly-toast');
  if (existing) existing.remove();
  if (!document.getElementById('toast-style')) {
    const s = document.createElement('style'); s.id = 'toast-style';
    s.textContent =
      '@keyframes toastIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}' +
      '@keyframes toastOut{to{opacity:0;transform:translateY(12px)}}' +
      '.stackly-toast-success,.stackly-toast-error{position:fixed;bottom:32px;right:32px;z-index:9999;padding:15px 22px;border-radius:12px;font-family:"DM Sans",sans-serif;font-size:14px;font-weight:500;color:#fff;max-width:380px;line-height:1.5;box-shadow:0 12px 40px rgba(0,0,0,0.3);display:flex;align-items:center;gap:12px;animation:toastIn 0.4s cubic-bezier(0.22,1,0.36,1) both;}' +
      '.stackly-toast-success{background:linear-gradient(135deg,#0d6e5a,#0fa882);}' +
      '.stackly-toast-error{background:linear-gradient(135deg,#9b1d2e,#c72333);}' +
      '.stackly-toast-success i,.stackly-toast-error i{font-size:18px;flex-shrink:0;}' +
      '@media(max-width:500px){.stackly-toast-success,.stackly-toast-error{bottom:16px;right:16px;left:16px;max-width:none;}}';
    document.head.appendChild(s);
  }
  const toast = document.createElement('div');
  toast.id = 'stackly-toast';
  toast.className = 'stackly-toast-' + type;
  toast.innerHTML = '<i class="fa-solid ' + (type==='success'?'fa-circle-check':'fa-circle-exclamation') + '"></i><span>' + message + '</span>';
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.animation = 'toastOut 0.35s ease forwards'; setTimeout(() => toast.remove(), 350); }, 3500);
}

/* ── Input tooltip for live validation ── */
function showInputTooltip(inputEl, message) {
  hideInputTooltip();
  if (!document.getElementById('tooltip-style')) {
    const s = document.createElement('style'); s.id = 'tooltip-style';
    s.textContent = '@keyframes tipIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}#input-tooltip{position:fixed;z-index:9999;background:#1a1a2e;color:#fff;padding:9px 15px;border-radius:8px;font-family:"DM Sans",sans-serif;font-size:13px;font-weight:500;box-shadow:0 8px 24px rgba(0,0,0,0.3);border-left:3px solid #e74c3c;max-width:320px;line-height:1.45;animation:tipIn 0.25s cubic-bezier(0.22,1,0.36,1) both;pointer-events:none;}';
    document.head.appendChild(s);
  }
  const tip = document.createElement('div'); tip.id = 'input-tooltip'; tip.textContent = message;
  document.body.appendChild(tip);
  const rect = inputEl.getBoundingClientRect();
  tip.style.top  = Math.max(8, rect.top - 46) + 'px';
  tip.style.left = Math.min(rect.left, window.innerWidth - 340) + 'px';
  clearTimeout(window._tipTimer);
  window._tipTimer = setTimeout(hideInputTooltip, 2800);
}
function hideInputTooltip() { const t = document.getElementById('input-tooltip'); if (t) t.remove(); }

/* ── Validation helpers ── */
const EMAIL_RE = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
const PHONE_RE = /^[6-9][0-9]{9}$/;
const PASS_RE  = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

function setError(id, msg) { const el=document.getElementById(id); if(el){el.textContent=msg; el.style.display=msg?'block':'none';} }
function clearError(id)     { setError(id,''); }
function markInput(el, ok)  { if(!el) return; el.classList.toggle('input-error',!ok); el.classList.toggle('input-ok',ok); }
function getVal(id)         { const el=document.getElementById(id); return el?el.value.trim():''; }

/* ── Live input events (shared) ── */
document.addEventListener('input', e => {
  const el = e.target;
  if (el.type === 'tel') { el.value = el.value.replace(/\D/g,'').slice(0,10); }
  if (el.id === 'cf-name') {
    const v = el.value;
    if (/\d/.test(v)) { setError('cf-name-err','⚠ Name must contain alphabets only — numbers not allowed.'); markInput(el,false); showInputTooltip(el,'Name must contain alphabets only.'); }
    else if (/[^A-Za-z\s]/.test(v)) { setError('cf-name-err','⚠ Only letters and spaces are allowed.'); markInput(el,false); }
    else { clearError('cf-name-err'); markInput(el, v.length>=2); hideInputTooltip(); }
  }
  if (el.id==='su-fname'||el.id==='su-lname') {
    const errId = el.id==='su-fname'?'su-fname-err':'su-lname-err';
    if (/[^A-Za-z]/.test(el.value)) { setError(errId,'⚠ Only letters allowed — no numbers or symbols.'); markInput(el,false); }
    else { clearError(errId); if(el.value.length>=2) markInput(el,true); }
  }
  if (el.id==='newsletter-email') {
    const errEl = document.getElementById('newsletter-err');
    if(el.value && !EMAIL_RE.test(el.value)) { if(errEl) errEl.textContent='Please enter a valid email.'; markInput(el,false); }
    else { if(errEl) errEl.textContent=''; if(EMAIL_RE.test(el.value)) markInput(el,true); }
  }
});

/* ── Contact form submit ── */
function submitContactForm() {
  let ok = true;
  const name=getVal('cf-name'), nameEl=document.getElementById('cf-name');
  if(!name){setError('cf-name-err','Full name is required.');markInput(nameEl,false);ok=false;}
  else if(!/^[A-Za-z\s]{2,50}$/.test(name)){setError('cf-name-err','Name must contain alphabets only.');markInput(nameEl,false);ok=false;}
  else{clearError('cf-name-err');markInput(nameEl,true);}

  const email=getVal('cf-email'), emailEl=document.getElementById('cf-email');
  if(!email){setError('cf-email-err','Email is required.');markInput(emailEl,false);ok=false;}
  else if(!EMAIL_RE.test(email)){setError('cf-email-err','Enter a valid email address.');markInput(emailEl,false);ok=false;}
  else{clearError('cf-email-err');markInput(emailEl,true);}

  const phone=getVal('cf-phone'), phoneEl=document.getElementById('cf-phone');
  if(!phone){setError('cf-phone-err','Phone number is required.');markInput(phoneEl,false);ok=false;}
  else if(!PHONE_RE.test(phone)){setError('cf-phone-err','Enter a valid 10-digit Indian mobile number.');markInput(phoneEl,false);ok=false;}
  else{clearError('cf-phone-err');markInput(phoneEl,true);}

  const dept=getVal('cf-dept'), deptEl=document.getElementById('cf-dept');
  if(!dept){setError('cf-dept-err','Please select a department.');markInput(deptEl,false);ok=false;}
  else{clearError('cf-dept-err');markInput(deptEl,true);}

  const msg=getVal('cf-msg'), msgEl=document.getElementById('cf-msg');
  if(!msg||msg.length<10){setError('cf-msg-err','Message must be at least 10 characters.');markInput(msgEl,false);ok=false;}
  else{clearError('cf-msg-err');markInput(msgEl,true);}

  if(!ok) return;
  showToast('Message sent successfully! We will contact you shortly.','success');
  ['cf-name','cf-email','cf-phone','cf-msg'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  const ds=document.getElementById('cf-dept');if(ds)ds.value='';
  ['cf-name','cf-email','cf-phone','cf-dept','cf-msg'].forEach(id=>{const el=document.getElementById(id);if(el){el.classList.remove('input-ok','input-error');}});
}

/* ── Login ── */
function handleLogin() {
  let ok = true;
  const email=getVal('login-email'), emailEl=document.getElementById('login-email');
  if(!email){setError('login-email-err','Email is required.');markInput(emailEl,false);ok=false;}
  else if(!EMAIL_RE.test(email)){setError('login-email-err','Enter a valid email address.');markInput(emailEl,false);ok=false;}
  else{clearError('login-email-err');markInput(emailEl,true);}

  const pass=getVal('loginPass'), passEl=document.getElementById('loginPass');
  if(!pass){setError('login-pass-err','Password is required.');markInput(passEl,false);ok=false;}
  else if(pass.length<6){setError('login-pass-err','Password must be at least 6 characters.');markInput(passEl,false);ok=false;}
  else{clearError('login-pass-err');markInput(passEl,true);}

  if(!ok) return;
  const role=(document.querySelector('.role-btn.active')||{}).getAttribute?.('data-role')||'user';
  window.location.href = role==='admin' ? 'dashboard-research.html' : 'dashboard-patient.html';
}

function handleRememberMe(cb) {
  showToast(cb.checked ? 'Your account will be remembered on this device.' : 'Account remember preference removed.', cb.checked?'success':'error');
}

/* ── Signup ── */
function handleSignup() {
  let ok = true;
  const fname=getVal('su-fname'),fnEl=document.getElementById('su-fname');
  if(!fname){setError('su-fname-err','First name is required.');markInput(fnEl,false);ok=false;}
  else if(!/^[A-Za-z]{2,30}$/.test(fname)){setError('su-fname-err','Letters only (2–30 chars).');markInput(fnEl,false);ok=false;}
  else{clearError('su-fname-err');markInput(fnEl,true);}

  const lname=getVal('su-lname'),lnEl=document.getElementById('su-lname');
  if(!lname){setError('su-lname-err','Last name is required.');markInput(lnEl,false);ok=false;}
  else if(!/^[A-Za-z]{2,30}$/.test(lname)){setError('su-lname-err','Letters only (2–30 chars).');markInput(lnEl,false);ok=false;}
  else{clearError('su-lname-err');markInput(lnEl,true);}

  const email=getVal('su-email'),emEl=document.getElementById('su-email');
  if(!email){setError('su-email-err','Email is required.');markInput(emEl,false);ok=false;}
  else if(!EMAIL_RE.test(email)){setError('su-email-err','Enter a valid email.');markInput(emEl,false);ok=false;}
  else{clearError('su-email-err');markInput(emEl,true);}

  const phone=getVal('su-phone'),phEl=document.getElementById('su-phone');
  if(!phone){setError('su-phone-err','Phone is required.');markInput(phEl,false);ok=false;}
  else if(!PHONE_RE.test(phone)){setError('su-phone-err','10-digit Indian mobile number required.');markInput(phEl,false);ok=false;}
  else{clearError('su-phone-err');markInput(phEl,true);}

  const pass=getVal('signupPass'),psEl=document.getElementById('signupPass');
  if(!pass){setError('su-pass-err','Password is required.');markInput(psEl,false);ok=false;}
  else if(!PASS_RE.test(pass)){setError('su-pass-err','Min 8 chars, 1 uppercase, 1 number.');markInput(psEl,false);ok=false;}
  else{clearError('su-pass-err');markInput(psEl,true);}

  const conf=getVal('su-confirm'),cfEl=document.getElementById('su-confirm');
  if(!conf){setError('su-confirm-err','Please confirm your password.');markInput(cfEl,false);ok=false;}
  else if(conf!==pass){setError('su-confirm-err','Passwords do not match.');markInput(cfEl,false);ok=false;}
  else{clearError('su-confirm-err');markInput(cfEl,true);}

  const terms=document.getElementById('su-terms');
  if(!terms||!terms.checked){setError('su-terms-err','You must agree to Terms & Conditions.');ok=false;}
  else{clearError('su-terms-err');}

  if(!ok) return;
  showToast('Account created! Please sign in.','success');
  setTimeout(()=>{ window.location.href='login.html'; }, 1600);
}

/* ── Password toggle ── */
function togglePass(id) {
  const input=document.getElementById(id); if(!input) return;
  input.type = input.type==='password'?'text':'password';
  const btn = input.closest('.af-input-wrap').nextElementSibling;
  if(btn&&btn.classList.contains('toggle-pass')) btn.querySelector('i').className = input.type==='text'?'fa-solid fa-eye-slash':'fa-solid fa-eye';
}

/* ── Role selector ── */
function selectRole(btn) {
  btn.closest('.role-selector').querySelectorAll('.role-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
}

/* ── Newsletter ── */
function subscribeNewsletter() {
  const input=document.getElementById('newsletter-email');
  const errEl=document.getElementById('newsletter-err');
  if(!input) return;
  const val=input.value.trim();
  if(!val){if(errEl)errEl.textContent='Please enter your email.';markInput(input,false);return;}
  if(!EMAIL_RE.test(val)){if(errEl)errEl.textContent='Please enter a valid email address.';markInput(input,false);return;}
  if(errEl)errEl.textContent='';
  markInput(input,true);
  showToast('Thank you for subscribing to Stackly Health Updates!','success');
  input.value=''; input.classList.remove('input-ok','input-error');
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initNavActive();
  initHamburger();
  initReveal();

  // Logo → splash
  const navLogo    = document.getElementById('navLogo');
  const footerLogo = document.getElementById('footerLogo');
  if (navLogo)    navLogo.addEventListener('click', triggerSplash);
  if (footerLogo) footerLogo.addEventListener('click', triggerSplash);

  // Auth page logo clicks
  document.querySelectorAll('#loginLogoClick, #signupLogoClick').forEach(el => el.addEventListener('click', triggerSplash));

  // Counters on home
  if (CURRENT_PAGE === 'home') setTimeout(initCounters, 400);

  // Dashboard dates
  setDashboardDate('pdDate');
  setDashboardDate('rdDate');

  // Prevent bare # anchors
  document.querySelectorAll('a[href="#"]').forEach(a => {
    if (!a.hasAttribute('data-page') && !a.getAttribute('onclick')) a.addEventListener('click', e => e.preventDefault());
  });
});
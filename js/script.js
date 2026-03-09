
      // Auth form toggling + submit redirect logic.
// This file is shared across pages, so it guards for missing elements.

const authTitle = document.getElementById('auth-title');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const tabSignin = document.getElementById('tab-signin');
const tabSignup = document.getElementById('tab-signup');
const showSignin = document.getElementById('show-signin');
const showSignup = document.getElementById('show-signup');
const ctaSignup = document.getElementById('cta-signup');
const ctaSignin = document.getElementById('cta-signin');

function showForm(type) {
  if (!loginForm || !signupForm || !authTitle || !tabSignin || !tabSignup) return;
  const isLogin = type === 'login';

  loginForm.classList.toggle('hidden', !isLogin);
  signupForm.classList.toggle('hidden', isLogin);

  authTitle.textContent = isLogin ? 'Sign in' : 'Create your account';

  tabSignin.classList.toggle('bg-white/20', isLogin);
  tabSignin.classList.toggle('text-white-strong', isLogin);
  tabSignin.classList.toggle('text-white/70', !isLogin);

  tabSignup.classList.toggle('bg-white/20', !isLogin);
  tabSignup.classList.toggle('text-white-strong', !isLogin);
  tabSignup.classList.toggle('text-white/70', isLogin);
}

function redirectToDashboard(event) {
  event.preventDefault();
  window.location.href = './dashboard.html';
}

if (tabSignin) tabSignin.addEventListener('click', () => showForm('login'));
if (tabSignup) tabSignup.addEventListener('click', () => showForm('signup'));
if (showSignin) showSignin.addEventListener('click', () => showForm('login'));
if (showSignup) showSignup.addEventListener('click', () => showForm('signup'));
if (ctaSignup) ctaSignup.addEventListener('click', () => showForm('signup'));
if (ctaSignin) ctaSignin.addEventListener('click', () => showForm('login'));

if (loginForm) {
  loginForm.addEventListener('submit', redirectToDashboard);
}

if (signupForm) {
  signupForm.addEventListener('submit', redirectToDashboard);
}

// default view when auth panel is present
if (authTitle) {
  showForm('login');
}
    
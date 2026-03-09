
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

      tabSignin.addEventListener('click', () => showForm('login'));
      tabSignup.addEventListener('click', () => showForm('signup'));
      showSignin.addEventListener('click', () => showForm('login'));
      showSignup.addEventListener('click', () => showForm('signup'));
      ctaSignup.addEventListener('click', () => showForm('signup'));
      ctaSignin.addEventListener('click', () => showForm('login'));

      // default view
      showForm('login');
    
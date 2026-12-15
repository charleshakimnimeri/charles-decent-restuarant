const tabs = [...document.querySelectorAll('.account-tabs [role="tab"]')];
const panels = [...document.querySelectorAll('.account-panel')];

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const showSignup = tab.id === 'signup-tab';
    tabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle('selected', selected);
      item.setAttribute('aria-selected', String(selected));
    });
    panels.forEach((panel) => { panel.hidden = panel.id === (showSignup ? 'login-panel' : 'signup-panel'); });
    document.querySelector('#account-title').textContent = showSignup ? 'Join our table.' : 'Welcome back.';
    document.querySelector('.account-intro').textContent = showSignup ? 'Create an account with Charles Decent Restaurant.' : 'Sign in to your Charles Decent Restaurant account.';
  });
});

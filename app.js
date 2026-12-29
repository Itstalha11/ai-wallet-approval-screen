// A front-end prototype of the approval screen proposed in tensorpass/aiconnect#1123.
// It talks to no AI account, no AI Wallet and no server.
(() => {
  'use strict';

  const TOAST_TIME = 6000;

  const byId = (id) => document.getElementById(id);
  const allowButton = byId('allow');
  const declineButton = byId('decline');
  const toastRegion = byId('toast-region');

  let finished = false;
  let toastTimer;

  function checkIcon() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', '#icon-check');
    svg.append(use);
    return svg;
  }

  function showToast(text, withCheck) {
    const toast = document.createElement('div');
    const message = document.createElement('span');
    toast.className = 'toast';
    message.textContent = text;
    toast.append(...(withCheck ? [checkIcon(), message] : [message]));
    toastRegion.replaceChildren(toast);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastRegion.replaceChildren(), TOAST_TIME);
  }

  const everyVisit = () => document.querySelector('input[name="duration"]:checked').value === 'always';

  // The button repeats the visitor's choice, so nobody agrees to more than they meant.
  document.querySelectorAll('input[name="duration"]').forEach((input) => {
    input.addEventListener('change', () => {
      allowButton.textContent = everyVisit() ? 'Allow every visit' : 'Allow this visit';
    });
  });

  // The prototype ends here. aria-disabled keeps the keyboard focus on the button, which disabled would drop.
  allowButton.addEventListener('click', () => {
    if (finished) {
      return;
    }
    finished = true;
    byId('durations').disabled = true;
    allowButton.setAttribute('aria-disabled', 'true');
    declineButton.setAttribute('aria-disabled', 'true');
    allowButton.replaceChildren(checkIcon(), 'Active');
    showToast(`Bookshop is now active for ${everyVisit() ? 'every visit' : 'this visit'}`, true);
  });

  declineButton.addEventListener('click', () => {
    if (!finished) {
      showToast('Declined. Bookshop can’t use your Claude plan.', false);
    }
  });

  byId('theme-toggle').addEventListener('click', () => {
    const dark = document.documentElement.dataset.aicTheme !== 'dark';
    document.documentElement.dataset.aicTheme = dark ? 'dark' : 'light';
    byId('theme-label').textContent = dark ? 'Light mode' : 'Dark mode';
  });

  // A browser may restore an earlier choice after a refresh, so the prototype always starts on the first one.
  document.querySelector('input[name="duration"][value="visit"]').checked = true;
})();

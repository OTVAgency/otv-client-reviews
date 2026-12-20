'use strict';

// This page prepares a sign-off email to OTV Agency. Nothing is submitted until the visitor sends it.
const review = document.body.dataset;
const form = document.querySelector('#signoff-form');
const copyStatus = document.querySelector('#copy-status');
const shell = document.querySelector('#preview-shell');
const frame = document.querySelector('#preview-frame');
const desktopBtn = document.querySelector('[data-set-viewport="desktop"]');
const mobileBtn = document.querySelector('[data-set-viewport="mobile"]');

function setViewport(mode) {
  shell.dataset.viewport = mode;
  desktopBtn.classList.toggle('active', mode === 'desktop');
  mobileBtn.classList.toggle('active', mode === 'mobile');
  desktopBtn.setAttribute('aria-pressed', mode === 'desktop');
  mobileBtn.setAttribute('aria-pressed', mode === 'mobile');
}

desktopBtn.addEventListener('click', () => setViewport('desktop'));
mobileBtn.addEventListener('click', () => setViewport('mobile'));
setViewport('desktop');

function decisionLabel() {
  const picked = form.querySelector('input[name="decision"]:checked');
  return picked ? picked.value : '(Not selected)';
}

function signoffText() {
  const values = new FormData(form);
  const lines = [
    'Hello,',
    '',
    `Sign-off for ${review.brand} — ${review.round}.`,
    '',
    `Decision: ${decisionLabel()}`,
    `Name (typed): ${values.get('signer_name') || '(Not provided)'}`,
    '',
    'Sign-off notes:',
    values.get('notes') || '(None)',
    '',
    'Optional launch details (if provided):',
    `Preferred inquiry email: ${values.get('inquiry_email') || '(Not provided)'}`,
    `Tour launch details: ${values.get('launch_details') || '(Not provided)'}`,
    `Photo swap requests: ${values.get('photo_notes') || '(Not provided)'}`,
    '',
    `Review page: ${location.href}`,
    '',
    'Thanks,',
    values.get('signer_name') || review.reviewer,
  ];
  return lines.join('\n');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.querySelector('input[name="decision"]:checked')) {
    copyStatus.textContent = 'Choose Approve or Request changes before sending.';
    return;
  }
  if (!form.signer_name.value.trim()) {
    copyStatus.textContent = 'Type your name so we can record the sign-off.';
    form.signer_name.focus();
    return;
  }
  const subject = `${review.brand} — ${review.round}: ${decisionLabel()}`;
  window.location.href = `mailto:${review.recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(signoffText())}`;
  copyStatus.textContent = 'Your email app should open with this sign-off. Send the message there to submit.';
});

document.querySelector('#copy-signoff').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(signoffText());
    copyStatus.textContent = 'Copied. Paste into your message to OTV Agency and send.';
  } catch {
    copyStatus.textContent = 'Copy unavailable here. Use the email button above.';
  }
});

// Refresh iframe when returning from full-screen preview (cache-bust on visibility).
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && frame.contentWindow) {
    try {
      frame.contentWindow.location.reload();
    } catch {
      frame.src = frame.src;
    }
  }
});
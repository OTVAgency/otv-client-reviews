// Keep feedback explicit: this page prepares an email, never submits notes silently.
const review = document.body.dataset;
const form = document.querySelector('#feedback-form');
const direction = document.querySelector('#direction');
const status = document.querySelector('#copy-status');
function feedbackText() {
  const values = new FormData(form);
  return `Hello,\n\nHere is my feedback on ${review.brand} — ${review.round}.\n\nPreferred direction: ${values.get('direction')}\n\nKeep:\n${values.get('keep') || '(To discuss)'}\n\nChange:\n${values.get('change') || '(To discuss)'}\n\nCall notes:\n${values.get('availability') || '(To confirm)'}\n\nThanks,\n${review.reviewer}`;
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  window.location.href = `mailto:${review.recipient}?subject=${encodeURIComponent(`${review.brand} — ${review.round} feedback`)}&body=${encodeURIComponent(feedbackText())}`;
});
document.querySelector('#copy-feedback').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(feedbackText());
    status.textContent = 'Copied. Paste into your feedback email.';
  } catch {
    status.textContent = 'Copy unavailable here. Use the email button above.';
  }
});
// Concept selection fills the form, then moves keyboard focus to the first note.
document.querySelectorAll('[data-choice]').forEach((button) => {
  button.addEventListener('click', () => {
    direction.value = button.dataset.choice;
    document.querySelector('#feedback').scrollIntoView({behavior:'smooth'});
    document.querySelector('#keep').focus({preventScroll:true});
  });
});
const dialog = document.querySelector('#image-dialog');
document.querySelectorAll('[data-image]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('#dialog-title').textContent = button.dataset.caption;
    const image = document.querySelector('#dialog-image');
    image.src = button.dataset.image;
    image.alt = button.querySelector('img').alt;
    dialog.showModal();
  });
});
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});

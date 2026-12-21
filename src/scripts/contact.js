const dialog = document.getElementById('contact-dialog');
const form = document.getElementById('contact-form');
const done = document.getElementById('form-done');
const status = document.getElementById('form-status');
const submit = document.getElementById('submit-contact');
const PHONE_RE = /^\d{8}$/;
let requestId = null; // reused across retries so the sheet never gets a duplicate row

const newId = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`);
const setStatus = (text, kind) => { status.textContent = text; status.dataset.kind = kind || ''; };

document.getElementById('open-contact').addEventListener('click', () => {
  done.hidden = true;
  form.hidden = false;
  setStatus('', '');
  dialog.showModal();
});
document.getElementById('close-done').addEventListener('click', () => dialog.close());
document.getElementById('close-contact').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

form.elements.phone.addEventListener('input', (e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 8); });

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (!data.name.trim() || !data.message.trim()) return setStatus('Please fill in your name and message.', 'error');
  if (!PHONE_RE.test(data.phone)) return setStatus('Please enter the 8 digits after 010.', 'error');

  requestId = requestId || newId();
  submit.disabled = true;
  setStatus('Sending…', '');
  try {
    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, requestId }),
    });
    const result = await res.json().catch(() => null);
    if (!res.ok || !result || result.ok !== true) throw new Error('failed');
    form.reset();
    requestId = null;
    setStatus('', '');
    form.hidden = true;
    done.hidden = false;
    done.querySelector('.done-title').focus();
  } catch {
    setStatus('Something went wrong. Your message is kept; please try again or email us.', 'error');
  } finally {
    submit.disabled = false;
  }
});

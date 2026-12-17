const contactForm = document.getElementById('contact-form');

contactForm?.addEventListener('submit', async function (event) {
  event.preventDefault();
  const form = this;
  const button = form.querySelector('button[type="submit"]');
  const success = document.getElementById('form-success');
  const status = document.getElementById('form-status');
  const originalButton = button.innerHTML;
  const data = Object.fromEntries(new FormData(form).entries());

  button.disabled = true;
  button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Sending…';
  if (status) {
    status.textContent = '';
    status.classList.add('hidden');
    status.classList.remove('text-red-700');
  }

  try {
    const response = await fetch(window.gracelawnApiUrl('/api/contact'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.ok) {
      throw new Error(result.error || `The server returned error ${response.status}.`);
    }

    button.innerHTML = '<i class="fas fa-check mr-2"></i>Message Sent!';
    button.style.background = '#2d7a4f';
    success?.classList.remove('hidden');
    form.reset();
    window.setTimeout(() => {
      button.innerHTML = originalButton;
      button.style.background = '';
      button.disabled = false;
      success?.classList.add('hidden');
    }, 4000);
  } catch (error) {
    button.innerHTML = originalButton;
    button.disabled = false;
    const message = error instanceof TypeError
      ? 'Could not reach the message service. Please try again later or contact us by phone or email.'
      : `Message not sent: ${error.message}`;
    if (status) {
      status.textContent = message;
      status.classList.remove('hidden');
      status.classList.add('text-red-700');
    } else {
      alert(message);
    }
  }
});

const registerForm = document.getElementById('registerForm');
const registerStatus = document.getElementById('registerStatus');
const toLoginBtn = document.getElementById('toLogin');

const showRegisterStatus = (type, message) => {
  registerStatus.innerHTML = '';
  if (!message) return;

  const wrapper = document.createElement('div');
  wrapper.className = `status-message ${type}`;

  const dot = document.createElement('span');
  dot.className = 'status-dot';
  const text = document.createElement('span');
  text.className = 'status-text';
  text.textContent = message;

  wrapper.appendChild(dot);
  wrapper.appendChild(text);
  registerStatus.appendChild(wrapper);
};

if (toLoginBtn) {
  toLoginBtn.addEventListener('click', () => {
    window.location.href = '/login';
  });
}

if (registerForm) {
  registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    showRegisterStatus('success', 'Submitting your details securely...');

    const formData = new FormData(registerForm);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        showRegisterStatus('error', data.message || 'Registration failed. Please try again.');
        return;
      }

      showRegisterStatus('success', data.message || 'Registration successful. Redirecting to login...');

      setTimeout(() => {
        window.location.href = '/login';
      }, 1200);
    } catch (err) {
      showRegisterStatus('error', 'Network error while registering. Please try again.');
    }
  });
}


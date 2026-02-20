const loginForm = document.getElementById('loginForm');
const loginStatus = document.getElementById('loginStatus');
const toRegisterBtn = document.getElementById('toRegister');

const showLoginStatus = (type, message) => {
  loginStatus.innerHTML = '';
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
  loginStatus.appendChild(wrapper);
};

if (toRegisterBtn) {
  toRegisterBtn.addEventListener('click', () => {
    window.location.href = '/register';
  });
}

if (loginForm) {
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    showLoginStatus('success', 'Authenticating with Kodbank...');

    const formData = new FormData(loginForm);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        showLoginStatus('error', data.message || 'Invalid credentials. Please try again.');
        return;
      }

      showLoginStatus('success', data.message || 'Login successful. Redirecting...');

      setTimeout(() => {
        window.location.href = '/userdashboard';
      }, 1000);
    } catch (err) {
      showLoginStatus('error', 'Network error while logging in. Please try again.');
    }
  });
}


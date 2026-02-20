const checkBalanceBtn = document.getElementById('checkBalanceBtn');
const logoutBtn = document.getElementById('logoutBtn');
const balanceContainer = document.getElementById('balanceContainer');
const balanceValue = document.getElementById('balanceValue');
const dashboardStatus = document.getElementById('dashboardStatus');

const showDashboardStatus = (type, message) => {
  dashboardStatus.innerHTML = '';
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
  dashboardStatus.appendChild(wrapper);
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(amount);

const updateBalanceUI = (amount) => {
  if (!balanceContainer || !balanceValue) return;

  const numericSpan = balanceValue.querySelector('span:last-child');
  const currencySpan = balanceValue.querySelector('.currency');

  let target = Number(amount) || 0;
  if (!Number.isFinite(target)) {
    target = 0;
  }

  const start = 0;
  const duration = 800;
  const startTime = performance.now();

  const animatedAmountElement = numericSpan || document.createElement('span');

  const animate = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - (1 - progress) * (1 - progress);
    const current = start + (target - start) * eased;

    animatedAmountElement.textContent = current.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };

  if (!numericSpan) {
    balanceValue.appendChild(animatedAmountElement);
  }

  if (currencySpan) {
    currencySpan.textContent = '₹';
  }

  balanceContainer.classList.add('visible');
  requestAnimationFrame(animate);

  if (window.startConfetti) {
    window.startConfetti(2600);
  }
};

if (checkBalanceBtn) {
  checkBalanceBtn.addEventListener('click', async () => {
    showDashboardStatus('success', 'Fetching your secure balance...');

    try {
      const response = await fetch('/api/user/balance', {
        method: 'GET',
        credentials: 'include'
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          const message =
            data.message === 'Token expired'
              ? 'Your session has expired. Please log in again.'
              : data.message || 'You are not authorized. Please log in again.';

          showDashboardStatus('error', message);
          setTimeout(() => {
            window.location.href = '/login';
          }, 1400);
          return;
        }

        showDashboardStatus('error', data.message || 'Unable to fetch balance.');
        return;
      }

      updateBalanceUI(data.balance);
      showDashboardStatus('success', `Your balance is securely loaded: ${formatCurrency(data.balance)}`);
    } catch (err) {
      showDashboardStatus('error', 'Network error while checking balance. Please try again.');
    }
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include'
      });
    } catch (err) {
      // ignore network errors on logout
    } finally {
      window.location.href = '/login';
    }
  });
}


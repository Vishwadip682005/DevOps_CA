const API_BASE = 'http://localhost:8080';

function showMessage(elementId, type, text) {
    const el = document.getElementById(elementId);
    if (!el) return;
    if (!text) {
        el.innerHTML = '';
        return;
    }
    const color = type === 'error' ? 'text-red-600 bg-red-50 border-red-200'
        : 'text-emerald-700 bg-emerald-50 border-emerald-200';
    el.className = `mb-3 text-xs border rounded px-2 py-1 ${color}`;
    el.textContent = text;
}

// Login form
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        showMessage('login-message', null, '');

        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value.trim();

        try {
            const res = await fetch(`${API_BASE}/api/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            if (!res.ok) {
                showMessage('login-message', 'error', 'Invalid email or password.');
                return;
            }
            const data = await res.json();
            localStorage.setItem('authToken', data.token);
            localStorage.setItem('authEmail', email);
            window.location.href = 'dashboard.html';
        } catch (err) {
            console.error(err);
            showMessage('login-message', 'error', 'Unable to login. Please try again.');
        }
    });
}

// Register form
const registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        showMessage('register-message', null, '');

        const name = document.getElementById('register-name').value.trim();
        const email = document.getElementById('register-email').value.trim();
        const password = document.getElementById('register-password').value.trim();

        try {
            const res = await fetch(`${API_BASE}/api/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });

            if (!res.ok) {
                const text = await res.text();
                showMessage('register-message', 'error',
                    text || 'Registration failed. Email might already be used.');
                return;
            }

            showMessage('register-message', 'success', 'Registration successful! Redirecting to login...');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1200);
        } catch (err) {
            console.error(err);
            showMessage('register-message', 'error', 'Unable to register. Please try again.');
        }
    });
}



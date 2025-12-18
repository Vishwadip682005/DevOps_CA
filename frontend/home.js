const tokenHome = localStorage.getItem('authToken');

// If user already logged in, send directly to dashboard
if (tokenHome) {
    window.location.href = 'dashboard.html';
}



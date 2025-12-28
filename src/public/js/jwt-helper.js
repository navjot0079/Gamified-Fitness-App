(function(){
  function storeToken() {
    return fetch('/auth/api/token', { credentials: 'same-origin' })
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch token');
        return res.json();
      })
      .then(data => {
        if (data && data.token) {
          try { localStorage.setItem('token', data.token); } catch {}
          console.log('JWT stored in localStorage');
        }
      })
      .catch(err => console.warn('JWT store failed:', err.message));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const loggedIn = body && body.getAttribute('data-logged-in') === 'true';
    const hasToken = (() => { try { return !!localStorage.getItem('token'); } catch { return false; } })();

    // Auto-store the token once per session if missing and user is logged in via session
    if (loggedIn && !hasToken) {
      storeToken();
    }

    // Optional manual trigger button/link
    document.querySelectorAll('[data-action="store-jwt"]').forEach(el => {
      el.addEventListener('click', (e) => { e.preventDefault(); storeToken(); });
    });

    // Clean up on logout
    const logoutForm = document.querySelector('form[action="/auth/logout"]');
    if (logoutForm) {
      logoutForm.addEventListener('submit', () => { try { localStorage.removeItem('token'); } catch {} });
    }
  });
})();

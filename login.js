// login.js - JavaScript for Login Page
// Handles form validation and login feedback

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('login-form');
  const usernameInput = form.elements['username'];
  const passwordInput = form.elements['password'];

  const usernameError = document.getElementById('username-error');
  const passwordError = document.getElementById('password-error');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let valid = true;

    // Validate username/email (not empty)
    if (!usernameInput.value.trim()) {
      usernameError.classList.remove('hidden');
      valid = false;
    } else {
      usernameError.classList.add('hidden');
    }

    // Validate password (not empty)
    if (!passwordInput.value.trim()) {
      passwordError.classList.remove('hidden');
      valid = false;
    } else {
      passwordError.classList.add('hidden');
    }

    if (valid) {
      // For demonstration, show alert or redirect placeholder
      alert('Login Berhasil!');
      // window.location.href = '/dashboard'; // Uncomment to redirect
      form.reset();
    }
  });
});

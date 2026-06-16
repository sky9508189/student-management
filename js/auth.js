const auth = {
  getUsers() {
    return JSON.parse(localStorage.getItem('sms_users') || '[]');
  },

  saveUsers(users) {
    localStorage.setItem('sms_users', JSON.stringify(users));
  },

  getCurrentUser() {
    const data = localStorage.getItem('sms_current_user');
    return data ? JSON.parse(data) : null;
  },

  setCurrentUser(user) {
    localStorage.setItem('sms_current_user', JSON.stringify(user));
  },

  clearCurrentUser() {
    localStorage.removeItem('sms_current_user');
  },

  register() {
    const username = document.getElementById('reg-username').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value.trim();
    const errorEl = document.getElementById('register-error');

    if (!username || !email || !password) {
      errorEl.textContent = 'All fields are required.';
      return;
    }

    const users = this.getUsers();
    if (users.find(u => u.username === username)) {
      errorEl.textContent = 'Username already exists.';
      return;
    }
    if (users.find(u => u.email === email)) {
      errorEl.textContent = 'Email already registered.';
      return;
    }

    users.push({ username, email, password });
    this.saveUsers(users);
    errorEl.textContent = '';
    document.getElementById('reg-username').value = '';
    document.getElementById('reg-email').value = '';
    document.getElementById('reg-password').value = '';
    this.showLogin();
    document.getElementById('login-error').textContent = 'Registration successful! Please login.';
  },

  login() {
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value.trim();
    const errorEl = document.getElementById('login-error');

    if (!username || !password) {
      errorEl.textContent = 'Please enter username and password.';
      return;
    }

    const users = this.getUsers();
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
      errorEl.textContent = 'Invalid username or password.';
      return;
    }

    errorEl.textContent = '';
    this.setCurrentUser({ username: user.username });
    app.showDashboard();
  },

  logout() {
    this.clearCurrentUser();
    app.showAuth();
    document.getElementById('login-username').value = '';
    document.getElementById('login-password').value = '';
  },

  showRegister() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('register-form').style.display = 'block';
    document.getElementById('register-error').textContent = '';
  },

  showLogin() {
    document.getElementById('register-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('login-error').textContent = '';
  }
};
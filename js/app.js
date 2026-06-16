const app = {
  init() {
    const user = auth.getCurrentUser();
    if (user) {
      this.showDashboard();
    } else {
      this.showAuth();
    }
  },

  showAuth() {
    document.getElementById('auth-section').style.display = 'flex';
    document.getElementById('dashboard-section').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('register-form').style.display = 'none';
  },

  showDashboard() {
    const user = auth.getCurrentUser();
    if (!user) {
      this.showAuth();
      return;
    }

    document.getElementById('auth-section').style.display = 'none';
    document.getElementById('dashboard-section').style.display = 'block';
    document.getElementById('display-user').textContent = `Welcome, ${user.username}`;

    students.renderTable();
    students.updateStats();
  }
};

document.addEventListener('DOMContentLoaded', () => app.init());
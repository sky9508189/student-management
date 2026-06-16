const students = {
  getAll() {
    return JSON.parse(localStorage.getItem('sms_students') || '[]');
  },

  saveAll(data) {
    localStorage.setItem('sms_students', JSON.stringify(data));
  },

  generateId() {
    const students = this.getAll();
    if (students.length === 0) return 'STU001';
    const maxNum = Math.max(
      ...students.map(s => parseInt(s.id.replace('STU', ''), 10))
    );
    return 'STU' + String(maxNum + 1).padStart(3, '0');
  },

  renderTable(data) {
    const tbody = document.getElementById('student-table-body');
    const noRecords = document.getElementById('no-records');
    const list = data || this.getAll();

    tbody.innerHTML = '';

    if (list.length === 0) {
      noRecords.style.display = 'block';
      return;
    }

    noRecords.style.display = 'none';

    list.forEach(student => {
      const passing = parseFloat(student.marks) >= 40;
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${student.roll}</td>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.phone}</td>
        <td>${student.marks}</td>
        <td class="${passing ? 'status-pass' : 'status-fail'}">${passing ? 'Pass' : 'Fail'}</td>
        <td>
          <button class="btn-edit" onclick="students.editStudent('${student.id}')">Edit</button>
          <button class="btn-delete" onclick="students.deleteStudent('${student.id}')">Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  },

  updateStats() {
    const students = this.getAll();
    document.getElementById('total-students').textContent = students.length;

    const passing = students.filter(s => parseFloat(s.marks) >= 40).length;
    document.getElementById('passing-count').textContent = passing;
    document.getElementById('failing-count').textContent = students.length - passing;

    const avg = students.length > 0
      ? (students.reduce((sum, s) => sum + parseFloat(s.marks), 0) / students.length).toFixed(1)
      : '0';
    document.getElementById('avg-marks').textContent = avg;
  },

  showAddForm() {
    document.getElementById('form-title').textContent = 'Add Student';
    document.getElementById('form-submit-btn').textContent = 'Save';
    document.getElementById('edit-id').value = '';
    document.getElementById('student-name').value = '';
    document.getElementById('student-roll').value = '';
    document.getElementById('student-email').value = '';
    document.getElementById('student-phone').value = '';
    document.getElementById('student-marks').value = '';
    document.getElementById('form-error').textContent = '';
    document.getElementById('student-form').style.display = 'block';
    document.getElementById('student-name').focus();
  },

  hideForm() {
    document.getElementById('student-form').style.display = 'none';
    document.getElementById('form-error').textContent = '';
  },

  saveStudent() {
    const name = document.getElementById('student-name').value.trim();
    const roll = document.getElementById('student-roll').value.trim();
    const email = document.getElementById('student-email').value.trim();
    const phone = document.getElementById('student-phone').value.trim();
    const marks = document.getElementById('student-marks').value.trim();
    const editId = document.getElementById('edit-id').value;
    const errorEl = document.getElementById('form-error');

    if (!name || !roll || !email || !phone || !marks) {
      errorEl.textContent = 'All fields are required.';
      return;
    }

    const marksNum = parseFloat(marks);
    if (isNaN(marksNum) || marksNum < 0 || marksNum > 100) {
      errorEl.textContent = 'Marks must be between 0 and 100.';
      return;
    }

    const allStudents = this.getAll();

    const duplicateRoll = allStudents.find(
      s => s.roll.toLowerCase() === roll.toLowerCase() && s.id !== editId
    );
    if (duplicateRoll) {
      errorEl.textContent = 'Roll number already exists.';
      return;
    }

    if (editId) {
      const index = allStudents.findIndex(s => s.id === editId);
      if (index !== -1) {
        allStudents[index] = { ...allStudents[index], name, roll, email, phone, marks: marksNum.toString() };
      }
    } else {
      allStudents.push({
        id: this.generateId(),
        name,
        roll,
        email,
        phone,
        marks: marksNum.toString()
      });
    }

    this.saveAll(allStudents);
    this.hideForm();
    this.filterStudents();
    this.updateStats();
  },

  editStudent(id) {
    const students = this.getAll();
    const student = students.find(s => s.id === id);
    if (!student) return;

    document.getElementById('form-title').textContent = 'Edit Student';
    document.getElementById('form-submit-btn').textContent = 'Update';
    document.getElementById('edit-id').value = id;
    document.getElementById('student-name').value = student.name;
    document.getElementById('student-roll').value = student.roll;
    document.getElementById('student-email').value = student.email;
    document.getElementById('student-phone').value = student.phone;
    document.getElementById('student-marks').value = student.marks;
    document.getElementById('form-error').textContent = '';
    document.getElementById('student-form').style.display = 'block';
    document.getElementById('student-name').focus();
  },

  deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) return;

    let students = this.getAll();
    students = students.filter(s => s.id !== id);
    this.saveAll(students);
    this.filterStudents();
    this.updateStats();
  },

  filterStudents() {
    const query = document.getElementById('search-input').value.trim().toLowerCase();
    const students = this.getAll();

    if (!query) {
      this.renderTable(students);
      return;
    }

    const filtered = students.filter(s =>
      s.name.toLowerCase().includes(query) ||
      s.roll.toLowerCase().includes(query)
    );
    this.renderTable(filtered);
  },

  exportCSV() {
    const students = this.getAll();
    if (students.length === 0) {
      alert('No students to export.');
      return;
    }

    const headers = ['Roll No', 'Name', 'Email', 'Phone', 'Marks', 'Status'];
    const rows = students.map(s => [
      s.roll,
      s.name,
      s.email,
      s.phone,
      s.marks,
      parseFloat(s.marks) >= 40 ? 'Pass' : 'Fail'
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.map(c => `"${c}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `students_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  }
};
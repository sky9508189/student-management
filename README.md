# Student Management System

A web-based student record management application built with HTML, CSS, and JavaScript using localStorage for data persistence.

## Features

- **User Authentication** - Register, login, and logout functionality
- **Student CRUD** - Add, edit, delete student records
- **Student Fields** - Name, Roll No, Email, Phone, Marks
- **Search & Filter** - Real-time filtering by name or roll number
- **Statistics Dashboard** - Total students, passing/failing counts, average marks
- **Pass/Fail Status** - Auto-calculated based on marks (pass >= 40)
- **CSV Export** - Download student data as CSV file
- **Responsive Design** - Works on desktop and mobile devices

## Tech Stack

- HTML5
- CSS3 (Flexbox, Grid, Responsive Design)
- Vanilla JavaScript (ES6+)
- localStorage (data persistence)

## Installation

1. Clone or download the repository
2. Open `index.html` in any modern web browser

No server or build tools required.

## Usage

### Registration
1. Open the application
2. Click "Register" to create a new account
3. Enter username, email, and password

### Login
1. Enter your username and password
2. Click "Login" to access the dashboard

### Managing Students
- **Add**: Click "+ Add Student" and fill in the details
- **Edit**: Click "Edit" next to any student record
- **Delete**: Click "Delete" (with confirmation prompt)
- **Search**: Type in the search box to filter by name or roll number
- **Export**: Click "Export CSV" to download all records

## Project Structure

```
student-management-system/
├── index.html          # Main HTML layout
├── css/
│   └── style.css       # Styles and responsive design
├── js/
│   ├── auth.js         # Authentication logic
│   ├── students.js     # Student CRUD operations
│   └── app.js          # App initialization and routing
└── README.md           # Documentation
```

## Screenshots

(Add screenshots here after running the application)

## Future Enhancements

- Backend API integration (Flask/Node.js)
- Database storage (MySQL/MongoDB)
- PDF export functionality
- Profile picture upload
- Pagination for large datasets
- Role-based access control

## License

MIT

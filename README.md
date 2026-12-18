


# Employee Management System

A full-stack web application designed to manage employee records efficiently through a responsive dashboard, secure password hashing, JWT authentication and role-based authorization.

## Features

- Employee CRUD operations
- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Admin and Viewer roles
- Employee search and department filtering
- Employee status management
- Dynamic dashboard statistics
- Responsive user interface
- Protected REST API endpoints
- Authentication rate limiting

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, Bootstrap 5, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Security | Helmet, Express Rate Limit |
| API Testing | Postman |
| Version Control | Git, GitHub |
| Deployment | Render |

## Project Structure

```text
employee-management-system/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── style.css
│   ├── script.js
│   └── auth.js
├── .gitignore
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Authenticate user |
| GET | /api/auth/me | Get authenticated user |
| GET | /api/employees | Retrieve all employees |
| GET | /api/employees/:id | Retrieve employee |
| POST | /api/employees | Create employee |
| PUT | /api/employees/:id | Update employee |
| DELETE | /api/employees/:id | Delete employee |

## Role-Based Access

Admin users can create, view, update and delete employee records.

Viewer users have read-only access to employee records.

## Local Installation

1. Clone the repository.
2. Navigate to the backend folder.
3. Install dependencies using `npm install`.
4. Create a `.env` file using `.env.example`.
5. Configure MongoDB and JWT environment variables.
6. Start the application using `npm run dev`.
7. Open `http://localhost:5000`.

## Live Demo

Deployment URL: https://employee-management-system-7rl3.onrender.com

## Security and Limitations

This application is a learning and portfolio project. Use fictional employee records only. Public registration can be disabled through environment configuration.

Future security improvements include server-side session revocation, stricter input validation and HttpOnly cookie-based authentication.

## Future Enhancements

- Employee attendance management
- Leave management
- Payroll management
- Pagination and advanced reporting
- Password reset functionality
- Automated API testing
- React-based frontend

## Author

Sivaranjani

Developed as a hands-on full-stack web development project.

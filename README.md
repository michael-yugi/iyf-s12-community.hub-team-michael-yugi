# MtaaConnect – CommunityHub

**Tagline: Connecting Communities, One Post at a Time.**

MtaaConnect is a community-based web application developed as part of the IYF Weekend Academy, Season 12 Web Development Program.

The platform provides a digital space where community members can register, create profiles, share posts, interact with content, and participate in discussions.

**Team:** Six members | IYF Weekend Academy, Season 12

---

## Live Links

| Resource | URL |
|---|---|
| Live frontend | https://iyf-s12-community-hub-team-michael.vercel.app |
| GitHub repository | https://github.com/michael-yugi/iyf-s12-community.hub-team-michael-yugi |
| Backend API | Under development |https://iyf-s12-community-hub-team-michael-yugi-2.onrender.com/
| API health check | Not yet deployed |

---

## Project Goal

To build and deploy a responsive community platform that allows users to connect, share information, create discussions, and interact with other members.

The project prioritizes a functional Minimum Viable Product (MVP) before implementing optional features.

## Screenshots

The application includes the following main interfaces:

- Home page – Community introduction and navigation.
- Registration page – New user registration.
- Login page – Existing user authentication.
- Dashboard – Access to authenticated user features.
- Community feed – View and interact with community posts.
- User profiles – View and manage personal information.

*Screenshots can be added here as the application develops.*

---

## Features

### Required MVP Features

| Feature | Description | Status |
|---|---|---|
| User Registration | Create a new account | Implemented |
| User Login | Authenticate existing users | Implemented |
| Authentication | Password hashing and JWT authentication | Implemented in backend |
| Protected Routes | Restrict access to authenticated users | Implemented |
| User Profiles | Create and view user profiles | In progress |
| Posts | Create and read community posts | In progress |
| Comments | Comment on community posts | In progress |
| Responsive Design | Support mobile, tablet and desktop | In progress |

### Optional Features – After MVP

- Search and filter posts.
- Likes and reactions.
- Image uploads.
- Real-time updates using WebSockets.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite |
| Programming Language | JavaScript |
| Styling | CSS3 |
| Navigation | React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Database ODM | Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Password Security | bcryptjs |
| Input Validation | express-validator |
| API Communication | REST API |
| Version Control | Git and GitHub |
| Deployment | Vercel (frontend) |

---

## Project Structure

```text
iyf-s12-community.hub-team-michael-yugi/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── context/
│   ├── services/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── michael-yugi-backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── authController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   └── User.js
│   │
│   ├── routes/
│   │   └── authRoutes.js
│   │
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── index.html
├── package.json
├── package-lock.json
├── CONTRIBUTORS.md
└── README.md
```

---

## Getting Started

### Prerequisites

Install the following tools:

- Node.js
- npm
- Git
- MongoDB Atlas account
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/michael-yugi/iyf-s12-community.hub-team-michael-yugi.git
```

### 2. Navigate to the Project

```bash
cd iyf-s12-community.hub-team-michael-yugi
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Start the Frontend

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### 5. Configure the Backend

Open another terminal:

```bash
cd michael-yugi-backend
```

Install backend dependencies:

```bash
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

On Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
```

Configure the following environment variables inside `.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

**Important:** Never upload your real `.env` file, MongoDB password, or JWT secret to GitHub.

### 6. Start the Backend

```bash
npm run dev
```

The backend runs locally at:

```text
http://localhost:5000
```

The root endpoint is:

```text
http://localhost:5000/
```

---

## API Overview

The backend provides REST API endpoints for authentication and will support the remaining community features.

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Log in an existing user | Public |
| GET | `/api/auth/me` | Get the authenticated user's details | Protected |

Protected endpoints require:

```text
Authorization: Bearer <token>
```

### Planned API Areas

| Area | Functionality |
|---|---|
| Users | User profiles and profile management |
| Posts | Create and retrieve community posts |
| Comments | Create and retrieve comments |
| Authentication | Registration, login and protected access |

*The Posts, Comments and additional User API endpoints will be documented as they are implemented.*

---

## Security

MtaaConnect uses the following security practices:

- Passwords are hashed using bcryptjs before storage.
- JSON Web Tokens are used for authentication.
- Protected routes restrict access to authenticated users.
- Input validation is implemented using express-validator.
- Environment variables store sensitive configuration.
- `.env` and `node_modules` are excluded through `.gitignore`.

---

## Team Responsibilities

The project is developed collaboratively by six team members.

| Member | Responsibility |
|---|---|
| Michael Yugi | Team leadership, project setup, authentication frontend, integration and coordination |
| Florence | Responsive design, shared UI components and styling |
| Stephen | User profiles and profile editing |
| Chukwuma | Authentication backend, user model and JWT middleware |
| Kevin | Posts feature, post model and community feed |
| Aladin | Comments feature, comments API and interface |

Each member is responsible for implementing and demonstrating their assigned feature.

---

## GitHub Collaboration Workflow

The team follows a feature-branch workflow:

1. Create a feature branch.
2. Work on the assigned feature.
3. Commit changes using meaningful commit messages.
4. Push the feature branch to GitHub.
5. Open a Pull Request.
6. Request a teammate's review.
7. Merge after approval.

Direct pushes to the `main` branch are restricted.

### Suggested Branch Names

```text
feature/michael-yugi-authentication-ui
feature/florence-responsive-ui
feature/stephen-user-profiles
feature/chukwuma-auth-api
feature/kevin-posts
feature/aladin-comments
```

---

## Project Status

**Status: Under Development**

The frontend foundation and authentication functionality have been implemented. The backend authentication system has also been developed and tested locally.

The team is continuing with the remaining MVP features:

- User profiles.
- Community posts.
- Comments.
- Frontend and backend integration.
- Responsive testing.
- Deployment and final demonstration.

The priority is to complete and test all required MVP features before introducing optional functionality.

---

## MVP Completion Checklist

- [x] React project setup.
- [x] Frontend registration and login interfaces.
- [x] Frontend authentication flow and protected routes.
- [x] Express backend setup.
- [x] MongoDB Atlas connection.
- [x] User model and password hashing.
- [x] Registration and login API.
- [x] JWT authentication middleware.
- [x] Input validation.
- [ ] User profile functionality.
- [ ] Create and retrieve community posts.
- [ ] Create and retrieve comments.
- [ ] Complete frontend/backend integration.
- [ ] Test mobile, tablet and desktop layouts.
- [ ] Deploy and verify the complete application.

---

## Contributors

See [CONTRIBUTORS.md](https://github.com/michael-yugi/iyf-s12-community.hub-team-michael-yugi/blob/main/CONTRIBUTORS.md) for team contributions, responsibilities and project activities.

## Learning Outcomes

Through this project, the team aims to strengthen skills in:

- React and component-based development.
- Node.js and Express backend development.
- MongoDB database management.
- REST API development and integration.
- Authentication and authorization.
- Git and GitHub collaboration.
- Feature branches and Pull Requests.
- Code reviews and debugging.
- Responsive web development.
- Teamwork and project management.

---

## Acknowledgment

Developed as part of the **IYF Weekend Academy – Season 12 Web Development Program**.

---

**MtaaConnect – Connecting Communities, One Post at a Time.**

# Taskify - Full-Stack Task Management Web Application

Taskify is a high-fidelity, full-stack task management application designed for students and professionals to organize, search, filter, and track active tasks with rich statistical summaries.

## 🚀 Tech Stack

- **Frontend**: React.js + Tailwind CSS + Framer Motion (animations) + Recharts (charts) + Axios + Lucide Icons + Vite (build tool)
- **Backend**: Node.js + Express.js + MVC Architecture
- **Database**: MongoDB + Mongoose Schemas
- **Authentication**: JSON Web Tokens (JWT) + Password hashing with `bcryptjs`
- **Design System**: Responsive Light/Dark themes, Custom scrollbars, Neon border-glows, Glassmorphism panels

---

## 📂 Project Structure

```
h:\fitss/
├── backend/
│   ├── config/db.js          # MongoDB Mongoose connection
│   ├── controllers/          # Business logic handlers
│   │   ├── authController.js # Signup, Signin, profile operations
│   │   └── taskController.js # Task CRUD operations & aggregator statistics
│   ├── middleware/           # Request flow wrappers
│   │   ├── authMiddleware.js # Token decoding & protection checks
│   │   └── errorMiddleware.js# Catching, logging, & operational standardizers
│   ├── models/               # MongoDB Data schemas
│   │   ├── User.js           # Password encryption pre-saves & model definition
│   │   └── Task.js           # User reference ownership & task definitions
│   ├── routes/               # Express endpoints mappings
│   │   ├── authRoutes.js     # Signup / signin route list
│   │   └── taskRoutes.js     # SECURED CRUD & statistics routes
│   ├── .env.example          # Environment variables template
│   ├── server.js             # Entry Express main file
│   └── package.json          # Server dependencies
│
└── frontend/
    ├── src/
    │   ├── assets/           # Media files & image SVGs
    │   ├── components/       # Reusable layout elements
    │   │   ├── Layout.jsx    # Responsive sidebar & mobile header
    │   │   ├── TaskCard.jsx  # Framer Motion animated task layout tiles
    │   │   ├── TaskForm.jsx  # Modal for editing/adding tasks
    │   │   ├── DashboardStats.jsx # Stats tiles & Recharts priority breakdown
    │   │   └── LoadingSpinner.jsx # Loaders, skeleton fallbacks
    │   ├── context/          # React Context API wrappers
    │   │   ├── AuthContext.jsx # Signup/login API sessions orchestrator
    │   │   ├── ThemeContext.jsx# Dark/light theme mode class toggler
    │   │   └── ToastContext.jsx# Sliding overlay custom alerts stack
    │   ├── pages/            # Page view controllers
    │   │   ├── Dashboard.jsx # Stat insights overview & urgent priority grid
    │   │   ├── Tasks.jsx     # Workspace search, sort filters, and list views
    │   │   ├── Profile.jsx   # Metrics, details, and sign out control
    │   │   ├── Login.jsx     # Glassmorphic Login interface
    │   │   └── Register.jsx  # Glassmorphic Registration interface
    │   ├── utils/
    │   │   └── api.js        # Axios instance configured with JWT request interceptors
    │   ├── App.jsx           # Routing configuration & route protection wraps
    │   ├── index.css         # Styling directives, animations, and custom scrollbars
    │   └── main.jsx          # Root React bootstrapping file
    ├── index.html            # Main HTML document with SEO metadata details
    ├── tailwind.config.js    # Tailwind styling rules
    ├── postcss.config.js     # PostCSS loader plugins
    └── package.json          # React template & package list
```

---

## 🛠️ Local Installation & Setup

Ensure you have [Node.js](https://nodejs.org/) (v16 or higher) and [MongoDB](https://www.mongodb.com/) installed locally.

### Step 1: Clone the workspace or copy files
Ensure the directories are structured under a root folder (e.g. `taskify/`).

### Step 2: Set up the Backend
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install server-side dependencies:
   ```bash
   npm install
   ```
3. Configure the environment variables. The `.env` file has been preconfigured for local use, but you can customize it:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb://localhost:27017/taskmanager
   JWT_SECRET=jwt_secret_default_key_123456
   ```
4. Start the backend development server (using `nodemon`):
   ```bash
   npm run dev
   ```
   *The server will boot on `http://localhost:5000`.*

### Step 3: Set up the Frontend
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd ../frontend
   ```
2. Install client-side dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
   *The client will boot on `http://localhost:5173`.*

---

## 🔒 Environment Variables Reference

### Backend `.env`
| Variable | Description | Default Value |
| :--- | :--- | :--- |
| `PORT` | Network port for Express server listener | `5000` |
| `NODE_ENV` | Runtime environment (`development` / `production`) | `development` |
| `MONGO_URI` | Connection URI string for MongoDB database instance | `mongodb://localhost:27017/taskmanager` |
| `JWT_SECRET` | Secret key used to sign and verify JWT authentication tokens | `jwt_secret_default_key_123456` |

---

## 🌐 API Routes Summary

All task routes require a valid JWT token sent in the headers as:
`Authorization: Bearer <your_jwt_token>`

### Authentication Endpoints (`/api/auth`)
- `POST /register` - Registers a new user. Returns JWT token and user info. (Public)
- `POST /login` - Authenticates user. Returns JWT token and user info. (Public)
- `GET /profile` - Fetches authenticated user credentials details. (Private)

### Tasks Endpoints (`/api/tasks`)
- `POST /` - Creates a new task. (Private)
- `GET /` - Fetches all tasks owned by the active user. Optional query arguments:
  - `search` - Searches keywords within task title/description.
  - `priority` - Filters by priority value (`All`, `High`, `Medium`, `Low`).
  - `status` - Filters by completion status (`All`, `Incomplete`, `Completed`).
  - `sort` - Sorts list (`newest`, `oldest`, `dueDateAsc`, `dueDateDesc`).
- `GET /stats` - Aggregates counts and priority chart distributions for the dashboard views. (Private)
- `PUT /:id` - Modifies task properties or completion toggles. (Private, Owner-only)
- `DELETE /:id` - Permanently deletes task. (Private, Owner-only)

---

## 📤 GitHub Upload Guide

To push this codebase to a public/private GitHub repository, open your terminal at the root workspace (`h:\fitss`) and run the following command sequence:

1. **Initialize Git local repository**:
   ```bash
   git init
   ```
2. **Review tracked files**:
   Ensure node_modules and env configuration are ignored. A standard `.gitignore` file should look like this:
   ```
   # ignore node_modules
   node_modules/
   dist/
   .env
   .DS_Store
   ```
3. **Add all files to staging**:
   ```bash
   git add .
   ```
4. **Commit local files**:
   ```bash
   git commit -m "feat: Initial commit for Full-Stack Task Management Web Application"
   ```
5. **Create a fresh repository on GitHub** (without Readme or Gitignore templates).
6. **Link and push codebase to your remote repository**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

---

## ☁️ Deployment Guide

This project is fully structured and prepared for instant deployment.

### Backend Deployment (on Render)
Render is a premium hosting service ideal for Node.js API backends:
1. Log in to [Render](https://render.com/) and click **New > Web Service**.
2. Link your GitHub repository.
3. In the configuration details:
   - **Environment**: `Node`
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Expand the **Advanced / Environment Variables** section and insert:
   - `PORT` = `10000` (Render's standard listening port)
   - `NODE_ENV` = `production`
   - `MONGO_URI` = *Your MongoDB Atlas connection string*
   - `JWT_SECRET` = *A strong random secret string*
5. Click **Create Web Service**. Once deployed, copy your service URL (e.g. `https://taskify-api.onrender.com`).

### Frontend Deployment (on Vercel)
Vercel is the premier, lightning-fast hosting platform for static and React single-page applications:
1. Log in to [Vercel](https://vercel.com/) and click **Add New > Project**.
2. Connect your GitHub repository.
3. Select your repository, and in the configure options:
   - **Framework Preset**: `Vite` (automatically detected)
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Expand the **Environment Variables** section and insert:
   - `VITE_API_URL` = `https://YOUR_BACKEND_RENDER_URL/api` (e.g. `https://taskify-api.onrender.com/api`)
5. Click **Deploy**. Vercel will build and launch your application!

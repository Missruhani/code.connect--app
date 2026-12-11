<div align="center">

# 🚀 &lt;code.connect/&gt;

**A Full-Stack MERN Developer Social Hub for Sharing Code Snippets & Discovering Tech**

[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express_5-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![JWT](https://img.shields.io/badge/JWT_&_bcrypt-6B21A8?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)

[📸 Screenshots](#-screenshots) •
[✨ Key Features](#-key-features) •
[🏗️ Architecture](#️-architecture) •
[🛠️ Tech Stack](#️-tech-stack) •
[🚀 Run Locally](#-run-locally)

</div>

---

## 📸 Screenshots

| 🌙 Live Code Feed (Dark Mode) | ☀️ Settings & Dual Theme (Light Mode) |
| :---: | :---: |
| ![Live Code Feed](feed.png) | ![Light Mode Settings](light%20mode.png) |
| **🌍 Explore & Most-Liked Snippets** | **🔥 Current Topics & Language Counts** |
| ![Explore Page](explore.png) | ![Current Topics](current%20topics.png) |

<details>
<summary><b>🖼️ Click to view more screens (Community, Create Post, Discover, Auth & Footer)</b></summary>
<br>

| 👥 Developer Community | ✍️ Create a New Post |
| :---: | :---: |
| ![Community Page](community.png) | ![Create Post](create%20new%20post.png) |
| **🧭 Discover Code & Developers** | **🔐 Login Page** |
| ![Discover Page](discover.png) | ![Login Page](log%20in.png) |
| **📝 Developer Registration** | **📌 Navigation Footer** |
| ![Sign Up Page](sign%20up.png) | ![Footer](footer.png) |

</details>

---

## ✨ Key Features

| Feature | What It Does |
| :--- | :--- |
| **🔐 Secure Auth** | Sign up & log in with salted **bcrypt** password hashing and **JWT** tokens (`AuthContext.jsx`). |
| **💻 Code Feed** | Post syntax-formatted code snippets, like/unlike in real time, and delete your own posts. |
| **🔍 Smart Discovery** | Search by keyword/author, view most-liked snippets (**Explore**), and track active languages (**Current Topics**). |
| **👤 Developer Profiles** | Personalized profile dashboards showing bio, education, current work, and user-specific posts. |
| **🌗 Dark / Light Mode** | Instant theme switching across the whole UI using native CSS variables (`data-theme`). |

---

## 🏗️ Architecture

```mermaid
flowchart LR
    A[💻 React 19 + Vite<br/>Port 5173] -->|JWT Bearer Token| B[🔀 API Client<br/>src/api/client.js]
    B -->|REST JSON| C[⚙️ Node.js + Express 5<br/>Port 5000]
    C -->|Auth Middleware| D[🔐 JWT + bcryptjs]
    D -->|Mongoose ODM| E[(🍃 MongoDB Atlas<br/>Users & Posts)]
```

---

## 🛠️ Tech Stack

* **Frontend:** React 19, Vite 8, React Router DOM 7, Lucide Icons, Pure CSS3 (Grid, Flexbox, CSS Variables)
* **Backend:** Node.js, Express 5, Mongoose 9, CORS, dotenv
* **Database & Auth:** MongoDB Atlas, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`

<br>

<details>
<summary><b>🔌 Click to view REST API Endpoints</b></summary>
<br>

| Method | Endpoint | Access | Action |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/signup` | Public | Register a new user & issue JWT |
| `POST` | `/api/auth/login` | Public | Log in & issue JWT |
| `GET` | `/api/auth/me` | Protected | Get logged-in user profile |
| `GET` | `/api/posts` | Public | Fetch all posts (supports `?search=`) |
| `GET` | `/api/posts/user/:userId` | Public | Fetch posts by a specific user |
| `POST` | `/api/posts` | Protected | Create a new code post |
| `PUT` | `/api/posts/:id/like` | Protected | Like or unlike a post |
| `DELETE` | `/api/posts/:id` | Protected | Delete own post |

</details>

<details>
<summary><b>📁 Click to view Project Folder Structure</b></summary>
<br>

```text
code.connect app/
├── server/                  # Node.js & Express Backend
│   ├── config/db.js         # MongoDB Atlas connection
│   ├── controllers/         # Auth & Post logic
│   ├── middleware/          # JWT token verification
│   ├── models/              # User & Post Mongoose schemas
│   ├── routes/              # /api/auth & /api/posts routes
│   ├── seed.js              # Demo users & posts seeder
│   └── server.js            # Express entry point (Port 5000)
├── src/                     # React Frontend
│   ├── api/client.js        # Fetch wrapper with JWT headers
│   ├── components/          # Navbar, Dashboardsidebar, Footer, ProtectedRoute
│   ├── context/             # Global AuthContext
│   ├── Pages/               # Home, Login, Signup, CreatePost, Profile, Explore, CurrentTopics, Settings, GenericPage
│   ├── App.css              # Dark & Light theme variables
│   └── App.jsx              # Routes & layout
└── .gitignore               # Blocks node_modules & .env secrets
```

</details>

---

## 🚀 Run Locally

**1. Clone & open the project:**
```bash
git clone [https://github.com/Missruhani/code.connect--app.git](https://github.com/Missruhani/code.connect--app.git)
cd "code.connect app"
```

**2. Start the Backend (`http://localhost:5000`):**
```bash
cd server
npm install
npm run seed   # Optional: loads demo developers & posts
npm run dev
```

> [!IMPORTANT]
> Add a `.env` file inside `server/` before running `npm run dev`:
> ```env
> PORT=5000
> MONGODB_URI=your_mongodb_atlas_uri
> JWT_SECRET=your_secret_key
> ```

**3. Start the Frontend (`http://localhost:5173`):**
Open a second terminal in the root folder:
```bash
npm install
npm run dev
```

> [!TIP]
> **Demo Login (after `npm run seed`):** `aarav@codeconnect.io` or `meera@codeconnect.io` | Password: `password123`

---

<div align="center">

### 👩‍💻 Built by **Miss Ruhani**

[![GitHub](https://img.shields.io/badge/GitHub-Missruhani-6B21A8?style=for-the-badge&logo=github)](https://github.com/Missruhani)

*Star ⭐ this repo if you liked the project!*

</div>

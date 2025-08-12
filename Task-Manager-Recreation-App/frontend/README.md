Employee Task Manager & Recreation Zone

A full-stack web application combining employee task management with an interactive recreation zone for team engagement. Built with a secure authentication system, modern UI components, and real-time data integration.

📌 Features
1.Task Management
Add, view, update, and delete tasks.

Task details include title, description, due date, and priority.

Organized dashboard for easy tracking.

Authentication
Firebase Email/Password Authentication.

Protected routes — only logged-in users can access dashboard and games.

2.Recreation Zone
Fully implemented Tic Tac Toe game.

Placeholder cards for upcoming games.

User-specific win tracking stored in Firestore.

🛠 Tech Stack

Frontend
React 19 — Component-based UI development

React Router DOM 7 — Client-side routing

React Bootstrap — UI styling

Bootstrap 5 — Responsive design

Firebase 12 — Authentication & Firestore

GraphQL Request — API queries

Backend
Node.js & Express — Server-side framework

GraphQL — API layer

MongoDB + Mongoose — Database

dotenv — Environment variable management

CORS — Cross-origin resource sharing

⚙️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/Swedha-P/TaskFlow-Group-project-Sem3.git
cd Task-Manager-Recreation-App

2️⃣ Backend Setup
cd backend
npm install

Create .env file inside backend/:
PORT=5000
MONGO_URI=your_mongodb_connection_string
Run backend server:
npm start

3️⃣ Frontend Setup
cd ../frontend
npm install
Create firebaseConfig.js inside src/ with your Firebase credentials:

Run frontend:
npm run dev

🚀 Usage
Sign up / Log in via the Firebase Authentication system.

Create and manage tasks from the dashboard.

Navigate to Recreation Zone to play games and track wins.

Your task list and recreation stats are saved in MongoDB and Firestore respectively.

🔒 Environment Variables
Variable Description
PORT Backend server port
MONGO_URI MongoDB connection string
Firebase Keys Required in firebaseConfig.js for authentication & Firestore

📦 Scripts
Backend
npm start — Run backend server.

Frontend
npm run dev — Start development server.

npm run build — Build production-ready frontend.

📜 License
This project is licensed under the MIT License — feel free to modify and distribute.

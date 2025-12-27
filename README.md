# PrepMaster – Interview Preparation App (V2)

A full-stack MERN application for interview preparation with learning resources and AI-generated quizzes.

## Project Structure
- **backend/**: Node.js + Express + MongoDB API.
- **frontend/**: React + Vite UI.

## Features
- **Learning Resources**: HR, React, JavaScript, Node.js, Behavioral, etc.
- **Dynamic Quizzes**: 10-question quizzes generated per topic.
- **User Dashboard**: Track performance, average score, and history with visual stats.
- **About Page**: Learn about the mission.

## Prerequisites
1.  **Node.js**: Ensure Node.js is installed.
2.  **MongoDB**: Ensure MongoDB is running locally (default URL: `mongodb://127.0.0.1:27017/prepmaster`).

## How to Run

### Step 1: Start the Backend
1.  Open a terminal (Command Prompt or PowerShell).
2.  Navigate to the `backend` folder:
    ```bash
    cd "C:\Users\Asus\Desktop\Interview preparation app\backend"
    ```
3.  Install dependencies (if not done):
    ```bash
    npm install
    ```
4.  Start the server:
    ```bash
    node server.js
    ```
    *You should see "Server running on port 5000" and "MongoDB Connected".*

### Step 2: Start the Frontend
1.  Open a **new** terminal window.
2.  Navigate to the `frontend` folder:
    ```bash
    cd "C:\Users\Asus\Desktop\Interview preparation app\frontend"
    ```
3.  Install dependencies (if not done):
    ```bash
    npm install
    ```
4.  Start the React app:
    ```bash
    npm run dev
    ```
5.  Open the link shown in the terminal (usually `http://localhost:5173`) in your browser.

## How to Seed New Topics
If you don't see the new topics immediately:
1.  Ensure backend is running.
2.  Use Postman or Curl to POST to `http://localhost:5000/api/topics/seed`.
3.  OR simply wait, the frontend handles seeding if topics are empty, but since DB persists, you might need to trigger it manually or clear the DB using MongoDB Compass/Shell.
4. **Pro Tip**: You can clear the database to see fresh data by running `db.learningtopics.drop()` in your mongo shell.

# React Frontend with Node.js Backend

## Project Overview

This project demonstrates a basic full-stack application where:

- The **backend** is built using **Node.js** to create an HTTP server.
- The server serves **JSON data** through an API endpoint.
- The **frontend** is built using **React**.
- React uses the **`useEffect` hook** to fetch data from the Node.js server.
- The fetched data is then **displayed dynamically** in the React frontend.

## Backend (Node.js)

- A simple HTTP server is created using Node.js.
- The server listens on a specified port and returns JSON data when accessed.

## Frontend (React)

- The React app fetches data from the backend API using the `fetch` API inside the `useEffect` hook.
- The data is stored in React state using the `useState` hook.
- The frontend dynamically renders the data as part of the UI.

## How It Works

1. When the React component mounts, the `useEffect` hook triggers a fetch request to the backend server.
2. The server responds with JSON data.
3. React updates its state with the fetched data.
4. The updated data is displayed on the webpage.

## Technologies Used

- React (Frontend)
- Node.js (Backend)
- HTTP module (Node.js server)
- JavaScript (ES6+ features)
- `useEffect` and `useState` hooks in React

## How to Run

1. Navigate to backend folder then run node server.js
2. Naviage to client folder and run the React frontend app using npm run dev.
3. The frontend will fetch and display data from the backend automatically.

---

Feel free to customize this README based on your project specifics!

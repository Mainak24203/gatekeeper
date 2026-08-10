# Gatekeeper — Visitor Management System

Full-stack visitor management system built with React, Vite, Express, JWT and MongoDB.

## Structure

```text
Gatekeeper/
├── client/
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── api.js
│       └── styles.css
├── server/
│   ├── server.js
│   ├── seed.js
│   ├── package.json
│   └── .env.example
├── .gitignore
└── README.md
```

## Local setup

Create `server/.env` from `.env.example`, then add your MongoDB URI and JWT secret.

Backend:
`cd server`
`npm install`
`npm run seed`
`npm run dev`

Frontend:
`cd client`
`npm install`
`npm run dev`

Demo login: `admin@gatekeeper.local` / `Admin@123`

For deployment, host the React client on Vercel, the Express server on Render, and MongoDB on MongoDB Atlas.

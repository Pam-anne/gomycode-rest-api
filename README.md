# GoMyCode Checkpoint — REST API (with Postman Certification)

A CRUD **REST API** for managing users, built with **Express** and **Mongoose**
on top of **MongoDB** (local or Atlas). Environment variables are managed with
`dotenv`, and every route is meant to be tested with **Postman**.

## 📁 Folder Structure

```
gomycode-rest-api/
├── config/
│   ├── .env          # PORT + MONGO_URI (private, git-ignored)
│   └── db.js         # MongoDB connection logic
├── models/
│   └── User.js       # Mongoose User schema + exported model
├── server.js         # Express server and the four routes
├── package.json
└── .gitignore
```

## 🧩 The User model (`models/User.js`)

| Field  | Type   | Rules              |
|--------|--------|--------------------|
| name   | String | required           |
| email  | String | required, unique   |
| age    | Number | optional           |

(`timestamps: true` also adds `createdAt` / `updatedAt`.)

## 📡 API Routes (`server.js`)

| Method | Endpoint         | Description                | Mongoose method          |
|--------|------------------|----------------------------|--------------------------|
| GET    | `/api/users`     | Return all users           | `User.find()`            |
| POST   | `/api/users`     | Add a new user             | `new User().save()`      |
| PUT    | `/api/users/:id` | Edit a user by id          | `findByIdAndUpdate()`    |
| DELETE | `/api/users/:id` | Remove a user by id        | `findByIdAndDelete()`    |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A MongoDB database (local or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

### Setup
```bash
npm install
cp config/.env.example config/.env    # then fill in MONGO_URI (and PORT)
npm start                             # http://localhost:5000
```

## 🧪 Testing with Postman

Point Postman at `http://localhost:5000`:

- **GET** `/api/users` — list all users
- **POST** `/api/users` — Body → raw → JSON:
  ```json
  { "name": "Pamela", "email": "pamela@example.com", "age": 25 }
  ```
- **PUT** `/api/users/<id>` — Body → raw → JSON with the fields to change:
  ```json
  { "age": 26 }
  ```
- **DELETE** `/api/users/<id>` — removes that user

Remember to set the request body type to **JSON** so `express.json()` can parse it.

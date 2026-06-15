# Project 2: Database Integration (CRUD)

## Goal
Connect your API to a database to permanently store data.

## Key Requirements
- Design a simple User schema
- Implement Create, Read, Update, Delete operations
- Prevent duplicate entries

## Key Skills
- SQL/NoSQL basics
- ORM implementation
- Data persistence

## Tech Stack
- Node.js
- Express
- Sequelize (ORM)
- SQLite (database)

## Getting Started

### Install dependencies
```bash
npm install
```

### Run the server
```bash
npm start
```

The server runs on `http://localhost:3000` and creates a `database.sqlite` file automatically on first run.

## User Schema

| Field     | Type    | Notes                          |
|-----------|---------|--------------------------------|
| id        | INTEGER | Primary key, auto-increment    |
| name      | STRING  | Required                       |
| email     | STRING  | Required, unique (no duplicates) |
| createdAt | DATETIME| Auto-generated                 |
| updatedAt | DATETIME| Auto-generated                 |

## API Endpoints

| Method | Route       | Description              |
|--------|-------------|---------------------------|
| GET    | `/`         | Health check               |
| POST   | `/users`    | Create a new user           |
| GET    | `/users`    | Get all users               |
| GET    | `/users/:id`| Get a single user by ID     |
| PUT    | `/users/:id`| Update a user by ID         |
| DELETE | `/users/:id`| Delete a user by ID         |

## Example Usage

### Create a user
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Doe", "email": "jane@example.com"}'
```

### Get all users
```bash
curl http://localhost:3000/users
```

### Get a single user
```bash
curl http://localhost:3000/users/1
```

### Update a user
```bash
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Smith"}'
```

### Delete a user
```bash
curl -X DELETE http://localhost:3000/users/1
```

### Duplicate email attempt (returns 409)
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Another Jane", "email": "jane@example.com"}'
```

## Project Structure
```
project2-database-integration-crud/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   └── User.js
│   ├── controllers/
│   │   └── userController.js
│   ├── routes/
│   │   └── userRoutes.js
│   └── server.js
├── package.json
├── .gitignore
└── README.md
```

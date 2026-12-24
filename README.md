# User Management System

A RESTful User Management API built using Node.js, Express.js, and MongoDB.

## Features
- Create a new user
- Get all users
- Update user details
- Delete users
- Basic Authentication Middleware
- MongoDB Database Integration

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Installation

1. Clone the repository:

```bash
git clone https://github.com/Sanikagod06/Syntecxhub_User_Management_System.git
```

2. Navigate to the project folder:

```bash
cd Syntecxhub_User_Management_System
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
AUTH_USERNAME=your_username
AUTH_PASSWORD=your_password
```

5. Start the server:

```bash
npm start
```

Server runs at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/users | Create User |
| GET | /api/users | Get All Users |
| PUT | /api/users/:id | Update User |
| DELETE | /api/users/:id | Delete User |

All user routes require Basic Authentication.

## Author
Sanika
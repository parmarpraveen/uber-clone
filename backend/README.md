# User Authentication Documentation

This document provides details about the user authentication process (Signup, Login, Profile, and Logout) in the Uber Clone application.

---

## User Registration (Signup)

### Endpoint
**URL:** `/api/auth/signup`  
**Method:** `POST`  
**Auth Required:** No

### Request Body
The request body must be a JSON object containing the following fields:

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `fullname.firstname` | String | Yes | Minimum 3 characters long. |
| `fullname.lastname` | String | No | Minimum 3 characters long. |
| `email` | String | Yes | Must be a valid email address and unique. |
| `password` | String | Yes | Minimum 6 characters long. |

#### Example Request
```json
{
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"
  },
  "email": "john.doe@example.com",
  "password": "securePassword123"
}
```

### Success Response
**Code:** `201 Created`

```json
{
  "message": "User registered successfully",
  "user": {
    "_id": "60d5f9b2f1b2c3a4b5c6d7e8",
    "fullname": {
      "firstname": "John",
      "lastname": "Doe"
    },
    "email": "john.doe@example.com"
  }
}
```

---

## User Login

### Endpoint
**URL:** `/api/auth/login`  
**Method:** `POST`  
**Auth Required:** No

### Request Body
The request body must be a JSON object containing the following fields:

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `email` | String | Yes | Must be a valid email address. |
| `password` | String | Yes | Minimum 6 characters long. |

#### Example Request
```json
{
  "email": "john.doe@example.com",
  "password": "securePassword123"
}
```

### Success Response
**Code:** `201 Created`  
**Cookie:** Sets a `token` cookie containing the JWT.

```json
{
  "message": "User logged in successfully",
  "user": {
    "_id": "60d5f9b2f1b2c3a4b5c6d7e8",
    "fullname": {
      "firstname": "John",
      "lastname": "Doe"
    },
    "email": "john.doe@example.com"
  }
}
```

### Error Responses

#### Validation Error
**Code:** `400 Bad Request`
```json
{
  "errors": [
    {
      "msg": "Invalid email",
      "param": "email",
      "location": "body"
    }
  ]
}
```

#### Invalid Credentials
**Code:** `400 Bad Request`
```json
{
  "message": "Invalid email or password"
}
```

---

## User Profile

### Endpoint
**URL:** `/api/auth/profile`  
**Method:** `GET`  
**Auth Required:** Yes (JWT Token in Cookie)

### Success Response
**Code:** `200 OK`

```json
{
  "user": {
    "_id": "60d5f9b2f1b2c3a4b5c6d7e8",
    "fullname": {
      "firstname": "John",
      "lastname": "Doe"
    },
    "email": "john.doe@example.com",
    "createdAt": "2023-10-01T12:00:00.000Z",
    "updatedAt": "2023-10-01T12:00:00.000Z"
  }
}
```

### Error Response
**Code:** `401 Unauthorized`
```json
{
  "message": "Unauthorised access"
}
```

---

## User Logout

### Endpoint
**URL:** `/api/auth/logout`  
**Method:** `POST`  
**Auth Required:** Yes (JWT Token in Cookie)

### Success Response
**Code:** `200 OK`  
**Side Effect:** Clears the `token` cookie.

```json
{
  "message": "User logged out successfully"
}
```

---

## Technical Details

### Model (`user.model.js`)
- **Password Hashing:** Passwords are hashed using `bcrypt` before storage.
- **Methods:**
    - `generateAuthToken()`: Generates a JWT signed with `JWT_SECRET` (Expires in 2 days).
    - `comparePassword(password)`: Compares a plain text password with the hashed version in the DB.
    - `hashPassword(password)`: Static method for initial password hashing.

### Middleware (`auth.middleware.js`)
- **authenticate**: 
    - Extracts `token` from cookies.
    - Verifies token using `jsonwebtoken`.
    - Finds the user in the database.
    - Attaches user object to `req.user` for subsequent handlers.

### Routes (`user.routes.js`)
- **Endpoints:**
    - `POST /signup`: Registration with body validation.
    - `POST /login`: Authentication with body validation.
    - `GET /profile`: Fetch authenticated user profile (Protected).
    - `POST /logout`: Logout and clear authentication cookie (Protected).

### Controllers (`user.controller.js`)
- **registerUser**: Handles user creation.
- **logInUser**: Handles authentication and sets `token` cookie.
- **getUserProfile**: Returns user data from `req.user` (populated by middleware).
- **logoutUser**: Clears the authentication cookie.

### Services (`user.services.js`)
- **createUser**: Business logic for new user creation.
- **logInUser**: Business logic for verifying credentials and generating tokens.

# BloodLink Backend API

Node.js and Express backend for BloodLink donor registration and authentication system.

## Features

- **Donor Registration** with comprehensive medical information
- **Secure Authentication** using JWT tokens
- **Password Hashing** with bcryptjs
- **Donor Search** by blood group and location
- **Profile Management** for registered donors
- **Input Validation** and sanitization
- **Rate Limiting** and security headers
- **MongoDB Integration** with Mongoose

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Express Validator for input validation
- Helmet for security headers
- Express Rate Limit for DDOS protection

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
```

3. Update `.env` file with your configuration:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/bloodlink
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

4. Make sure MongoDB is running on your system

5. Start the server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication Routes (`/api/auth`)

#### POST `/api/auth/register`
Register a new donor

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phoneNumber": "9876543210",
  "age": 25,
  "gender": "Male",
  "city": "New York",
  "state": "NY",
  "pinCode": "100001",
  "bloodGroup": "A+",
  "lastDonationDate": "2023-01-15",
  "emergencyContactPerson": "Jane Doe",
  "emergencyContactNumber": "9876543211",
  "password": "password123"
}
```

#### POST `/api/auth/login`
Login donor

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### GET `/api/auth/me`
Get current donor profile (protected)

**Headers:**
```
Authorization: Bearer <jwt_token>
```

### Donor Routes (`/api/donors`)

#### GET `/api/donors`
Get all donors with optional filters

**Query Parameters:**
- `bloodGroup`: Filter by blood group (A+, A-, B+, B-, AB+, AB-, O+, O-)
- `city`: Filter by city
- `state`: Filter by state

#### GET `/api/donors/search`
Search donors by blood group and location

#### GET `/api/donors/blood-groups`
Get all available blood groups

#### GET `/api/donors/cities`
Get all available cities

#### GET `/api/donors/:id`
Get donor by ID (public profile)

#### PUT `/api/donors/profile`
Update donor profile (protected)

#### DELETE `/api/donors/account`
Delete donor account (protected)

### Health Check

#### GET `/api/health`
Check API health status

## Database Schema

### Donor Model

```javascript
{
  fullName: String (required, 2-50 chars),
  email: String (required, unique, valid email),
  phoneNumber: String (required, unique, 10 digits),
  age: Number (required, 18-65),
  gender: String (required, enum: ['Male', 'Female', 'Other']),
  city: String (required),
  state: String (required),
  pinCode: String (required, 6 digits),
  bloodGroup: String (required, enum: blood groups),
  lastDonationDate: Date (required),
  emergencyContactPerson: String (required),
  emergencyContactNumber: String (required, 10 digits),
  password: String (required, min 6 chars),
  isAvailable: Boolean (default: true),
  totalDonations: Number (default: 0),
  lastLogin: Date,
  profileCompleted: Boolean (default: true)
}
```

## Security Features

- **Password Hashing**: All passwords are hashed using bcryptjs with salt rounds of 12
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: All inputs are validated and sanitized
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Security Headers**: Helmet middleware for additional security
- **CORS**: Configured for frontend domain only

## Error Handling

All API responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // response data
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error message",
  "errors": [
    // validation errors (if any)
  ]
}
```

## Development

The API includes comprehensive error logging and validation. Check the console for detailed error messages during development.

## Production Deployment

1. Set `NODE_ENV=production`
2. Use a strong JWT secret
3. Configure MongoDB with authentication
4. Set up proper CORS origin
5. Use HTTPS
6. Set up monitoring and logging

## License

MIT

# BloodLink Backend Setup Guide

## Prerequisites

1. **Node.js** (v14 or higher)
2. **MongoDB** (installed and running)
3. **Git** (for cloning)

## Setup Instructions

### 1. Install Dependencies

Navigate to the backend directory and install all required packages:

```bash
cd backend
npm install
```

### 2. Environment Configuration

Copy the example environment file:

```bash
cp .env.example .env
```

Update the `.env` file with your configuration:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/bloodlink

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# CORS Configuration
FRONTEND_URL=http://localhost:3000
```

### 3. Start MongoDB

Make sure MongoDB is running on your system:

**Windows:**
```bash
# If MongoDB is installed as a service
net start MongoDB

# Or run directly
"C:\Program Files\MongoDB\Server\X.X\bin\mongod.exe" --dbpath "C:\data\db"
```

**Mac/Linux:**
```bash
# Start MongoDB service
sudo systemctl start mongod

# Or run directly
mongod --dbpath /path/to/your/db
```

### 4. Start the Backend Server

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The server should start on `http://localhost:5000`

### 5. Test the API

You can test the API endpoints using curl or Postman:

**Health Check:**
```bash
curl http://localhost:5000/api/health
```

**Register a Donor:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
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
    "password": "Password123"
  }'
```

## Frontend Integration

### 1. Update Frontend Environment

Create or update `.env` file in the frontend root:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 2. Start Frontend

```bash
cd ..
npm start
```

The frontend should now be able to communicate with the backend.

## API Documentation

### Authentication Endpoints

- `POST /api/auth/register` - Register new donor
- `POST /api/auth/login` - Login donor
- `GET /api/auth/me` - Get current donor profile

### Donor Endpoints

- `GET /api/donors` - Get all donors (with filters)
- `GET /api/donors/search` - Search donors
- `GET /api/donors/blood-groups` - Get available blood groups
- `GET /api/donors/cities` - Get available cities
- `PUT /api/donors/profile` - Update donor profile
- `DELETE /api/donors/account` - Delete donor account

## Security Features

- **Password Hashing**: All passwords are hashed using bcryptjs
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: All inputs are validated and sanitized
- **Rate Limiting**: Protection against brute force attacks
- **CORS**: Configured for specific frontend domain
- **Security Headers**: Additional protection via Helmet

## Common Issues

### MongoDB Connection Error

```
MongoDB connection error: MongooseServerSelectionError
```

**Solution:** Make sure MongoDB is running and the connection string is correct.

### Port Already in Use

```
Error: listen EADDRINUSE :::5000
```

**Solution:** Either change the PORT in `.env` or kill the process using the port:

```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### JWT Secret Error

```
JsonWebTokenError: invalid signature
```

**Solution:** Make sure the JWT_SECRET is set in `.env` and the frontend is using the correct API URL.

## Development Tips

1. **Use nodemon** for automatic server restart during development
2. **Check console logs** for detailed error messages
3. **Use Postman** or similar tools to test API endpoints
4. **Keep MongoDB running** in a separate terminal
5. **Monitor network requests** in browser dev tools

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production`
2. Use a strong JWT secret
3. Configure MongoDB with authentication
4. Set up proper CORS origin
5. Use HTTPS
6. Set up monitoring and logging
7. Use a process manager like PM2

## Support

If you encounter any issues:

1. Check the console logs for detailed error messages
2. Verify all environment variables are set correctly
3. Ensure MongoDB is running and accessible
4. Check that ports are not blocked by firewall

## Database Schema

The application uses a single `donors` collection with the following structure:

```javascript
{
  fullName: String,
  email: String (unique),
  phoneNumber: String (unique),
  age: Number,
  gender: String,
  city: String,
  state: String,
  pinCode: String,
  bloodGroup: String,
  lastDonationDate: Date,
  emergencyContactPerson: String,
  emergencyContactNumber: String,
  password: String (hashed),
  isAvailable: Boolean,
  totalDonations: Number,
  lastLogin: Date,
  profileCompleted: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

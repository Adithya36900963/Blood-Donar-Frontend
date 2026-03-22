# Blood Donor Website

A full-stack Blood Donor website built with React (frontend) and Express + MongoDB (backend).

## Features

- **Authentication**: Donor registration and login with JWT and bcrypt
- **Donor Profile**: View and edit personal details, track last donation date, and get personalized diet plans
- **Find Donors**: Public search functionality by location and blood group
- **About Us**: Information about blood donation benefits and blood group compatibility
- **Responsive Design**: Clean, modern UI built with TailwindCSS

## Tech Stack

### Frontend
- React 18
- React Router
- Axios
- TailwindCSS
- Lucide React (icons)

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- bcrypt (password hashing)
- JWT (authentication)
- express-validator (validation)

## Project Structure

```
/
├── client/                 # React frontend (current directory)
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # Auth context
│   │   ├── utils/          # Utilities and API helpers
│   │   └── App.tsx         # Main app component
│   └── package.json
│
├── server/                 # Express backend
│   ├── config/             # Database configuration
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── middleware/         # Auth middleware
│   └── server.js           # Entry point
```

## Installation & Setup

### Prerequisites
- Node.js (v18+)
- MongoDB installed and running locally
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the server directory:
```bash
MONGODB_URI=mongodb://localhost:27017/blood-donor
JWT_SECRET=your_secure_jwt_secret_key_here
PORT=5000
```

4. Start MongoDB (if not already running):
```bash
# On macOS/Linux
mongod

# On Windows
net start MongoDB
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. In the project root directory, install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new donor
- `POST /api/auth/login` - Login donor

### User Profile
- `GET /api/users/profile/:id` - Get user profile (protected)
- `PUT /api/users/profile/:id` - Update user profile (protected)

### Donors Search
- `GET /api/donors` - Search donors with query parameters:
  - `country`
  - `state`
  - `city`
  - `mandal`
  - `bloodGroup`

## Features in Detail

### 1. Authentication
- Secure registration with password hashing using bcrypt
- JWT-based authentication
- Protected routes for authenticated users only

### 2. Donor Profile Management
- Edit personal information
- Update last donated date
- Automatic age calculation from DOB
- Personalized recovery diet plan based on donation date

### 3. Find Donors
- Public search without authentication
- Filter by location (country, state, city, mandal)
- Filter by blood group
- Display donor details with contact information

### 4. About Us
- Blood donation benefits
- Blood group compatibility chart
- Eligibility requirements
- Universal donor and receiver information

### 5. Diet Plan Feature
When a donor enters their last donation date, the system provides a customized diet plan based on recovery phase:
- **Immediate Recovery (0-7 days)**: Focus on hydration and iron-rich foods
- **Recovery Phase (1-4 weeks)**: Continued nutrition support
- **Maintenance Phase**: General health maintenance

## Usage

1. **Register**: Create a new donor account with all required information
2. **Login**: Access your profile using email and password
3. **Search Donors**: Use the home page to find donors by location and blood group
4. **Manage Profile**: Update your information and track donations
5. **Learn**: Visit the About page to understand blood donation

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- Input validation with express-validator
- Secure HTTP headers with CORS

## Development

### Run Backend in Development Mode
```bash
cd server
npm run dev
```

### Run Frontend in Development Mode
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

## Notes

- Make sure MongoDB is running before starting the backend
- The frontend expects the backend to run on `http://localhost:5000`
- Change the JWT_SECRET in production to a secure random string
- For production deployment, update CORS settings and API URLs

## License

This project is open source and available under the MIT License.

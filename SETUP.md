# TajikistanHotels - Setup Guide

## Prerequisites

- Node.js 18+ (for frontend)
- .NET 10 SDK (for backend)
- PostgreSQL 13+ (already running)
- npm or yarn (for frontend)

---

## Backend Setup (.NET API)

### 1. Navigate to Backend Directory
```bash
cd TajikistanHotels.API
```

### 2. Install Dependencies
```bash
dotnet restore
```

### 3. Build the Project
```bash
dotnet build
```

### 4. Run the Backend
```bash
dotnet run
```

The API will start at `http://localhost:5000`

### 5. Database
- PostgreSQL is automatically configured with:
  - Host: localhost
  - Port: 5432
  - Database: tajikistan_hotels
  - Username: postgres
  - Password: 28022001

- Sample data (5 hotels with rooms) is automatically seeded on first run

---

## Frontend Setup (React)

### 1. Navigate to Frontend Directory
```bash
cd frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create .env File (already created)
The file `.env` should contain:
```
VITE_API_URL=http://localhost:5000/api
```

### 4. Run the Development Server
```bash
npm run dev
```

The frontend will start at `http://localhost:5173`

---

## Running Both Applications

**Terminal 1 - Backend:**
```bash
cd TajikistanHotels.API
dotnet run
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Then open: `http://localhost:5173` in your browser

---

## Test Credentials

Register a new account on the Register page, or use:
- Email: test@example.com
- Password: Test@123

---

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register

### Hotels
- `GET /api/hotels` - Get all hotels with filters
- `GET /api/hotels/{id}` - Get hotel details
- `POST /api/hotels` - Create hotel (admin)

### Bookings
- `GET /api/bookings/my` - Get user's bookings
- `POST /api/bookings` - Create booking
- `DELETE /api/bookings/{id}` - Cancel booking

### Reviews
- `GET /api/reviews/hotel/{hotelId}` - Get hotel reviews
- `POST /api/reviews` - Create review

---

## Features Implemented

### Frontend
✅ Home page with search
✅ Hotel search with filters
✅ Hotel details page
✅ Booking form
✅ User authentication (login/register)
✅ Responsive design with Tailwind CSS
✅ State management with Zustand
✅ API integration with Axios + React Query

### Backend
✅ User authentication with JWT
✅ PostgreSQL database with EF Core
✅ Hotel management API
✅ Booking system
✅ Review system
✅ CORS enabled for frontend
✅ Auto-seeded sample data

---

## Next Steps (for Future Enhancements)

- Add payment integration (Stripe/PayPal)
- Admin dashboard for hotel management
- Email notifications for bookings
- Map integration for hotels
- More advanced filtering options
- Mobile app with React Native
- AI recommendations


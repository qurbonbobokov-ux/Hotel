# Testing Guide - TajikistanHotels MVP

## Complete End-to-End Walkthrough

### Prerequisites
- PostgreSQL running with password: `28022001`
- Both backend and frontend started (see QUICK_START.md)

---

## Test Scenario 1: User Registration & Login

### Step 1: Navigate to Register Page
1. Open http://localhost:5173
2. Click "Register" button in navbar
3. Fill form:
   - Name: John Doe
   - Email: john@example.com
   - Password: Test@123
   - Confirm Password: Test@123
4. Click "Register"
5. ✅ You should be logged in automatically

### Step 2: Test Login/Logout
1. Click "Logout" in navbar
2. Click "Login"
3. Enter: john@example.com / Test@123
4. Click "Login"
5. ✅ Should see "Welcome, John Doe" in navbar

---

## Test Scenario 2: Search Hotels

### Step 1: Basic Search
1. Go to Home page
2. In search form, enter:
   - City: Dushanbe
   - Check-in: 2026-07-15
   - Check-out: 2026-07-18
3. Click "Search"
4. ✅ Should show hotels in Dushanbe

### Step 2: Search with Filters
1. On Search Results page, adjust filters:
   - City: Khujand
   - Price slider: $100 - $200
2. ✅ Should show "Khujand Palace" ($180)

### Step 3: No Results Search
1. City: "NonExistentCity"
2. Click Search
3. ✅ Should show "No hotels found" message

---

## Test Scenario 3: View Hotel Details

### Step 1: Click Hotel Card
1. From search results, click on "Grand Dushanbe Hotel"
2. ✅ Should show:
   - Hotel name and rating
   - Description
   - Amenities list
   - Available rooms
   - Reviews section
   - Booking sidebar

### Step 2: View Room Options
1. On hotel details page, scroll to "Available Rooms" section
2. ✅ Should see 3 room types:
   - Standard Room ($250/night)
   - Deluxe Room ($300/night)
   - Suite ($400/night)

### Step 3: Check Reviews
1. Scroll to "Reviews" section
2. ✅ Should show "No reviews yet" (empty on first run)

---

## Test Scenario 4: Make Booking

### Step 1: Click Book Now (Logged In)
1. Click "Book Now" button on hotel details
2. ✅ Should navigate to booking form

### Step 2: Fill Booking Form
1. Check-in Date: 2026-07-15
2. Check-out Date: 2026-07-18
3. Number of Guests: 2
4. Room Type: Standard Room - $50/night
5. Guest Name: John Doe
6. Guest Email: john@example.com
7. Guest Phone: +992123456789
8. Special Requests: High floor preferred
9. Click "Confirm Booking"
10. ✅ Should show "Booking successful!" and redirect home

### Step 3: Click Book Now (Not Logged In)
1. Logout first
2. Go to any hotel details page
3. Click "Book Now"
4. ✅ Should redirect to login page

---

## Test Scenario 5: View User Bookings

### Step 1: Access Bookings (Future Feature)
1. This functionality needs to be added to navbar
2. Would show all user's bookings with:
   - Hotel name
   - Dates
   - Status
   - Total price
   - Cancel option

---

## Test Scenario 6: API Testing with Curl

### Test Auth Endpoints
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "password": "Test@123"
  }'

# Expected Response:
# {
#   "user": {
#     "id": "...",
#     "name": "Jane Smith",
#     "email": "jane@example.com",
#     "role": "user"
#   },
#   "token": "eyJhbGc..."
# }

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jane@example.com",
    "password": "Test@123"
  }'
```

### Test Hotel Endpoints
```bash
# Get all hotels
curl http://localhost:5000/api/hotels

# Get hotels in Dushanbe
curl "http://localhost:5000/api/hotels?city=Dushanbe"

# Get hotel with price range
curl "http://localhost:5000/api/hotels?minPrice=100&maxPrice=250"

# Get single hotel
curl http://localhost:5000/api/hotels/[HOTEL_ID]
```

### Test Booking Endpoints
```bash
# Create booking (requires auth token)
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer [TOKEN]" \
  -d '{
    "hotelId": "[HOTEL_ID]",
    "roomId": "[ROOM_ID]",
    "checkIn": "2026-07-15T00:00:00",
    "checkOut": "2026-07-18T00:00:00",
    "guests": 2,
    "guestName": "Jane Smith",
    "guestEmail": "jane@example.com",
    "guestPhone": "+992123456789",
    "specialRequests": "Late checkout preferred"
  }'

# Get user's bookings (requires auth)
curl -H "Authorization: Bearer [TOKEN]" \
  http://localhost:5000/api/bookings/my
```

### Test Review Endpoints
```bash
# Get reviews for hotel
curl http://localhost:5000/api/reviews/hotel/[HOTEL_ID]

# Create review (requires auth)
curl -X POST http://localhost:5000/api/reviews \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer [TOKEN]" \
  -d '{
    "hotelId": "[HOTEL_ID]",
    "rating": 5,
    "comment": "Excellent service and amazing views!"
  }'
```

---

## Performance Testing

### Frontend
- Built bundle size: ~337 KB (index-*.js)
- CSS size: ~19.75 KB (gzipped: 4.39 KB)
- Lighthouse score: Check with Chrome DevTools
- Load time: Should be instant on localhost

### Backend
- API response time: Typically <100ms for database queries
- Database queries: Optimized with EF Core includes
- Authentication: JWT tokens issued instantly

---

## Error Testing

### Test Invalid Login
1. Go to login page
2. Enter: fake@email.com / wrongpassword
3. ✅ Should show "Invalid credentials"

### Test Expired/Invalid Token
1. Get a token from login
2. Modify the token string (change a character)
3. Try to make authenticated request
4. ✅ Should return 401 Unauthorized

### Test Missing Required Fields
1. Try to register with empty password
2. Try to book without selecting a room
3. ✅ Should show validation errors

### Test Database Connection
1. If PostgreSQL is offline, backend should fail on startup
2. ✅ Should see connection error in console

---

## Data Verification

### Check Database Content
```sql
-- Connect to PostgreSQL
psql -h localhost -U postgres -d tajikistan_hotels

-- List all hotels
SELECT * FROM hotels;

-- List all bookings
SELECT * FROM bookings;

-- List all reviews
SELECT * FROM reviews;

-- Count rooms by hotel
SELECT hotel_id, COUNT(*) as room_count 
FROM rooms 
GROUP BY hotel_id;
```

---

## Checklist for Final Testing

### Frontend
- [ ] All pages load without errors
- [ ] Responsive design works on mobile
- [ ] Forms submit properly
- [ ] Navigation works between pages
- [ ] Auth state persists on refresh
- [ ] Error messages display
- [ ] Loading states show
- [ ] Search filters work

### Backend
- [ ] API server starts on port 5000
- [ ] Database initializes with seed data
- [ ] Auth endpoints return JWT tokens
- [ ] Hotel endpoints return data
- [ ] Booking endpoints save to database
- [ ] Protected routes require auth
- [ ] CORS allows frontend requests
- [ ] Error responses are formatted

### Integration
- [ ] Frontend can call all API endpoints
- [ ] Bookings save to database
- [ ] User auth persists across refresh
- [ ] Pagination/filtering works
- [ ] Search results update on filter change

### Database
- [ ] 5 sample hotels exist
- [ ] Each hotel has 3+ rooms
- [ ] Sample data is seeded on start
- [ ] Bookings are saved correctly
- [ ] Reviews associate with hotels

---

## Production Readiness Checklist

Before Monday submission:
- [ ] Both apps build without warnings
- [ ] No console errors in browser
- [ ] No unhandled backend exceptions
- [ ] All main user flows work
- [ ] Database is clean (no test garbage)
- [ ] Code is committed to git
- [ ] README documents how to run
- [ ] No hardcoded passwords in code
- [ ] Environment variables are used
- [ ] Error handling is in place

---

## Deployment Commands

### For Demo/Testing
```bash
# Terminal 1
cd /Users/user/Desktop/DOTNET/Final/Hotels/TajikistanHotels.API
dotnet run

# Terminal 2
cd /Users/user/Desktop/DOTNET/Final/Hotels/frontend
npm run dev
```

### For Submission Package
```bash
# Build frontend
cd frontend
npm run build
# Outputs to: frontend/dist/

# Build backend
dotnet build -c Release
# Outputs to: TajikistanHotels.API/bin/Release/net10.0/

# Package everything
# Submit: frontend/dist/ + backend binaries + Readme.md
```

---


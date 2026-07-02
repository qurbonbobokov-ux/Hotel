# Project Structure

```
Hotels/
├── frontend/                          # React 19 Frontend
│   ├── src/
│   │   ├── components/               # Reusable React components
│   │   │   ├── Navbar.tsx            # Top navigation bar
│   │   │   └── Footer.tsx            # Footer component
│   │   ├── pages/                    # Page components (routes)
│   │   │   ├── Home.tsx              # Landing page with search
│   │   │   ├── Search.tsx            # Search results page
│   │   │   ├── HotelDetails.tsx      # Individual hotel page
│   │   │   ├── Booking.tsx           # Booking form page
│   │   │   ├── Login.tsx             # Login page
│   │   │   └── Register.tsx          # Registration page
│   │   ├── services/
│   │   │   └── api.ts                # Axios API client & endpoints
│   │   ├── stores/
│   │   │   └── authStore.ts          # Zustand auth state
│   │   ├── types/
│   │   │   └── index.ts              # TypeScript types
│   │   ├── App.tsx                   # Main app component with routing
│   │   ├── main.tsx                  # Entry point
│   │   ├── index.css                 # Global styles (Tailwind)
│   │   └── App.css                   # App-specific styles
│   ├── index.html                    # HTML template
│   ├── package.json                  # Dependencies
│   ├── tailwind.config.mjs            # Tailwind CSS config
│   ├── postcss.config.mjs             # PostCSS config
│   ├── vite.config.ts                 # Vite bundler config
│   ├── tsconfig.json                  # TypeScript config
│   ├── .env                           # Environment variables
│   └── dist/                          # Build output

├── TajikistanHotels.API/              # ASP.NET Core Backend
│   ├── Models/                        # Domain models
│   │   ├── User.cs                    # User entity
│   │   ├── Hotel.cs                   # Hotel entity
│   │   ├── Room.cs                    # Room entity
│   │   ├── Booking.cs                 # Booking entity
│   │   ├── Review.cs                  # Review entity
│   │   └── Favorite.cs                # Favorite entity
│   ├── Data/
│   │   ├── AppDbContext.cs            # Entity Framework DbContext
│   │   └── DbInitializer.cs           # Seed sample data
│   ├── Services/
│   │   ├── IAuthService.cs (in AuthService.cs)  # Authentication logic
│   │   └── AuthService.cs             # JWT token generation
│   ├── Controllers/                   # API endpoints
│   │   ├── AuthController.cs          # /api/auth endpoints
│   │   ├── HotelsController.cs        # /api/hotels endpoints
│   │   ├── BookingsController.cs      # /api/bookings endpoints
│   │   └── ReviewsController.cs       # /api/reviews endpoints
│   ├── Dto/                           # Data Transfer Objects
│   │   ├── AuthDto.cs                 # Auth request/response
│   │   ├── HotelDto.cs                # Hotel DTO
│   │   ├── BookingDto.cs              # Booking DTO
│   │   └── ReviewDto.cs               # Review DTO
│   ├── Program.cs                     # App configuration & startup
│   ├── appsettings.json               # Database & JWT config
│   ├── TajikistanHotels.API.csproj    # Project file
│   └── bin/obj/                       # Build output

├── global.json                        # .NET SDK version
├── Readme.md                          # Original project spec
├── SETUP.md                           # Detailed setup instructions
├── QUICK_START.md                     # Quick start guide
├── PROJECT_STRUCTURE.md               # This file
├── .gitignore                         # Git ignore rules
└── README.md                          # Main readme

```

---

## Key Features by Layer

### Frontend Architecture
- **React Components**: Functional components with hooks
- **Routing**: React Router for multi-page navigation
- **State Management**: Zustand for auth state
- **Data Fetching**: React Query with Axios
- **Styling**: Tailwind CSS with responsive design
- **Forms**: React Hook Form integration ready

### Backend Architecture
- **Controllers**: RESTful API endpoints
- **Services**: Business logic (AuthService)
- **Data Layer**: Entity Framework Core with PostgreSQL
- **Models**: Strongly-typed domain models
- **DTOs**: Type-safe data transfer objects
- **Configuration**: Centralized in appsettings.json

---

## Database Schema

### Tables Created Automatically
1. **Users** (AspNetUsers) - User accounts with Identity
2. **Hotels** - Hotel information
3. **Rooms** - Room types and availability
4. **Bookings** - Customer bookings
5. **Reviews** - Hotel reviews and ratings
6. **Favorites** - Saved hotels
7. **AspNetRoles** - User roles
8. **AspNetUserRoles** - User role assignments

### Relationships
```
User
├── has many Bookings
├── has many Reviews
└── has many Favorites

Hotel
├── has many Rooms
├── has many Reviews
└── has many Favorites

Room
└── has many Bookings

Booking
├── references User
├── references Hotel
└── references Room

Review
├── references User
└── references Hotel

Favorite
├── references User
└── references Hotel
```

---

## API Routes Summary

### Authentication
```
POST   /api/auth/login          Login user
POST   /api/auth/register       Register new user
```

### Hotels
```
GET    /api/hotels              List hotels (with filters)
GET    /api/hotels/{id}         Get hotel details
POST   /api/hotels              Create hotel [Admin]
```

### Bookings (Requires Auth)
```
GET    /api/bookings/my         Get user's bookings
POST   /api/bookings            Create booking
DELETE /api/bookings/{id}       Cancel booking
```

### Reviews
```
GET    /api/reviews/hotel/{id}  Get hotel reviews
POST   /api/reviews             Create review [Auth]
```

---

## Environment & Configuration

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

### Backend (appsettings.json)
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=tajikistan_hotels;..."
  },
  "JwtSettings": {
    "SecretKey": "...",
    "Issuer": "tajikistan-hotels-api",
    "Audience": "tajikistan-hotels-client"
  }
}
```

---

## Build & Deployment Files

- **frontend/dist/** - Built React app (run: `npm run build`)
- **TajikistanHotels.API/bin/** - Compiled .NET app (run: `dotnet build`)
- **Frontend uses**: Vite for fast builds and HMR
- **Backend uses**: .NET hot-reload in development

---

## Running in Production

**Frontend:**
```bash
npm run build
# Serve dist/ folder with any static hosting
```

**Backend:**
```bash
dotnet publish -c Release
# Host the published files on a .NET server
```

---

## File Organization Principles

✅ **Separation of Concerns**
- Components separated from pages
- Services handle API calls
- Stores handle state
- Models/DTOs define types

✅ **Scalability**
- Easy to add new pages/components
- Easy to add new API endpoints
- Modular controller structure

✅ **Type Safety**
- TypeScript on frontend
- C# strong typing on backend
- DTOs ensure API contracts

✅ **Reusability**
- Shared components (Navbar, Footer)
- Common services (api.ts)
- Generic DTOs and models


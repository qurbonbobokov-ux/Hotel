# 🚀 How to Run TajikistanHotels Project

## 📋 Quick Start (5 minutes)

### ✅ Prerequisites Installed?
- ✅ Node.js (for frontend)
- ✅ .NET SDK (for backend)
- ✅ PostgreSQL (database)
- ✅ Git (optional)

---

## 🔧 Step-by-Step Setup

### **STEP 1: Open 2 Terminal Windows**

You need **2 separate terminals** (one for backend, one for frontend).

**For Mac:**
- Open Terminal 1: `cmd + space` → type "terminal" → enter
- Open Terminal 2: `cmd + space` → type "terminal" → enter

**For Windows:**
- Open Terminal 1: Press `Windows Key` → type "cmd" → enter
- Open Terminal 2: Press `Windows Key` → type "cmd" → enter

---

## 💾 Terminal 1: Start Backend

### **Go to Backend Directory**

```bash
cd /Users/user/Desktop/DOTNET/Final/Hotels/TajikistanHotels.API
```

Or if using Windows:
```bash
cd C:\Users\user\Desktop\DOTNET\Final\Hotels\TajikistanHotels.API
```

### **Start the Backend Server**

```bash
dotnet run
```

### **Wait for:**
```
✅ Application started on http://localhost:5000
✅ Database initialized
✅ Sample data loaded
```

**Keep this terminal open!**

---

## 🎨 Terminal 2: Start Frontend

### **Go to Frontend Directory**

```bash
cd /Users/user/Desktop/DOTNET/Final/Hotels/frontend
```

### **Start the Frontend Development Server**

```bash
npm run dev
```

### **Wait for:**
```
✅ VITE v8.0.16 ready in XXX ms
✅ Local: http://localhost:5173
```

**Keep this terminal open!**

---

## 🌐 Open in Browser

### **Open Your Browser**

Go to:
```
http://localhost:5173
```

### **You Should See:**
✅ Hotel booking homepage  
✅ Blue header with search form  
✅ Features section  
✅ Call-to-action buttons  

---

## 📝 Complete Terminal View

### **Your Screen Should Look Like This:**

```
┌─────────────────────────────────────────┐
│ TERMINAL 1: Backend                     │
├─────────────────────────────────────────┤
│ $ cd .../TajikistanHotels.API          │
│ $ dotnet run                            │
│                                         │
│ Application started on:                 │
│ http://localhost:5000 ✅               │
│ Database initialized ✅                │
│ Sample data loaded ✅                  │
│                                         │
│ (Keep running - don't close)            │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ TERMINAL 2: Frontend                    │
├─────────────────────────────────────────┤
│ $ cd .../frontend                       │
│ $ npm run dev                           │
│                                         │
│ VITE v8.0.16 ready in 200ms ✅        │
│ Local: http://localhost:5173 ✅        │
│                                         │
│ (Keep running - don't close)            │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ BROWSER                                 │
├─────────────────────────────────────────┤
│ http://localhost:5173 ✅               │
│                                         │
│ 🏨 TajikistanHotels                    │
│ Find Your Perfect Hotel                 │
│                                         │
│ [Search Hotel Box]                      │
│                                         │
│ Why Choose Us?                          │
│ [Features Cards]                        │
└─────────────────────────────────────────┘
```

---

## ✨ Test the Application

### **Step 1: Register Account**

1. Click **"Register"** link (top right)
2. Fill in:
   - Name: Your name
   - Email: your.email@example.com
   - Password: password123
3. Click **"Register"**
4. ✅ Account created, auto-logged in

### **Step 2: Search Hotels**

1. Click **"Search Hotels"** (navbar)
2. Try city: "Dushanbe" or "Khujand"
3. Click **"Search"**
4. ✅ See hotel results

### **Step 3: View Hotel Details**

1. Click on any hotel card
2. ✅ See full hotel information
3. See rooms, amenities, reviews
4. See price and booking button

### **Step 4: Make a Booking**

1. Click **"Book Now"** button
2. Fill form:
   - Check-in date
   - Check-out date
   - Number of guests
   - Room type
   - Guest information
3. Click **"Confirm Booking"**
4. ✅ Booking confirmed!

### **Step 5: Admin Dashboard (Optional)**

**To test admin features:**

1. Register new account (will have 'user' role)
2. Open database manager (pgAdmin or DBeaver)
3. Find your user in `users` table
4. Change `role` from 'user' to 'admin'
5. Refresh browser
6. Click **"Admin"** link (purple, navbar)
7. Click **"+ Add Hotel"**
8. Add a new hotel
9. ✅ Hotel appears in list!

---

## 🐛 Troubleshooting

### **Problem: Backend Won't Start**

**Error:** `Connection refused` or `Port already in use`

**Solution:**
```bash
# Kill process on port 5000
# Mac:
lsof -ti:5000 | xargs kill -9

# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

Then try again:
```bash
dotnet run
```

---

### **Problem: Frontend Won't Start**

**Error:** `npm: command not found`

**Solution:**
```bash
# Install Node.js from: https://nodejs.org/
# Then try again:
npm run dev
```

---

### **Problem: Database Connection Error**

**Error:** `Cannot connect to database`

**Solution:**

1. Make sure PostgreSQL is running:
   ```bash
   # Mac:
   brew services start postgresql
   
   # Windows:
   # Check Services or Start PostgreSQL from System Tray
   ```

2. Check credentials in `appsettings.json`:
   ```
   Database: hotels_db
   User: postgres
   Password: 28022001
   Host: localhost
   Port: 5432
   ```

3. If password different, update `appsettings.json`

---

### **Problem: Port 5173 Already in Use**

**Error:** `Port 5173 is already in use`

**Solution:**
```bash
# Kill process on port 5173
# Mac:
lsof -ti:5173 | xargs kill -9

# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

Then try again:
```bash
npm run dev
```

---

### **Problem: Module Not Found Error**

**Error:** `Cannot find module 'react'`

**Solution:**
```bash
# Install dependencies
cd frontend
npm install
npm run dev
```

---

## 📊 What Gets Created

### **Database Tables (Auto-created):**
- ✅ Users (login accounts)
- ✅ Hotels (hotel information)
- ✅ Rooms (room types)
- ✅ Bookings (reservations)
- ✅ Reviews (ratings & comments)
- ✅ Favorites (wishlist)
- ✅ Amenities (features)

### **Sample Data (Auto-loaded):**
- ✅ 5 Hotels (Dushanbe, Khujand)
- ✅ 15 Rooms (3 per hotel)
- ✅ Sample reviews
- ✅ Sample amenities

---

## 🎯 Common URLs

### **Frontend**
```
Home:              http://localhost:5173
Search:            http://localhost:5173/search
Hotel Details:     http://localhost:5173/hotel/1
Booking:           http://localhost:5173/booking
Login:             http://localhost:5173/login
Register:          http://localhost:5173/register
Admin Dashboard:   http://localhost:5173/admin
```

### **Backend API**
```
Base URL:          http://localhost:5000/api

Hotels:            GET /api/hotels
Hotel by ID:       GET /api/hotels/1
Search:            GET /api/hotels?city=Dushanbe

Bookings:          POST /api/bookings
Reviews:           GET /api/reviews/hotel/1

Auth Login:        POST /api/auth/login
Auth Register:     POST /api/auth/register
```

---

## 🔑 Test Accounts

### **Pre-registered Users:**

None! You need to register first.

**To create test account:**
1. Click "Register"
2. Fill in details
3. Account created!

### **For Admin Testing:**

1. Register account
2. Use database to set role = 'admin'
3. Login and test admin features

---

## 📱 Testing Features

### **Quick Test Checklist:**

- [ ] Start backend (Terminal 1)
- [ ] Start frontend (Terminal 2)
- [ ] Open browser at http://localhost:5173
- [ ] Register new account
- [ ] Search for hotels ("Dushanbe")
- [ ] Click hotel to see details
- [ ] Click "Book Now"
- [ ] Fill booking form
- [ ] Click "Confirm Booking"
- [ ] See success message
- [ ] (Optional) Test admin dashboard

---

## 🚨 If Something Goes Wrong

### **1. Check Backend Terminal**
Look for error messages like:
- `Connection refused` - PostgreSQL not running
- `Port already in use` - Kill process on port 5000
- `Database error` - Check database credentials

### **2. Check Frontend Terminal**
Look for error messages like:
- `EADDRINUSE` - Kill process on port 5173
- `Module not found` - Run `npm install`
- `Build error` - Check syntax errors

### **3. Check Browser Console**
Press `F12` in browser:
- Look for red errors
- Check Network tab for API calls
- Look for CORS errors

### **4. Check Logs**
- Backend logs: Check Terminal 1
- Frontend logs: Check Terminal 2
- Database logs: Check PostgreSQL logs

---

## 💡 Tips & Tricks

### **Faster Development:**

```bash
# Auto-refresh on code change
npm run dev

# Hot reload already enabled
# Just edit files and save!
```

### **Debug Backend:**

```bash
# Add DEBUG flag
dotnet run --configuration Debug
```

### **Check Database:**

Use pgAdmin:
```
http://localhost:5050
Email: postgres@example.com
Password: admin
```

Or DBeaver (free app).

---

## 🎓 For Monday Presentation

### **Demo Flow:**

1. **Show Startup (2 min)**
   - Start backend
   - Start frontend
   - Open browser

2. **Show Home Page (1 min)**
   - Clean design
   - Search functionality

3. **Search Hotels (2 min)**
   - Type city
   - See results
   - Show filters

4. **Hotel Details (2 min)**
   - Click hotel
   - Show information
   - Show rooms
   - Show reviews

5. **Make Booking (3 min)**
   - Click "Book Now"
   - Fill form
   - Calculate price
   - Confirm booking
   - Show success

6. **Admin Dashboard (2 min)**
   - Click "Admin"
   - Add new hotel
   - Show in list

7. **Explain Architecture (3 min)**
   - Frontend (React)
   - Backend (.NET)
   - Database (PostgreSQL)
   - API (REST)

**Total: ~15 minutes**

---

## 📞 Quick Reference

### **Start Everything:**
```bash
# Terminal 1
cd /Users/user/Desktop/DOTNET/Final/Hotels/TajikistanHotels.API
dotnet run

# Terminal 2
cd /Users/user/Desktop/DOTNET/Final/Hotels/frontend
npm run dev

# Browser
http://localhost:5173
```

### **Stop Everything:**
```
Terminal 1: Press Ctrl+C
Terminal 2: Press Ctrl+C
```

### **Restart:**
```
Close both terminals
Open new terminals
Run commands again
```

---

## ✅ You're Ready!

Your project is:
- ✅ Complete
- ✅ Working
- ✅ Professional
- ✅ Ready to demo

**Just run it and enjoy!** 🎉

---

## 🎯 Success Indicators

### **Backend Started Successfully:**
```
✅ Application started on http://localhost:5000
✅ Database initialized
✅ Sample data seeded
```

### **Frontend Started Successfully:**
```
✅ VITE v8.0.16 ready
✅ Local: http://localhost:5173
✅ No errors in console
```

### **App Working Successfully:**
```
✅ Home page loads
✅ Can search hotels
✅ Can see details
✅ Can make booking
✅ Admin can add hotels
```

---

**You're all set! Start it up and have fun!** 🚀


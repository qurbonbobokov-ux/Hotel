# ⚡ QUICK START - 5 Minutes

## 🎯 The Simplest Way to Run Everything

### **Copy & Paste These Commands**

---

## 📝 Terminal 1 (Backend)

Open a new terminal and paste this:

```bash
cd /Users/user/Desktop/DOTNET/Final/Hotels/TajikistanHotels.API && dotnet run
```

**Wait for:**
```
✅ Application started on http://localhost:5000
```

**Don't close this terminal!**

---

## 📝 Terminal 2 (Frontend)

Open another new terminal and paste this:

```bash
cd /Users/user/Desktop/DOTNET/Final/Hotels/frontend && npm run dev
```

**Wait for:**
```
✅ Local: http://localhost:5173
```

**Don't close this terminal!**

---

## 🌐 Browser

**Open your browser and go to:**
```
http://localhost:5173
```

**You should see:** Hotel booking website ✅

---

## ✨ That's It! You're Running!

### **What You Can Do Now:**

1. **Register** - Create an account
2. **Search** - Find hotels (try "Dushanbe")
3. **Book** - Complete a booking
4. **Admin** - (Optional) Manage hotels

---

## 🚦 Status Check

### **All Good If You See:**

#### Backend Terminal:
```
✅ Application started on http://localhost:5000
✅ Database initialized
✅ Sample hotels loaded
```

#### Frontend Terminal:
```
✅ VITE v8.0.16 ready
✅ Local: http://localhost:5173
✅ Network: http://192.168.x.x:5173
```

#### Browser:
```
✅ Website loads
✅ Can type in search
✅ See hotel listings
```

---

## 🎨 Visual Flow

```
Step 1: Open Terminal 1
   ↓
cd .../TajikistanHotels.API
   ↓
dotnet run
   ↓
✅ Backend Running on :5000

Step 2: Open Terminal 2
   ↓
cd .../frontend
   ↓
npm run dev
   ↓
✅ Frontend Running on :5173

Step 3: Open Browser
   ↓
http://localhost:5173
   ↓
✅ Website Loads!

Step 4: Enjoy!
   ↓
Register → Search → Book
```

---

## ⚡ Super Quick Reference

| What | Command | Wait For |
|------|---------|----------|
| **Start Backend** | `cd TajikistanHotels.API && dotnet run` | `:5000` message |
| **Start Frontend** | `cd frontend && npm run dev` | `:5173` message |
| **Open Browser** | Visit `http://localhost:5173` | Website loads |
| **Stop Backend** | Press `Ctrl + C` | Terminal stops |
| **Stop Frontend** | Press `Ctrl + C` | Terminal stops |

---

## 🎬 Test Flow (2 Minutes)

1. Go to website
2. Click "Register"
3. Create account
4. Click "Search Hotels"
5. Type "Dushanbe"
6. Click a hotel
7. Click "Book Now"
8. Fill form and submit
9. ✅ See success message!

---

## 🐛 If It Doesn't Work

### **Backend Won't Start?**
```bash
# Try this:
lsof -ti:5000 | xargs kill -9
dotnet run
```

### **Frontend Won't Start?**
```bash
# Try this:
lsof -ti:5173 | xargs kill -9
npm run dev
```

### **Website Won't Load?**
1. Check both terminals running ✅
2. Clear browser cache (Ctrl+Shift+Delete)
3. Try http://localhost:5173 again

---

## 🎉 Done!

Your complete hotel booking platform is now running!

**Total time:** ~2 minutes ⚡

**Enjoy!** 🚀

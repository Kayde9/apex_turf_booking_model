# ✅ SEPARATE ADMIN PORTAL CREATED!

## 🎉 Admin Portal is Now Separate!

Your admin dashboard is now on a **separate URL** with a professional left sidebar design!

---

## 🌐 **Access URLs**

### **Main Website** (For Customers)
```
http://localhost:8000/index.html
```
or
```
http://localhost:8000
```

### **Admin Portal** (For Admins Only)
```
http://localhost:8000/admin.html
```

---

## 🎨 **Admin Portal Design**

### **Left Sidebar Navigation**
- ✅ Apex Turf logo at top
- ✅ Navigation menu items:
  - 📊 Overview
  - 📋 Bookings
  - 👥 Offline Booking
  - 💰 Pricing
  - ⏰ Slot Management
  - ⚙️ Settings
- ✅ Logout button at bottom
- ✅ Green highlight for active page
- ✅ Hover effects

### **Main Content Area**
- ✅ Header with page title
- ✅ Admin name and email
- ✅ Profile avatar
- ✅ Page-specific content

---

## 📊 **Admin Pages**

### **1. Overview** (Dashboard)
- Revenue statistics (Today, Week, Month, All Time)
- Recent bookings list
- Today's activity summary
- Quick stats cards

### **2. Bookings**
- View all bookings
- Filter by sport, status, date range
- Export to CSV
- Detailed booking table

### **3. Offline Booking**
- Create bookings for walk-in customers
- Customer name and phone
- Select sport, date, time slot
- Custom amount (or free)

### **4. Pricing**
- View current pricing
- Cricket rates (weekday/weekend)
- Football rates (weekday/weekend)

### **5. Slot Management**
- View all time slots in grid
- Enable/Disable individual slots
- "Enable All" / "Disable All" buttons
- Slot statistics (Available, Booked, Blocked)
- Color-coded slots:
  - 🟢 Green = Available
  - ⚪ Gray = Booked
  - 🔴 Red = Blocked

### **6. Settings**
- Turf information
- Booking settings
- Operating hours

---

## 🚀 **How to Access**

### **Step 1: Make Yourself Admin**

1. Sign up on main website
2. Go to Firebase Console:
   ```
   https://console.firebase.google.com/project/apexturf-56098/firestore
   ```
3. Click "users" collection
4. Find your user document
5. Change `role` from "user" to "admin"
6. Save

### **Step 2: Access Admin Portal**

1. Open: `http://localhost:8000/admin.html`
2. If not signed in, you'll be redirected to login
3. If not admin, you'll see "Access denied"
4. If admin, you'll see the dashboard! ✅

---

## 🎨 **Design Features**

### **Sidebar**
- Fixed left sidebar (250px wide)
- White background
- Green accent for active item
- Smooth hover effects
- Icons for each menu item

### **Content Area**
- Full-width content (minus sidebar)
- Light gray background
- White header bar
- Responsive cards

### **Colors**
- **Primary Green**: `#059669` (Active items)
- **Light Green**: `#d1fae5` (Active background)
- **White**: Sidebar and cards
- **Gray**: Text and borders

---

## 📱 **Responsive Design**

### **Desktop** (≥768px)
- Sidebar visible
- Full navigation
- Wide content area

### **Mobile** (<768px)
- Sidebar hidden by default
- Hamburger menu (can be added)
- Full-width content

---

## 🔐 **Security**

### **Access Control**
- ✅ Checks if user is signed in
- ✅ Checks if user is admin
- ✅ Redirects non-admins to main site
- ✅ Shows "Access denied" message

### **Auto-redirect**
- Not signed in → Login page
- Not admin → Main website
- Admin → Dashboard

---

## ✅ **Features**

### **Overview Page**
```
┌─────────────────────────────────────────┐
│ Overview                                │
│ Dashboard and statistics                │
├─────────────────────────────────────────┤
│ [Today] [Week] [Month] [All Time]      │
│   5       12      45      120          │
│ ₹7.5k  ₹18k   ₹67.5k  ₹180k           │
│                                         │
│ Recent Bookings | Today's Activity     │
│ ...             | ...                  │
└─────────────────────────────────────────┘
```

### **Slot Management Page**
```
┌─────────────────────────────────────────┐
│ Slot Management                         │
│ Enable or disable time slots           │
├─────────────────────────────────────────┤
│ Sport: [Cricket ▼]  Date: [2025-12-13]│
│                                         │
│ [Available: 15] [Booked: 3] [Blocked: 1]│
│                                         │
│ [Enable All] [Disable All]             │
│                                         │
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐   │
│ │05:00│ │06:00│ │07:00│ │08:00│ │09:00│   │
│ │Avail│ │Avail│ │Book│ │Avail│ │Block│   │
│ └────┘ └────┘ └────┘ └────┘ └────┘   │
│ ...                                     │
│                                         │
│ 15 slots enabled                        │
└─────────────────────────────────────────┘
```

---

## 📋 **Files Created**

1. ✅ `admin.html` - Admin portal HTML
2. ✅ `js/admin-portal.js` - Admin portal JavaScript

---

## 🎯 **Quick Start**

### **1. Make yourself admin**
```
Firebase Console → Firestore → users → [your user] → role: "admin"
```

### **2. Open admin portal**
```
http://localhost:8000/admin.html
```

### **3. Start managing!**
- View revenue
- Manage bookings
- Enable/disable slots
- Create offline bookings

---

## 🔄 **Navigation Flow**

```
Main Website (index.html)
    ↓
Sign In
    ↓
If Admin → Can access admin.html
    ↓
Admin Portal
    ├─ Overview
    ├─ Bookings
    ├─ Offline Booking
    ├─ Pricing
    ├─ Slot Management
    └─ Settings
```

---

## ✅ **Summary**

**What's New:**
- ✅ Separate admin portal (`admin.html`)
- ✅ Left sidebar navigation
- ✅ 6 admin pages
- ✅ Professional design
- ✅ Green color scheme
- ✅ Access control
- ✅ Responsive layout

**Main Website:**
- ✅ For customers
- ✅ Book slots
- ✅ View bookings
- ✅ Sign in/up

**Admin Portal:**
- ✅ For admins only
- ✅ Manage everything
- ✅ View revenue
- ✅ Control slots

---

**Your admin portal is ready at http://localhost:8000/admin.html!** 🎉

Just make yourself admin in Firebase and start managing your turf! 🏏⚽

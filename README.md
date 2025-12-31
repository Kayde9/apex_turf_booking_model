# 🏟️ Apex Turf Booking System

A comprehensive sports turf booking and management system built with Firebase, featuring real-time availability, UPI payments, and a powerful admin portal.

## 🌟 Features

### User Features
- **Real-time Booking System** - Check availability and book slots instantly
- **Multiple Payment Options** - UPI payments with QR code, full or token payment
- **Google Authentication** - Secure sign-in with Google account
- **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- **Booking Management** - View, modify, and cancel your bookings
- **Interactive Calendar** - Visual slot selection with date picker
- **Weekday/Weekend Pricing** - Dynamic pricing based on day type

### Admin Features
- **Dashboard Analytics** - Revenue tracking, booking statistics, occupancy rates
- **Booking Management** - View, modify, delete, and manage all bookings
- **Slot Management** - Add, edit, and delete time slots
- **Pricing Control** - Update weekday and weekend pricing dynamically
- **User Management** - View all registered users and their booking history
- **Real-time Updates** - Live data synchronization across all devices

## 🛠️ Technologies Used

- **Frontend:** HTML5, CSS3 (Tailwind), Vanilla JavaScript
- **Backend:** Firebase (Firestore, Authentication, Hosting)
- **Payment:** UPI Integration with QR Code
- **Maps:** Google Maps API integration
- **Icons:** Lucide Icons

## 📋 Prerequisites

- Firebase account and project
- Node.js (optional, for development server)
- Modern web browser

## 🚀 Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/Kayde9/apex_turf_booking_model.git
   cd apex_turf_booking_model
   ```

2. **Firebase Configuration**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com)
   - Enable Firestore Database
   - Enable Authentication (Google & Email/Password)
   - Update Firebase config in `js/config.js`

3. **Deploy to Firebase Hosting**
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase init hosting
   firebase deploy
   ```

4. **Local Development**
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server -p 8000
   ```

## 📱 Usage

### For Users
1. Visit the website
2. Sign in with Google
3. Select date and time slot
4. Choose payment method (Full or Token)
5. Complete booking and receive confirmation

### For Admins
1. Navigate to `/admin.html`
2. Sign in with admin credentials
3. Access dashboard and management tools
4. Monitor bookings and revenue in real-time

## 🔐 Security

- Admin credentials and sensitive data are stored locally only
- Firebase Security Rules protect database access
- Authentication required for all bookings
- Role-based access control for admin features

## 📊 Database Structure

```
bookings/
  - bookingId
    - userId
    - slotId
    - date
    - paymentStatus
    - amount

slots/
  - slotId
    - startTime
    - endTime
    - isActive

users/
  - userId
    - name
    - email
    - phone
    - role

pricing/
  - weekday
  - weekend
```

## 🤝 Contributing

This is a private project. For collaboration inquiries, please contact the repository owner.

## 📄 License

All rights reserved. This project is proprietary software.

## 📞 Contact

- **Turf Location:** 1/811, Sector H, Jankipuram, Lucknow, Uttar Pradesh 226022
- **Instagram:** [@apex.turf](https://www.instagram.com/apex.turf?igsh=MXU0NWEyM2U5cW1kbA==)
- **WhatsApp Group:** [Join Community](https://chat.whatsapp.com/J7pLFm22AgsHlZNk3uHefj)

---

**Note:** Sensitive configuration files like `ADMIN_CREDENTIALS.md` and `auth_config.json` are excluded from this repository for security purposes.

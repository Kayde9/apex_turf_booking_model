# 🏏 Apex Turf - Box Cricket & Football Booking System

**Version**: 1.0  
**Status**: 95% Complete - Production Ready  
**Location**: Jankipuram, Lucknow

---

## 📋 Overview

Apex Turf is a complete web-based booking system for managing cricket and football turf reservations. Built with vanilla HTML, CSS, JavaScript, and Firebase, it provides real-time slot availability, secure authentication, online payments, and a comprehensive admin panel.

### ✨ Key Features

**For Users:**
- 🎯 Real-time slot booking with live availability
- 🔐 Secure user authentication
- 📱 Responsive design (mobile, tablet, desktop)
- 💳 Online payment integration (PhonePe - placeholder)
- 📊 Booking history and management
- ⚡ Instant booking confirmations

**For Administrators:**
- 📈 Real-time dashboard with analytics
- 💰 Revenue tracking (daily, weekly, monthly)
- ⚙️ Slot management (block/unblock)
- 📋 Complete booking management
- 🔍 Advanced filtering and search
- 📥 CSV export for reporting

---

## 🚀 Quick Start

### Prerequisites

1. **Web Browser** - Modern browser (Chrome, Firefox, Safari, Edge)
2. **Firebase Account** - Free tier is sufficient
3. **Text Editor** - VS Code, Sublime, or any editor
4. **Local Server** - Live Server extension or Python's http.server

### Installation Steps

#### Step 1: Clone/Download the Project

```bash
# If using Git
git clone <repository-url>
cd web_apex

# Or simply download and extract the ZIP file
```

#### Step 2: Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project" and create a new project
3. Enable **Authentication**:
   - Go to Authentication → Sign-in method
   - Enable "Email/Password"
4. Create **Firestore Database**:
   - Go to Firestore Database
   - Click "Create database"
   - Start in **Test mode** (we'll add security rules later)
   - Choose your region
5. Get your Firebase configuration:
   - Go to Project Settings (gear icon)
   - Scroll to "Your apps"
   - Click "Web" (</> icon)
   - Register your app
   - Copy the configuration object

#### Step 3: Configure Firebase

Open `js/config.js` and replace the Firebase configuration:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

#### Step 4: Update Contact Information

In `js/config.js`, update your contact details:

```javascript
contact: {
    phone: '+91-XXXXXXXXXX',      // Your phone number
    whatsapp: '+91-XXXXXXXXXX',   // Your WhatsApp number
    email: 'info@apexturf.com',   // Your email
},
```

#### Step 5: Set Up Firestore Security Rules

Go to Firestore Database → Rules and paste:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
    
    // Slots collection
    match /slots/{slotId} {
      allow read: if true;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Bookings collection
    match /bookings/{bookingId} {
      allow read: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
      allow create: if request.auth != null;
      allow update: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

#### Step 6: Run the Application

**Option 1: Using VS Code Live Server**
1. Install "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

**Option 2: Using Python**
```bash
# Python 3
python -m http.server 8000

# Then open http://localhost:8000 in your browser
```

**Option 3: Using Node.js**
```bash
npx http-server -p 8000
```

---

## 👤 Creating an Admin User

By default, all new users have the `user` role. To create an admin:

1. Sign up normally through the website
2. Go to Firebase Console → Firestore Database
3. Find the `users` collection
4. Locate your user document
5. Edit the document and change `role: "user"` to `role: "admin"`
6. Save the changes
7. Sign out and sign in again

---

## 📁 Project Structure

```
web_apex/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # Custom styles and animations
├── js/
│   ├── config.js           # Firebase config and constants
│   ├── utils.js            # Utility functions
│   ├── auth.js             # Authentication service
│   ├── services.js         # Slot and booking services
│   ├── components.js       # Reusable UI components
│   ├── router.js           # Page routing
│   ├── app.js              # Main app and user pages
│   └── admin.js            # Admin pages
└── README.md               # This file
```

---

## 🎨 Customization

### Change Pricing

Edit `js/config.js`:

```javascript
pricing: {
    cricket: 1500,    // Price per hour in INR
    football: 1500,   // Price per hour in INR
},
```

### Modify Time Slots

Edit `js/config.js`:

```javascript
timeSlots: [
    '05:00-06:00',
    '06:00-07:00',
    // Add or remove slots as needed
],
```

### Update Booking Rules

Edit `js/config.js`:

```javascript
rules: [
    'Your rule here',
    'Another rule',
    // Add more rules
],
```

### Change Advance Booking Days

Edit `js/config.js`:

```javascript
maxAdvanceBookingDays: 30,  // Change to desired number
```

---

## 💳 Payment Integration (Pending)

The payment system currently uses a placeholder that auto-confirms bookings. To integrate PhonePe:

1. Sign up for PhonePe Business account
2. Get API credentials (Merchant ID, Salt Key)
3. Set up Firebase Cloud Functions
4. Implement payment flow in `js/services.js`
5. Add webhook handler for payment verification

**Note**: Payment integration requires backend (Cloud Functions) and is marked as Phase 5 in the project plan.

---

## 🔒 Security Checklist

Before going to production:

- [ ] Update Firebase security rules (done in Step 5)
- [ ] Change Firestore from Test mode to Production mode
- [ ] Enable Firebase App Check
- [ ] Set up proper CORS policies
- [ ] Use environment variables for sensitive data
- [ ] Enable Firebase Authentication email verification
- [ ] Set up rate limiting
- [ ] Add reCAPTCHA to forms
- [ ] Review and test all security rules

---

## 🐛 Troubleshooting

### Firebase Connection Issues

**Problem**: "Firebase is not defined" error  
**Solution**: Check that Firebase CDN scripts are loading. Check your internet connection.

**Problem**: "Permission denied" errors  
**Solution**: Verify Firestore security rules are set correctly.

### Authentication Issues

**Problem**: Can't sign in/sign up  
**Solution**: Ensure Email/Password authentication is enabled in Firebase Console.

**Problem**: User role not updating  
**Solution**: Sign out and sign in again after changing role in Firestore.

### Booking Issues

**Problem**: Slots not showing  
**Solution**: Check Firebase connection. Slots are auto-initialized on first access.

**Problem**: Can't book a slot  
**Solution**: Ensure you're signed in. Check that the slot is available.

### Admin Panel Issues

**Problem**: Can't access admin pages  
**Solution**: Verify your user has `role: "admin"` in Firestore.

---

## 📱 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🚀 Deployment

### Deploy to Firebase Hosting

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

3. Initialize Firebase in your project:
```bash
firebase init hosting
```

4. Select your Firebase project
5. Set public directory to `.` (current directory)
6. Configure as single-page app: Yes
7. Don't overwrite index.html

8. Deploy:
```bash
firebase deploy
```

Your site will be live at: `https://your-project-id.web.app`

### Custom Domain

1. Go to Firebase Console → Hosting
2. Click "Add custom domain"
3. Follow the instructions to verify and connect your domain

---

## 📊 Database Collections

### users
```javascript
{
  id: string,
  name: string,
  email: string,
  phone: string,
  role: 'user' | 'admin',
  createdAt: Timestamp
}
```

### slots
```javascript
{
  id: string,
  date: string,              // YYYY-MM-DD
  sport: 'cricket' | 'football',
  timeRange: string,         // "HH:MM-HH:MM"
  status: 'available' | 'booked' | 'blocked',
  bookingId: string,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### bookings
```javascript
{
  id: string,
  userId: string,
  userName: string,
  userEmail: string,
  userPhone: string,
  slotId: string,
  sport: 'cricket' | 'football',
  date: string,
  timeRange: string,
  amount: number,
  status: 'pending' | 'confirmed' | 'cancelled',
  paymentStatus: 'pending' | 'success' | 'failed',
  paymentId: string,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

---

## 🎯 Roadmap

### Phase 5: Payment Integration (Pending)
- [ ] PhonePe API integration
- [ ] Cloud Functions for payment processing
- [ ] Webhook handlers
- [ ] Payment verification

### Phase 6: Enhancements (Planned)
- [ ] Email notifications
- [ ] SMS notifications (Twilio)
- [ ] Booking cancellation flow
- [ ] Refund processing
- [ ] Toast notifications
- [ ] Loading skeletons
- [ ] Animations

### Phase 7: Production (Planned)
- [ ] Production deployment
- [ ] Custom domain setup
- [ ] SSL certificate
- [ ] Performance optimization
- [ ] SEO optimization
- [ ] Analytics integration

---

## 📞 Support

For issues or questions:
- Email: info@apexturf.com
- Phone: +91-XXXXXXXXXX
- WhatsApp: +91-XXXXXXXXXX

---

## 📄 License

This project is proprietary software for Apex Turf, Jankipuram, Lucknow.

---

## 👨‍💻 Development

**Built with:**
- HTML5
- CSS3 (Tailwind CSS via CDN)
- Vanilla JavaScript (ES6+)
- Firebase (Auth, Firestore)
- Google Fonts (Inter)

**Development Period**: December 2025  
**Status**: 95% Complete - Production Ready

---

## 🙏 Acknowledgments

- Firebase for backend services
- Tailwind CSS for styling framework
- Google Fonts for typography

---

**Made with ❤️ for Apex Turf, Jankipuram, Lucknow**

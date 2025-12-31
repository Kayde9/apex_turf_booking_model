# 📚 Apex Turf - Technical Documentation

## Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [File Structure](#file-structure)
3. [Core Modules](#core-modules)
4. [Data Flow](#data-flow)
5. [API Reference](#api-reference)
6. [Component Reference](#component-reference)
7. [State Management](#state-management)
8. [Security](#security)
9. [Performance](#performance)
10. [Troubleshooting](#troubleshooting)

---

## Architecture Overview

### Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Tailwind CSS (CDN)
- **Backend**: Firebase (Auth, Firestore)
- **Hosting**: Firebase Hosting (recommended)

### Design Pattern
- **MVC-like Pattern**: Separation of concerns
  - **Models**: Data structures in `js/config.js`
  - **Views**: HTML templates in page render functions
  - **Controllers**: Service functions in `js/services.js`

### Real-time Architecture
```
User Action → Service Function → Firestore → Real-time Listener → UI Update
```

---

## File Structure

```
web_apex/
├── index.html              # Main entry point
├── css/
│   └── styles.css          # Custom styles, animations, component styles
├── js/
│   ├── config.js           # Firebase config, constants, turf settings
│   ├── utils.js            # Helper functions (date, currency, validation)
│   ├── auth.js             # Authentication service
│   ├── services.js         # Firestore operations (slots, bookings, payments)
│   ├── components.js       # Reusable UI components
│   ├── router.js           # Client-side routing
│   ├── app.js              # User pages (login, book, my bookings)
│   └── admin.js            # Admin pages (dashboard, slots, bookings)
├── firebase.json           # Firebase hosting config
├── firestore.rules         # Firestore security rules
├── .gitignore              # Git ignore patterns
├── README.md               # Main documentation
├── SETUP.md                # Quick setup guide
└── DOCS.md                 # This file
```

---

## Core Modules

### 1. Configuration Module (`config.js`)

**Purpose**: Central configuration for Firebase, turf settings, and constants

**Key Exports**:
- `firebaseConfig`: Firebase project credentials
- `TURF_CONFIG`: Business settings (pricing, slots, rules)
- `ROUTES`: Application routes
- `SPORT_ICONS`: Icon mappings
- `STATUS_COLORS`: Color scheme for statuses

**Usage**:
```javascript
// Access pricing
const price = TURF_CONFIG.pricing.cricket;

// Navigate to route
navigateTo(ROUTES.BOOK);
```

---

### 2. Utilities Module (`utils.js`)

**Purpose**: Reusable helper functions

**Key Functions**:

**Date Functions**:
```javascript
formatDate(date)              // Convert to YYYY-MM-DD
formatDisplayDate(dateString) // Convert to readable format
getTodayDate()                // Get today's date
getMaxBookingDate()           // Get max advance booking date
isDateInPast(dateString)      // Check if date is in past
isDateToday(dateString)       // Check if date is today
```

**Currency Functions**:
```javascript
formatCurrency(amount)        // Format as ₹1,500
```

**Validation Functions**:
```javascript
isValidEmail(email)           // Validate email format
isValidPhone(phone)           // Validate Indian phone number
```

**UI Functions**:
```javascript
showAlert(message, type)      // Show toast notification
showElement(element)          // Show hidden element
hideElement(element)          // Hide element
setLoading(element, bool)     // Toggle loading state
```

**Data Functions**:
```javascript
filterBookingsByStatus(bookings, filter)  // Filter bookings
calculateRevenue(bookings)                // Calculate total revenue
calculateStats(bookings)                  // Calculate statistics
exportToCSV(data, filename)               // Export to CSV
```

---

### 3. Authentication Module (`auth.js`)

**Purpose**: Handle user authentication and authorization

**State**:
- `currentUser`: Current authenticated user object
- `authStateListeners`: Array of callback functions

**Key Functions**:

```javascript
// Get current user
getCurrentUser()              // Returns user object or null

// Check permissions
isAdmin()                     // Returns true if user is admin
requireAuth()                 // Redirect to login if not authenticated
requireAdmin()                // Redirect if not admin

// Authentication operations
signUp(email, password, name, phone)  // Create new account
signIn(email, password)               // Sign in existing user
signOut()                             // Sign out current user
resetPassword(email)                  // Send password reset email
updateProfile(updates)                // Update user profile

// Listen to auth state
onAuthStateChange(callback)   // Subscribe to auth changes
```

**Usage**:
```javascript
// Check if user is authenticated
const user = getCurrentUser();
if (user) {
    console.log('Logged in as:', user.name);
}

// Sign in
const result = await signIn('user@example.com', 'password');
if (result.success) {
    console.log('Signed in successfully');
}
```

---

### 4. Services Module (`services.js`)

**Purpose**: Firestore database operations

#### Slot Service

```javascript
// Initialize slots for a date and sport
initializeSlots(date, sport)

// Subscribe to real-time slot updates
subscribeToSlots(date, sport, callback)

// Get single slot
getSlot(slotId)

// Admin operations
blockSlot(slotId)             // Block a slot
unblockSlot(slotId)           // Unblock a slot
getSlotStats(date, sport)     // Get slot statistics
```

#### Booking Service

```javascript
// Create a new booking
createBooking(bookingData)

// Confirm booking after payment
confirmBooking(bookingId, paymentId)

// Cancel booking
cancelBooking(bookingId)

// Get bookings
getUserBookings(userId)       // Get user's bookings
getAllBookings()              // Get all bookings (admin)
getBooking(bookingId)         // Get single booking

// Real-time subscriptions
subscribeToUserBookings(userId, callback)
subscribeToAllBookings(callback)
```

#### Payment Service (Placeholder)

```javascript
// Initiate payment (currently placeholder)
initiatePayment(bookingId, amount)

// Verify payment
verifyPayment(paymentId, bookingId)
```

**Usage**:
```javascript
// Create a booking
const result = await createBooking({
    slotId: 'slot123',
    sport: 'cricket',
    date: '2025-12-15',
    timeRange: '18:00-19:00',
    amount: 1500
});

if (result.success) {
    console.log('Booking created:', result.bookingId);
}

// Subscribe to slots
const unsubscribe = subscribeToSlots('2025-12-15', 'cricket', (slots) => {
    console.log('Slots updated:', slots);
});

// Clean up
unsubscribe();
```

---

### 5. Components Module (`components.js`)

**Purpose**: Reusable UI components

**Components**:

```javascript
// Navbar
updateNavbar()                // Update navbar based on auth state

// Modal
createModal(title, content, actions)  // Create modal dialog
closeModal(modalId)                   // Close modal

// Spinner
createSpinner(size)           // Create loading spinner
showLoadingOverlay(message)   // Show full-screen loading
hideLoadingOverlay()          // Hide loading overlay

// Empty State
createEmptyState(icon, title, message, actionLabel, actionOnClick)

// Slot Grid
createSlotGrid(slots, selectedSlotId, onSlotClick)

// Booking Card
createBookingCard(booking)

// Stats Card
createStatsCard(title, value, subtitle, gradient)
```

**Usage**:
```javascript
// Create a modal
const modalId = createModal(
    'Confirm Booking',
    '<p>Are you sure you want to book this slot?</p>',
    [
        {
            label: 'Confirm',
            onClick: 'handleConfirm()',
            className: 'btn-primary'
        },
        {
            label: 'Cancel',
            onClick: `closeModal('${modalId}')`,
            className: 'btn-secondary'
        }
    ]
);
```

---

### 6. Router Module (`router.js`)

**Purpose**: Client-side routing and page rendering

**Key Functions**:

```javascript
navigateTo(route)             // Navigate to a route
handleRouteChange()           // Handle route changes
renderHomePage()              // Render home page
```

**Routes**:
- `home` - Homepage
- `book` - Booking page
- `login` - Login/signup page
- `my-bookings` - User bookings page
- `admin` - Admin dashboard
- `admin-slots` - Slot management
- `admin-bookings` - Bookings management

**Usage**:
```javascript
// Navigate to booking page
navigateTo(ROUTES.BOOK);

// Navigate with hash
window.location.hash = 'book';
```

---

### 7. App Module (`app.js`)

**Purpose**: User-facing page rendering

**Pages**:
- Login Page
- Book Page
- My Bookings Page

**State Management**:
```javascript
// Booking state
bookingState = {
    sport: null,
    date: null,
    selectedSlot: null,
    slots: []
}

// My bookings filter
myBookingsFilter = 'all'
```

---

### 8. Admin Module (`admin.js`)

**Purpose**: Admin-facing page rendering

**Pages**:
- Admin Dashboard
- Manage Slots Page
- Admin Bookings Page

**State Management**:
```javascript
// Admin slots state
adminSlotsState = {
    sport: 'cricket',
    date: getTodayDate(),
    slots: []
}

// Admin bookings state
adminBookingsState = {
    allBookings: [],
    filteredBookings: [],
    filters: {
        sport: 'all',
        status: 'all',
        dateFrom: '',
        dateTo: ''
    }
}
```

---

## Data Flow

### Booking Flow

```
1. User selects sport
   ↓
2. User selects date
   ↓
3. System initializes slots (if not exist)
   ↓
4. Real-time listener fetches slots
   ↓
5. User selects available slot
   ↓
6. User confirms booking
   ↓
7. System creates booking in Firestore
   ↓
8. System updates slot status to 'booked'
   ↓
9. Payment initiated (placeholder)
   ↓
10. Booking confirmed
   ↓
11. User redirected to My Bookings
```

### Real-time Updates Flow

```
Firestore Change
   ↓
Firestore Listener Triggered
   ↓
Callback Function Called
   ↓
State Updated
   ↓
UI Re-rendered
```

---

## Security

### Authentication
- Email/password authentication via Firebase Auth
- Session management handled by Firebase
- Protected routes check authentication status

### Authorization
- Role-based access control (user/admin)
- Admin routes protected by `requireAdmin()`
- Firestore rules enforce server-side security

### Firestore Security Rules

**Users Collection**:
- Read: Any authenticated user
- Write: Only own document

**Slots Collection**:
- Read: Anyone (public availability)
- Write: Admin only

**Bookings Collection**:
- Read: Owner or admin
- Create: Authenticated users
- Update/Delete: Admin only

---

## Performance

### Optimization Techniques

1. **Real-time Listeners**
   - Unsubscribe when component unmounts
   - Limit query results with filters

2. **Lazy Loading**
   - Components loaded on demand
   - Images can be lazy-loaded

3. **Caching**
   - Firebase caches data locally
   - Browser caches static assets

4. **Efficient Queries**
   - Use composite indexes
   - Filter data on server-side

### Best Practices

```javascript
// ✅ Good: Unsubscribe from listeners
const unsubscribe = subscribeToSlots(date, sport, callback);
// Later...
unsubscribe();

// ❌ Bad: Memory leak
subscribeToSlots(date, sport, callback);
// Never unsubscribed

// ✅ Good: Filter on server
db.collection('bookings')
  .where('userId', '==', userId)
  .get();

// ❌ Bad: Fetch all then filter
db.collection('bookings')
  .get()
  .then(snapshot => {
      const filtered = snapshot.docs.filter(doc => 
          doc.data().userId === userId
      );
  });
```

---

## Troubleshooting

### Common Issues

**Issue**: Slots not showing  
**Cause**: Firestore not initialized or network issue  
**Solution**: Check Firebase config, check network, check console for errors

**Issue**: Permission denied errors  
**Cause**: Security rules not set or user not authenticated  
**Solution**: Verify security rules, check authentication status

**Issue**: Real-time updates not working  
**Cause**: Listener not subscribed or unsubscribed too early  
**Solution**: Check listener setup, ensure unsubscribe is called at right time

**Issue**: Admin panel not accessible  
**Cause**: User role is not 'admin'  
**Solution**: Update user role in Firestore, sign out and sign in

### Debugging Tips

```javascript
// Enable Firebase debug mode
localStorage.setItem('debug', 'firebase:*');

// Check current user
console.log('Current user:', getCurrentUser());

// Check auth state
onAuthStateChange(user => {
    console.log('Auth state changed:', user);
});

// Monitor Firestore operations
db.collection('bookings').onSnapshot(snapshot => {
    console.log('Bookings updated:', snapshot.size);
});
```

---

## Future Enhancements

### Phase 5: Payment Integration
- Integrate PhonePe API
- Set up Cloud Functions
- Implement webhook handlers
- Add payment verification

### Phase 6: Features
- Email notifications (SendGrid/Firebase)
- SMS notifications (Twilio)
- Push notifications (FCM)
- Booking cancellation with refunds
- User reviews and ratings
- Loyalty program

### Phase 7: Analytics
- Google Analytics integration
- Custom event tracking
- Revenue analytics
- User behavior analytics

---

## API Quick Reference

### Authentication
```javascript
signUp(email, password, name, phone)
signIn(email, password)
signOut()
getCurrentUser()
isAdmin()
```

### Slots
```javascript
subscribeToSlots(date, sport, callback)
blockSlot(slotId)
unblockSlot(slotId)
```

### Bookings
```javascript
createBooking(bookingData)
getUserBookings(userId)
getAllBookings()
subscribeToUserBookings(userId, callback)
```

### UI
```javascript
showAlert(message, type)
createModal(title, content, actions)
createSpinner(size)
navigateTo(route)
```

---

**Last Updated**: December 2025  
**Version**: 1.0  
**Status**: Production Ready

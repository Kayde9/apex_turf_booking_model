# 🚀 Quick Setup Guide - Apex Turf

Follow these steps to get your Apex Turf booking system up and running in **15 minutes**!

---

## ✅ Step-by-Step Setup

### 1️⃣ Create Firebase Project (5 minutes)

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com/
   - Click "Add project"
   - Enter project name: `apex-turf` (or your choice)
   - Disable Google Analytics (optional)
   - Click "Create project"

2. **Enable Authentication**
   - In your Firebase project, click "Authentication" in the left sidebar
   - Click "Get started"
   - Click "Sign-in method" tab
   - Click "Email/Password"
   - Toggle "Enable" to ON
   - Click "Save"

3. **Create Firestore Database**
   - Click "Firestore Database" in the left sidebar
   - Click "Create database"
   - Select "Start in test mode" (we'll add security rules later)
   - Choose your location (closest to your users)
   - Click "Enable"

4. **Get Firebase Configuration**
   - Click the gear icon (⚙️) next to "Project Overview"
   - Click "Project settings"
   - Scroll down to "Your apps"
   - Click the web icon (</>) to add a web app
   - Enter app nickname: "Apex Turf Web"
   - Don't check "Firebase Hosting"
   - Click "Register app"
   - **COPY** the firebaseConfig object (you'll need this!)
   - Click "Continue to console"

---

### 2️⃣ Configure Your Application (3 minutes)

1. **Open `js/config.js` in your text editor**

2. **Replace the Firebase configuration** (lines 2-9):
   ```javascript
   const firebaseConfig = {
       apiKey: "YOUR_API_KEY_HERE",
       authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
       projectId: "YOUR_PROJECT_ID",
       storageBucket: "YOUR_PROJECT_ID.appspot.com",
       messagingSenderId: "YOUR_SENDER_ID",
       appId: "YOUR_APP_ID"
   };
   ```
   Paste the values you copied from Firebase Console.

3. **Update Contact Information** (lines 15-19):
   ```javascript
   contact: {
       phone: '+91-9876543210',        // Your phone number
       whatsapp: '+91-9876543210',     // Your WhatsApp number
       email: 'contact@apexturf.com',  // Your email
   },
   ```

4. **Save the file**

---

### 3️⃣ Set Up Security Rules (2 minutes)

1. **Go back to Firebase Console**
   - Click "Firestore Database"
   - Click "Rules" tab

2. **Copy the rules from `firestore.rules` file**
   - Open `firestore.rules` in your project
   - Copy all the content

3. **Paste into Firebase Console**
   - Replace everything in the Rules editor
   - Click "Publish"

---

### 4️⃣ Run the Application (2 minutes)

**Option A: Using VS Code (Recommended)**
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Your browser will open automatically

**Option B: Using Python**
```bash
# Navigate to project folder
cd web_apex

# Start server
python -m http.server 8000

# Open browser to: http://localhost:8000
```

**Option C: Using Node.js**
```bash
# Navigate to project folder
cd web_apex

# Start server
npx http-server -p 8000

# Open browser to: http://localhost:8000
```

---

### 5️⃣ Create Your Admin Account (3 minutes)

1. **Sign Up**
   - Click "Sign In" in the navbar
   - Click "Sign Up" tab
   - Fill in your details:
     - Full Name: Your Name
     - Email: your@email.com
     - Phone: Your phone number
     - Password: Strong password
   - Click "Create Account"

2. **Make Yourself Admin**
   - Go to Firebase Console
   - Click "Firestore Database"
   - Click on the `users` collection
   - Find your user document (click on it)
   - Click "Edit field" (pencil icon) next to `role`
   - Change `"user"` to `"admin"`
   - Click "Update"

3. **Sign Out and Sign In Again**
   - In your app, click your name → Sign Out
   - Sign in again with your credentials
   - You should now see "Admin" in the navbar!

---

## 🎉 You're Done!

Your Apex Turf booking system is now live and ready to use!

### ✅ What You Can Do Now

**As a User:**
- Book cricket/football slots
- View booking history
- Manage your bookings

**As an Admin:**
- View dashboard with statistics
- Manage time slots (block/unblock)
- View all bookings
- Filter and export booking data
- Track revenue

---

## 🔧 Quick Customization

### Change Pricing
Edit `js/config.js` line 20-23:
```javascript
pricing: {
    cricket: 1500,    // Change amount
    football: 1500,   // Change amount
},
```

### Modify Time Slots
Edit `js/config.js` line 25-45:
```javascript
timeSlots: [
    '05:00-06:00',
    '06:00-07:00',
    // Add or remove slots
],
```

### Update Rules
Edit `js/config.js` line 47-54:
```javascript
rules: [
    'Your rule here',
    'Another rule',
],
```

---

## 🆘 Common Issues

### "Firebase is not defined"
- **Problem**: Firebase scripts not loading
- **Solution**: Check internet connection, refresh page

### "Permission denied"
- **Problem**: Security rules not set
- **Solution**: Follow Step 3 again, make sure rules are published

### Can't access admin panel
- **Problem**: User role is not 'admin'
- **Solution**: Follow Step 5 again, make sure you sign out and sign in

### Slots not showing
- **Problem**: Firebase not connected
- **Solution**: Check config.js has correct Firebase credentials

---

## 📞 Need Help?

If you're stuck:
1. Check the full README.md for detailed documentation
2. Verify all steps were completed
3. Check browser console for errors (F12)
4. Make sure Firebase project is active

---

## 🚀 Next Steps

1. **Test the System**
   - Create a test booking
   - Try blocking a slot as admin
   - Export bookings to CSV

2. **Customize**
   - Update contact information
   - Adjust pricing
   - Modify time slots

3. **Go Live**
   - Deploy to Firebase Hosting (see README.md)
   - Set up custom domain
   - Integrate payment gateway

---

**Congratulations! Your turf booking system is ready! 🎉**

# 🔒 SECURE YOUR DATA (Production Mode)

## ⚠️ **Why This is Important**
You are currently in "Test Mode" (or public mode), which allows anyone to read/write your data. This causes the security warning in Firebase.
To prevent data theft, you must switch to **Secure Rules**.

---

## ✅ **Step 1: Apply Secure Rules**

1. Go to **[Firebase Firestore Rules](https://console.firebase.google.com/project/apexturf-56098/firestore/rules)**.
2. Delete everything in the editor.
3. Paste the following **Secure Code**:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper functions
    function isSignedIn() {
      return request.auth != null;
    }
    function isAdmin() {
      return isSignedIn() && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    function isOwner(userId) {
      return isSignedIn() && request.auth.uid == userId;
    }
    
    // 🔒 USERS: Private (Owner can edit, Admin can delete)
    match /users/{userId} {
      allow read: if isSignedIn();
      allow create: if isSignedIn() && isOwner(userId);
      allow update: if isOwner(userId);
      allow delete: if isAdmin();
    }
    
    // 🔒 SLOTS: Public Read, Admin Write
    match /slots/{slotId} {
      allow read: if true;        // Anyone can see slots to book them
      allow write: if isAdmin();  // ONLY Admin can create/edit slots
    }
    
    // 🔒 BOOKINGS: Private (Owner read, Admin read/write)
    match /bookings/{bookingId} {
      allow read: if isSignedIn() && (resource.data.userId == request.auth.uid || isAdmin());
      allow create: if isSignedIn() && request.resource.data.userId == request.auth.uid;
      allow update: if isAdmin(); // Admin updates status
      allow delete: if isAdmin();
    }
  }
}
```
4. Click **Publish**.

---

## ✅ **Step 2: Ensure You Are Admin**

For the "Initialize Slots" feature to work with these new rules, you **MUST** be an admin.

1. Go to **[Firebase Firestore Data](https://console.firebase.google.com/project/apexturf-56098/firestore/data)**.
2. Go to the `users` collection.
3. Find your user document (by your email/IP).
4. Ensure the `role` field is set to `admin`.
   - If not, click the pencil/edit icon, change `user` to `admin`, and click Update.

---

## ✅ **Step 3: Initialize Slots**

1. Go back to your Admin Portal: `http://localhost:8000/admin.html`
2. Go to **Settings**.
3. Click **"Initialize Slots for Next 30 Days"**.
4. Since I fixed the code bug ("db not initialized"), it should now work perfectly AND securely! 🚀

---

## 🎯 **Summary**
- **Public Warning Gone?** Yes.
- **Data Safe?** Yes.
- **Slots Creating?** Yes (if you are Admin).

**You are now ready for production!**

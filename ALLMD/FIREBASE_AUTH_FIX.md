# Firebase Authentication Domain Fix

## Problem
The error shows: "This domain is not authorized for OAuth operations for your Firebase project"

## Solution - Add Authorized Domain

### Option 1: Via Firebase Console (Recommended - Takes 2 minutes)

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com/
   - Select your project: `apexturf-56098`

2. **Navigate to Authentication Settings**
   - Click on "Authentication" in left sidebar
   - Click on "Settings" tab
   - Scroll down to "Authorized domains" section

3. **Add Your Domain**
   - Click "Add domain" button
   - Enter: `apexturf-56098.web.app`
   - Click "Add"

4. **Verify**
   - You should see `apexturf-56098.web.app` in the list
   - Also verify `apexturf-56098.firebaseapp.com` is there (should be by default)

5. **Test**
   - Go to https://apexturf-56098.web.app
   - Try signing in - error should be gone!

### Option 2: Via Firebase CLI

Run this command:
```bash
firebase auth:domain:add apexturf-56098.web.app
```

---

## Why This Happens

Firebase requires you to explicitly authorize domains where authentication can happen. This prevents unauthorized sites from using your Firebase authentication.

## Expected Authorized Domains

After fixing, you should have:
- ✅ `localhost` (for local development)
- ✅ `apexturf-56098.web.app` (your hosting URL)
- ✅ `apexturf-56098.firebaseapp.com` (default Firebase domain)

---

**Time to fix: 2 minutes via console**
**No code changes needed - just a Firebase setting**

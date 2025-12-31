# 🌐 CUSTOM DOMAIN SETUP - STEP BY STEP GUIDE

## 🚨 **URGENT FIX: ACME Challenge Failure Error**

### **Your Current Issue:**
You're seeing this error:
```
One or more of Hosting's HTTP GET requests for the ACME challenge failed:
199.36.158.101: Request failed, 199.36.158.102: Request failed, 
199.36.158.103: Request failed
```

### **Why This Happens:**
Firebase's "Quick set-up" mode is trying to use temporary IPs for verification, but they're failing. The IPs shown (199.36.158.x) are NOT the correct Firebase Hosting IPs.

### **✅ SOLUTION - Follow These Steps RIGHT NOW:**

---

## 🔧 **FIX FOR GODADDY + apexturf.in**

### **STEP 1: Switch to Advanced Mode in Firebase**

1. Go to: https://console.firebase.google.com/project/apexturf-56098/hosting
2. In the custom domain setup screen, click **"Advanced"** tab (NOT "Quick set-up")
3. This will show you the correct DNS records

---

### **STEP 2: Log into GoDaddy DNS Management**

1. Go to: https://dcc.godaddy.com/manage/apexturf.in/dns
2. Or: Log in to GoDaddy → **My Products** → **Domains** → Click **DNS** next to `apexturf.in`
3. You'll see the **DNS Management** page with all your records

---

### **STEP 3: Remove the WRONG A Records**

You need to **DELETE** these incorrect A records that are causing the error:

**Remove these IPs:**
- ❌ `15.197.148.33`
- ❌ `199.36.158.101`
- ❌ `199.36.158.102`
- ❌ `199.36.158.103`

**How to delete:**
1. Find each A record in the list
2. Click the **pencil icon** (edit) or **trash icon** (delete) next to it
3. Click **Delete** or **Remove**
4. Confirm deletion

**⚠️ IMPORTANT:** Keep the TXT record with `hosting-site=apexturf-56098` - DO NOT delete this!

---

### **STEP 4: Add the CORRECT Firebase A Records**

Now add the **real Firebase Hosting IP addresses**:

**Click "Add" button and add these TWO A records:**

**First A Record:**
- **Type:** A
- **Name:** @ (this means root domain)
- **Value:** `151.101.1.195`
- **TTL:** 1 Hour (or 600 seconds)
- Click **Save**

**Second A Record:**
- **Type:** A
- **Name:** @ (same as above)
- **Value:** `151.101.65.195`
- **TTL:** 1 Hour (or 600 seconds)
- Click **Save**

---

### **STEP 5: Verify the TXT Record is Still There**

Make sure you still have this TXT record (you should have added it earlier):

- **Type:** TXT
- **Name:** @ (or apexturf.in)
- **Value:** `hosting-site=apexturf-56098`

If it's not there, add it now!

---

### **STEP 6: Wait and Verify in Firebase**

1. **Wait 10-15 minutes** for DNS changes to propagate
2. Go back to Firebase Console: https://console.firebase.google.com/project/apexturf-56098/hosting
3. Click **"Verify"** or **"Continue"**
4. Firebase should now successfully verify your domain!

---

### **STEP 7: Add WWW Subdomain (Optional but Recommended)**

After the main domain is verified, add a CNAME record for `www`:

**In GoDaddy DNS Management:**
- **Type:** CNAME
- **Name:** www
- **Value:** `apexturf-56098.web.app`
- **TTL:** 1 Hour
- Click **Save**

This allows both `apexturf.in` and `www.apexturf.in` to work!

---

## 📊 **Your Final GoDaddy DNS Records Should Look Like This:**

```
Type    Name    Value                           TTL
----    ----    -----                           ---
TXT     @       hosting-site=apexturf-56098     1 Hour
A       @       151.101.1.195                   1 Hour
A       @       151.101.65.195                  1 Hour
CNAME   www     apexturf-56098.web.app          1 Hour
```

---

## ⏱️ **Timeline:**

- **DNS Propagation:** 10 minutes to 2 hours (usually 15-30 minutes)
- **SSL Certificate:** Automatically provisioned by Firebase (can take up to 24 hours)
- **Your site will be live at:** `https://apexturf.in` and `https://www.apexturf.in`

---

## 🔍 **Check Your Progress:**

### **Verify DNS is Working:**
1. Go to: https://dnschecker.org
2. Enter: `apexturf.in`
3. Select: **A Record**
4. You should see: `151.101.1.195` and `151.101.65.195`

### **Check in Firebase:**
1. Go to Firebase Console → Hosting
2. Status should change from "Pending" to "Connected"
3. You'll see a green checkmark ✅

---

## ✅ You've Purchased a Domain - Now Let's Connect It!

---

## 📋 STEP-BY-STEP PROCESS

### **STEP 1: Access Firebase Console**

1. Go to: https://console.firebase.google.com/project/apexturf-56098/hosting
2. Sign in with your Google account
3. Click on **"Hosting"** in the left sidebar
4. Click **"Add custom domain"** button

---

### **STEP 2: Enter Your Domain**

1. Type your domain name (e.g., `apexturf.com` or `www.apexturf.com`)
2. Click **"Continue"**

**Note**: You can add both:
- Root domain: `apexturf.com`
- WWW subdomain: `www.apexturf.com`

---

### **STEP 3: Verify Domain Ownership**

Firebase will show you a **TXT record** to verify ownership:

```
Type: TXT
Name: @ (or leave blank)
Value: firebase=apexturf-56098-xxxxxxxxxx
```

**Now go to your domain registrar and add this TXT record:**

#### **For GoDaddy:**
1. Log in to GoDaddy
2. Go to **My Products** → **Domains**
3. Click **DNS** next to your domain
4. Scroll to **Records** section
5. Click **Add** → Select **TXT**
6. Name: `@`
7. Value: Paste the Firebase value
8. TTL: 1 Hour (default)
9. Click **Save**

#### **For Namecheap:**
1. Log in to Namecheap
2. Go to **Domain List**
3. Click **Manage** next to your domain
4. Click **Advanced DNS** tab
5. Click **Add New Record**
6. Type: **TXT Record**
7. Host: `@`
8. Value: Paste the Firebase value
9. TTL: Automatic
10. Click **Save**

#### **For Google Domains:**
1. Log in to Google Domains
2. Select your domain
3. Click **DNS** in the left menu
4. Scroll to **Custom resource records**
5. Name: `@`
6. Type: **TXT**
7. Data: Paste the Firebase value
8. Click **Add**

**After adding the TXT record:**
- Wait 5-10 minutes
- Go back to Firebase Console
- Click **"Verify"**

---

### **STEP 4: Connect Your Domain (DNS Configuration)**

After verification, Firebase will provide **A records** and **CNAME records**:

#### **A Records (for root domain like apexturf.com):**
```
Type: A
Name: @
Value: 151.101.1.195

Type: A
Name: @
Value: 151.101.65.195
```

#### **CNAME Record (for www subdomain):**
```
Type: CNAME
Name: www
Value: apexturf-56098.web.app
```

---

### **STEP 5: Add DNS Records at Your Domain Provider**

#### **For GoDaddy:**

1. Go to **DNS Management** (same place as before)
2. **Delete any existing A records** pointing to `@`
3. Click **Add** → Select **A**
   - Name: `@`
   - Value: `151.101.1.195`
   - TTL: 1 Hour
   - Click **Save**
4. Click **Add** → Select **A** again
   - Name: `@`
   - Value: `151.101.65.195`
   - TTL: 1 Hour
   - Click **Save**
5. Click **Add** → Select **CNAME**
   - Name: `www`
   - Value: `apexturf-56098.web.app`
   - TTL: 1 Hour
   - Click **Save**

#### **For Namecheap:**

1. Go to **Advanced DNS** (same place as before)
2. **Delete any existing A records** for `@`
3. Click **Add New Record**
   - Type: **A Record**
   - Host: `@`
   - Value: `151.101.1.195`
   - TTL: Automatic
   - Click **Save**
4. Click **Add New Record**
   - Type: **A Record**
   - Host: `@`
   - Value: `151.101.65.195`
   - TTL: Automatic
   - Click **Save**
5. Click **Add New Record**
   - Type: **CNAME Record**
   - Host: `www`
   - Value: `apexturf-56098.web.app`
   - TTL: Automatic
   - Click **Save**

#### **For Google Domains:**

1. Go to **DNS** settings
2. Scroll to **Custom resource records**
3. **Delete any existing A records** for `@`
4. Add A record:
   - Name: `@`
   - Type: **A**
   - TTL: 1H
   - Data: `151.101.1.195`
   - Click **Add**
5. Add another A record:
   - Name: `@`
   - Type: **A**
   - TTL: 1H
   - Data: `151.101.65.195`
   - Click **Add**
6. Add CNAME record:
   - Name: `www`
   - Type: **CNAME**
   - TTL: 1H
   - Data: `apexturf-56098.web.app`
   - Click **Add**

---

### **STEP 6: Wait for DNS Propagation**

- DNS changes take **24-48 hours** to propagate worldwide
- Usually works within **1-4 hours**
- Firebase will automatically provision an **SSL certificate** (HTTPS)

**Check status:**
- Go to Firebase Console → Hosting
- You'll see your domain with status:
  - ⏳ **Pending** → DNS not propagated yet
  - ✅ **Connected** → Domain is live!

---

## 🔍 VERIFY YOUR SETUP

### **Check DNS Propagation:**
Visit: https://dnschecker.org
- Enter your domain
- Select **A** record
- Check if it shows Firebase IPs

### **Test Your Domain:**
After 1-2 hours, try visiting:
- `http://yourdomain.com` → Should redirect to HTTPS
- `https://yourdomain.com` → Should show your site
- `https://www.yourdomain.com` → Should show your site

---

## 🎯 WHAT DOMAIN DID YOU PURCHASE?

Please tell me:
1. **What domain did you buy?** (e.g., apexturf.com, apexturf.in)
2. **Where did you buy it from?** (GoDaddy, Namecheap, etc.)

I can give you **exact, customized instructions** for your specific domain and provider!

---

## 🚨 COMMON ISSUES & SOLUTIONS

### **Issue 1: Verification Fails**
- **Solution**: Wait 10-15 minutes after adding TXT record
- Clear browser cache and try again
- Check if TXT record is correctly added

### **Issue 2: Domain Not Connecting**
- **Solution**: Make sure you added BOTH A records
- Check for typos in DNS values
- Wait 24-48 hours for full propagation

### **Issue 3: SSL Certificate Pending**
- **Solution**: This is normal! Firebase provisions SSL automatically
- Can take up to 24 hours
- Site will work on HTTP first, then HTTPS

### **Issue 4: "Site Can't Be Reached"**
- **Solution**: DNS not propagated yet
- Wait a few more hours
- Check DNS records are correct

---

## 📞 NEED HELP?

If you get stuck at any step:
1. Tell me which step you're on
2. Share any error messages
3. Tell me your domain registrar

I'll help you troubleshoot!

---

## 🎉 AFTER SETUP IS COMPLETE

Once your domain is connected:
- ✅ Your site will be at: `https://yourdomain.com`
- ✅ Admin portal: `https://yourdomain.com/admin.html`
- ✅ Free SSL certificate (HTTPS)
- ✅ Auto-renewal of SSL
- ✅ Old URL still works: `apexturf-56098.web.app`

---

## 📱 UPDATE YOUR MARKETING MATERIALS

Update links on:
- Instagram bio
- WhatsApp business profile
- Google My Business
- Business cards
- Flyers
- Social media posts

---

**Ready to start? Tell me your domain name and registrar, and I'll guide you through each step!** 🚀

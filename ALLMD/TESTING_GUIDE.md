# Testing Guide - UPI Payment Booking Flow

## Test UTR Numbers

For testing the booking process, you can use these **sample UPI Transaction IDs / UTR numbers**:

### Valid Format Examples:
```
123456789012
987654321098
435678901234
TEST12345678
UPI123456789
```

**Note**: UTR numbers are typically 12-digit alphanumeric codes. The system accepts any alphanumeric string with minimum 6 characters.

---

## Complete Booking Test Flow

### Step 1: Access the Site
- Go to: **https://apexturf.in**
- Press **Ctrl + Shift + R** to hard refresh (get latest version)

### Step 2: Sign Up / Login
- Click "Login / Sign Up"
- Create a test account:
  - Name: Test User
  - Email: test@example.com
  - Phone: 9999999999
  - Password: Test@123

### Step 3: Book a Slot
1. Click "Book Your Slot"
2. Select **Box Cricket** or **Box Football**
3. Choose a date (today or future)
4. Click on any **Available** slot (green)

### Step 4: Checkout Window
You should see the professional checkout with:
- ✅ Section 1: Booking Details (Sport, Time, Date)
- ✅ Section 2: Payment Options (Full or Token 50%)
- ✅ Section 3: UPI Payment (QR Code, UPI ID, Transaction ID input)

### Step 5: Choose Payment Type
**Option A - Full Payment:**
- Select "Full Payment"
- Amount shows full price (e.g., ₹1,200)

**Option B - Token Payment (Recommended for testing):**
- Select "Token Payment (50%)"
- Amount shows 50% (e.g., ₹600)
- Balance due at venue

### Step 6: Enter Test Transaction ID
In the "Transaction ID / UTR Number" field, enter:
```
TEST12345678
```
Or any of the sample UTR numbers above.

### Step 7: Submit Booking
- Click **"Submit & Block Slot"** button
- You should see success message
- Slot should be immediately blocked

---

## Expected Results After Submission

### Customer View (My Bookings):
- Status: **Pending Verification** (Orange badge)
- Message: "Awaiting admin verification"
- Shows: Total amount, Amount paid, Balance due
- Shows: Transaction ID you entered

### Admin View (Admin Portal):
1. **Orange Alert Box** appears at top:
   - "Pending Payment Verifications"
   - Shows your booking with transaction ID
   - Two buttons: **✓ Verify** and **✗ Reject**

2. **Bookings Table**:
   - Your booking shows with orange background
   - Status: "Pending Verification"
   - Transaction ID: TEST12345678
   - Payment Type: Token or Full

---

## Admin Actions to Test

### Test 1: Verify Payment (Approve)
1. Go to Admin Portal
2. Find your test booking in orange alert
3. Click **✓ Verify** button
4. Expected result:
   - **If Full Payment**: Status → "Confirmed" (Green)
   - **If Token Payment**: Status → "Token Paid" (Blue)
   - Orange alert disappears
   - Customer sees updated status

### Test 2: Reject Payment
1. Create another test booking
2. Click **✗ Reject** button
3. Enter rejection reason (optional)
4. Expected result:
   - Booking status → "Cancelled"
   - Slot becomes available again
   - Customer sees cancellation

### Test 3: Mark Fully Paid (Token Bookings Only)
1. After verifying a token payment
2. Booking shows status "Token Paid" with balance due
3. Click **💵 Mark Paid** button
4. Expected result:
   - Status → "Confirmed" (Green)
   - Balance due → ₹0
   - Booking complete

---

## Sample Test Scenarios

### Scenario 1: Full Payment Flow
```
1. Book slot for Cricket, Tomorrow, 19:00-20:00
2. Choose: Full Payment (₹1,200)
3. Enter UTR: 123456789012
4. Submit
5. Admin verifies → Status: Confirmed ✅
```

### Scenario 2: Token Payment Flow
```
1. Book slot for Football, Tomorrow, 20:00-21:00
2. Choose: Token Payment 50% (₹600)
3. Enter UTR: TEST12345678
4. Submit
5. Admin verifies → Status: Token Paid (₹600 balance due)
6. Customer arrives at venue, pays ₹600
7. Admin marks fully paid → Status: Confirmed ✅
```

### Scenario 3: Rejection Flow
```
1. Book slot for Cricket, Tomorrow, 21:00-22:00
2. Choose: Full Payment
3. Enter UTR: FAKE12345678
4. Submit
5. Admin rejects → Status: Cancelled
6. Slot becomes available again
```

---

## Common Test UTR Formats

Real UPI UTR numbers look like:
- `123456789012` (12 digits)
- `435678901234` (12 digits)
- `UPI123456789` (alphanumeric)

For testing, any of these work:
```
TEST12345678
DEMO98765432
SAMPLE123456
123456789012
999888777666
```

---

## Troubleshooting

### If checkout doesn't appear:
- Hard refresh: **Ctrl + Shift + R**
- Or use Incognito mode

### If old simple summary shows:
- Clear browser cache
- Hard refresh again
- Wait 2-3 minutes for CDN propagation

### If transaction ID validation fails:
- Must be at least 6 characters
- Can be alphanumeric (letters and numbers)
- No special characters except hyphens

---

## Quick Test Checklist

- [ ] Site loads with latest design
- [ ] Can create account / login
- [ ] Can select sport and date
- [ ] Checkout shows all 3 sections
- [ ] Can switch between Full/Token payment
- [ ] QR code displays correctly
- [ ] Can enter transaction ID
- [ ] Submit button works
- [ ] Slot gets blocked immediately
- [ ] Booking shows "Pending Verification"
- [ ] Admin sees orange alert
- [ ] Admin can verify payment
- [ ] Status updates correctly
- [ ] For token: Can mark fully paid

---

**Ready to test!** Use any of the sample UTR numbers above to complete the full booking flow.

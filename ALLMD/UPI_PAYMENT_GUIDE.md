# UPI Payment System - Apex Turf

## Overview

This document explains the UPI-based payment system implemented for Apex Turf booking. Since a GST number is not available for integrating formal payment gateways, we use a manual UPI payment verification system.

## How It Works

### For Customers

1. **Select Slot**: Choose sport, date, and time slot
2. **Choose Payment Option**:
   - **Full Payment**: Pay 100% of the booking amount upfront
   - **Token Payment (50%)**: Pay 50% now, remaining 50% at the venue
3. **Make UPI Payment**:
   - Scan the QR code displayed
   - Or use the UPI ID directly
   - Or click on GPay/PhonePe/Paytm buttons
4. **Enter Transaction ID**: After payment, enter the UPI Transaction ID / UTR Number
5. **Submit Booking**: The slot is immediately blocked for the customer
6. **Wait for Verification**: Admin verifies the payment and confirms the booking

### For Admin

1. **Check Pending Verifications**: Orange alert shows bookings awaiting verification
2. **Verify Payment**: Check your bank/UPI app for the transaction ID
3. **Confirm or Reject**:
   - **Verify**: Confirms the payment was received
   - **Reject**: Cancels booking and releases the slot
4. **For Token Payments**: Mark as "Fully Paid" when customer pays balance at venue

## Booking Statuses

| Status | Description | Color |
|--------|-------------|-------|
| `pending_verification` | Customer submitted booking, waiting for admin to verify payment | Orange |
| `token_paid` | Token verified, balance due at venue | Blue |
| `confirmed` | Full payment verified or balance collected | Green |
| `cancelled` | Booking cancelled or payment rejected | Red |

## Key Features

### Slot Blocking
- **Immediate Blocking**: When a customer submits a booking with transaction ID, the slot is immediately blocked
- **No Double Booking**: Even if admin hasn't verified yet, no other customer can book that slot
- **Auto-release on Rejection**: If admin rejects the booking, the slot becomes available again

### Payment Types
- **Full Payment**: Customer pays entire amount (100%)
- **Token Payment**: Customer pays 50% now, 50% at venue

### Transaction Tracking
- Every booking stores the UPI Transaction ID / UTR Number
- Admin can verify by matching with bank statement
- All transactions are exportable to CSV

## Configuration

Edit `js/config.js` to update UPI details:

```javascript
payment: {
    upiId: 'YOUR_UPI_ID@upi',  // Your UPI ID
    upiName: 'Apex Turf',       // Name displayed on payment
    tokenPercentage: 50,        // Token percentage (default 50%)
}
```

## Admin Actions

### Verify Payment
1. Go to **Admin Portal → Bookings**
2. Look for orange "Pending Verifications" section
3. Check the Transaction ID against your bank/UPI app
4. Click **✓ Verify** to confirm payment

### Reject Payment
1. If payment not found in your records
2. Click **✗ Reject**
3. Slot will be released for others to book

### Mark Fully Paid (for Token Bookings)
1. When customer arrives and pays balance at venue
2. Find the booking (filter by "Token Paid" status)
3. Click **💵 Mark Paid** to complete the booking

## Security Notes

- Always verify transaction IDs before confirming
- Cross-check amounts in your bank statement
- Customers are notified that slot is blocked but pending verification
- Keep records of all verifications for accounting

## Troubleshooting

### Customer Can't See QR Code
- QR code is generated using a third-party API
- Check internet connection
- UPI ID is still displayed as fallback

### Transaction ID Not Matching
- Ask customer to share payment receipt screenshot
- Check UTR number format (usually 12-digit number)
- Look in multiple bank apps if using multiple accounts

### Slot Shows Booked But No Payment
- Check pending verifications
- If fake booking, reject it to release slot
- Monitor for repeated abuse from same users

---

*Last Updated: December 2024*

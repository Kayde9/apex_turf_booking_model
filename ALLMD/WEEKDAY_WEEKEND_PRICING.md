# Weekday/Weekend Pricing Feature

## Overview
Added support for different pricing on weekdays vs weekends for both Cricket and Football bookings.

## Features

### Dynamic Pricing
- **Weekdays** (Monday-Friday): Lower prices
- **Weekends** (Saturday-Sunday): Higher prices
- Prices are automatically calculated based on the selected booking date

### Admin Management
- Separate price fields for weekday and weekend rates
- Easy-to-use interface in the Admin Portal → Pricing page
- Real-time price updates
- Clear visual distinction between weekday and weekend pricing

## Implementation Details

### 1. Updated Pricing Structure (`config.js`)

**Before:**
```javascript
pricing: {
    cricket: 1500,
    football: 1500
}
```

**After:**
```javascript
pricing: {
    cricket: {
        weekday: 1250,  // Monday to Friday
        weekend: 1500   // Saturday and Sunday
    },
    football: {
        weekday: 1250,  // Monday to Friday
        weekend: 1500   // Saturday and Sunday
    }
}
```

### 2. Price Calculation Function (`config.js`)

Added `getPriceForDate(sport, date)` function that:
- Takes a sport and date as parameters
- Determines if the date is a weekday or weekend
- Returns the appropriate price

```javascript
function getPriceForDate(sport, date) {
    const dateObj = new Date(date);
    const dayOfWeek = dateObj.getDay(); // 0 = Sunday, 6 = Saturday
    
    const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);
    
    if (typeof TURF_CONFIG.pricing[sport] === 'object') {
        return isWeekend ? TURF_CONFIG.pricing[sport].weekend : TURF_CONFIG.pricing[sport].weekday;
    }
    
    return TURF_CONFIG.pricing[sport]; // Fallback
}
```

### 3. Updated Booking Flow (`app.js`)

**Booking Summary:**
```javascript
const amount = getPriceForDate(bookingState.sport, bookingState.date);
```

**Booking Confirmation:**
```javascript
const bookingData = {
    // ...
    amount: getPriceForDate(bookingState.sport, bookingState.date)
};
```

### 4. Admin Portal Pricing Page (`admin-portal.js`)

**New UI Features:**
- 4 input fields (weekday + weekend for each sport)
- Visual indicators (📅 for weekday, 🎉 for weekend)
- Current pricing display showing all 4 prices
- Informational tooltips explaining weekday vs weekend

**Updated Functions:**
- `renderPricingPage()` - Displays 4 price fields
- `savePricing()` - Saves all 4 prices
- `loadCurrentPricing()` - Resets all 4 fields

### 5. Backend Service (`services.js`)

**Updated `updatePricing()` function:**
```javascript
async function updatePricing(cricketWeekday, cricketWeekend, footballWeekday, footballWeekend) {
    const pricingData = {
        cricket: {
            weekday: Number(cricketWeekday),
            weekend: Number(cricketWeekend)
        },
        football: {
            weekday: Number(footballWeekday),
            weekend: Number(footballWeekend)
        },
        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedBy: user.email
    };
    
    await db.collection('settings').doc('pricing').set(pricingData);
    // ...
}
```

## Usage

### For Users
1. Select sport and date on the booking page
2. The price will automatically adjust based on whether the selected date is a weekday or weekend
3. Weekend bookings will show the higher weekend price
4. Weekday bookings will show the lower weekday price

### For Admins
1. Go to **Admin Portal** → **Pricing**
2. Set prices for each sport:
   - Cricket Weekday Price
   - Cricket Weekend Price
   - Football Weekday Price
   - Football Weekend Price
3. Click **"💾 Save Pricing"**
4. Prices update immediately across the website

## Default Pricing

**Current Defaults:**
- Cricket Weekday: ₹1,250/hour
- Cricket Weekend: ₹1,500/hour
- Football Weekday: ₹1,250/hour
- Football Weekend: ₹1,500/hour

## Benefits

✅ **Flexible Pricing** - Different rates for different days
✅ **Revenue Optimization** - Higher prices on high-demand weekends
✅ **Automatic Calculation** - No manual intervention needed
✅ **User-Friendly** - Clear pricing shown before booking
✅ **Admin Control** - Easy to update prices anytime

## Backward Compatibility

The code includes fallback logic to handle both old and new pricing formats:
- If pricing is an object (new format): Uses weekday/weekend prices
- If pricing is a number (old format): Uses that price for all days

This ensures the system works even if Firestore still has old pricing data.

## Testing

### Test Weekday Pricing
1. Select a weekday date (Monday-Friday)
2. Verify the price shown is the weekday price
3. Complete booking
4. Check booking amount matches weekday price

### Test Weekend Pricing
1. Select a weekend date (Saturday or Sunday)
2. Verify the price shown is the weekend price
3. Complete booking
4. Check booking amount matches weekend price

### Test Admin Updates
1. Log in as admin
2. Go to Pricing page
3. Update all 4 prices
4. Save changes
5. Create a new booking as a regular user
6. Verify new prices are applied

## Files Modified

1. **`js/config.js`**
   - Updated pricing structure
   - Added `getPriceForDate()` function

2. **`js/app.js`**
   - Updated `showBookingSummary()` to use `getPriceForDate()`
   - Updated `confirmBooking()` to use `getPriceForDate()`

3. **`js/services.js`**
   - Updated `updatePricing()` to accept 4 parameters
   - Updated to save weekday/weekend structure

4. **`js/admin-portal.js`**
   - Updated `renderPricingPage()` with 4 price fields
   - Updated `savePricing()` to save 4 prices
   - Updated `loadCurrentPricing()` to load 4 prices

---

**Status**: ✅ COMPLETE

**Next Step**: Refresh the page and test the new pricing feature!

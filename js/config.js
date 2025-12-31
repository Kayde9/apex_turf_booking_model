// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyBpt5b7N0NiNx69XpLgSQrawcWeyK4ULJE",
    authDomain: "apexturf-56098.firebaseapp.com",
    projectId: "apexturf-56098",
    storageBucket: "apexturf-56098.firebasestorage.app",
    messagingSenderId: "213803571710",
    appId: "1:213803571710:web:dfcb3572e4f2968e6548af",
    measurementId: "G-T28N6B5388"
};

// Initialize Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// Firebase services
const auth = firebase.auth();
const db = firebase.firestore();

// Expose services globally
window.auth = auth;
window.db = db;

// Turf Configuration
const TURF_CONFIG = {
    name: 'Apex Turf',
    location: '1/811, Sector H, Jankipuram, Lucknow, Uttar Pradesh 226022',
    coordinates: {
        lat: 26.916139365749444,
        lng: 80.95588468992192
    },
    contact: {
        phone: '+91-XXXXXXXXXX',
        whatsapp: '+91-XXXXXXXXXX',
        email: 'info@apexturf.com',
        instagram: 'https://www.instagram.com/apex.turf?igsh=MXU0NWEyM2U5cW1kbA==',
        whatsappGroup: 'https://chat.whatsapp.com/J7pLFm22AgsHlZNk3uHefj'
    },
    // UPI Payment Configuration
    payment: {
        upiId: '9935437594@ybl',  // Client's PhonePe UPI ID
        upiName: 'Apex Turf',
        qrCodeImage: 'assets/payment-qr.png?v=2',  // Static QR code image
        tokenPercentage: 50,
        methods: {
            full: 'Full Payment',
            token: 'Token Payment (50% now, 50% at venue)'
        }
    },
    pricing: {
        cricket: {
            weekday: 1250,  // Monday to Friday
            weekend: 1500   // Saturday and Sunday
        },
        football: {
            weekday: 1250,  // Monday to Friday
            weekend: 1500   // Saturday and Sunday
        }
    },
    timeSlots: [
        '05:00-06:00',
        '06:00-07:00',
        '07:00-08:00',
        '08:00-09:00',
        '09:00-10:00',
        '10:00-11:00',
        '11:00-12:00',
        '12:00-13:00',
        '13:00-14:00',
        '14:00-15:00',
        '15:00-16:00',
        '16:00-17:00',
        '17:00-18:00',
        '18:00-19:00',
        '19:00-20:00',
        '20:00-21:00',
        '21:00-22:00',
        '22:00-23:00',
        '23:00-00:00',
    ],
    rules: [
        'Bookings must be made at least 2 hours in advance',
        'Cancellations allowed up to 4 hours before booking time',
        'Choose Full Payment or Token Payment (50% advance)',
        'Token payment blocks the slot immediately',
        'Remaining 50% to be paid at venue for token bookings',
        'Proper sports attire and shoes required',
        'Maximum 22 players for cricket, 14 for football',
        'No refund for no-shows',
    ],
    maxAdvanceBookingDays: 30,
};

// Routes
const ROUTES = {
    HOME: 'home',
    BOOK: 'book',
    LOGIN: 'login',
    MY_BOOKINGS: 'my-bookings',
    TERMS: 'terms',
    BOOKING_RULES: 'booking-rules',
    ADMIN_DASHBOARD: 'admin',
    ADMIN_SLOTS: 'admin-slots',
    ADMIN_BOOKINGS: 'admin-bookings',
    ADMIN_SETTINGS: 'admin-settings',
};

// Sport Icons
const SPORT_ICONS = {
    cricket: '🏏',
    football: '⚽',
};

// Status Colors
const STATUS_COLORS = {
    available: 'green',
    booked: 'gray',
    blocked: 'red',
    confirmed: 'green',
    pending: 'yellow',
    pending_verification: 'orange',  // Awaiting admin verification
    token_paid: 'blue',              // Token paid, balance at venue
    cancelled: 'red',
    success: 'green',
    failed: 'red',
};

// Helper function to get price based on date
function getPriceForDate(sport, date) {
    const dateObj = new Date(date);
    const dayOfWeek = dateObj.getDay(); // 0 = Sunday, 6 = Saturday

    const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6); // Sunday or Saturday

    if (typeof TURF_CONFIG.pricing[sport] === 'object') {
        return isWeekend ? TURF_CONFIG.pricing[sport].weekend : TURF_CONFIG.pricing[sport].weekday;
    }

    // Fallback for old pricing structure
    return TURF_CONFIG.pricing[sport];
}

// Load pricing from Firebase (if available)
async function loadPricingFromFirebase() {
    try {
        const pricingDoc = await db.collection('config').doc('pricing').get();
        if (pricingDoc.exists) {
            const pricingData = pricingDoc.data();
            if (pricingData.cricket && pricingData.football) {
                TURF_CONFIG.pricing.cricket = pricingData.cricket;
                TURF_CONFIG.pricing.football = pricingData.football;
                console.log('Pricing loaded from Firebase:', pricingData);
            }
        }
    } catch (error) {
        console.log('Using default pricing from config.js');
    }
}

// Load pricing when Firebase is ready
db.collection('config').doc('pricing').get().then(doc => {
    if (doc.exists) {
        const pricingData = doc.data();
        if (pricingData.cricket && pricingData.football) {
            TURF_CONFIG.pricing.cricket = pricingData.cricket;
            TURF_CONFIG.pricing.football = pricingData.football;
        }
    }
}).catch(err => {
    console.log('Using default pricing');
});

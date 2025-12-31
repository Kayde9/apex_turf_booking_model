// Services for Slots and Bookings

// ============================================
// SETTINGS SERVICE - Dynamic Pricing
// ============================================

// Fetch current pricing from Firestore
async function fetchPricing() {
    try {
        const pricingDoc = await db.collection('settings').doc('pricing').get();
        if (pricingDoc.exists) {
            const pricing = pricingDoc.data();
            // Update TURF_CONFIG with fetched prices
            TURF_CONFIG.pricing.cricket = pricing.cricket || TURF_CONFIG.pricing.cricket;
            TURF_CONFIG.pricing.football = pricing.football || TURF_CONFIG.pricing.football;
            return { success: true, pricing: TURF_CONFIG.pricing };
        } else {
            console.log('No pricing settings found, using defaults');
            return { success: true, pricing: TURF_CONFIG.pricing };
        }
    } catch (error) {
        console.error('Error fetching pricing:', error);
        return { success: false, error: error.message };
    }
}

// Subscribe to pricing changes in real-time
function subscribeToPricing(callback) {
    return db.collection('settings').doc('pricing')
        .onSnapshot((doc) => {
            if (doc.exists) {
                const pricing = doc.data();
                TURF_CONFIG.pricing.cricket = pricing.cricket || TURF_CONFIG.pricing.cricket;
                TURF_CONFIG.pricing.football = pricing.football || TURF_CONFIG.pricing.football;
                callback(TURF_CONFIG.pricing);
            }
        }, (error) => {
            console.error('Error subscribing to pricing:', error);
        });
}

// Update pricing (Admin only)
async function updatePricing(cricketWeekday, cricketWeekend, footballWeekday, footballWeekend) {
    try {
        const user = getCurrentUser();
        if (!user) {
            return { success: false, error: 'User not authenticated' };
        }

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

        // Update local config
        TURF_CONFIG.pricing.cricket = pricingData.cricket;
        TURF_CONFIG.pricing.football = pricingData.football;

        return { success: true };
    } catch (error) {
        console.error('Error updating pricing:', error);
        return { success: false, error: error.message };
    }
}


// ============================================
// SLOT SERVICE
// ============================================

// Initialize slots for a date and sport
async function initializeSlots(date, sport) {
    try {
        const batch = db.batch();

        for (const timeRange of TURF_CONFIG.timeSlots) {
            const slotId = `${date}_${sport}_${timeRange.replace(/:/g, '')}`;
            const slotRef = db.collection('slots').doc(slotId);

            // Check if slot already exists
            const slotDoc = await slotRef.get();
            if (!slotDoc.exists) {
                batch.set(slotRef, {
                    date: date,
                    sport: sport,
                    timeRange: timeRange,
                    status: 'available',
                    bookingId: null,
                    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                });
            }
        }

        await batch.commit();
        return { success: true };
    } catch (error) {
        console.error('Error initializing slots:', error);
        return { success: false, error: error.message };
    }
}

// Get slots for a date and sport with real-time updates
function subscribeToSlots(date, sport, callback) {
    // Subscribe to real-time updates (don't auto-initialize to prevent duplicates)
    const unsubscribe = db.collection('slots')
        .where('date', '==', date)
        .where('sport', '==', sport)
        .onSnapshot((snapshot) => {
            // Use Map to ensure uniqueness by slot ID
            const slotsMap = new Map();

            snapshot.forEach((doc) => {
                const slotId = doc.id;
                const slotData = doc.data();

                // Only add if not already in map (prevents duplicates)
                if (!slotsMap.has(slotId)) {
                    slotsMap.set(slotId, {
                        id: slotId,
                        ...slotData
                    });
                } else {
                    console.warn(`Duplicate slot detected: ${slotId}`);
                }
            });

            // Convert Map to array
            const slots = Array.from(slotsMap.values());

            // Sort by timeRange in JavaScript instead of Firestore
            slots.sort((a, b) => a.timeRange.localeCompare(b.timeRange));

            console.log(`Loaded ${slots.length} unique slots for ${sport} on ${date}`);
            callback(slots);
        }, (error) => {
            console.error('Error fetching slots:', error);
            callback([]);
        });

    return unsubscribe;
}

// Get single slot
async function getSlot(slotId) {
    try {
        const doc = await db.collection('slots').doc(slotId).get();
        if (doc.exists) {
            return {
                success: true,
                slot: { id: doc.id, ...doc.data() }
            };
        }
        return { success: false, error: 'Slot not found' };
    } catch (error) {
        console.error('Error fetching slot:', error);
        return { success: false, error: error.message };
    }
}

// Block a slot (admin only)
async function blockSlot(slotId) {
    try {
        const slotRef = db.collection('slots').doc(slotId);
        const slotDoc = await slotRef.get();

        if (!slotDoc.exists) {
            return { success: false, error: 'Slot not found' };
        }

        const slotData = slotDoc.data();
        if (slotData.status === 'booked') {
            return { success: false, error: 'Cannot block a booked slot' };
        }

        await slotRef.update({
            status: 'blocked',
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        return { success: true };
    } catch (error) {
        console.error('Error blocking slot:', error);
        return { success: false, error: error.message };
    }
}

// Unblock a slot (admin only)
async function unblockSlot(slotId) {
    try {
        const slotRef = db.collection('slots').doc(slotId);
        const slotDoc = await slotRef.get();

        if (!slotDoc.exists) {
            return { success: false, error: 'Slot not found' };
        }

        await slotRef.update({
            status: 'available',
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        return { success: true };
    } catch (error) {
        console.error('Error unblocking slot:', error);
        return { success: false, error: error.message };
    }
}

// Get slot statistics
async function getSlotStats(date, sport) {
    try {
        const snapshot = await db.collection('slots')
            .where('date', '==', date)
            .where('sport', '==', sport)
            .get();

        let available = 0;
        let booked = 0;
        let blocked = 0;
        const slots = [];

        snapshot.forEach((doc) => {
            const data = doc.data();
            const status = data.status;

            slots.push({
                id: doc.id,
                ...data
            });

            if (status === 'available') available++;
            else if (status === 'booked') booked++;
            else if (status === 'blocked') blocked++;
        });

        return {
            success: true,
            stats: { available, booked, blocked, total: snapshot.size },
            slots: slots  // Return the actual slots array
        };
    } catch (error) {
        console.error('Error fetching slot stats:', error);
        return { success: false, error: error.message, slots: [] };
    }
}

// ============================================
// BOOKING SERVICE
// ============================================

// Create a booking with UPI payment
// paymentType: 'full' or 'token'
// transactionId: UPI Transaction ID / UTR Number
async function createBooking(bookingData) {
    try {
        const user = getCurrentUser();
        if (!user) {
            return { success: false, error: 'Not authenticated' };
        }

        // Check if slot is available
        const slotRef = db.collection('slots').doc(bookingData.slotId);
        const slotDoc = await slotRef.get();

        if (!slotDoc.exists) {
            return { success: false, error: 'Slot not found' };
        }

        const slotData = slotDoc.data();
        if (slotData.status !== 'available') {
            return { success: false, error: 'Slot is not available' };
        }

        // Calculate amounts based on payment type
        const totalAmount = bookingData.amount;
        const paymentType = bookingData.paymentType || 'full';
        const tokenPercentage = TURF_CONFIG.payment?.tokenPercentage || 50;

        let amountPaid = totalAmount;
        let balanceDue = 0;
        let bookingStatus = 'pending_verification';

        if (paymentType === 'token') {
            amountPaid = Math.round(totalAmount * tokenPercentage / 100);
            balanceDue = totalAmount - amountPaid;
        }

        // Create booking with pending_verification status
        const bookingRef = await db.collection('bookings').add({
            userId: user.id,
            userName: user.name,
            userEmail: user.email,
            userPhone: user.phone || '',
            slotId: bookingData.slotId,
            sport: bookingData.sport,
            date: bookingData.date,
            timeRange: bookingData.timeRange,
            totalAmount: totalAmount,
            amountPaid: amountPaid,
            balanceDue: balanceDue,
            paymentType: paymentType,  // 'full' or 'token'
            transactionId: bookingData.transactionId || '',  // UPI Transaction ID
            status: bookingStatus,  // pending_verification until admin confirms
            paymentStatus: 'pending',
            paymentMethod: 'upi',
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        // IMPORTANT: Block the slot immediately to prevent double booking
        // Even if admin hasn't verified yet, slot should be blocked
        await slotRef.update({
            status: 'booked',
            bookingId: bookingRef.id,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        return {
            success: true,
            bookingId: bookingRef.id,
            paymentType: paymentType,
            amountPaid: amountPaid,
            balanceDue: balanceDue
        };
    } catch (error) {
        console.error('Error creating booking:', error);
        return { success: false, error: error.message };
    }
}

// Confirm booking after admin verifies payment
// For full payment: status becomes 'confirmed'
// For token payment: status becomes 'token_paid' (balance due at venue)
async function verifyBookingPayment(bookingId, verifiedBy = '') {
    try {
        console.log('verifyBookingPayment called with:', { bookingId, verifiedBy });

        // Get booking data first
        const bookingRef = db.collection('bookings').doc(bookingId);
        const bookingDoc = await bookingRef.get();

        if (!bookingDoc.exists) {
            return { success: false, error: 'Booking not found' };
        }

        const bookingData = bookingDoc.data();
        const paymentType = bookingData.paymentType || 'full';

        // Determine new status based on payment type
        let newStatus = 'confirmed';
        if (paymentType === 'token') {
            newStatus = 'token_paid';  // Token verified, balance due at venue
        }

        console.log('Updating booking to', newStatus, 'status...');

        await bookingRef.update({
            status: newStatus,
            paymentStatus: paymentType === 'token' ? 'partial' : 'success',
            verifiedBy: verifiedBy,
            verifiedAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        console.log('Booking confirmed successfully');
        return { success: true, newStatus: newStatus };
    } catch (error) {
        console.error('Error confirming booking:', error);
        console.error('Error code:', error.code);
        console.error('Error message:', error.message);
        return { success: false, error: error.message };
    }
}

// Mark token booking as fully paid (when customer pays balance at venue)
async function markFullyPaid(bookingId, verifiedBy = '') {
    try {
        const bookingRef = db.collection('bookings').doc(bookingId);
        const bookingDoc = await bookingRef.get();

        if (!bookingDoc.exists) {
            return { success: false, error: 'Booking not found' };
        }

        const bookingData = bookingDoc.data();

        await bookingRef.update({
            status: 'confirmed',
            paymentStatus: 'success',
            amountPaid: bookingData.totalAmount,
            balanceDue: 0,
            balancePaidAt: firebase.firestore.FieldValue.serverTimestamp(),
            balanceVerifiedBy: verifiedBy,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        return { success: true };
    } catch (error) {
        console.error('Error marking booking as fully paid:', error);
        return { success: false, error: error.message };
    }
}

// Cancel booking
async function cancelBooking(bookingId) {
    try {
        console.log('Attempting to cancel booking:', bookingId);
        const bookingRef = db.collection('bookings').doc(bookingId);
        const bookingDoc = await bookingRef.get();

        if (!bookingDoc.exists) {
            console.error('Booking not found:', bookingId);
            return { success: false, error: 'Booking not found' };
        }

        const bookingData = bookingDoc.data();
        console.log('Booking data:', bookingData);

        // Update booking status
        console.log('Updating booking status to cancelled...');
        await bookingRef.update({
            status: 'cancelled',
            paymentStatus: 'cancelled',  // Also update paymentStatus
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        console.log('Booking status updated successfully');

        // Update slot status back to available
        console.log('Updating slot status to available:', bookingData.slotId);
        await db.collection('slots').doc(bookingData.slotId).update({
            status: 'available',
            bookingId: null,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        console.log('Slot status updated successfully');

        return { success: true };
    } catch (error) {
        console.error('Error cancelling booking:', error);
        console.error('Error code:', error.code);
        console.error('Error message:', error.message);
        return { success: false, error: error.message };
    }
}

// Get user bookings
async function getUserBookings(userId) {
    try {
        const snapshot = await db.collection('bookings')
            .where('userId', '==', userId)
            .get();

        const bookings = [];
        snapshot.forEach((doc) => {
            const data = doc.data();
            bookings.push({
                id: doc.id,
                ...data,
                createdAt: timestampToDate(data.createdAt),
                updatedAt: timestampToDate(data.updatedAt)
            });
        });

        // Sort by createdAt in JavaScript (newest first)
        bookings.sort((a, b) => {
            const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0);
            const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0);
            return dateB - dateA;
        });

        return { success: true, bookings };
    } catch (error) {
        console.error('Error fetching user bookings:', error);
        return { success: false, error: error.message, bookings: [] };
    }
}

// Get all bookings (admin only)
async function getAllBookings() {
    try {
        const snapshot = await db.collection('bookings')
            .get();

        const bookings = [];
        snapshot.forEach((doc) => {
            const data = doc.data();
            bookings.push({
                id: doc.id,
                ...data,
                createdAt: timestampToDate(data.createdAt),
                updatedAt: timestampToDate(data.updatedAt)
            });
        });

        // Sort by createdAt in JavaScript (newest first)
        bookings.sort((a, b) => {
            const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0);
            const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0);
            return dateB - dateA;
        });

        return { success: true, bookings };
    } catch (error) {
        console.error('Error fetching all bookings:', error);
        return { success: false, error: error.message, bookings: [] };
    }
}

// Subscribe to user bookings with real-time updates
function subscribeToUserBookings(userId, callback) {
    const unsubscribe = db.collection('bookings')
        .where('userId', '==', userId)
        .onSnapshot((snapshot) => {
            const bookings = [];
            snapshot.forEach((doc) => {
                const data = doc.data();
                bookings.push({
                    id: doc.id,
                    ...data,
                    createdAt: timestampToDate(data.createdAt),
                    updatedAt: timestampToDate(data.updatedAt)
                });
            });

            // Sort by createdAt in JavaScript (newest first)
            bookings.sort((a, b) => {
                const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0);
                const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0);
                return dateB - dateA;
            });

            callback(bookings);
        }, (error) => {
            console.error('Error fetching user bookings:', error);
            callback([]);
        });

    return unsubscribe;
}

// Subscribe to all bookings (admin only)
function subscribeToAllBookings(callback) {
    const unsubscribe = db.collection('bookings')
        .onSnapshot((snapshot) => {
            const bookings = [];
            snapshot.forEach((doc) => {
                const data = doc.data();
                bookings.push({
                    id: doc.id,
                    ...data,
                    createdAt: timestampToDate(data.createdAt),
                    updatedAt: timestampToDate(data.updatedAt)
                });
            });

            // Sort by createdAt in JavaScript (newest first)
            bookings.sort((a, b) => {
                const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0);
                const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0);
                return dateB - dateA;
            });

            callback(bookings);
        }, (error) => {
            console.error('Error fetching all bookings:', error);
            callback([]);
        });

    return unsubscribe;
}

// Get single booking
async function getBooking(bookingId) {
    try {
        const doc = await db.collection('bookings').doc(bookingId).get();
        if (doc.exists) {
            const data = doc.data();
            return {
                success: true,
                booking: {
                    id: doc.id,
                    ...data,
                    createdAt: timestampToDate(data.createdAt),
                    updatedAt: timestampToDate(data.updatedAt)
                }
            };
        }
        return { success: false, error: 'Booking not found' };
    } catch (error) {
        console.error('Error fetching booking:', error);
        return { success: false, error: error.message };
    }
}

// ============================================
// PAYMENT SERVICE (Placeholder)
// ============================================

// TODO: Integrate with PhonePe API
async function initiatePayment(bookingId, amount) {
    try {
        // Placeholder: Auto-confirm for testing
        console.log('Payment initiated for booking:', bookingId, 'Amount:', amount);

        // In production, this would:
        // 1. Call Cloud Function to create PhonePe order
        // 2. Redirect to PhonePe payment page
        // 3. Handle webhook callback
        // 4. Update booking status

        // For now, auto-confirm
        const paymentId = 'TEST_' + generateId();
        await confirmBooking(bookingId, paymentId);

        return {
            success: true,
            paymentId: paymentId
        };
    } catch (error) {
        console.error('Error initiating payment:', error);
        return { success: false, error: error.message };
    }
}

// Verify payment (webhook handler)
async function verifyPayment(paymentId, bookingId) {
    try {
        // TODO: Verify payment with PhonePe
        // This would be called by Cloud Function webhook

        await confirmBooking(bookingId, paymentId);
        return { success: true };
    } catch (error) {
        console.error('Error verifying payment:', error);
        return { success: false, error: error.message };
    }
}

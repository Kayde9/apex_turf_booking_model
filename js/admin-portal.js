// Admin Portal - Separate Admin Interface

// ============================================
// SECURITY FEATURES
// ============================================

// Session timeout configuration (30 minutes of inactivity)
const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes in milliseconds
let lastActivityTime = Date.now();
let sessionTimeoutTimer = null;
let authCheckInterval = null;

// Track user activity
function trackActivity() {
    lastActivityTime = Date.now();
    resetSessionTimeout();
}

// Reset session timeout
function resetSessionTimeout() {
    if (sessionTimeoutTimer) {
        clearTimeout(sessionTimeoutTimer);
    }

    sessionTimeoutTimer = setTimeout(() => {
        showAlert('Session expired due to inactivity. Please login again.', 'warning');
        setTimeout(() => {
            adminLogout();
        }, 2000);
    }, SESSION_TIMEOUT);
}

// Check authentication status periodically (every 5 minutes)
function startAuthCheck() {
    authCheckInterval = setInterval(async () => {
        const user = auth.currentUser;
        if (!user) {
            showAlert('Authentication lost. Redirecting to login...', 'error');
            window.location.href = 'index.html#login';
            return;
        }

        // Verify user is still admin
        try {
            const userDoc = await db.collection('users').doc(user.uid).get();
            if (!userDoc.exists || userDoc.data().role !== 'admin') {
                showAlert('Admin access revoked. Redirecting...', 'error');
                setTimeout(() => {
                    adminLogout();
                }, 2000);
            }
        } catch (error) {
            console.error('Error checking admin status:', error);
        }
    }, 5 * 60 * 1000); // Check every 5 minutes
}

// Add activity listeners
function initializeActivityTracking() {
    // Track mouse movement, clicks, and keyboard activity
    document.addEventListener('mousemove', trackActivity);
    document.addEventListener('mousedown', trackActivity);
    document.addEventListener('keypress', trackActivity);
    document.addEventListener('scroll', trackActivity);
    document.addEventListener('touchstart', trackActivity);
}

// Re-authentication for sensitive actions
async function requireReauth(actionName) {
    const user = auth.currentUser;
    if (!user) {
        showAlert('Please login again', 'error');
        window.location.href = 'index.html#login';
        return false;
    }

    // Check if last activity was recent (within 5 minutes)
    const timeSinceActivity = Date.now() - lastActivityTime;
    if (timeSinceActivity > 5 * 60 * 1000) {
        const confirmed = confirm(`For security, please confirm you want to ${actionName}.\n\nClick OK to continue.`);
        if (!confirmed) {
            return false;
        }
        trackActivity(); // Reset activity timer
    }

    return true;
}

// Check if user is admin on page load
auth.onAuthStateChanged(async (user) => {
    if (!user) {
        window.location.href = 'index.html#login';
        return;
    }

    try {
        const userDoc = await db.collection('users').doc(user.uid).get();
        if (!userDoc.exists || userDoc.data().role !== 'admin') {
            showAlert('Access denied. Admin only.', 'error');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
            return;
        }

        // User is admin, initialize security features
        const userData = userDoc.data();
        document.getElementById('adminName').textContent = userData.name || 'Admin';
        document.getElementById('adminEmail').textContent = user.email;

        // Initialize security features
        initializeActivityTracking();
        resetSessionTimeout();
        startAuthCheck();

        // Show overview page by default
        showAdminPage('overview');
    } catch (error) {
        console.error('Error checking admin status:', error);
        window.location.href = 'index.html';
    }
});

// Navigation
function showAdminPage(page) {
    // Update active nav item
    document.querySelectorAll('.admin-sidebar-item').forEach(item => {
        item.classList.remove('active');
    });
    document.getElementById(`nav-${page}`).classList.add('active');

    // Update page title
    const titles = {
        'overview': { title: 'Overview', subtitle: 'Dashboard and statistics' },
        'bookings': { title: 'Bookings', subtitle: 'Manage all bookings' },
        'offline-booking': { title: 'Offline Booking', subtitle: 'Create booking for walk-in customers' },
        'pricing': { title: 'Pricing', subtitle: 'Manage pricing and rates' },
        'slot-management': { title: 'Slot Management', subtitle: 'Enable or disable time slots for booking' },
        'settings': { title: 'Settings', subtitle: 'Application settings' }
    };

    document.getElementById('pageTitle').textContent = titles[page].title;
    document.getElementById('pageSubtitle').textContent = titles[page].subtitle;

    // Load page content
    switch (page) {
        case 'overview':
            renderOverviewPage();
            break;
        case 'bookings':
            renderBookingsPage();
            break;
        case 'offline-booking':
            renderOfflineBookingPage();
            break;
        case 'pricing':
            renderPricingPage();
            break;
        case 'slot-management':
            renderSlotManagementPage();
            break;
        case 'settings':
            renderSettingsPage();
            break;
    }
}

// Overview Page
async function renderOverviewPage() {
    const content = document.getElementById('adminPageContent');
    content.innerHTML = `
        <div id="stats-container" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            ${createSpinner()}
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Recent Bookings -->
            <div class="stat-card">
                <h2 class="text-xl font-bold text-gray-800 mb-4">Recent Bookings</h2>
                <div id="recent-bookings">
                    ${createSpinner()}
                </div>
            </div>
            
            <!-- Quick Stats -->
            <div class="stat-card">
                <h2 class="text-xl font-bold text-gray-800 mb-4">Today's Activity</h2>
                <div id="today-stats">
                    ${createSpinner()}
                </div>
            </div>
        </div>
    `;

    loadOverviewData();
}

async function loadOverviewData() {
    const result = await getAllBookings();

    if (result.success) {
        const bookings = result.bookings;
        const stats = calculateStats(bookings);

        // Display stats cards
        const statsContainer = document.getElementById('stats-container');
        statsContainer.innerHTML = `
            <div class="stat-card border-l-4 border-blue-500">
                <div class="text-sm text-gray-600 mb-1">Today</div>
                <div class="text-3xl font-bold text-gray-800">${stats.today.count}</div>
                <div class="text-sm text-green-600 font-semibold">${formatCurrency(stats.today.revenue)}</div>
            </div>
            <div class="stat-card border-l-4 border-green-500">
                <div class="text-sm text-gray-600 mb-1">This Week</div>
                <div class="text-3xl font-bold text-gray-800">${stats.week.count}</div>
                <div class="text-sm text-green-600 font-semibold">${formatCurrency(stats.week.revenue)}</div>
            </div>
            <div class="stat-card border-l-4 border-purple-500">
                <div class="text-sm text-gray-600 mb-1">This Month</div>
                <div class="text-3xl font-bold text-gray-800">${stats.month.count}</div>
                <div class="text-sm text-green-600 font-semibold">${formatCurrency(stats.month.revenue)}</div>
            </div>
            <div class="stat-card border-l-4 border-orange-500">
                <div class="text-sm text-gray-600 mb-1">All Time</div>
                <div class="text-3xl font-bold text-gray-800">${stats.allTime.count}</div>
                <div class="text-sm text-green-600 font-semibold">${formatCurrency(stats.allTime.revenue)}</div>
            </div>
        `;

        // Display recent bookings
        const recentBookings = bookings.slice(0, 5);
        const recentContainer = document.getElementById('recent-bookings');

        if (recentBookings.length === 0) {
            recentContainer.innerHTML = '<p class="text-gray-500 text-center py-8">No bookings yet</p>';
        } else {
            recentContainer.innerHTML = `
                <div class="space-y-3">
                    ${recentBookings.map(booking => `
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                                <div class="font-semibold text-gray-800">${booking.userName}</div>
                                <div class="text-sm text-gray-600">${SPORT_ICONS[booking.sport]} ${booking.sport} • ${booking.timeRange}</div>
                            </div>
                            <div class="text-right">
                                <div class="font-semibold text-green-600">${formatCurrency(booking.amount)}</div>
                                <div class="text-xs text-gray-500">${formatDisplayDate(booking.date)}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        // Today's stats
        const todayBookings = bookings.filter(b => b.date === getTodayDate());
        const todayStatsContainer = document.getElementById('today-stats');
        todayStatsContainer.innerHTML = `
            <div class="space-y-4">
                <div class="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white text-xl">
                            📅
                        </div>
                        <div>
                            <div class="text-sm text-gray-600">Total Bookings</div>
                            <div class="text-2xl font-bold text-gray-800">${todayBookings.length}</div>
                        </div>
                    </div>
                </div>
                <div class="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl">
                            💰
                        </div>
                        <div>
                            <div class="text-sm text-gray-600">Revenue</div>
                            <div class="text-2xl font-bold text-gray-800">${formatCurrency(stats.today.revenue)}</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}

// Bookings Page
function renderBookingsPage() {
    const content = document.getElementById('adminPageContent');
    content.innerHTML = `
        <!-- Pending Verifications Alert -->
        <div id="pending-verifications-alert" class="hidden bg-orange-50 border-2 border-orange-300 rounded-xl p-6 mb-6">
            <div class="flex items-center gap-3 mb-4">
                <div class="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white text-2xl">
                    ⏳
                </div>
                <div>
                    <h3 class="text-xl font-bold text-orange-800">Pending Payment Verifications</h3>
                    <p class="text-sm text-orange-600">These bookings need your attention - verify their UPI payments</p>
                </div>
            </div>
            <div id="pending-verifications-list">
                ${createSpinner()}
            </div>
        </div>
        
        <div class="stat-card mb-6">
            <h2 class="text-xl font-bold text-gray-800 mb-4">Filter Bookings</h2>
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Sport</label>
                    <select id="filter-sport" class="form-input" onchange="filterBookings()">
                        <option value="all">All Sports</option>
                        <option value="cricket">Cricket</option>
                        <option value="football">Football</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select id="filter-status" class="form-input" onchange="filterBookings()">
                        <option value="all">All Status</option>
                        <option value="pending_verification">🔴 Pending Verification</option>
                        <option value="token_paid">🔵 Token Paid</option>
                        <option value="confirmed">🟢 Confirmed</option>
                        <option value="cancelled">⚫ Cancelled</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">From Date</label>
                    <input type="date" id="filter-date-from" class="form-input" onchange="filterBookings()">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">To Date</label>
                    <input type="date" id="filter-date-to" class="form-input" onchange="filterBookings()">
                </div>
            </div>
            <div class="mt-4 flex gap-3">
                <button onclick="clearFilters()" class="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
                    Clear Filters
                </button>
                <button onclick="exportBookings()" class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    Export CSV
                </button>
            </div>
        </div>
        
        <div class="stat-card">
            <h2 class="text-xl font-bold text-gray-800 mb-4">All Bookings</h2>
            <div id="bookings-table">
                ${createSpinner()}
            </div>
        </div>
    `;

    loadAllBookings();
}

let allBookingsData = [];

async function loadAllBookings() {
    const result = await getAllBookings();

    if (result.success) {
        allBookingsData = result.bookings;

        // Show pending verifications alert
        const pendingVerifications = allBookingsData.filter(b => b.status === 'pending_verification');
        const alertDiv = document.getElementById('pending-verifications-alert');
        const listDiv = document.getElementById('pending-verifications-list');

        if (pendingVerifications.length > 0) {
            alertDiv.classList.remove('hidden');
            listDiv.innerHTML = `
                <div class="space-y-3">
                    ${pendingVerifications.map(booking => `
                        <div class="bg-white rounded-lg p-4 flex items-center justify-between border border-orange-200">
                            <div>
                                <div class="font-semibold text-gray-800">${booking.userName}</div>
                                <div class="text-sm text-gray-600">
                                    ${SPORT_ICONS[booking.sport]} ${booking.sport} • ${booking.timeRange} • ${formatDisplayDate(booking.date)}
                                </div>
                                <div class="text-sm text-gray-500 mt-1">
                                    <span class="font-mono bg-gray-100 px-2 py-1 rounded">Txn: ${booking.transactionId || 'N/A'}</span>
                                    <span class="ml-2 ${booking.paymentType === 'token' ? 'text-blue-600' : 'text-green-600'}">
                                        ${booking.paymentType === 'token' ? 'Token ₹' + booking.amountPaid : 'Full ₹' + (booking.totalAmount || booking.amount)}
                                    </span>
                                </div>
                            </div>
                            <div class="flex gap-2">
                                <button onclick="verifyPayment('${booking.id}')" 
                                        class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold">
                                    ✓ Verify
                                </button>
                                <button onclick="rejectPayment('${booking.id}')" 
                                        class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold">
                                    ✗ Reject
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        } else {
            alertDiv.classList.add('hidden');
        }

        displayBookingsTable(allBookingsData);
    }
}


function displayBookingsTable(bookings) {
    const container = document.getElementById('bookings-table');

    if (bookings.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-center py-8">No bookings found</p>';
        return;
    }

    container.innerHTML = `
        <div class="overflow-x-auto">
            <table class="w-full">
                <thead class="bg-gray-50">
                    <tr>
                        <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                        <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sport</th>
                        <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date/Time</th>
                        <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Payment</th>
                        <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Txn ID</th>
                        <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                    ${bookings.map(booking => {
        const isPendingVerification = booking.status === 'pending_verification';
        const isTokenPaid = booking.status === 'token_paid';
        const isConfirmed = booking.status === 'confirmed';
        const isCancelled = booking.status === 'cancelled';

        const totalAmount = booking.totalAmount || booking.amount || 0;
        const amountPaid = booking.amountPaid || (isConfirmed ? totalAmount : 0);
        const balanceDue = booking.balanceDue || 0;
        const paymentType = booking.paymentType || 'full';

        return `
                        <tr class="hover:bg-gray-50 ${isPendingVerification ? 'bg-orange-50' : ''}">
                            <td class="px-4 py-4">
                                <div class="font-medium text-gray-900">${booking.userName}</div>
                                <div class="text-sm text-gray-500">${booking.userEmail}</div>
                                <div class="text-xs text-gray-400">${booking.userPhone || ''}</div>
                            </td>
                            <td class="px-4 py-4 capitalize">${SPORT_ICONS[booking.sport]} ${booking.sport}</td>
                            <td class="px-4 py-4">
                                <div class="font-medium">${formatDisplayDate(booking.date)}</div>
                                <div class="text-sm text-gray-600">${booking.timeRange}</div>
                            </td>
                            <td class="px-4 py-4">
                                <div class="text-xs ${paymentType === 'token' ? 'text-blue-600 font-semibold' : 'text-green-600 font-semibold'}">
                                    ${paymentType === 'token' ? '🔵 TOKEN' : '🟢 FULL'}
                                </div>
                                <div class="font-semibold text-gray-800">₹${totalAmount}</div>
                                ${paymentType === 'token' ? `
                                    <div class="text-xs text-green-600">Paid: ₹${amountPaid}</div>
                                    <div class="text-xs ${balanceDue > 0 ? 'text-orange-600' : 'text-green-600'}">Due: ₹${balanceDue}</div>
                                ` : ''}
                            </td>
                            <td class="px-4 py-4">
                                <div class="font-mono text-xs bg-gray-100 px-2 py-1 rounded max-w-20 truncate" title="${booking.transactionId || 'N/A'}">
                                    ${booking.transactionId || 'N/A'}
                                </div>
                            </td>
                            <td class="px-4 py-4">${getStatusBadge(booking.status, 'sm')}</td>
                            <td class="px-4 py-4">
                                ${isPendingVerification ? `
                                    <div class="flex flex-col gap-1">
                                        <button onclick="verifyPayment('${booking.id}')" 
                                                class="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700">
                                            ✓ Verify
                                        </button>
                                        <button onclick="rejectPayment('${booking.id}')" 
                                                class="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700">
                                            ✗ Reject
                                        </button>
                                    </div>
                                ` : isTokenPaid && balanceDue > 0 ? `
                                    <div class="flex flex-col gap-1">
                                        <button onclick="markFullyPaidAdmin('${booking.id}')" 
                                                class="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700">
                                            💵 Mark Paid
                                        </button>
                                        <button onclick="cancelBookingAdmin('${booking.id}')" 
                                                class="px-3 py-1 bg-gray-400 text-white text-xs rounded hover:bg-gray-500">
                                            Cancel
                                        </button>
                                    </div>
                                ` : isCancelled ? `
                                    <span class="text-xs text-gray-500">Cancelled</span>
                                ` : isConfirmed ? `
                                    <span class="text-xs text-green-600">✓ Complete</span>
                                ` : `
                                    <button onclick="cancelBookingAdmin('${booking.id}')" 
                                            class="px-3 py-1 bg-gray-400 text-white text-xs rounded hover:bg-gray-500">
                                        Cancel
                                    </button>
                                `}
                            </td>
                        </tr>
                    `;
    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// Confirm booking (admin action) - legacy, now use verifyPayment
async function confirmBookingAdmin(bookingId) {
    if (!confirm('Confirm this booking?')) return;

    try {
        const user = auth.currentUser;
        await confirmBooking(bookingId, user?.email || 'admin');
        showAlert('Booking confirmed successfully!', 'success');
        loadAllBookings();
    } catch (error) {
        showAlert('Failed to confirm booking: ' + error.message, 'error');
    }
}

// Verify UPI payment (admin action)
async function verifyPayment(bookingId) {
    if (!confirm('Verify this UPI payment? This confirms the payment was received.')) return;

    try {
        const user = auth.currentUser;
        const result = await confirmBooking(bookingId, user?.email || 'admin');

        if (result.success) {
            if (result.newStatus === 'token_paid') {
                showAlert('Token payment verified! Balance will be collected at venue.', 'success');
            } else {
                showAlert('Full payment verified! Booking confirmed.', 'success');
            }
            loadAllBookings();
        } else {
            showAlert('Failed to verify payment: ' + result.error, 'error');
        }
    } catch (error) {
        showAlert('Failed to verify payment: ' + error.message, 'error');
    }
}

// Reject UPI payment (admin action) - cancels booking and releases slot
async function rejectPayment(bookingId) {
    const reason = prompt('Reason for rejection (optional):') || 'Payment not verified';
    if (!confirm(`Reject this booking? Reason: ${reason}\n\nThe slot will be released.`)) return;

    try {
        const result = await cancelBooking(bookingId);
        if (result.success) {
            showAlert('Booking rejected. Slot has been released.', 'success');
            loadAllBookings();
        } else {
            showAlert('Failed to reject booking: ' + result.error, 'error');
        }
    } catch (error) {
        showAlert('Failed to reject booking: ' + error.message, 'error');
    }
}

// Mark token booking as fully paid (when customer pays balance at venue)
async function markFullyPaidAdmin(bookingId) {
    if (!confirm('Mark this booking as fully paid? This confirms the customer paid the remaining balance at the venue.')) return;

    try {
        const user = auth.currentUser;
        const result = await markFullyPaid(bookingId, user?.email || 'admin');

        if (result.success) {
            showAlert('Booking marked as fully paid!', 'success');
            loadAllBookings();
        } else {
            showAlert('Failed to mark as paid: ' + result.error, 'error');
        }
    } catch (error) {
        showAlert('Failed to mark as paid: ' + error.message, 'error');
    }
}

// Cancel booking (admin action)
async function cancelBookingAdmin(bookingId) {
    if (!confirm('Cancel this booking? The slot will be released.')) return;

    try {
        const result = await cancelBooking(bookingId);
        if (result.success) {
            showAlert('Booking cancelled successfully!', 'success');
            loadAllBookings();
        } else {
            showAlert('Failed to cancel booking: ' + result.error, 'error');
        }
    } catch (error) {
        showAlert('Failed to cancel booking: ' + error.message, 'error');
    }
}

function filterBookings() {
    const sport = document.getElementById('filter-sport').value;
    const status = document.getElementById('filter-status').value;
    const dateFrom = document.getElementById('filter-date-from').value;
    const dateTo = document.getElementById('filter-date-to').value;

    let filtered = [...allBookingsData];

    if (sport !== 'all') {
        filtered = filtered.filter(b => b.sport === sport);
    }
    if (status !== 'all') {
        filtered = filtered.filter(b => b.status === status);
    }
    if (dateFrom) {
        filtered = filtered.filter(b => b.date >= dateFrom);
    }
    if (dateTo) {
        filtered = filtered.filter(b => b.date <= dateTo);
    }

    displayBookingsTable(filtered);
}

function clearFilters() {
    document.getElementById('filter-sport').value = 'all';
    document.getElementById('filter-status').value = 'all';
    document.getElementById('filter-date-from').value = '';
    document.getElementById('filter-date-to').value = '';
    displayBookingsTable(allBookingsData);
}

function exportBookings() {
    const data = allBookingsData.map(booking => ({
        'User Name': booking.userName,
        'Email': booking.userEmail,
        'Phone': booking.userPhone || '',
        'Sport': booking.sport,
        'Date': booking.date,
        'Time': booking.timeRange,
        'Payment Type': booking.paymentType || 'full',
        'Total Amount': booking.totalAmount || booking.amount || 0,
        'Amount Paid': booking.amountPaid || 0,
        'Balance Due': booking.balanceDue || 0,
        'Transaction ID': booking.transactionId || '',
        'Status': booking.status,
        'Payment Status': booking.paymentStatus
    }));

    exportToCSV(data, `bookings_${getTodayDate()}.csv`);
}

// Offline Booking Page
function renderOfflineBookingPage() {
    const content = document.getElementById('adminPageContent');
    content.innerHTML = `
        <div class="max-w-2xl mx-auto">
            <div class="stat-card">
                <h2 class="text-xl font-bold text-gray-800 mb-6">Create Offline Booking</h2>
                <form onsubmit="createOfflineBooking(event)" class="space-y-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Customer Name *</label>
                            <input type="text" id="customer-name" class="form-input" required>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                            <input type="tel" id="customer-phone" class="form-input" pattern="[6-9][0-9]{9}" required>
                        </div>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Sport *</label>
                        <select id="offline-sport" class="form-input" required>
                            <option value="">Select sport</option>
                            <option value="cricket">Box Cricket</option>
                            <option value="football">Box Football</option>
                        </select>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Date *</label>
                        <input type="date" id="offline-date" class="form-input" min="${getTodayDate()}" required>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Time Slot *</label>
                        <select id="offline-timeslot" class="form-input" required>
                            <option value="">Select time slot</option>
                        </select>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Amount (₹)</label>
                        <input type="number" id="offline-amount" class="form-input" value="0" min="0">
                        <p class="text-xs text-gray-500 mt-1">Leave as 0 for free booking</p>
                    </div>
                    
                    <button type="submit" class="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold">
                        Create Offline Booking
                    </button>
                </form>
            </div>
        </div>
    `;

    // Load time slots when sport/date changes
    document.getElementById('offline-sport').addEventListener('change', loadOfflineTimeSlots);
    document.getElementById('offline-date').addEventListener('change', loadOfflineTimeSlots);
}

async function loadOfflineTimeSlots() {
    const sport = document.getElementById('offline-sport').value;
    const date = document.getElementById('offline-date').value;
    const select = document.getElementById('offline-timeslot');

    if (!sport || !date) {
        select.innerHTML = '<option value="">Select time slot</option>';
        return;
    }

    const result = await getSlotStats(date, sport);
    if (result.success && result.slots) {
        const availableSlots = result.slots.filter(s => s.status === 'available');

        if (availableSlots.length === 0) {
            select.innerHTML = '<option value="">No available slots</option>';
        } else {
            select.innerHTML = '<option value="">Select time slot</option>' +
                availableSlots.map(slot => `<option value="${slot.id}">${slot.timeRange}</option>`).join('');
        }
    }
}

async function createOfflineBooking(event) {
    event.preventDefault();

    const name = document.getElementById('customer-name').value;
    const phone = document.getElementById('customer-phone').value;
    const sport = document.getElementById('offline-sport').value;
    const date = document.getElementById('offline-date').value;
    const slotId = document.getElementById('offline-timeslot').value;
    const amount = parseInt(document.getElementById('offline-amount').value) || 0;

    // Get slot details
    const slotResult = await getSlot(slotId);
    if (!slotResult.success) {
        showAlert('Failed to get slot details', 'error');
        return;
    }

    const bookingData = {
        slotId: slotId,
        sport: sport,
        date: date,
        timeRange: slotResult.slot.timeRange,
        amount: amount,
        offlineBooking: true,
        customerName: name,
        customerPhone: phone
    };

    const result = await createBooking(bookingData);

    if (result.success) {
        // Auto-confirm offline booking
        await confirmBooking(result.bookingId, 'offline-payment');
        showAlert('Offline booking created successfully!', 'success');
        event.target.reset();
        document.getElementById('offline-timeslot').innerHTML = '<option value="">Select time slot</option>';
    } else {
        showAlert(result.error || 'Failed to create booking', 'error');
    }
}

// Pricing Page
function renderPricingPage() {
    const content = document.getElementById('adminPageContent');

    // Get current pricing (handle both old and new format)
    const cricketWeekday = typeof TURF_CONFIG.pricing.cricket === 'object' ? TURF_CONFIG.pricing.cricket.weekday : TURF_CONFIG.pricing.cricket;
    const cricketWeekend = typeof TURF_CONFIG.pricing.cricket === 'object' ? TURF_CONFIG.pricing.cricket.weekend : TURF_CONFIG.pricing.cricket;
    const footballWeekday = typeof TURF_CONFIG.pricing.football === 'object' ? TURF_CONFIG.pricing.football.weekday : TURF_CONFIG.pricing.football;
    const footballWeekend = typeof TURF_CONFIG.pricing.football === 'object' ? TURF_CONFIG.pricing.football.weekend : TURF_CONFIG.pricing.football;

    content.innerHTML = `
        <div class="max-w-6xl mx-auto space-y-6">
            <!-- Pricing Management -->
            <div class="stat-card">
                <h2 class="text-2xl font-bold text-gray-800 mb-2">💰 Pricing Management</h2>
                <p class="text-gray-600 mb-6">Set different prices for weekdays and weekends. Changes will reflect immediately on the website.</p>
                
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <!-- Cricket Pricing -->
                    <div class="bg-green-50 border-2 border-green-200 rounded-xl p-6">
                        <div class="flex items-center gap-3 mb-6">
                            <span class="text-4xl">🏏</span>
                            <div>
                                <h3 class="text-xl font-bold text-gray-800">Cricket</h3>
                                <p class="text-sm text-gray-600">Per hour rates</p>
                            </div>
                        </div>
                        
                        <div class="space-y-4">
                            <div class="form-group">
                                <label class="form-label flex items-center gap-2">
                                    <span>📅 Weekday Price (Mon-Fri)</span>
                                </label>
                                <div class="relative">
                                    <span class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-bold">₹</span>
                                    <input type="number" id="cricket-weekday-price" class="form-input pl-8 text-xl font-bold" value="${cricketWeekday}" min="0" step="50">
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label flex items-center gap-2">
                                    <span>🎉 Weekend Price (Sat-Sun)</span>
                                </label>
                                <div class="relative">
                                    <span class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-bold">₹</span>
                                    <input type="number" id="cricket-weekend-price" class="form-input pl-8 text-xl font-bold" value="${cricketWeekend}" min="0" step="50">
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Football Pricing -->
                    <div class="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
                        <div class="flex items-center gap-3 mb-6">
                            <span class="text-4xl">⚽</span>
                            <div>
                                <h3 class="text-xl font-bold text-gray-800">Football</h3>
                                <p class="text-sm text-gray-600">Per hour rates</p>
                            </div>
                        </div>
                        
                        <div class="space-y-4">
                            <div class="form-group">
                                <label class="form-label flex items-center gap-2">
                                    <span>📅 Weekday Price (Mon-Fri)</span>
                                </label>
                                <div class="relative">
                                    <span class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-bold">₹</span>
                                    <input type="number" id="football-weekday-price" class="form-input pl-8 text-xl font-bold" value="${footballWeekday}" min="0" step="50">
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label flex items-center gap-2">
                                    <span>🎉 Weekend Price (Sat-Sun)</span>
                                </label>
                                <div class="relative">
                                    <span class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-bold">₹</span>
                                    <input type="number" id="football-weekend-price" class="form-input pl-8 text-xl font-bold" value="${footballWeekend}" min="0" step="50">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Save Button -->
                <div class="mt-6 flex gap-4">
                    <button onclick="savePricing()" id="save-pricing-btn" class="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-6 py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform hover:scale-105">
                        💾 Save Pricing
                    </button>
                    <button onclick="loadCurrentPricing()" class="px-6 py-4 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl font-semibold transition">
                        🔄 Reset
                    </button>
                </div>

                <!-- Current Pricing Display -->
                <div class="mt-6 bg-gray-50 rounded-xl p-6">
                    <p class="text-sm text-gray-600 mb-4 font-semibold">Current Active Pricing:</p>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="space-y-2">
                            <p class="text-gray-700 font-semibold">🏏 Cricket</p>
                            <div class="flex justify-between items-center">
                                <span class="text-gray-600">Weekday:</span>
                                <span class="font-bold text-green-600 text-lg">₹${cricketWeekday}/hour</span>
                            </div>
                            <div class="flex justify-between items-center">
                                <span class="text-gray-600">Weekend:</span>
                                <span class="font-bold text-green-600 text-lg">₹${cricketWeekend}/hour</span>
                            </div>
                        </div>
                        <div class="space-y-2">
                            <p class="text-gray-700 font-semibold">⚽ Football</p>
                            <div class="flex justify-between items-center">
                                <span class="text-gray-600">Weekday:</span>
                                <span class="font-bold text-blue-600 text-lg">₹${footballWeekday}/hour</span>
                            </div>
                            <div class="flex justify-between items-center">
                                <span class="text-gray-600">Weekend:</span>
                                <span class="font-bold text-blue-600 text-lg">₹${footballWeekend}/hour</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Pricing Information -->
            <div class="stat-card">
                <h3 class="text-lg font-bold text-gray-800 mb-4">📊 Pricing Information</h3>
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
                    <p class="text-sm text-blue-800">
                        <strong>💡 Weekday vs Weekend:</strong> Weekdays are Monday to Friday. Weekends are Saturday and Sunday.
                    </p>
                    <p class="text-sm text-blue-800">
                        <strong>💡 Dynamic Pricing:</strong> Users will see the appropriate price based on the date they select for booking.
                    </p>
                </div>
            </div>
        </div>
    `;
}

// Save pricing changes to Firebase
async function savePricing() {
    const cricketWeekday = parseInt(document.getElementById('cricket-weekday-price').value);
    const cricketWeekend = parseInt(document.getElementById('cricket-weekend-price').value);
    const footballWeekday = parseInt(document.getElementById('football-weekday-price').value);
    const footballWeekend = parseInt(document.getElementById('football-weekend-price').value);

    // Validate inputs
    if (isNaN(cricketWeekday) || isNaN(cricketWeekend) || isNaN(footballWeekday) || isNaN(footballWeekend)) {
        showAlert('Please enter valid prices for all fields', 'error');
        return;
    }

    if (cricketWeekday < 0 || cricketWeekend < 0 || footballWeekday < 0 || footballWeekend < 0) {
        showAlert('Prices cannot be negative', 'error');
        return;
    }

    // Require re-authentication for this sensitive action
    const confirmed = await requireReauth('update pricing');
    if (!confirmed) return;

    const saveBtn = document.getElementById('save-pricing-btn');
    saveBtn.disabled = true;
    saveBtn.innerHTML = '⏳ Saving...';

    try {
        // Update pricing in Firebase config
        await db.collection('config').doc('pricing').set({
            cricket: {
                weekday: cricketWeekday,
                weekend: cricketWeekend
            },
            football: {
                weekday: footballWeekday,
                weekend: footballWeekend
            },
            updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedBy: auth.currentUser?.email || 'admin'
        });

        // Update local config
        TURF_CONFIG.pricing.cricket = {
            weekday: cricketWeekday,
            weekend: cricketWeekend
        };
        TURF_CONFIG.pricing.football = {
            weekday: footballWeekday,
            weekend: footballWeekend
        };

        showAlert('Pricing updated successfully! Changes are now live.', 'success');

        // Refresh the page to show updated values
        setTimeout(() => {
            renderPricingPage();
        }, 1000);
    } catch (error) {
        console.error('Error saving pricing:', error);
        showAlert('Failed to save pricing: ' + error.message, 'error');
    } finally {
        saveBtn.disabled = false;
        saveBtn.innerHTML = '💾 Save Pricing';
    }
}

// Load current pricing from config (reset form)
function loadCurrentPricing() {
    const cricketWeekday = typeof TURF_CONFIG.pricing.cricket === 'object' ? TURF_CONFIG.pricing.cricket.weekday : TURF_CONFIG.pricing.cricket;
    const cricketWeekend = typeof TURF_CONFIG.pricing.cricket === 'object' ? TURF_CONFIG.pricing.cricket.weekend : TURF_CONFIG.pricing.cricket;
    const footballWeekday = typeof TURF_CONFIG.pricing.football === 'object' ? TURF_CONFIG.pricing.football.weekday : TURF_CONFIG.pricing.football;
    const footballWeekend = typeof TURF_CONFIG.pricing.football === 'object' ? TURF_CONFIG.pricing.football.weekend : TURF_CONFIG.pricing.football;

    document.getElementById('cricket-weekday-price').value = cricketWeekday;
    document.getElementById('cricket-weekend-price').value = cricketWeekend;
    document.getElementById('football-weekday-price').value = footballWeekday;
    document.getElementById('football-weekend-price').value = footballWeekend;

    showAlert('Pricing reset to current values', 'info');
}

// Slot Management Page
function renderSlotManagementPage() {
    const content = document.getElementById('adminPageContent');
    content.innerHTML = `
        <div class="stat-card mb-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Select Sport</label>
                    <select id="slot-sport" class="form-input" onchange="loadSlotManagement()">
                        <option value="cricket">Cricket</option>
                        <option value="football">Football</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                    <input type="date" id="slot-date" class="form-input" value="${getTodayDate()}" min="${getTodayDate()}" onchange="loadSlotManagement()">
                </div>
            </div>
        </div>
        
        <div class="stat-card mb-6">
            <div id="slot-stats" class="grid grid-cols-2 md:grid-cols-4 gap-4">
                ${createSpinner()}
            </div>
        </div>
        
        <div class="stat-card">
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-xl font-bold text-gray-800">Enable or disable time slots for booking</h2>
                <div class="flex gap-2">
                    <button onclick="enableAllSlots()" class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                        Enable All
                    </button>
                    <button onclick="disableAllSlots()" class="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">
                        Disable All
                    </button>
                </div>
            </div>
            <div id="slots-grid">
                ${createSpinner()}
            </div>
            <div class="mt-4 text-sm text-gray-600" id="slots-count">
                20 slots enabled
            </div>
        </div>
    `;

    loadSlotManagement();
}

let currentSlots = [];

async function loadSlotManagement() {
    const sport = document.getElementById('slot-sport').value;
    const date = document.getElementById('slot-date').value;

    // Show loading
    document.getElementById('slots-grid').innerHTML = createSpinner();

    // Fetch existing slots from DB
    const result = await getSlotStats(date, sport);
    const dbSlots = (result.success && result.slots) ? result.slots : [];

    // Merge Config Slots (Potential) with DB Slots (Actual)
    currentSlots = TURF_CONFIG.timeSlots.map(timeRange => {
        // Match by timeRange
        const existing = dbSlots.find(s => s.timeRange === timeRange);

        if (existing) {
            return existing;
        } else {
            // Virtual slot (doesn't exist in DB yet)
            return {
                id: `${date}_${sport}_${timeRange}`,
                timeRange: timeRange,
                status: 'uninitialized', // Custom status for UI
                sport: sport,
                date: date
            };
        }
    });

    displaySlotsGrid(currentSlots);
    displaySlotStats(currentSlots);
}

function displaySlotsGrid(slots) {
    const container = document.getElementById('slots-grid');

    container.innerHTML = `
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
            ${slots.map(slot => {
        const isUninitialized = slot.status === 'uninitialized';
        const isAvailable = slot.status === 'available';
        const isBooked = slot.status === 'booked';
        const isBlocked = slot.status === 'blocked';

        let statusColor = '';
        let statusText = '';
        let cursor = 'cursor-pointer';

        if (isUninitialized) {
            statusColor = 'bg-gray-100 border-gray-300 opacity-60 hover:opacity-100';
            statusText = 'Click to Activate';
        } else if (isAvailable) {
            statusColor = 'bg-green-50 border-green-500';
            statusText = 'Active & Available';
        } else if (isBooked) {
            statusColor = 'bg-blue-50 border-blue-300 cursor-not-allowed';
            statusText = 'Booked';
            cursor = 'cursor-default';
        } else if (isBlocked) {
            statusColor = 'bg-red-50 border-red-300';
            statusText = 'Blocked';
        }

        return `
                    <div class="slot-grid-item ${cursor} border-2 rounded-lg p-3 text-center transition-all ${statusColor}" 
                         onclick="${isBooked ? '' : `toggleSlot('${slot.id}')`}">
                        <div class="font-bold text-gray-800 text-sm mb-1">${slot.timeRange}</div>
                        <div class="text-xs font-semibold ${isAvailable ? 'text-green-700' : isBlocked ? 'text-red-600' : 'text-gray-500'}">
                            ${statusText}
                        </div>
                    </div>
                `;
    }).join('')}
        </div>
    `;

    // Update count
    const activeCount = slots.filter(s => s.status === 'available').length;
    document.getElementById('slots-count').innerHTML = `
        <span class="font-bold text-gray-700">${activeCount}</span> slots active for this day
    `;
}

function displaySlotStats(slots) {
    const available = slots.filter(s => s.status === 'available').length;
    const booked = slots.filter(s => s.status === 'booked').length;
    const blocked = slots.filter(s => s.status === 'blocked').length;
    const inactive = slots.filter(s => s.status === 'uninitialized').length;

    document.getElementById('slot-stats').innerHTML = `
        <div class="text-center p-3 bg-green-50 rounded-lg border border-green-100">
            <div class="text-2xl font-bold text-green-600">${available}</div>
            <div class="text-xs text-gray-600 uppercase tracking-wide">Available</div>
        </div>
        <div class="text-center p-3 bg-blue-50 rounded-lg border border-blue-100">
            <div class="text-2xl font-bold text-blue-600">${booked}</div>
            <div class="text-xs text-gray-600 uppercase tracking-wide">Booked</div>
        </div>
        <div class="text-center p-3 bg-red-50 rounded-lg border border-red-100">
            <div class="text-2xl font-bold text-red-600">${blocked}</div>
            <div class="text-xs text-gray-600 uppercase tracking-wide">Blocked</div>
        </div>
        <div class="text-center p-3 bg-gray-50 rounded-lg border border-gray-200">
            <div class="text-2xl font-bold text-gray-500">${inactive}</div>
            <div class="text-xs text-gray-500 uppercase tracking-wide">Inactive</div>
        </div>
    `;
}

async function toggleSlot(slotId) {
    const slot = currentSlots.find(s => s.id === slotId);
    if (!slot) return;

    // Visual feedback
    const activeElement = document.activeElement;
    if (activeElement) activeElement.blur();

    try {
        if (slot.status === 'uninitialized') {
            // CREATE IT (Activate)
            await db.collection('slots').doc(slotId).set({
                date: slot.date || document.getElementById('slot-date').value,
                sport: slot.sport || document.getElementById('slot-sport').value,
                timeRange: slot.timeRange,
                status: 'available',
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });
        } else if (slot.status === 'available') {
            // BLOCK IT
            await blockSlot(slotId);
        } else if (slot.status === 'blocked') {
            // UNBLOCK IT (Make Available)
            await unblockSlot(slotId);
        }

        // Refresh to show new state
        await loadSlotManagement();

    } catch (error) {
        console.error("Error toggling slot:", error);
        showAlert("Action failed: " + error.message, 'error');
    }
}

async function enableAllSlots() {
    // Only activate 'uninitialized' or 'blocked' slots for THIS day
    const slotsToActivate = currentSlots.filter(s => s.status === 'uninitialized' || s.status === 'blocked');

    if (slotsToActivate.length === 0) {
        showAlert('All slots are already active!', 'info');
        return;
    }

    if (!confirm(`Are you sure you want to activate ${slotsToActivate.length} slots for this day?`)) return;

    try {
        const batch = db.batch();
        let ops = 0;

        slotsToActivate.forEach(slot => {
            const ref = db.collection('slots').doc(slot.id);
            if (slot.status === 'uninitialized') {
                batch.set(ref, {
                    date: slot.date || document.getElementById('slot-date').value,
                    sport: slot.sport || document.getElementById('slot-sport').value,
                    timeRange: slot.timeRange,
                    status: 'available',
                    createdAt: firebase.firestore.FieldValue.serverTimestamp()
                });
            } else {
                batch.update(ref, { status: 'available' });
            }
            ops++;
        });

        await batch.commit();
        showAlert(`Successfully activated ${ops} slots!`, 'success');
        loadSlotManagement();
    } catch (err) {
        console.error(err);
        showAlert('Error activating slots: ' + err.message, 'error');
    }
}

async function disableAllSlots() {
    const slotsToBlock = currentSlots.filter(s => s.status === 'available');

    if (slotsToBlock.length === 0) return;

    if (!confirm(`Block all ${slotsToBlock.length} available slots for this day?`)) return;

    try {
        const batch = db.batch();
        slotsToBlock.forEach(slot => {
            const ref = db.collection('slots').doc(slot.id);
            batch.update(ref, { status: 'blocked' });
        });
        await batch.commit();
        loadSlotManagement();
    } catch (err) {
        showAlert('Error blocking slots', 'error');
    }
}

// Settings Page
function renderSettingsPage() {
    const content = document.getElementById('adminPageContent');
    content.innerHTML = `
        <div class="max-w-4xl mx-auto space-y-6">
            <!-- Initialize Slots Section -->
            <div class="stat-card">
                <h2 class="text-xl font-bold text-gray-800 mb-4">🚀 Initialize Slots</h2>
                <p class="text-gray-600 mb-4">
                    Create time slots for the next 30 days. This will create 19 hourly slots (5 AM - 12 AM) for both Cricket and Football.
                </p>
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <p class="text-sm text-blue-800">
                        <strong>Total slots to create:</strong> 19 slots × 2 sports × 30 days = <strong>1,140 slots</strong>
                    </p>
                </div>
                <button onclick="initializeSlotsFromAdmin()" id="init-slots-btn" class="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold">
                    Initialize Slots for Next 30 Days
                </button>
                <div id="init-progress" class="mt-4 hidden">
                    <div class="bg-gray-200 rounded-full h-4 overflow-hidden">
                        <div id="init-progress-bar" class="bg-green-600 h-4 transition-all duration-300" style="width: 0%"></div>
                    </div>
                    <p id="init-status" class="text-sm text-gray-600 mt-2 text-center">Initializing...</p>
                </div>
                <div id="init-log" class="mt-4 hidden max-h-64 overflow-y-auto bg-gray-50 rounded-lg p-4 text-xs font-mono"></div>
            </div>
            
            <!-- Turf Information -->
            <div class="stat-card">
                <h2 class="text-xl font-bold text-gray-800 mb-6">Turf Information</h2>
                <div class="space-y-3 text-sm">
                    <div class="flex justify-between">
                        <span class="text-gray-600">Name:</span>
                        <span class="font-semibold">${TURF_CONFIG.name}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Location:</span>
                        <span class="font-semibold">${TURF_CONFIG.location}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Phone:</span>
                        <span class="font-semibold">${TURF_CONFIG.contact.phone}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Email:</span>
                        <span class="font-semibold">${TURF_CONFIG.contact.email}</span>
                    </div>
                </div>
            </div>
            
            <!-- Booking Settings -->
            <div class="stat-card">
                <h2 class="text-xl font-bold text-gray-800 mb-6">Booking Settings</h2>
                <div class="space-y-3 text-sm">
                    <div class="flex justify-between">
                        <span class="text-gray-600">Max Advance Booking:</span>
                        <span class="font-semibold">${TURF_CONFIG.maxAdvanceBookingDays} days</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Total Time Slots:</span>
                        <span class="font-semibold">${TURF_CONFIG.timeSlots.length} per day</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Operating Hours:</span>
                        <span class="font-semibold">${TURF_CONFIG.timeSlots[0]} - ${TURF_CONFIG.timeSlots[TURF_CONFIG.timeSlots.length - 1]}</span>
                    </div>
                </div>
            </div>
            
            <!-- Pricing -->
            <div class="stat-card">
                <h2 class="text-xl font-bold text-gray-800 mb-6">Pricing</h2>
                <div class="space-y-3 text-sm">
                    <div class="flex justify-between">
                        <span class="text-gray-600">Cricket (Weekday):</span>
                        <span class="font-semibold text-green-600">₹${TURF_CONFIG.pricing.cricket}/hour</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Football (Weekday):</span>
                        <span class="font-semibold text-green-600">₹${TURF_CONFIG.pricing.football}/hour</span>
                    </div>
                </div>
            </div>
            
            <div class="stat-card bg-blue-50 border border-blue-200">
                <p class="text-sm text-blue-800">
                    <strong>Note:</strong> To modify turf information, booking settings, or pricing, edit the TURF_CONFIG object in js/config.js
                </p>
            </div>
        </div>
    `;
}

async function initializeSlotsFromAdmin() {
    const btn = document.getElementById('init-slots-btn');
    const progressDiv = document.getElementById('init-progress');
    const progressBar = document.getElementById('init-progress-bar');
    const statusText = document.getElementById('init-status');
    const logDiv = document.getElementById('init-log');

    btn.disabled = true;
    btn.textContent = 'Initializing...';
    progressDiv.classList.remove('hidden');
    logDiv.classList.remove('hidden');
    logDiv.innerHTML = '';

    const timeSlots = TURF_CONFIG.timeSlots;
    const sports = ['cricket', 'football'];
    const maxDays = 30;
    const totalSlots = timeSlots.length * sports.length * maxDays;

    let created = 0;
    let errors = 0;

    function addLog(message, type = 'info') {
        const color = type === 'error' ? 'text-red-600' : type === 'success' ? 'text-green-600' : 'text-gray-600';
        logDiv.innerHTML += `<div class="${color}">[${new Date().toLocaleTimeString()}] ${message}</div>`;
        logDiv.scrollTop = logDiv.scrollHeight;
    }

    addLog('Starting slot initialization...');

    try {
        for (let dayOffset = 0; dayOffset < maxDays; dayOffset++) {
            const date = new Date();
            date.setDate(date.getDate() + dayOffset);
            const dateStr = date.toISOString().split('T')[0];

            addLog(`Processing ${dateStr}...`);

            for (const sport of sports) {
                for (const timeRange of timeSlots) {
                    const slotId = `${dateStr}_${sport}_${timeRange}`;

                    try {
                        // Check if slot exists
                        const slotDoc = await db.collection('slots').doc(slotId).get();

                        if (!slotDoc.exists) {
                            await db.collection('slots').doc(slotId).set({
                                date: dateStr,
                                sport: sport,
                                timeRange: timeRange,
                                status: 'available',
                                createdAt: firebase.firestore.FieldValue.serverTimestamp()
                            });
                            created++;
                        }
                    } catch (error) {
                        errors++;
                        addLog(`Error creating ${slotId}: ${error.message}`, 'error');
                    }

                    // Update progress
                    const progress = ((created + errors) / totalSlots) * 100;
                    progressBar.style.width = `${progress}%`;
                    statusText.textContent = `Created ${created} slots... (${errors} errors)`;
                }
            }

            addLog(`✓ Completed ${dateStr}`, 'success');
        }

        addLog(`🎉 COMPLETE! Created ${created} slots. ${errors > 0 ? `(${errors} errors)` : ''}`, 'success');
        statusText.textContent = `✅ Success! Created ${created} slots`;
        btn.textContent = 'Initialize Slots for Next 30 Days';
        btn.disabled = false;

        if (errors === 0) {
            showAlert(`Successfully created ${created} slots!`, 'success');
        } else {
            showAlert(`Created ${created} slots with ${errors} errors. Check the log for details.`, 'warning');
        }

    } catch (error) {
        addLog(`Fatal error: ${error.message}`, 'error');
        statusText.textContent = '❌ Failed to initialize slots';
        btn.textContent = 'Retry Initialization';
        btn.disabled = false;
        showAlert('Failed to initialize slots. Make sure you are admin and Firestore rules are published.', 'error');
    }
}

// ============================================
// PRICING MANAGEMENT
// ============================================

// Save pricing
async function savePricing() {
    // Require re-authentication for sensitive action
    const canProceed = await requireReauth('update pricing');
    if (!canProceed) {
        return;
    }

    const cricketWeekday = document.getElementById('cricket-weekday-price').value;
    const cricketWeekend = document.getElementById('cricket-weekend-price').value;
    const footballWeekday = document.getElementById('football-weekday-price').value;
    const footballWeekend = document.getElementById('football-weekend-price').value;
    const btn = document.getElementById('save-pricing-btn');

    // Validation
    if (!cricketWeekday || !cricketWeekend || !footballWeekday || !footballWeekend) {
        showAlert('Please enter all prices', 'error');
        return;
    }

    if (cricketWeekday < 0 || cricketWeekend < 0 || footballWeekday < 0 || footballWeekend < 0) {
        showAlert('Prices must be positive numbers', 'error');
        return;
    }

    // Disable button
    btn.disabled = true;
    btn.innerHTML = '⏳ Saving...';

    try {
        const result = await updatePricing(cricketWeekday, cricketWeekend, footballWeekday, footballWeekend);

        if (result.success) {
            showAlert('✅ Pricing updated successfully!', 'success');
            btn.innerHTML = '✅ Saved!';

            // Refresh the page after 1 second to show new prices
            setTimeout(() => {
                renderPricingPage();
            }, 1000);
        } else {
            showAlert('Failed to update pricing: ' + result.error, 'error');
            btn.disabled = false;
            btn.innerHTML = '💾 Save Pricing';
        }
    } catch (error) {
        console.error('Error saving pricing:', error);
        showAlert('Error saving pricing', 'error');
        btn.disabled = false;
        btn.innerHTML = '💾 Save Pricing';
    }
}

// Load current pricing (reset form)
function loadCurrentPricing() {
    const cricketWeekday = typeof TURF_CONFIG.pricing.cricket === 'object' ? TURF_CONFIG.pricing.cricket.weekday : TURF_CONFIG.pricing.cricket;
    const cricketWeekend = typeof TURF_CONFIG.pricing.cricket === 'object' ? TURF_CONFIG.pricing.cricket.weekend : TURF_CONFIG.pricing.cricket;
    const footballWeekday = typeof TURF_CONFIG.pricing.football === 'object' ? TURF_CONFIG.pricing.football.weekday : TURF_CONFIG.pricing.football;
    const footballWeekend = typeof TURF_CONFIG.pricing.football === 'object' ? TURF_CONFIG.pricing.football.weekend : TURF_CONFIG.pricing.football;

    document.getElementById('cricket-weekday-price').value = cricketWeekday;
    document.getElementById('cricket-weekend-price').value = cricketWeekend;
    document.getElementById('football-weekday-price').value = footballWeekday;
    document.getElementById('football-weekend-price').value = footballWeekend;
    showAlert('Prices reset to current values', 'info');
}

// Logout
async function adminLogout() {
    // Clean up security timers
    if (sessionTimeoutTimer) {
        clearTimeout(sessionTimeoutTimer);
    }
    if (authCheckInterval) {
        clearInterval(authCheckInterval);
    }

    // Sign out
    await signOut();
    window.location.href = 'index.html';
}

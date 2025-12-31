// Admin Pages

// ============================================
// ADMIN DASHBOARD
// ============================================

function renderAdminDashboard() {
    if (!requireAdmin()) return;

    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <div class="min-h-screen bg-gray-50 py-12 px-4">
            <div class="container mx-auto max-w-7xl">
                <h1 class="text-4xl font-bold mb-8 text-gray-800">Admin Dashboard</h1>
                
                <!-- Statistics Cards -->
                <div id="stats-container" class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    ${createSpinner()}
                </div>
                
                <!-- Quick Actions -->
                <div class="bg-white rounded-xl shadow-md p-8 mb-12">
                    <h2 class="text-2xl font-bold mb-6 text-gray-800">Quick Actions</h2>
                    <div class="grid md:grid-cols-3 gap-4">
                        <button onclick="navigateTo('${ROUTES.ADMIN_SLOTS}')" class="btn btn-primary p-6 text-left">
                            <div class="text-3xl mb-2">⚙️</div>
                            <div class="font-bold">Manage Slots</div>
                            <div class="text-sm opacity-75">Block/unblock time slots</div>
                        </button>
                        <button onclick="navigateTo('${ROUTES.ADMIN_BOOKINGS}')" class="btn btn-primary p-6 text-left bg-gradient-to-br from-green-500 to-green-600">
                            <div class="text-3xl mb-2">📋</div>
                            <div class="font-bold">View All Bookings</div>
                            <div class="text-sm opacity-75">Manage all bookings</div>
                        </button>
                        <button onclick="navigateTo('${ROUTES.BOOK}')" class="btn btn-primary p-6 text-left bg-gradient-to-br from-purple-500 to-purple-600">
                            <div class="text-3xl mb-2">➕</div>
                            <div class="font-bold">Create Booking</div>
                            <div class="text-sm opacity-75">Book a slot</div>
                        </button>
                    </div>
                </div>
                
                <!-- Recent Bookings -->
                <div class="bg-white rounded-xl shadow-md p-8">
                    <div class="flex items-center justify-between mb-6">
                        <h2 class="text-2xl font-bold text-gray-800">Recent Bookings</h2>
                        <button onclick="navigateTo('${ROUTES.ADMIN_BOOKINGS}')" class="btn btn-ghost">View All →</button>
                    </div>
                    <div id="recent-bookings-container">
                        ${createSpinner()}
                    </div>
                </div>
            </div>
        </div>
    `;

    loadAdminDashboardData();
}

async function loadAdminDashboardData() {
    const result = await getAllBookings();

    if (result.success) {
        const bookings = result.bookings;
        const stats = calculateStats(bookings);

        // Display stats
        const statsContainer = document.getElementById('stats-container');
        statsContainer.innerHTML = `
            ${createStatsCard('Today', stats.today.count + ' bookings', formatCurrency(stats.today.revenue), { from: '#3B82F6', to: '#2563EB' })}
            ${createStatsCard('This Week', stats.week.count + ' bookings', formatCurrency(stats.week.revenue), { from: '#10B981', to: '#059669' })}
            ${createStatsCard('This Month', stats.month.count + ' bookings', formatCurrency(stats.month.revenue), { from: '#8B5CF6', to: '#7C3AED' })}
            ${createStatsCard('All Time', stats.allTime.count + ' bookings', formatCurrency(stats.allTime.revenue), { from: '#F59E0B', to: '#D97706' })}
        `;

        // Display recent bookings
        const recentBookings = bookings.slice(0, 5);
        const recentContainer = document.getElementById('recent-bookings-container');

        if (recentBookings.length === 0) {
            recentContainer.innerHTML = createEmptyState('📅', 'No Bookings Yet', 'Bookings will appear here', null, null);
        } else {
            recentContainer.innerHTML = `
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Sport</th>
                                <th>Date</th>
                                <th>Time</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${recentBookings.map(booking => `
                                <tr>
                                    <td>${booking.userName}</td>
                                    <td class="capitalize">${SPORT_ICONS[booking.sport]} ${booking.sport}</td>
                                    <td>${formatDisplayDate(booking.date)}</td>
                                    <td>${booking.timeRange}</td>
                                    <td>${formatCurrency(booking.amount)}</td>
                                    <td>${getStatusBadge(booking.paymentStatus, 'sm')}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        }
    }
}

// ============================================
// ADMIN SLOTS PAGE
// ============================================

let adminSlotsState = {
    sport: 'cricket',
    date: getTodayDate(),
    slots: []
};


function renderAdminSlotsPage() {
    if (!requireAdmin()) return;

    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <div class="min-h-screen bg-gray-50 py-12 px-4">
            <div class="container mx-auto max-w-6xl">
                <h1 class="text-4xl font-bold mb-8 text-gray-800">Manage Slots</h1>
                
                <!-- Filters -->
                <div class="bg-white rounded-xl shadow-md p-8 mb-6">
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="form-group">
                            <label class="form-label">Select Sport</label>
                            <select id="admin-sport" class="form-input" onchange="adminSelectSport(this.value)">
                                <option value="cricket">Cricket</option>
                                <option value="football">Football</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Select Date</label>
                            <input type="date" id="admin-date" class="form-input" 
                                   value="${getTodayDate()}"
                                   min="${getTodayDate()}"
                                   onchange="adminSelectDate(this.value)">
                        </div>
                    </div>
                </div>
                
                <!-- Stats -->
                <div id="slot-stats" class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                </div>
                
                <!-- Slots Grid -->
                <div class="bg-white rounded-xl shadow-md p-8">
                    <h2 class="text-2xl font-bold mb-6 text-gray-800">Time Slots</h2>
                    <div id="admin-slots-container">
                        ${createSpinner()}
                    </div>
                </div>
            </div>
        </div>
    `;

    loadAdminSlots();
}

function adminSelectSport(sport) {
    adminSlotsState.sport = sport;
    loadAdminSlots();
}

function adminSelectDate(date) {
    adminSlotsState.date = date;
    loadAdminSlots();
}

function loadAdminSlots() {
    const container = document.getElementById('admin-slots-container');
    container.innerHTML = createSpinner();

    // Unsubscribe from previous listener
    if (unsubscribeSlots) {
        unsubscribeSlots();
    }

    // Subscribe to slots
    unsubscribeSlots = subscribeToSlots(adminSlotsState.date, adminSlotsState.sport, (slots) => {
        adminSlotsState.slots = slots;
        displayAdminSlots(slots);
        updateSlotStats(slots);
    });
}

function displayAdminSlots(slots) {
    const container = document.getElementById('admin-slots-container');

    if (slots.length === 0) {
        container.innerHTML = createEmptyState('⏰', 'No Slots', 'Initializing slots...', null, null);
        return;
    }

    container.innerHTML = `
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            ${slots.map(slot => {
        const isAvailable = slot.status === 'available';
        const isBooked = slot.status === 'booked';
        const isBlocked = slot.status === 'blocked';

        return `
                    <div class="border-2 rounded-lg p-4 ${isAvailable ? 'border-green-200 bg-green-50' :
                isBooked ? 'border-gray-200 bg-gray-50' :
                    'border-red-200 bg-red-50'
            }">
                        <div class="flex items-center justify-between mb-3">
                            <span class="font-bold text-lg">${slot.timeRange}</span>
                            ${getStatusBadge(slot.status, 'sm')}
                        </div>
                        ${isBooked ? `
                            <div class="text-sm text-gray-600 mb-3">
                                Booking ID: ${slot.bookingId}
                            </div>
                        ` : ''}
                        <div class="flex gap-2">
                            ${isAvailable ? `
                                <button onclick="adminBlockSlot('${slot.id}')" 
                                        id="btn-${slot.id}"
                                        class="btn btn-danger flex-1 text-sm py-2">
                                    Block
                                </button>
                            ` : ''}
                            ${isBlocked ? `
                                <button onclick="adminUnblockSlot('${slot.id}')" 
                                        id="btn-${slot.id}"
                                        class="btn btn-primary flex-1 text-sm py-2">
                                    Unblock
                                </button>
                            ` : ''}
                            ${isBooked ? `
                                <button disabled class="btn btn-ghost flex-1 text-sm py-2">
                                    Cannot Modify
                                </button>
                            ` : ''}
                        </div>
                    </div>
                `;
    }).join('')}
        </div>
    `;
}

function updateSlotStats(slots) {
    const statsContainer = document.getElementById('slot-stats');

    let available = 0, booked = 0, blocked = 0;
    slots.forEach(slot => {
        if (slot.status === 'available') available++;
        else if (slot.status === 'booked') booked++;
        else if (slot.status === 'blocked') blocked++;
    });

    statsContainer.innerHTML = `
        <div class="bg-green-50 border border-green-200 rounded-lg p-4">
            <div class="text-2xl font-bold text-green-600">${available}</div>
            <div class="text-sm text-gray-600">Available</div>
        </div>
        <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <div class="text-2xl font-bold text-gray-600">${booked}</div>
            <div class="text-sm text-gray-600">Booked</div>
        </div>
        <div class="bg-red-50 border border-red-200 rounded-lg p-4">
            <div class="text-2xl font-bold text-red-600">${blocked}</div>
            <div class="text-sm text-gray-600">Blocked</div>
        </div>
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div class="text-2xl font-bold text-blue-600">${slots.length}</div>
            <div class="text-sm text-gray-600">Total</div>
        </div>
    `;
}

async function adminBlockSlot(slotId) {
    const btn = document.getElementById(`btn-${slotId}`);
    setLoading(btn, true);
    btn.textContent = 'Blocking...';

    const result = await blockSlot(slotId);

    if (result.success) {
        showAlert('Slot blocked successfully', 'success');
    } else {
        showAlert(result.error || 'Failed to block slot', 'error');
        setLoading(btn, false);
        btn.textContent = 'Block';
    }
}

async function adminUnblockSlot(slotId) {
    const btn = document.getElementById(`btn-${slotId}`);
    setLoading(btn, true);
    btn.textContent = 'Unblocking...';

    const result = await unblockSlot(slotId);

    if (result.success) {
        showAlert('Slot unblocked successfully', 'success');
    } else {
        showAlert(result.error || 'Failed to unblock slot', 'error');
        setLoading(btn, false);
        btn.textContent = 'Unblock';
    }
}

// ============================================
// ADMIN BOOKINGS PAGE
// ============================================

let adminBookingsState = {
    allBookings: [],
    filteredBookings: [],
    filters: {
        sport: 'all',
        status: 'all',
        dateFrom: '',
        dateTo: ''
    }
};

function renderAdminBookingsPage() {
    if (!requireAdmin()) return;

    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <div class="min-h-screen bg-gray-50 py-12 px-4">
            <div class="container mx-auto max-w-7xl">
                <h1 class="text-4xl font-bold mb-8 text-gray-800">All Bookings</h1>
                
                <!-- Summary Stats -->
                <div id="bookings-stats" class="grid md:grid-cols-3 gap-6 mb-8">
                    ${createSpinner()}
                </div>
                
                <!-- Filters -->
                <div class="bg-white rounded-xl shadow-md p-8 mb-6">
                    <h2 class="text-xl font-bold mb-4 text-gray-800">Filters</h2>
                    <div class="grid md:grid-cols-4 gap-4 mb-4">
                        <div class="form-group">
                            <label class="form-label">Sport</label>
                            <select id="filter-sport" class="form-input" onchange="updateAdminBookingsFilter()">
                                <option value="all">All Sports</option>
                                <option value="cricket">Cricket</option>
                                <option value="football">Football</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Status</label>
                            <select id="filter-status" class="form-input" onchange="updateAdminBookingsFilter()">
                                <option value="all">All Status</option>
                                <option value="success">Confirmed</option>
                                <option value="pending">Pending</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">From Date</label>
                            <input type="date" id="filter-date-from" class="form-input" onchange="updateAdminBookingsFilter()">
                        </div>
                        <div class="form-group">
                            <label class="form-label">To Date</label>
                            <input type="date" id="filter-date-to" class="form-input" onchange="updateAdminBookingsFilter()">
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <button onclick="clearAdminBookingsFilters()" class="btn btn-secondary">Clear Filters</button>
                        <button onclick="exportBookingsToCSV()" class="btn btn-primary">Export to CSV</button>
                    </div>
                </div>
                
                <!-- Bookings Table -->
                <div class="bg-white rounded-xl shadow-md p-8">
                    <h2 class="text-xl font-bold mb-6 text-gray-800">Bookings List</h2>
                    <div id="admin-bookings-container">
                        ${createSpinner()}
                    </div>
                </div>
            </div>
        </div>
    `;

    loadAdminBookings();
}

function loadAdminBookings() {
    // Unsubscribe from previous listener
    if (unsubscribeBookings) {
        unsubscribeBookings();
    }

    // Subscribe to all bookings
    unsubscribeBookings = subscribeToAllBookings((bookings) => {
        adminBookingsState.allBookings = bookings;
        applyAdminBookingsFilters();
        updateAdminBookingsStats(bookings);
    });
}

function applyAdminBookingsFilters() {
    let filtered = [...adminBookingsState.allBookings];

    // Filter by sport
    if (adminBookingsState.filters.sport !== 'all') {
        filtered = filtered.filter(b => b.sport === adminBookingsState.filters.sport);
    }

    // Filter by status
    if (adminBookingsState.filters.status !== 'all') {
        filtered = filtered.filter(b => b.paymentStatus === adminBookingsState.filters.status);
    }

    // Filter by date range
    if (adminBookingsState.filters.dateFrom) {
        filtered = filtered.filter(b => b.date >= adminBookingsState.filters.dateFrom);
    }
    if (adminBookingsState.filters.dateTo) {
        filtered = filtered.filter(b => b.date <= adminBookingsState.filters.dateTo);
    }

    adminBookingsState.filteredBookings = filtered;
    displayAdminBookings(filtered);
}

function displayAdminBookings(bookings) {
    const container = document.getElementById('admin-bookings-container');

    if (bookings.length === 0) {
        container.innerHTML = createEmptyState('📋', 'No Bookings Found', 'Try adjusting your filters', null, null);
        return;
    }

    container.innerHTML = `
        <div class="overflow-x-auto">
            <table class="w-full">
                <thead>
                    <tr>
                        <th>User</th>
                        <th>Sport</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Amount</th>
                        <th>Txn ID</th>
                        <th>Status</th>
                        <th>Booked On</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${bookings.map(booking => {
        const isPending = booking.status === 'pending_verification' || booking.paymentStatus === 'pending';
        const isTokenPaid = booking.status === 'token_paid';
        const isConfirmed = booking.status === 'confirmed' || booking.paymentStatus === 'success';
        const isCancelled = booking.status === 'cancelled' || booking.paymentStatus === 'cancelled';
        const bookedOn = booking.createdAt && booking.createdAt.seconds
            ? new Date(booking.createdAt.seconds * 1000).toLocaleDateString()
            : 'N/A';
        const totalAmt = booking.totalAmount || booking.amount || 0;
        const paidAmt = booking.amountPaid || booking.amount || 0;
        const balDue = booking.balanceDue || 0;

        return `
                        <tr class="${isPending ? 'bg-orange-50' : isTokenPaid ? 'bg-blue-50' : ''}">
                            <td>
                                <div class="font-semibold">${booking.userName}</div>
                                <div class="text-sm text-gray-500">${booking.userEmail}</div>
                            </td>
                            <td class="capitalize">${SPORT_ICONS[booking.sport]} ${booking.sport}</td>
                            <td>${formatDisplayDate(booking.date)}</td>
                            <td>${booking.timeRange}</td>
                            <td>
                                <div class="font-semibold">${formatCurrency(totalAmt)}</div>
                                ${booking.paymentType === 'token' ? `<div class="text-xs text-green-600">Paid: ${formatCurrency(paidAmt)}</div><div class="text-xs text-orange-600">Due: ${formatCurrency(balDue)}</div>` : ''}
                            </td>
                            <td class="text-xs font-mono">${booking.transactionId || '-'}</td>
                            <td>${getStatusBadge(booking.status || booking.paymentStatus, 'sm')}</td>
                            <td class="text-sm text-gray-600">${bookedOn}</td>
                            <td>
                                <div class="flex gap-1 flex-wrap">
                                    ${isPending ? `<button onclick="verifyPayment('${booking.id}')" class="bg-green-600 hover:bg-green-700 text-white text-xs py-1 px-2 rounded">✓ Verify</button><button onclick="rejectPayment('${booking.id}')" class="bg-red-600 hover:bg-red-700 text-white text-xs py-1 px-2 rounded">✗ Reject</button>` : ''}
                                    ${isTokenPaid && balDue > 0 ? `<button onclick="markBookingPaid('${booking.id}')" class="bg-purple-600 hover:bg-purple-700 text-white text-xs py-1 px-2 rounded">Mark Paid</button>` : ''}
                                    ${isConfirmed ? `<span class="text-green-600 text-xs">✓ Done</span>` : ''}
                                    ${isCancelled ? `<span class="text-red-600 text-xs">Cancelled</span>` : ''}
                                    <button onclick="viewBookingDetails('${booking.id}')" class="bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs py-1 px-2 rounded">View</button>
                                </div>
                            </td>
                        </tr>
                    `;
    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function updateAdminBookingsStats(bookings) {
    const confirmed = bookings.filter(b => b.paymentStatus === 'success');
    const totalRevenue = calculateRevenue(bookings);

    const statsContainer = document.getElementById('bookings-stats');
    statsContainer.innerHTML = `
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div class="text-3xl font-bold text-blue-600">${bookings.length}</div>
            <div class="text-gray-600">Total Bookings</div>
        </div>
        <div class="bg-green-50 border border-green-200 rounded-lg p-6">
            <div class="text-3xl font-bold text-green-600">${formatCurrency(totalRevenue)}</div>
            <div class="text-gray-600">Total Revenue</div>
        </div>
        <div class="bg-purple-50 border border-purple-200 rounded-lg p-6">
            <div class="text-3xl font-bold text-purple-600">${confirmed.length}</div>
            <div class="text-gray-600">Confirmed Bookings</div>
        </div>
    `;
}

function updateAdminBookingsFilter() {
    adminBookingsState.filters.sport = document.getElementById('filter-sport').value;
    adminBookingsState.filters.status = document.getElementById('filter-status').value;
    adminBookingsState.filters.dateFrom = document.getElementById('filter-date-from').value;
    adminBookingsState.filters.dateTo = document.getElementById('filter-date-to').value;

    applyAdminBookingsFilters();
}

function clearAdminBookingsFilters() {
    document.getElementById('filter-sport').value = 'all';
    document.getElementById('filter-status').value = 'all';
    document.getElementById('filter-date-from').value = '';
    document.getElementById('filter-date-to').value = '';

    adminBookingsState.filters = {
        sport: 'all',
        status: 'all',
        dateFrom: '',
        dateTo: ''
    };

    applyAdminBookingsFilters();
}

function exportBookingsToCSV() {
    const data = adminBookingsState.filteredBookings.map(booking => ({
        'User Name': booking.userName,
        'Email': booking.userEmail,
        'Phone': booking.userPhone || 'N/A',
        'Sport': booking.sport,
        'Date': booking.date,
        'Time': booking.timeRange,
        'Amount': booking.amount,
        'Status': booking.status,
        'Payment Status': booking.paymentStatus,
        'Booked On': booking.createdAt ? new Date(booking.createdAt.seconds * 1000).toLocaleDateString() : 'N/A'
    }));

    const filename = `bookings_${getTodayDate()}.csv`;
    exportToCSV(data, filename);
}

async function viewBookingDetails(bookingId) {
    const result = await getBooking(bookingId);

    if (result.success) {
        const booking = result.booking;
        const sportIcon = SPORT_ICONS[booking.sport];

        const content = `
            <div class="space-y-4">
                <div class="bg-gray-50 rounded-lg p-4">
                    <h3 class="font-bold text-gray-700 mb-2">User Details</h3>
                    <div class="space-y-1 text-sm">
                        <div><strong>Name:</strong> ${booking.userName}</div>
                        <div><strong>Email:</strong> ${booking.userEmail}</div>
                        <div><strong>Phone:</strong> ${booking.userPhone || 'N/A'}</div>
                    </div>
                </div>
                
                <div class="bg-gray-50 rounded-lg p-4">
                    <h3 class="font-bold text-gray-700 mb-2">Booking Details</h3>
                    <div class="space-y-1 text-sm">
                        <div><strong>Sport:</strong> ${sportIcon} ${booking.sport}</div>
                        <div><strong>Date:</strong> ${formatDisplayDate(booking.date)}</div>
                        <div><strong>Time:</strong> ${booking.timeRange}</div>
                        <div><strong>Amount:</strong> ${formatCurrency(booking.amount)}</div>
                    </div>
                </div>
                
                <div class="bg-gray-50 rounded-lg p-4">
                    <h3 class="font-bold text-gray-700 mb-2">Status</h3>
                    <div class="space-y-2">
                        <div>Booking Status: ${getStatusBadge(booking.status)}</div>
                        <div>Payment Status: ${getStatusBadge(booking.paymentStatus)}</div>
                    </div>
                </div>
                
                <div class="bg-gray-50 rounded-lg p-4">
                    <h3 class="font-bold text-gray-700 mb-2">Timestamps</h3>
                    <div class="space-y-1 text-sm">
                        <div><strong>Created:</strong> ${booking.createdAt ? new Date(booking.createdAt.seconds * 1000).toLocaleString() : 'N/A'}</div>
                        <div><strong>Updated:</strong> ${booking.updatedAt ? new Date(booking.updatedAt.seconds * 1000).toLocaleString() : 'N/A'}</div>
                    </div>
                </div>
            </div>
        `;

        createModal('Booking Details', content, [
            {
                label: 'Close',
                onClick: `closeModal('modal-${generateId()}')`,
                className: 'btn-secondary'
            }
        ]);
    }
}

// ============================================
// PAYMENT VERIFICATION FUNCTIONS
// ============================================

async function verifyPayment(bookingId) {
    if (!confirm('Verify this payment and confirm the booking?')) return;
    try {
        console.log('Verifying payment for booking:', bookingId);
        const result = await verifyBookingPayment(bookingId);
        console.log('verifyBookingPayment result:', result);
        if (result && result.success) {
            showAlert('Payment verified successfully!', 'success');
            loadAdminBookings();
        } else {
            showAlert((result && result.error) || 'Failed to verify payment', 'error');
        }
    } catch (error) {
        console.error('Error verifying payment:', error);
        showAlert('Error: ' + error.message, 'error');
    }
}

async function rejectPayment(bookingId) {
    if (!confirm('Reject this booking? The slot will be released.')) return;
    try {
        const result = await cancelBooking(bookingId);
        if (result && result.success) {
            showAlert('Booking rejected and slot released', 'success');
            loadAdminBookings();
        } else {
            showAlert((result && result.error) || 'Failed to reject booking', 'error');
        }
    } catch (error) {
        console.error('Error rejecting payment:', error);
        showAlert('Error: ' + error.message, 'error');
    }
}

async function markBookingPaid(bookingId) {
    if (!confirm('Mark this booking as fully paid?')) return;
    try {
        const result = await markFullyPaid(bookingId);
        if (result && result.success) {
            showAlert('Booking marked as fully paid!', 'success');
            loadAdminBookings();
        } else {
            showAlert((result && result.error) || 'Failed to mark as paid', 'error');
        }
    } catch (error) {
        console.error('Error marking as paid:', error);
        showAlert('Error: ' + error.message, 'error');
    }
}

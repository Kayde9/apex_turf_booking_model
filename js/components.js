// Reusable UI Components with Field Theme

// ============================================
// NAVBAR COMPONENT - FIELD THEMED
// ============================================

function updateNavbar() {
    const navbar = document.getElementById('navbar');
    // If navbar element doesn't exist (e.g., on admin page), skip update
    if (!navbar) return;

    const user = getCurrentUser();
    const isAdminUser = isAdmin();

    navbar.innerHTML = `
        <div class="container mx-auto px-4">
            <div class="flex items-center justify-between h-16">
                <!-- Logo - Just "APEX" -->
                <a href="#" onclick="navigateTo('${ROUTES.HOME}'); return false;" class="text-white text-3xl font-kompot hover:text-green-200 transition tracking-wider">
                    APEX
                </a>
                
                <!-- Profile Button -->
                <div class="flex items-center gap-4">
                    ${user ? `
                        <!-- User Profile Circle -->
                        <div class="relative profile-dropdown">
                            <button onclick="toggleProfileMenu()" class="w-10 h-10 rounded-full bg-white text-green-700 font-bold text-lg flex items-center justify-center hover:bg-green-50 transition shadow-md">
                                ${user.name ? user.name.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
                            </button>
                            
                            <!-- Dropdown Menu -->
                            <div id="profileMenu" class="hidden absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl py-2 z-50 border border-gray-200">
                                <!-- User Info -->
                                <div class="px-6 py-4 border-b border-gray-200">
                                    <div class="flex items-center gap-3">
                                        <div class="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 text-white font-bold text-2xl flex items-center justify-center">
                                            ${user.name ? user.name.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p class="font-bold text-gray-800">${user.name || 'User'}</p>
                                            <p class="text-sm text-gray-500">${user.phone || user.email}</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <!-- Menu Items -->
                                <div class="py-2">
                                    <a href="#" onclick="navigateTo('${ROUTES.MY_BOOKINGS}'); toggleProfileMenu(); return false;" class="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
                                        <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                                        </svg>
                                        <span class="text-gray-700 font-medium">View all bookings</span>
                                    </a>
                                    
                                    <a href="#" onclick="navigateTo('${ROUTES.TERMS}'); toggleProfileMenu(); return false;" class="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
                                        <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                        </svg>
                                        <span class="text-gray-700 font-medium">Terms & Conditions</span>
                                    </a>
                                    
                                    <a href="#" onclick="navigateTo('${ROUTES.BOOKING_RULES}'); toggleProfileMenu(); return false;" class="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
                                        <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                                        </svg>
                                        <span class="text-gray-700 font-medium">Booking Rules</span>
                                    </a>
                                    
                                    ${isAdminUser ? `
                                        <div class="border-t border-gray-200 my-2"></div>
                                        <div class="px-6 py-2">
                                            <p class="text-xs font-semibold text-gray-400 uppercase">Admin</p>
                                        </div>
                                        <a href="#" onclick="navigateTo('${ROUTES.ADMIN_DASHBOARD}'); toggleProfileMenu(); return false;" class="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
                                            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                                            </svg>
                                            <span class="text-gray-700 font-medium">Dashboard</span>
                                        </a>
                                        <a href="#" onclick="navigateTo('${ROUTES.ADMIN_BOOKINGS}'); toggleProfileMenu(); return false;" class="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
                                            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                                            </svg>
                                            <span class="text-gray-700 font-medium">All Bookings</span>
                                        </a>
                                        <a href="#" onclick="navigateTo('${ROUTES.ADMIN_SLOTS}'); toggleProfileMenu(); return false;" class="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
                                            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                            </svg>
                                            <span class="text-gray-700 font-medium">Manage Slots</span>
                                        </a>
                                    ` : ''}
                                </div>
                                
                                <!-- Logout -->
                                <div class="border-t border-gray-200 mt-2 pt-2">
                                    <button onclick="signOut()" class="flex items-center gap-3 px-6 py-3 hover:bg-red-50 transition w-full text-left">
                                        <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                                        </svg>
                                        <span class="text-red-600 font-medium">Logout</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ` : `
                        <!-- Login Button -->
                        <button onclick="navigateTo('${ROUTES.LOGIN}'); return false;" class="flex items-center gap-2 px-4 py-2 bg-white text-green-700 rounded-full font-semibold hover:bg-green-50 transition shadow-md">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                            </svg>
                            <span>Login / Signup</span>
                        </button>
                    `}
                </div>
            </div>
        </div>
    `;
}

// Toggle profile menu
function toggleProfileMenu() {
    const menu = document.getElementById('profileMenu');
    if (menu) {
        menu.classList.toggle('hidden');
    }
}

// Close profile menu when clicking outside
document.addEventListener('click', function (event) {
    const profileDropdown = document.querySelector('.profile-dropdown');
    const profileMenu = document.getElementById('profileMenu');

    if (profileDropdown && profileMenu && !profileDropdown.contains(event.target)) {
        profileMenu.classList.add('hidden');
    }
});

// ============================================
// MODAL COMPONENT
// ============================================

function createModal(title, content, actions = []) {
    const modalId = 'modal-' + generateId();

    const actionsHTML = actions.map(action => `
        <button 
            onclick="${action.onClick}" 
            class="btn ${action.className || 'btn-primary'} ${action.fullWidth ? 'w-full' : ''}"
            ${action.disabled ? 'disabled' : ''}
        >
            ${action.label}
        </button>
    `).join('');

    const modalHTML = `
        <div id="${modalId}" class="modal">
            <div class="modal-content">
                <div class="p-6">
                    <div class="flex items-center justify-between mb-4">
                        <h2 class="text-2xl font-bold text-gray-800">${title}</h2>
                        <button onclick="closeModal('${modalId}')" class="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
                    </div>
                    <div class="mb-6">
                        ${content}
                    </div>
                    ${actions.length > 0 ? `
                        <div class="flex gap-3 ${actions.length > 1 ? 'justify-end' : ''}">
                            ${actionsHTML}
                        </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Show modal
    setTimeout(() => {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
        }
    }, 10);

    return modalId;
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// ============================================
// SPINNER COMPONENT
// ============================================

function createSpinner(size = 'md') {
    const sizeClass = size === 'sm' ? 'spinner-sm' : '';
    return `<div class="spinner ${sizeClass} mx-auto"></div>`;
}

function showLoadingOverlay(message = 'Loading...') {
    const overlayHTML = `
        <div id="loading-overlay" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-white rounded-lg p-8 text-center">
                ${createSpinner()}
                <p class="mt-4 text-gray-700 font-medium">${message}</p>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', overlayHTML);
}

function hideLoadingOverlay() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        overlay.remove();
    }
}

// ============================================
// EMPTY STATE COMPONENT
// ============================================

function createEmptyState(icon, title, message, actionLabel, actionOnClick) {
    return `
        <div class="empty-state">
            <div class="empty-state-icon">${icon}</div>
            <h3 class="empty-state-title">${title}</h3>
            <p class="empty-state-text">${message}</p>
            ${actionLabel ? `
                <button onclick="${actionOnClick}" class="btn btn-primary">
                    ${actionLabel}
                </button>
            ` : ''}
        </div>
    `;
}

// ============================================
// SLOT GRID COMPONENT
// ============================================

function createSlotGrid(slots, selectedSlotId, onSlotClick) {
    if (!slots || slots.length === 0) {
        return createEmptyState('⏰', 'No Slots Available', 'Slots will be available soon', null, null);
    }

    return `
        <div class="mb-4 flex items-center justify-between flex-wrap gap-4">
            <div class="live-indicator">
                <span class="live-dot"></span>
                <span>Live Updates</span>
            </div>
            <div class="flex gap-4 text-sm">
                <div class="flex items-center gap-2">
                    <div class="w-4 h-4 bg-white border-2 border-gray-300 rounded"></div>
                    <span class="text-gray-600">Available</span>
                </div>
                <div class="flex items-center gap-2">
                    <div class="w-4 h-4 bg-gray-300 rounded"></div>
                    <span class="text-gray-600">Booked</span>
                </div>
                <div class="flex items-center gap-2">
                    <div class="w-4 h-4 bg-red-200 rounded"></div>
                    <span class="text-gray-600">Blocked</span>
                </div>
            </div>
        </div>
        <div class="slot-grid">
            ${slots.map(slot => {
        const isSelected = slot.id === selectedSlotId;
        const isAvailable = slot.status === 'available';
        const isBooked = slot.status === 'booked';
        const isBlocked = slot.status === 'blocked';

        let className = 'slot-card ';
        if (isSelected) className += 'selected';
        else if (isAvailable) className += 'available';
        else if (isBooked) className += 'booked';
        else if (isBlocked) className += 'blocked';

        const clickHandler = isAvailable ? `onclick="${onSlotClick}('${slot.id}')"` : '';

        return `
                    <div class="${className}" ${clickHandler}>
                        <div class="font-semibold text-lg mb-2">${slot.timeRange}</div>
                        <div class="text-sm">
                            ${isAvailable ? '✓ Available' : ''}
                            ${isBooked ? '✗ Booked' : ''}
                            ${isBlocked ? '⊗ Blocked' : ''}
                        </div>
                    </div>
                `;
    }).join('')}
        </div>
    `;
}

// ============================================
// BOOKING CARD COMPONENT
// ============================================

function createBookingCard(booking) {
    const sportIcon = SPORT_ICONS[booking.sport] || '🏃';

    // Determine display status
    let displayStatus = booking.status;
    let statusLabel = booking.status?.toUpperCase() || 'UNKNOWN';

    if (booking.status === 'pending_verification') {
        statusLabel = 'PENDING VERIFICATION';
    } else if (booking.status === 'token_paid') {
        statusLabel = 'TOKEN PAID';
    }

    const statusBadge = getStatusBadge(booking.status);

    // Amount display - support both old and new structure
    const totalAmount = booking.totalAmount || booking.amount || 0;
    const amountPaid = booking.amountPaid || (booking.paymentStatus === 'success' ? totalAmount : 0);
    const balanceDue = booking.balanceDue || 0;
    const paymentType = booking.paymentType || 'full';

    return `
        <div class="card p-6">
            <div class="flex items-start justify-between mb-4">
                <div class="flex items-center gap-3">
                    <div class="text-4xl">${sportIcon}</div>
                    <div>
                        <h3 class="text-xl font-bold text-gray-800 capitalize">${booking.sport}</h3>
                        <p class="text-gray-600">${formatDisplayDate(booking.date)}</p>
                    </div>
                </div>
                ${statusBadge}
            </div>
            <div class="space-y-2 text-gray-700">
                <div class="flex justify-between">
                    <span>Time:</span>
                    <span class="font-semibold">${booking.timeRange}</span>
                </div>
                <div class="flex justify-between">
                    <span>Total Amount:</span>
                    <span class="font-semibold text-gray-800">${formatCurrency(totalAmount)}</span>
                </div>
                ${paymentType === 'token' ? `
                <div class="flex justify-between">
                    <span>Amount Paid:</span>
                    <span class="font-semibold text-green-600">${formatCurrency(amountPaid)}</span>
                </div>
                <div class="flex justify-between">
                    <span>Balance Due:</span>
                    <span class="font-semibold ${balanceDue > 0 ? 'text-orange-600' : 'text-green-600'}">${formatCurrency(balanceDue)}</span>
                </div>
                ` : `
                <div class="flex justify-between">
                    <span>Amount:</span>
                    <span class="font-semibold text-green-600">${formatCurrency(amountPaid)}</span>
                </div>
                `}
                ${booking.transactionId ? `
                <div class="flex justify-between text-sm">
                    <span>Txn ID:</span>
                    <span class="font-mono text-gray-600">${booking.transactionId}</span>
                </div>
                ` : ''}
                <div class="flex justify-between text-sm text-gray-500">
                    <span>Booked on:</span>
                    <span>${booking.createdAt ? new Date(booking.createdAt.seconds * 1000).toLocaleDateString() : 'N/A'}</span>
                </div>
            </div>
            ${booking.status === 'pending_verification' ? `
            <div class="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p class="text-xs text-yellow-800">
                    ⏳ <strong>Awaiting Verification</strong> - Admin will verify your payment shortly. Your slot is blocked.
                </p>
            </div>
            ` : ''}
            ${booking.status === 'token_paid' && balanceDue > 0 ? `
            <div class="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p class="text-xs text-blue-800">
                    💵 <strong>Balance Due:</strong> Please pay ${formatCurrency(balanceDue)} at the venue.
                </p>
            </div>
            ` : ''}
        </div>
    `;
}

// ============================================
// STATS CARD COMPONENT
// ============================================

function createStatsCard(title, value, subtitle, gradient) {
    return `
        <div class="stats-card" style="--from-color: ${gradient.from}; --to-color: ${gradient.to};">
            <h3 class="text-lg font-semibold mb-2 opacity-90">${title}</h3>
            <p class="text-4xl font-bold mb-2">${value}</p>
            <p class="text-sm opacity-75">${subtitle}</p>
        </div>
    `;
}

// Utility Functions

// Date formatting
function formatDate(date) {
    if (typeof date === 'string') {
        return date;
    }
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function formatDisplayDate(dateString) {
    if (!dateString) return 'Invalid Date';

    const date = new Date(dateString);

    // Check if date is valid
    if (isNaN(date.getTime())) {
        return dateString; // Return original string if invalid
    }

    return date.toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function getTodayDate() {
    return formatDate(new Date());
}

function getMaxBookingDate() {
    const today = new Date();
    const maxDate = new Date(today);
    maxDate.setDate(maxDate.getDate() + TURF_CONFIG.maxAdvanceBookingDays);
    return formatDate(maxDate);
}

function isDateInPast(dateString) {
    const date = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
}

function isDateToday(dateString) {
    return dateString === getTodayDate();
}

// Time utilities
function getCurrentTime() {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

function isTimeSlotPassed(timeRange, date) {
    if (!isDateToday(date)) {
        return false;
    }
    const currentTime = getCurrentTime();
    const slotStartTime = timeRange.split('-')[0];
    return currentTime >= slotStartTime;
}

// Timestamp conversion
function timestampToDate(timestamp) {
    if (!timestamp) return null;
    if (timestamp.toDate) {
        return timestamp.toDate();
    }
    return new Date(timestamp);
}

// Filter bookings
function filterBookingsByStatus(bookings, filter) {
    const today = getTodayDate();

    switch (filter) {
        case 'upcoming':
            return bookings.filter(b => b.date >= today && b.status !== 'cancelled');
        case 'past':
            return bookings.filter(b => b.date < today || b.status === 'cancelled');
        case 'all':
        default:
            return bookings;
    }
}

// Calculate revenue (now supports partial payments)
function calculateRevenue(bookings) {
    return bookings
        .filter(b => b.paymentStatus === 'success' || b.paymentStatus === 'partial')
        .reduce((sum, b) => sum + (b.amountPaid || b.totalAmount || b.amount || 0), 0);
}

function calculateStats(bookings) {
    const today = getTodayDate();
    const now = new Date();

    // Get week start (Monday)
    const weekStart = new Date(now);
    const day = weekStart.getDay();
    const diff = weekStart.getDate() - day + (day === 0 ? -6 : 1);
    weekStart.setDate(diff);
    weekStart.setHours(0, 0, 0, 0);
    const weekStartStr = formatDate(weekStart);

    // Get month start
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthStartStr = formatDate(monthStart);

    const todayBookings = bookings.filter(b => b.date === today);
    const weekBookings = bookings.filter(b => b.date >= weekStartStr);
    const monthBookings = bookings.filter(b => b.date >= monthStartStr);

    return {
        today: {
            count: todayBookings.length,
            revenue: calculateRevenue(todayBookings)
        },
        week: {
            count: weekBookings.length,
            revenue: calculateRevenue(weekBookings)
        },
        month: {
            count: monthBookings.length,
            revenue: calculateRevenue(monthBookings)
        },
        allTime: {
            count: bookings.length,
            revenue: calculateRevenue(bookings)
        }
    };
}

// Format currency
function formatCurrency(amount) {
    if (amount === undefined || amount === null) return '₹0';
    return `₹${Number(amount).toLocaleString('en-IN')}`;
}

// Show/hide elements
function showElement(element) {
    if (element) {
        element.classList.remove('hidden');
    }
}

function hideElement(element) {
    if (element) {
        element.classList.add('hidden');
    }
}

// Loading state
function setLoading(element, isLoading) {
    if (!element) return;

    if (isLoading) {
        element.classList.add('loading');
        element.disabled = true;
    } else {
        element.classList.remove('loading');
        element.disabled = false;
    }
}

// Show alert
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} fixed top-4 right-4 z-50 max-w-md animate-slide-in`;
    alertDiv.innerHTML = `
        <div class="flex items-center justify-between">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-xl">&times;</button>
        </div>
    `;
    document.body.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Export to CSV
function exportToCSV(data, filename) {
    if (!data || data.length === 0) {
        showAlert('No data to export', 'warning');
        return;
    }

    const headers = Object.keys(data[0]);
    const csvContent = [
        headers.join(','),
        ...data.map(row => headers.map(header => {
            let value = row[header] || '';
            if (typeof value === 'string' && value.includes(',')) {
                value = `"${value}"`;
            }
            return value;
        }).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Validate email
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validate phone
function isValidPhone(phone) {
    const re = /^[6-9]\d{9}$/;
    return re.test(phone);
}

// Generate unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Get status badge HTML
function getStatusBadge(status, size = 'md') {
    const colors = {
        available: 'badge-success',
        booked: 'badge-gray',
        blocked: 'badge-danger',
        confirmed: 'badge-success',
        pending: 'badge-warning',
        pending_verification: 'badge-warning',
        token_paid: 'badge-info',
        partial: 'badge-info',
        cancelled: 'badge-danger',
        success: 'badge-success',
        failed: 'badge-danger',
    };

    const sizeClasses = {
        sm: 'text-xs px-2 py-1',
        md: 'text-sm px-3 py-1',
        lg: 'text-base px-4 py-2',
    };

    return `<span class="badge ${colors[status] || 'badge-gray'} ${sizeClasses[size]}">${status.toUpperCase()}</span>`;
}

// Scroll to top
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Local storage helpers
function saveToLocalStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

function getFromLocalStorage(key) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return null;
    }
}

function removeFromLocalStorage(key) {
    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.error('Error removing from localStorage:', error);
    }
}

// Main Application - Page Rendering Functions

// ============================================
// LOGIN PAGE
// ============================================

function renderLoginPage() {
    const user = getCurrentUser();
    if (user) {
        navigateTo(ROUTES.HOME);
        return;
    }

    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <div class="min-h-screen relative overflow-hidden" style="background: linear-gradient(rgba(243, 244, 246, 0.7), rgba(243, 244, 246, 0.7)), url('assets/map-background.png'); background-size: cover; background-position: center;">
            
            <!-- Floating Avatars with Chat Bubbles -->
            <div class="absolute inset-0 pointer-events-none hidden md:block">
                <!-- Avatar 1 - Top Left - Cricket Player -->
                <div class="absolute top-20 left-20 animate-float" style="animation-delay: 0s;">
                    <div class="relative">
                        <div class="w-24 h-24 rounded-full bg-white shadow-lg overflow-hidden border-4 border-green-400">
                            <img src="assets/avatars/cricket-player.png" alt="Cricket Player" class="w-full h-full object-cover">
                        </div>
                        <div class="absolute -top-12 -right-16 bg-white rounded-2xl px-4 py-2 shadow-lg">
                            <p class="text-sm font-semibold whitespace-nowrap">Cricket at 7?</p>
                            <div class="absolute bottom-0 left-8 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-white"></div>
                        </div>
                    </div>
                </div>

                <!-- Avatar 2 - Top Right - Football Player -->
                <div class="absolute top-16 right-32 animate-float" style="animation-delay: 1s;">
                    <div class="relative">
                        <div class="w-24 h-24 rounded-full bg-white shadow-lg overflow-hidden border-4 border-blue-400">
                            <img src="assets/avatars/football-player.png" alt="Football Player" class="w-full h-full object-cover">
                        </div>
                        <div class="absolute -top-12 -left-20 bg-white rounded-2xl px-4 py-2 shadow-lg">
                            <p class="text-sm font-semibold whitespace-nowrap">Football, I'm in!</p>
                            <div class="absolute bottom-0 right-8 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-white"></div>
                        </div>
                    </div>
                </div>

                <!-- Avatar 3 - Bottom Left - Tennis Player -->
                <div class="absolute bottom-32 left-40 animate-float" style="animation-delay: 2s;">
                    <div class="relative">
                        <div class="w-24 h-24 rounded-full bg-white shadow-lg overflow-hidden border-4 border-yellow-400">
                            <img src="assets/avatars/tennis-player.png" alt="Tennis Player" class="w-full h-full object-cover">
                        </div>
                        <div class="absolute -top-12 -right-16 bg-white rounded-2xl px-4 py-2 shadow-lg">
                            <p class="text-sm font-semibold whitespace-nowrap">Cricket today?</p>
                            <div class="absolute bottom-0 left-8 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-white"></div>
                        </div>
                    </div>
                </div>

                <!-- Avatar 4 - Bottom Right - Goalkeeper -->
                <div class="absolute bottom-24 right-24 animate-float" style="animation-delay: 1.5s;">
                    <div class="relative">
                        <div class="w-24 h-24 rounded-full bg-white shadow-lg overflow-hidden border-4 border-green-400">
                            <img src="assets/avatars/goalkeeper.png" alt="Goalkeeper" class="w-full h-full object-cover">
                        </div>
                        <div class="absolute -top-12 -left-24 bg-white rounded-2xl px-4 py-2 shadow-lg">
                            <p class="text-sm font-semibold whitespace-nowrap">Let's play! 7 PM.</p>
                            <div class="absolute bottom-0 right-8 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-white"></div>
                        </div>
                    </div>
                </div>

                <!-- Avatar 5 - Center (larger) - Sports Enthusiast -->
                <div class="absolute top-1/2 left-1/3 transform -translate-y-1/2 animate-float" style="animation-delay: 0.5s;">
                    <div class="w-32 h-32 rounded-full bg-white shadow-2xl overflow-hidden border-4 border-green-500">
                        <img src="assets/avatars/sports-enthusiast.png" alt="Sports Enthusiast" class="w-full h-full object-cover">
                    </div>
                </div>
            </div>

            <!-- Login Panel -->
            <div class="relative z-10 min-h-screen flex items-center justify-center px-4 py-12">
                <div class="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md transform hover:scale-105 transition-transform duration-300">
                    <!-- Logo/Title -->
                    <div class="text-center mb-8">
                        <h1 class="text-4xl font-bold text-gray-800 mb-2">APEX</h1>
                        <p class="text-gray-600">Join the game!</p>
                    </div>
                    
                    <!-- Tab Buttons -->
                    <div class="flex gap-2 mb-6 bg-gray-100 p-1 rounded-xl">
                        <button id="tab-login" onclick="switchAuthTab('login')" class="flex-1 py-3 px-4 rounded-lg font-semibold transition bg-white text-green-600 shadow-md">
                            Sign In
                        </button>
                        <button id="tab-signup" onclick="switchAuthTab('signup')" class="flex-1 py-3 px-4 rounded-lg font-semibold transition text-gray-600 hover:text-gray-800">
                            Sign Up
                        </button>
                    </div>
                    
                    <!-- Login Form -->
                    <form id="login-form" onsubmit="handleLogin(event)">
                        <div class="form-group">
                            <label class="form-label text-gray-700">Email</label>
                            <input type="email" id="login-email" class="form-input border-2 border-gray-200 focus:border-green-500 rounded-xl" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label text-gray-700">Password</label>
                            <input type="password" id="login-password" class="form-input border-2 border-gray-200 focus:border-green-500 rounded-xl" required>
                        </div>
                        <button type="submit" id="login-btn" class="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg mb-4">
                            Sign In
                        </button>
                        <button type="button" onclick="handleForgotPassword()" class="w-full text-green-600 hover:text-green-700 font-semibold py-2 transition">
                            Forgot Password?
                        </button>
                        
                        <!-- OR Divider -->
                        <div class="relative my-6">
                            <div class="absolute inset-0 flex items-center">
                                <div class="w-full border-t border-gray-300"></div>
                            </div>
                            <div class="relative flex justify-center text-sm">
                                <span class="px-4 bg-white text-gray-500 font-medium">OR</span>
                            </div>
                        </div>
                        
                        <!-- Google Sign In Button -->
                        <button type="button" onclick="handleGoogleSignIn()" class="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-300 hover:border-green-500 text-gray-700 font-semibold py-3 px-4 rounded-xl transition-all shadow-sm hover:shadow-md">
                            <svg class="w-5 h-5" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                            </svg>
                            Continue with Google
                        </button>
                    </form>
                    
                    <!-- Signup Form -->
                    <form id="signup-form" onsubmit="handleSignup(event)" class="hidden">
                        <div class="form-group">
                            <label class="form-label text-gray-700">Full Name</label>
                            <input type="text" id="signup-name" class="form-input border-2 border-gray-200 focus:border-green-500 rounded-xl" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label text-gray-700">Email</label>
                            <input type="email" id="signup-email" class="form-input border-2 border-gray-200 focus:border-green-500 rounded-xl" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label text-gray-700">Phone (Optional)</label>
                            <input type="tel" id="signup-phone" class="form-input border-2 border-gray-200 focus:border-green-500 rounded-xl" pattern="[6-9][0-9]{9}">
                            <small class="text-gray-500">10 digit mobile number</small>
                        </div>
                        <div class="form-group">
                            <label class="form-label text-gray-700">Password</label>
                            <input type="password" id="signup-password" class="form-input border-2 border-gray-200 focus:border-green-500 rounded-xl" required minlength="6">
                            <small class="text-gray-500">At least 6 characters</small>
                        </div>
                        <div class="form-group">
                            <label class="form-label text-gray-700">Confirm Password</label>
                            <input type="password" id="signup-confirm-password" class="form-input border-2 border-gray-200 focus:border-green-500 rounded-xl" required>
                        </div>
                        <button type="submit" id="signup-btn" class="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg mb-4">
                            Create Account
                        </button>
                        
                        <!-- OR Divider -->
                        <div class="relative my-6">
                            <div class="absolute inset-0 flex items-center">
                                <div class="w-full border-t border-gray-300"></div>
                            </div>
                            <div class="relative flex justify-center text-sm">
                                <span class="px-4 bg-white text-gray-500 font-medium">OR</span>
                            </div>
                        </div>
                        
                        <!-- Google Sign In Button -->
                        <button type="button" onclick="handleGoogleSignIn()" class="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-300 hover:border-green-500 text-gray-700 font-semibold py-3 px-4 rounded-xl transition-all shadow-sm hover:shadow-md">
                            <svg class="w-5 h-5" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                            </svg>
                            Continue with Google
                        </button>
                    </form>
                </div>
            </div>

            <!-- Add floating animation CSS -->
            <style>
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                }
                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }
            </style>
        </div>
    `;
}

function switchAuthTab(tab) {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const loginTab = document.getElementById('tab-login');
    const signupTab = document.getElementById('tab-signup');

    if (tab === 'login') {
        showElement(loginForm);
        hideElement(signupForm);
        loginTab.className = 'flex-1 py-3 px-4 rounded-lg font-semibold transition bg-blue-600 text-white';
        signupTab.className = 'flex-1 py-3 px-4 rounded-lg font-semibold transition bg-gray-200 text-gray-700';
    } else {
        hideElement(loginForm);
        showElement(signupForm);
        signupTab.className = 'flex-1 py-3 px-4 rounded-lg font-semibold transition bg-blue-600 text-white';
        loginTab.className = 'flex-1 py-3 px-4 rounded-lg font-semibold transition bg-gray-200 text-gray-700';
    }
}

async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const btn = document.getElementById('login-btn');

    setLoading(btn, true);
    btn.textContent = 'Signing in...';

    const result = await signIn(email, password);

    setLoading(btn, false);
    btn.textContent = 'Sign In';

    if (result.success) {
        // Check if there's a saved booking state to restore
        if (restoreBookingState()) {
            navigateTo(ROUTES.BOOK);
        } else {
            navigateTo(ROUTES.HOME);
        }
    }
}

async function handleSignup(event) {
    event.preventDefault();

    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const phone = document.getElementById('signup-phone').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    const btn = document.getElementById('signup-btn');

    if (password !== confirmPassword) {
        showAlert('Passwords do not match', 'error');
        return;
    }

    setLoading(btn, true);
    btn.textContent = 'Creating account...';

    const result = await signUp(email, password, name, phone);

    setLoading(btn, false);
    btn.textContent = 'Create Account';

    if (result.success) {
        // Check if there's a saved booking state to restore
        if (restoreBookingState()) {
            navigateTo(ROUTES.BOOK);
        } else {
            navigateTo(ROUTES.HOME);
        }
    }
}

async function handleForgotPassword() {
    const email = prompt('Enter your email address:');
    if (email) {
        await resetPassword(email);
    }
}

async function handleGoogleSignIn() {
    await signInWithGoogle();
}

// ============================================
// BOOK PAGE
// ============================================

let bookingState = {
    sport: null,
    date: null,
    selectedSlot: null,
    slots: []
};

// Track subscription to clean up properly
var unsubscribeSlots = null;

// Save booking state to sessionStorage
function saveBookingState() {
    const stateToSave = {
        sport: bookingState.sport,
        date: bookingState.date,
        selectedSlot: bookingState.selectedSlot ? {
            id: bookingState.selectedSlot.id,
            timeRange: bookingState.selectedSlot.timeRange,
            status: bookingState.selectedSlot.status
        } : null
    };
    sessionStorage.setItem('pendingBooking', JSON.stringify(stateToSave));
}

// Restore booking state from sessionStorage
function restoreBookingState() {
    const savedState = sessionStorage.getItem('pendingBooking');
    if (!savedState) return false;

    try {
        const state = JSON.parse(savedState);
        // Clear the saved state
        sessionStorage.removeItem('pendingBooking');

        // Restore the booking state
        bookingState.sport = state.sport;
        bookingState.date = state.date;
        bookingState.selectedSlot = state.selectedSlot;

        return true;
    } catch (error) {
        console.error('Error restoring booking state:', error);
        sessionStorage.removeItem('pendingBooking');
        return false;
    }
}

function renderBookPage() {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <div class="min-h-screen bg-gray-50 py-12 px-4">
            <div class="container mx-auto max-w-4xl">
                <h1 class="text-4xl font-bold text-center mb-12 text-gray-800">Book Your Slot</h1>
                
                <!-- Step 1: Select Sport -->
                <div class="bg-white rounded-xl shadow-md p-8 mb-6">
                    <h2 class="text-2xl font-bold mb-6 text-gray-800">
                        <span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white mr-3">1</span>
                        Select Sport
                    </h2>
                    <div class="grid md:grid-cols-2 gap-6">
                        <div onclick="selectSport('cricket')" id="sport-cricket" class="cursor-pointer border-2 border-gray-200 rounded-xl p-6 hover:border-green-500 hover:bg-green-50 transition">
                            <div class="text-5xl mb-3">🏏</div>
                            <h3 class="text-xl font-bold mb-2">Box Cricket</h3>
                            <p class="text-gray-600 mb-3">Professional cricket turf</p>
                            <p class="text-2xl font-bold text-green-600">₹${typeof TURF_CONFIG.pricing.cricket === 'object' ? TURF_CONFIG.pricing.cricket.weekday + '-' + TURF_CONFIG.pricing.cricket.weekend : TURF_CONFIG.pricing.cricket}/hour</p>
                        </div>
                        <div onclick="selectSport('football')" id="sport-football" class="cursor-pointer border-2 border-gray-200 rounded-xl p-6 hover:border-blue-500 hover:bg-blue-50 transition">
                            <div class="text-5xl mb-3">⚽</div>
                            <h3 class="text-xl font-bold mb-2">Football</h3>
                            <p class="text-gray-600 mb-3">Premium football turf</p>
                            <p class="text-2xl font-bold text-blue-600">₹${typeof TURF_CONFIG.pricing.football === 'object' ? TURF_CONFIG.pricing.football.weekday + '-' + TURF_CONFIG.pricing.football.weekend : TURF_CONFIG.pricing.football}/hour</p>
                        </div>
                    </div>
                </div>
                
                <!-- Step 2: Select Date -->
                <div id="step-date" class="bg-white rounded-xl shadow-md p-8 mb-6 hidden">
                    <h2 class="text-2xl font-bold mb-6 text-gray-800">
                        <span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white mr-3">2</span>
                        Select Date
                    </h2>
                    <div class="max-w-md">
                        <input type="date" id="booking-date" class="form-input text-lg" 
                               min="${getTodayDate()}" 
                               max="${getMaxBookingDate()}"
                               onchange="selectDate(this.value)">
                        <p class="text-sm text-gray-500 mt-2">You can book up to ${TURF_CONFIG.maxAdvanceBookingDays} days in advance</p>
                    </div>
                </div>
                
                <!-- Step 3: Select Time Slot -->
                <div id="step-slot" class="bg-white rounded-xl shadow-md p-8 mb-6 hidden">
                    <h2 class="text-2xl font-bold mb-6 text-gray-800">
                        <span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white mr-3">3</span>
                        Select Time Slot
                    </h2>
                    <div id="slots-container">
                        ${createSpinner()}
                    </div>
                </div>
                
                <!-- Booking Summary -->
                <div id="booking-summary" class="bg-white rounded-xl shadow-md overflow-hidden hidden max-w-4xl mx-auto">
                    <div id="summary-content" class="p-8"></div>
                </div>
            </div>
        </div>
    `;

    // Restore saved booking state if it exists
    if (bookingState.sport) {
        // Restore sport selection UI
        const cricketCard = document.getElementById('sport-cricket');
        const footballCard = document.getElementById('sport-football');

        if (bookingState.sport === 'cricket') {
            cricketCard.className = 'cursor-pointer border-2 border-green-500 bg-green-50 rounded-xl p-6 transition';
        } else {
            footballCard.className = 'cursor-pointer border-2 border-blue-500 bg-blue-50 rounded-xl p-6 transition';
        }

        // Show date selection
        showElement(document.getElementById('step-date'));

        // Restore date if it exists
        if (bookingState.date) {
            document.getElementById('booking-date').value = bookingState.date;

            // Show slot selection
            showElement(document.getElementById('step-slot'));

            // Load slots
            loadSlots();
        }
    }
}

function selectSport(sport) {
    bookingState.sport = sport;
    bookingState.date = null;
    bookingState.selectedSlot = null;

    // Update UI
    const cricketCard = document.getElementById('sport-cricket');
    const footballCard = document.getElementById('sport-football');

    cricketCard.className = 'cursor-pointer border-2 border-gray-200 rounded-xl p-6 hover:border-green-500 hover:bg-green-50 transition';
    footballCard.className = 'cursor-pointer border-2 border-gray-200 rounded-xl p-6 hover:border-blue-500 hover:bg-blue-50 transition';

    if (sport === 'cricket') {
        cricketCard.className = 'cursor-pointer border-2 border-green-500 bg-green-50 rounded-xl p-6 transition';
    } else {
        footballCard.className = 'cursor-pointer border-2 border-blue-500 bg-blue-50 rounded-xl p-6 transition';
    }

    // Show date selection
    showElement(document.getElementById('step-date'));
    hideElement(document.getElementById('step-slot'));
    hideElement(document.getElementById('booking-summary'));
}

function selectDate(date) {
    bookingState.date = date;
    bookingState.selectedSlot = null;

    // Show slot selection
    showElement(document.getElementById('step-slot'));
    hideElement(document.getElementById('booking-summary'));

    // Load slots
    loadSlots();
}

function loadSlots() {
    const slotsContainer = document.getElementById('slots-container');
    slotsContainer.innerHTML = createSpinner();

    // Unsubscribe from previous listener
    if (unsubscribeSlots) {
        unsubscribeSlots();
    }

    // Subscribe to slots
    unsubscribeSlots = subscribeToSlots(bookingState.date, bookingState.sport, (slots) => {
        bookingState.slots = slots;

        // If there's a saved selected slot, find and restore it from the loaded slots
        if (bookingState.selectedSlot && bookingState.selectedSlot.id) {
            const matchedSlot = slots.find(s => s.id === bookingState.selectedSlot.id);
            if (matchedSlot && matchedSlot.status === 'available') {
                // Restore the full slot object
                bookingState.selectedSlot = matchedSlot;
                slotsContainer.innerHTML = createSlotGrid(slots, matchedSlot.id, 'selectSlot');
                // Show booking summary
                showBookingSummary();
            } else {
                // Slot is no longer available, clear selection
                bookingState.selectedSlot = null;
                slotsContainer.innerHTML = createSlotGrid(slots, null, 'selectSlot');
                showAlert('Your previously selected slot is no longer available. Please select another slot.', 'warning');
            }
        } else {
            slotsContainer.innerHTML = createSlotGrid(slots, null, 'selectSlot');
        }
    });
}

function selectSlot(slotId) {
    const slot = bookingState.slots.find(s => s.id === slotId);
    if (!slot || slot.status !== 'available') return;

    bookingState.selectedSlot = slot;

    // Update slot grid
    const slotsContainer = document.getElementById('slots-container');
    slotsContainer.innerHTML = createSlotGrid(bookingState.slots, slotId, 'selectSlot');

    // Show booking summary
    showBookingSummary();
}

function showBookingSummary() {
    const user = getCurrentUser();
    if (!user) {
        // Save booking state before redirecting to login
        saveBookingState();
        showAlert('Please sign in to book a slot', 'warning');
        navigateTo(ROUTES.LOGIN);
        return;
    }

    const slot = bookingState.selectedSlot;
    const totalAmount = getPriceForDate(bookingState.sport, bookingState.date);
    const tokenPercentage = TURF_CONFIG.payment?.tokenPercentage || 50;
    const tokenAmount = Math.round(totalAmount * tokenPercentage / 100);
    const sportIcon = SPORT_ICONS[bookingState.sport];
    const upiId = TURF_CONFIG.payment?.upiId || '9935437594@ybl';
    const qrCodeImage = TURF_CONFIG.payment?.qrCodeImage || 'assets/payment-qr.png';

    const summaryContent = document.getElementById('summary-content');
    summaryContent.innerHTML = `
        <!-- Checkout Header -->
        <div class="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-t-xl -mx-8 -mt-8 p-6 mb-6">
            <h2 class="text-2xl font-bold flex items-center gap-2">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Complete Your Booking
            </h2>
            <p class="text-green-100 mt-1">Secure UPI Payment</p>
        </div>

        <!-- Booking Details Card -->
        <div class="bg-white border-2 border-gray-100 rounded-xl p-5 mb-6 shadow-sm">
            <h3 class="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-lg">1</span>
                Booking Details
            </h3>
            <div class="grid grid-cols-2 gap-4">
                <div class="bg-gray-50 rounded-lg p-3">
                    <p class="text-xs text-gray-500 uppercase">Sport</p>
                    <p class="font-bold text-lg">${bookingState.sport.charAt(0).toUpperCase() + bookingState.sport.slice(1)}</p>
                </div>
                <div class="bg-gray-50 rounded-lg p-3">
                    <p class="text-xs text-gray-500 uppercase">Time Slot</p>
                    <p class="font-bold text-lg">${slot.timeRange}</p>
                </div>
                <div class="col-span-2 bg-gray-50 rounded-lg p-3">
                    <p class="text-xs text-gray-500 uppercase">Date</p>
                    <p class="font-bold">${formatDisplayDate(bookingState.date)}</p>
                </div>
            </div>
        </div>
        
        <!-- Payment Type Selection -->
        <div class="bg-white border-2 border-gray-100 rounded-xl p-5 mb-6 shadow-sm">
            <h3 class="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-lg">2</span>
                Choose Payment Option
            </h3>
            <div class="space-y-3">
                <label class="flex items-center p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl border-2 border-green-200 cursor-pointer transition hover:border-green-500 hover:shadow-md" id="payment-option-full">
                    <input type="radio" name="paymentType" value="full" class="w-5 h-5 text-green-600 accent-green-600" checked onchange="updatePaymentAmount()">
                    <div class="ml-4 flex-1">
                        <div class="font-bold text-gray-800 text-lg">Full Payment</div>
                        <div class="text-sm text-gray-600">Pay everything now - No balance due</div>
                    </div>
                    <div class="text-2xl font-bold text-green-600">${formatCurrency(totalAmount)}</div>
                </label>
                <label class="flex items-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200 cursor-pointer transition hover:border-blue-500 hover:shadow-md" id="payment-option-token">
                    <input type="radio" name="paymentType" value="token" class="w-5 h-5 text-blue-600 accent-blue-600" onchange="updatePaymentAmount()">
                    <div class="ml-4 flex-1">
                        <div class="font-bold text-gray-800 text-lg">Token Payment (${tokenPercentage}%)</div>
                        <div class="text-sm text-gray-600">Pay <strong>${formatCurrency(tokenAmount)}</strong> now • <strong>${formatCurrency(totalAmount - tokenAmount)}</strong> at venue</div>
                    </div>
                    <div class="text-2xl font-bold text-blue-600">${formatCurrency(tokenAmount)}</div>
                </label>
            </div>
        </div>
        
        <!-- UPI Payment Section -->
        <div class="bg-white border-2 border-purple-200 rounded-xl p-5 mb-6 shadow-sm">
            <h3 class="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span class="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 text-lg">3</span>
                Pay via UPI
            </h3>
            
            <div class="grid md:grid-cols-2 gap-6">
                <!-- QR Code Column -->
                <div class="text-center">
                    <div class="bg-white rounded-2xl p-4 border-2 border-gray-100 inline-block shadow-lg">
                        <img 
                            src="${qrCodeImage}" 
                            alt="Payment QR Code" 
                            class="w-48 h-48 mx-auto object-contain"
                            id="payment-qr-image"
                        >
                    </div>
                    <p class="text-sm text-gray-600 mt-3">Scan with any UPI app</p>
                    <div class="mt-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl px-4 py-3 inline-block">
                        <p class="text-xs text-purple-200">Amount to Pay</p>
                        <p class="text-2xl font-bold" id="upi-amount-display">${formatCurrency(totalAmount)}</p>
                    </div>
                </div>
                
                <!-- Payment Details Column -->
                <div class="space-y-4">
                    <!-- UPI ID -->
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">UPI ID</label>
                        <div class="flex items-center gap-2 bg-gray-100 rounded-xl p-3">
                            <span class="flex-1 font-mono font-bold text-purple-700 text-lg">${upiId}</span>
                            <button onclick="copyUpiId('${upiId}')" class="bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded-lg text-sm font-semibold transition flex items-center gap-1">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                                </svg>
                                Copy
                            </button>
                        </div>
                    </div>
                    
                    <!-- Transaction ID Input -->
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">
                            Transaction ID / UTR Number <span class="text-red-500">*</span>
                        </label>
                        <input 
                            type="text" 
                            id="transaction-id" 
                            class="form-input border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 rounded-xl w-full text-lg"
                            placeholder="Enter 12-digit UTR number"
                            required
                            pattern="[A-Za-z0-9]+"
                            minlength="6"
                        >
                        <p class="text-xs text-gray-500 mt-2 flex items-center gap-1">
                            <svg class="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            Find this in your payment app after completing payment
                        </p>
                    </div>

                </div>
            </div>
        </div>
        
        <!-- Important Notice -->
        <div class="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-xl p-4 mb-6">
            <div class="flex items-start gap-3">
                <div class="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                    </svg>
                </div>
                <div>
                    <p class="font-bold text-amber-800">Important</p>
                    <ul class="text-sm text-amber-700 mt-1 space-y-1">
                        <li>• Your slot will be <strong>blocked immediately</strong> after submission</li>
                        <li>• Admin will verify your payment within a few minutes</li>
                        <li>• You'll receive confirmation once payment is verified</li>
                    </ul>
                </div>
            </div>
        </div>
        
        <!-- Action Buttons -->
        <div class="flex gap-4">
            <button onclick="confirmBooking()" id="confirm-booking-btn" class="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                Submit & Block Slot
            </button>
            <button onclick="cancelBookingSelection()" class="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-4 px-6 rounded-xl transition">
                Cancel
            </button>
        </div>
    `;

    showElement(document.getElementById('booking-summary'));
}

function cancelBookingSelection() {
    bookingState.selectedSlot = null;
    hideElement(document.getElementById('booking-summary'));

    // Reload slots
    const slotsContainer = document.getElementById('slots-container');
    slotsContainer.innerHTML = createSlotGrid(bookingState.slots, null, 'selectSlot');
}

async function confirmBooking() {
    const user = getCurrentUser();
    if (!user) {
        showAlert('Please sign in to continue', 'warning');
        navigateTo(ROUTES.LOGIN);
        return;
    }

    // Get transaction ID
    const transactionId = document.getElementById('transaction-id')?.value?.trim();
    if (!transactionId) {
        showAlert('Please enter the UPI Transaction ID / UTR Number', 'error');
        document.getElementById('transaction-id')?.focus();
        return;
    }

    // Get payment type
    const paymentTypeRadio = document.querySelector('input[name="paymentType"]:checked');
    const paymentType = paymentTypeRadio?.value || 'full';

    const btn = document.getElementById('confirm-booking-btn');
    setLoading(btn, true);
    btn.textContent = 'Submitting...';

    const bookingData = {
        slotId: bookingState.selectedSlot.id,
        sport: bookingState.sport,
        date: bookingState.date,
        timeRange: bookingState.selectedSlot.timeRange,
        amount: getPriceForDate(bookingState.sport, bookingState.date),
        paymentType: paymentType,
        transactionId: transactionId
    };

    // Create booking with UPI payment details
    console.log('Creating booking with data:', bookingData);
    const result = await createBooking(bookingData);
    console.log('Booking result:', result);

    if (result.success) {
        console.log('Booking created with ID:', result.bookingId);

        // Show appropriate message based on payment type
        if (result.paymentType === 'token') {
            showAlert(`Booking submitted! Slot is blocked for you. Token: ₹${result.amountPaid}. Balance ₹${result.balanceDue} due at venue. Admin will verify your payment shortly.`, 'success');
        } else {
            showAlert('Booking submitted! Slot is blocked for you. Admin will verify your payment and confirm shortly.', 'success');
        }

        navigateTo(ROUTES.MY_BOOKINGS);
    } else {
        console.error('Booking failed:', result.error);
        showAlert(result.error || 'Booking failed. Please try again.', 'error');
        setLoading(btn, false);
        btn.textContent = 'Submit Booking';
    }
}

// ============================================
// UPI PAYMENT HELPER FUNCTIONS
// ============================================

// Generate UPI QR Code using a free API
function generateUpiQrCode(upiId, amount, name) {
    const upiString = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(name)}&am=${amount}&cu=INR`;
    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiString)}`;

    const qrImage = document.getElementById('upi-qr-code');
    const qrLoading = document.getElementById('upi-qr-loading');

    if (qrImage) {
        qrImage.src = qrApiUrl;
        qrImage.onload = function () {
            qrImage.style.display = 'block';
            if (qrLoading) qrLoading.style.display = 'none';
        };
        qrImage.onerror = function () {
            console.error('Failed to load QR code');
        };
    }
}

// Copy UPI ID to clipboard
function copyUpiId(upiId) {
    navigator.clipboard.writeText(upiId).then(() => {
        showAlert('UPI ID copied to clipboard!', 'success');
    }).catch(err => {
        console.error('Failed to copy:', err);
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = upiId;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showAlert('UPI ID copied to clipboard!', 'success');
    });
}

// Open UPI App with payment details
function openUpiApp(app, upiId, amount, name) {
    // Get selected payment type
    const paymentTypeRadio = document.querySelector('input[name="paymentType"]:checked');
    const paymentType = paymentTypeRadio?.value || 'full';

    // Calculate actual amount to pay
    let payAmount = amount;
    if (paymentType === 'token') {
        const tokenPercentage = TURF_CONFIG.payment?.tokenPercentage || 50;
        payAmount = Math.round(amount * tokenPercentage / 100);
    }

    const upiString = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(name)}&am=${payAmount}&cu=INR`;

    // Different deep links for different apps
    let deepLink = upiString;
    switch (app) {
        case 'gpay':
            deepLink = `gpay://upi/pay?pa=${upiId}&pn=${encodeURIComponent(name)}&am=${payAmount}&cu=INR`;
            break;
        case 'phonepe':
            deepLink = `phonepe://pay?pa=${upiId}&pn=${encodeURIComponent(name)}&am=${payAmount}&cu=INR`;
            break;
        case 'paytm':
            deepLink = `paytmmp://pay?pa=${upiId}&pn=${encodeURIComponent(name)}&am=${payAmount}&cu=INR`;
            break;
    }

    // Try to open the deep link
    window.location.href = deepLink;

    // After a short delay, if still on page, show generic UPI intent
    setTimeout(() => {
        window.location.href = upiString;
    }, 2000);
}

// Update payment amount display when payment type changes
function updatePaymentAmount() {
    const paymentTypeRadio = document.querySelector('input[name="paymentType"]:checked');
    const paymentType = paymentTypeRadio?.value || 'full';

    const totalAmount = getPriceForDate(bookingState.sport, bookingState.date);
    const tokenPercentage = TURF_CONFIG.payment?.tokenPercentage || 50;
    const tokenAmount = Math.round(totalAmount * tokenPercentage / 100);

    const amountToDisplay = paymentType === 'token' ? tokenAmount : totalAmount;

    // Update the amount display
    const amountDisplay = document.getElementById('upi-amount-display');
    if (amountDisplay) {
        amountDisplay.textContent = formatCurrency(amountToDisplay);
    }

    // Update border colors for selected option
    const fullOption = document.getElementById('payment-option-full');
    const tokenOption = document.getElementById('payment-option-token');

    if (fullOption && tokenOption) {
        if (paymentType === 'full') {
            fullOption.classList.add('border-green-500', 'shadow-md');
            fullOption.classList.remove('border-green-200');
            tokenOption.classList.remove('border-blue-500', 'shadow-md');
            tokenOption.classList.add('border-blue-200');
        } else {
            tokenOption.classList.add('border-blue-500', 'shadow-md');
            tokenOption.classList.remove('border-blue-200');
            fullOption.classList.remove('border-green-500', 'shadow-md');
            fullOption.classList.add('border-green-200');
        }
    }
}

// ============================================
// MY BOOKINGS PAGE
// ============================================

let myBookingsFilter = 'all';

function renderMyBookingsPage() {
    if (!requireAuth()) return;

    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <div class="min-h-screen bg-gray-50 py-12 px-4">
            <div class="container mx-auto max-w-6xl">
                <h1 class="text-4xl font-bold mb-8 text-gray-800">My Bookings</h1>
                
                <!-- Filter Tabs -->
                <div class="flex gap-2 mb-6 flex-wrap">
                    <button onclick="filterMyBookings('all')" id="filter-all" class="btn btn-primary">All</button>
                    <button onclick="filterMyBookings('upcoming')" id="filter-upcoming" class="btn btn-secondary">Upcoming</button>
                    <button onclick="filterMyBookings('past')" id="filter-past" class="btn btn-secondary">Past</button>
                </div>
                
                <!-- Bookings Container -->
                <div id="bookings-container">
                    ${createSpinner()}
                </div>
            </div>
        </div>
    `;

    loadMyBookings();
}

function loadMyBookings() {
    const user = getCurrentUser();
    if (!user) return;

    // Unsubscribe from previous listener
    if (unsubscribeBookings) {
        unsubscribeBookings();
    }

    // Subscribe to bookings
    unsubscribeBookings = subscribeToUserBookings(user.id, (bookings) => {
        displayMyBookings(bookings);
    });
}

function displayMyBookings(bookings) {
    const filtered = filterBookingsByStatus(bookings, myBookingsFilter);
    const container = document.getElementById('bookings-container');

    if (filtered.length === 0) {
        container.innerHTML = createEmptyState(
            '📅',
            'No Bookings Found',
            'You haven\'t made any bookings yet',
            'Book Now',
            `navigateTo('${ROUTES.BOOK}')`
        );
        return;
    }

    container.innerHTML = `
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${filtered.map(booking => createBookingCard(booking)).join('')}
        </div>
    `;
}

function filterMyBookings(filter) {
    myBookingsFilter = filter;

    // Update button styles
    document.getElementById('filter-all').className = filter === 'all' ? 'btn btn-primary' : 'btn btn-secondary';
    document.getElementById('filter-upcoming').className = filter === 'upcoming' ? 'btn btn-primary' : 'btn btn-secondary';
    document.getElementById('filter-past').className = filter === 'past' ? 'btn btn-primary' : 'btn btn-secondary';

    // Reload bookings with filter
    loadMyBookings();
}

// Continue in next part...

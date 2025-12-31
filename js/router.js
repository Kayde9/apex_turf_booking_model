// Router - Handle page navigation

let currentRoute = ROUTES.HOME;
var unsubscribeSlots = null;
var unsubscribeBookings = null;

// Navigate to a route
function navigateTo(route) {
    // Clean up previous subscriptions
    if (unsubscribeSlots) {
        unsubscribeSlots();
        unsubscribeSlots = null;
    }
    if (unsubscribeBookings) {
        unsubscribeBookings();
        unsubscribeBookings = null;
    }

    currentRoute = route;
    window.location.hash = route;
    handleRouteChange();
    scrollToTop();
}

// Handle route changes
function handleRouteChange() {
    const route = window.location.hash.slice(1) || ROUTES.HOME;
    currentRoute = route;

    const mainContent = document.getElementById('main-content');
    if (!mainContent) return;

    // Route protection
    const protectedRoutes = [ROUTES.MY_BOOKINGS];
    const adminRoutes = [ROUTES.ADMIN_DASHBOARD, ROUTES.ADMIN_SLOTS, ROUTES.ADMIN_BOOKINGS];

    if (protectedRoutes.includes(route) && !getCurrentUser()) {
        navigateTo(ROUTES.LOGIN);
        return;
    }

    if (adminRoutes.includes(route) && !isAdmin()) {
        if (!getCurrentUser()) {
            navigateTo(ROUTES.LOGIN);
        } else {
            showAlert('Access denied. Admin only.', 'error');
            navigateTo(ROUTES.HOME);
        }
        return;
    }

    // Render the appropriate page
    switch (route) {
        case ROUTES.HOME:
            renderHomePage();
            break;
        case ROUTES.BOOK:
            renderBookPage();
            break;
        case ROUTES.LOGIN:
            renderLoginPage();
            break;
        case ROUTES.MY_BOOKINGS:
            renderMyBookingsPage();
            break;
        case ROUTES.TERMS:
            renderTermsPage();
            break;
        case ROUTES.BOOKING_RULES:
            renderBookingRulesPage();
            break;
        case ROUTES.ADMIN_DASHBOARD:
            renderAdminDashboard();
            break;
        case ROUTES.ADMIN_SLOTS:
            renderAdminSlotsPage();
            break;
        case ROUTES.ADMIN_BOOKINGS:
            renderAdminBookingsPage();
            break;
        default:
            renderHomePage();
    }
}

// ============================================
// HOME PAGE
// ============================================

function renderHomePage() {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <!-- Hero Section - New Design -->
        <section class="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-green-900" style="min-height: 600px;">
            <!-- Background Pattern -->
            <div class="absolute inset-0 opacity-10">
                <div class="absolute inset-0" style="background-image: repeating-linear-gradient(90deg, transparent 0px, transparent 49px, rgba(255,255,255,0.1) 49px, rgba(255,255,255,0.1) 51px, transparent 51px, transparent 100px);"></div>
            </div>
            
            <div class="container mx-auto px-4 py-16 relative z-10">
                <div class="grid md:grid-cols-2 gap-12 items-center">
                    <!-- Left Content -->
                    <div>
                        <h1 class="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                            Premium<br>
                            Cricket Turf in<br>
                            <span class="text-orange-500">Jankipuram</span>
                        </h1>
                        <p class="text-lg text-green-100 mb-6">
                            Book professional-grade cricket & football turf facilities.<br>
                            Experience world-class pitches with online booking and instant<br>
                            confirmation.
                        </p>
                        <div class="flex items-center gap-2 text-green-200 mb-8">
                            <span class="text-orange-500">📍</span>
                            <span>Jankipuram, Lucknow, Uttar Pradesh</span>
                        </div>
                        <div class="flex flex-wrap gap-4">
                            <a href="#" onclick="navigateTo('book'); return false;" 
                               class="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg">
                                Book Your Slot →
                            </a>
                            <button class="inline-flex items-center gap-2 bg-green-700 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all border-2 border-green-600">
                                View Facilities
                            </button>
                        </div>
                    </div>

                    <!-- Right Logo -->
                    <div class="flex justify-center">
                        <div class="relative">
                            <img src="assets/apex-logo.png" alt="Apex Turf Logo" class="w-full max-w-md drop-shadow-2xl">
                            <!-- Carousel Dots -->
                            <div class="flex justify-center gap-2 mt-6">
                                <div class="w-2 h-2 rounded-full bg-white"></div>
                                <div class="w-2 h-2 rounded-full bg-white/50"></div>
                                <div class="w-2 h-2 rounded-full bg-white/50"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- About Us Section -->
        <section class="py-16 bg-gradient-to-b from-white to-green-50" id="about">
            <div class="container mx-auto px-4">
                <h2 class="text-4xl font-bold text-center mb-12 text-gray-800">About Apex Turf</h2>
                <div class="max-w-4xl mx-auto">
                    <div class="bg-white rounded-xl p-8 shadow-lg border-t-4 border-green-600">
                        <div class="grid md:grid-cols-2 gap-8">
                            <div>
                                <h3 class="text-2xl font-bold text-green-600 mb-4">Who We Are</h3>
                                <p class="text-gray-700 leading-relaxed mb-4">
                                    Apex Turf is Lucknow's premier destination for professional-grade cricket and football facilities. 
                                    Established in the prime location of Jankipuram, we bring world-class sports infrastructure to the heart of the city.
                                </p>
                                <p class="text-gray-700 leading-relaxed">
                                    Our state-of-the-art turf provides the perfect playing surface for both amateur and professional players, 
                                    ensuring an exceptional sporting experience every time you visit.
                                </p>
                            </div>
                            <div>
                                <h3 class="text-2xl font-bold text-green-600 mb-4">Our Location</h3>
                                <div class="space-y-3 text-gray-700">
                                    <div class="flex items-start gap-2">
                                        <svg class="w-5 h-5 text-green-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                        </svg>
                                        <div>
                                            <p class="font-semibold">Prime Location</p>
                                            <p class="text-sm">${TURF_CONFIG.location}</p>
                                        </div>
                                    </div>
                                    <div class="flex items-start gap-2">
                                        <svg class="w-5 h-5 text-green-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        <div>
                                            <p class="font-semibold">Operating Hours</p>
                                            <p class="text-sm">5:00 AM - 12:00 AM (Daily)</p>
                                        </div>
                                    </div>
                                    <div class="flex items-start gap-2">
                                        <svg class="w-5 h-5 text-green-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        <div>
                                            <p class="font-semibold">Easy Accessibility</p>
                                            <p class="text-sm">Located in the heart of Jankipuram with ample parking</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Amenities Section -->
        <section class="py-16 bg-white" id="amenities">
            <div class="container mx-auto px-4">
                <h2 class="text-4xl font-bold text-center mb-4 text-gray-800">World-Class Amenities</h2>
                <p class="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                    Experience premium facilities designed to enhance your game and comfort
                </p>
                <div class="max-w-5xl mx-auto">
                    <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
                        <!-- Free Parking -->
                        <div class="bg-gradient-to-br from-green-50 to-white p-6 rounded-xl shadow-md hover:shadow-lg transition border border-green-100">
                            <div class="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                                <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
                                </svg>
                            </div>
                            <h3 class="text-center font-bold text-gray-800">Free Parking</h3>
                            <p class="text-center text-sm text-gray-600 mt-2">Ample parking space for all visitors</p>
                        </div>

                        <!-- Drinking Water -->
                        <div class="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl shadow-md hover:shadow-lg transition border border-blue-100">
                            <div class="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                                </svg>
                            </div>
                            <h3 class="text-center font-bold text-gray-800">Drinking Water</h3>
                            <p class="text-center text-sm text-gray-600 mt-2">Clean drinking water available</p>
                        </div>

                        <!-- Clean Washrooms -->
                        <div class="bg-gradient-to-br from-purple-50 to-white p-6 rounded-xl shadow-md hover:shadow-lg transition border border-purple-100">
                            <div class="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                                <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                                </svg>
                            </div>
                            <h3 class="text-center font-bold text-gray-800">Clean Washrooms</h3>
                            <p class="text-center text-sm text-gray-600 mt-2">Well-maintained facilities</p>
                        </div>

                        <!-- Floodlights -->
                        <div class="bg-gradient-to-br from-yellow-50 to-white p-6 rounded-xl shadow-md hover:shadow-lg transition border border-yellow-100">
                            <div class="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                                <svg class="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                                </svg>
                            </div>
                            <h3 class="text-center font-bold text-gray-800">Floodlights</h3>
                            <p class="text-center text-sm text-gray-600 mt-2">Play day or night</p>
                        </div>

                        <!-- CCTV Security -->
                        <div class="bg-gradient-to-br from-red-50 to-white p-6 rounded-xl shadow-md hover:shadow-lg transition border border-red-100">
                            <div class="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                                <svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                                </svg>
                            </div>
                            <h3 class="text-center font-bold text-gray-800">CCTV Security</h3>
                            <p class="text-center text-sm text-gray-600 mt-2">24/7 surveillance for safety</p>
                        </div>

                        <!-- Quality Turf -->
                        <div class="bg-gradient-to-br from-green-50 to-white p-6 rounded-xl shadow-md hover:shadow-lg transition border border-green-100">
                            <div class="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                                <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </div>
                            <h3 class="text-center font-bold text-gray-800">Quality Turf</h3>
                            <p class="text-center text-sm text-gray-600 mt-2">Professional-grade surface</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- How to Reach Section -->
        <section class="py-20 bg-white">
            <div class="container mx-auto px-4">
                <div class="text-center mb-12">
                    <h2 class="text-4xl font-bold text-gray-800 mb-4">GETTING TO APEX TURF</h2>
                    <p class="text-xl text-gray-600">Navigate your way to the best turf in Lucknow</p>
                </div>
                
                <div class="max-w-6xl mx-auto">
                    <!-- Map -->
                    <div class="rounded-xl overflow-hidden shadow-lg mb-8 h-96 border-4 border-green-500">
                        <iframe 
                            src="https://www.google.com/maps?q=${TURF_CONFIG.coordinates.lat},${TURF_CONFIG.coordinates.lng}&hl=es;z=14&output=embed"
                            width="100%" 
                            height="100%" 
                            style="border:0;" 
                            allowfullscreen="" 
                            loading="lazy" 
                            referrerpolicy="no-referrer-when-downgrade">
                        </iframe>
                    </div>
                    
                    <!-- Address Card -->
                    <div class="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 shadow-lg border-2 border-green-500">
                        <div class="text-center mb-6">
                            <h3 class="text-3xl font-bold text-green-600 mb-4">APEX TURF</h3>
                            <p class="text-lg text-gray-700 mb-2">${TURF_CONFIG.location}</p>
                            <p class="text-sm text-gray-600">Landmark: Near Sector H, Jankipuram</p>
                        </div>
                        
                        <div class="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                            <a href="https://www.google.com/maps/dir/?api=1&destination=${TURF_CONFIG.coordinates.lat},${TURF_CONFIG.coordinates.lng}" 
                               target="_blank"
                               class="bg-green-600 hover:bg-green-700 text-white text-center px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 uppercase shadow-md">
                                Open in Google Maps
                            </a>
                            
                            <a href="${TURF_CONFIG.contact.instagram}" 
                               target="_blank"
                               class="bg-green-600 hover:bg-green-700 text-white text-center px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 uppercase shadow-md">
                                Follow on Instagram
                            </a>
                            
                            ${TURF_CONFIG.contact.whatsappGroup !== 'YOUR_WHATSAPP_GROUP_LINK_HERE' ? `
                            <a href="${TURF_CONFIG.contact.whatsappGroup}" 
                               target="_blank"
                               class="bg-green-600 hover:bg-green-700 text-white text-center px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 uppercase shadow-md">
                                Join WhatsApp Group
                            </a>
                            ` : ''}
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="bg-gradient-to-r from-green-700 to-green-600 text-white py-6">
            <div class="container mx-auto px-4">
                <div class="grid md:grid-cols-3 gap-6 text-sm">
                    <!-- Brand -->
                    <div>
                        <h3 class="text-lg font-bold mb-2">Apex Turf</h3>
                        <p class="text-green-100 text-xs">Premium Box Cricket & Football Turf in Jankipuram, Lucknow</p>
                    </div>

                    <!-- Quick Links -->
                    <div>
                        <h3 class="text-base font-bold mb-2">Quick Links</h3>
                        <ul class="space-y-1">
                            <li>
                                <a href="#book" class="text-green-100 hover:text-white transition text-xs">Book Now</a>
                            </li>
                            <li>
                                <a href="#booking-rules" class="text-green-100 hover:text-white transition text-xs">Booking Rules</a>
                            </li>
                            <li>
                                <a href="#terms" class="text-green-100 hover:text-white transition text-xs">Terms & Conditions</a>
                            </li>
                        </ul>
                    </div>

                    <!-- Contact -->
                    <div>
                        <h3 class="text-base font-bold mb-2">Contact Us</h3>
                        <ul class="space-y-1 text-xs text-green-100 mb-3">
                            <li class="flex items-center gap-1">
                                <svg class="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                </svg>
                                <span>Jankipuram, Lucknow</span>
                            </li>
                            <li class="flex items-center gap-1">
                                <svg class="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                </svg>
                                <a href="tel:${TURF_CONFIG.contact.phone}" class="hover:text-white transition">${TURF_CONFIG.contact.phone}</a>
                            </li>
                            <li class="flex items-center gap-1">
                                <svg class="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                                </svg>
                                <a href="https://wa.me/${TURF_CONFIG.contact.whatsapp.replace(/[^0-9]/g, '')}" target="_blank" class="hover:text-white transition">${TURF_CONFIG.contact.whatsapp}</a>
                            </li>
                        </ul>

                        <!-- Social Media Icons -->
                        <div class="flex gap-2">
                            <a href="${TURF_CONFIG.contact.instagram}" target="_blank" class="bg-white bg-opacity-20 hover:bg-opacity-30 p-1.5 rounded-full transition" aria-label="Instagram">
                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                                </svg>
                            </a>
                            <a href="${TURF_CONFIG.contact.whatsappGroup}" target="_blank" class="bg-white bg-opacity-20 hover:bg-opacity-30 p-1.5 rounded-full transition" aria-label="WhatsApp">
                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                <!-- Copyright -->
                <div class="border-t border-green-500 mt-4 pt-3 text-center">
                    <p class="text-green-100 text-xs">© ${new Date().getFullYear()} Apex Turf. All rights reserved.</p>
                </div>
            </div>
        </footer>
    `;


    // Initialize carousel after rendering
    setTimeout(() => {
        initCarousel();
    }, 100);
}

// Listen for hash changes
window.addEventListener('hashchange', handleRouteChange);

// Initialize on page load
window.addEventListener('DOMContentLoaded', async () => {
    // Fetch dynamic pricing first
    await fetchPricing();

    // Subscribe to pricing changes for real-time updates
    subscribeToPricing((pricing) => {
        console.log('💰 Pricing updated:', pricing);
        // If we're on the booking page, refresh it to show new prices
        if (currentRoute === ROUTES.BOOK) {
            renderBookPage();
        }
    });

    // Then handle route
    handleRouteChange();
});

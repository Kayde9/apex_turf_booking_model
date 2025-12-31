// ============================================
// TERMS & CONDITIONS PAGE
// ============================================

function renderTermsPage() {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <div class="min-h-screen bg-gray-50 py-12 px-4">
            <div class="max-w-4xl mx-auto">
                <div class="bg-white rounded-xl shadow-md p-8 mb-6">
                    <h1 class="text-3xl font-bold text-gray-800 mb-6">Terms & Conditions</h1>
                    <p class="text-gray-600 mb-8">Please read these terms carefully before using our turf facility.</p>
                    
                    <!-- 1. General -->
                    <div class="mb-8">
                        <h2 class="text-2xl font-bold text-gray-800 mb-4">1. General</h2>
                        <ul class="space-y-2 text-gray-700">
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>This turf facility is available for Box Cricket and Box Football.</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Management reserves the right to modify rules, timings, pricing, or policies without prior notice.</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Entry is permitted only for registered players during the booked time slot.</span>
                            </li>
                        </ul>
                    </div>

                    <!-- 2. Booking & Payment -->
                    <div class="mb-8">
                        <h2 class="text-2xl font-bold text-gray-800 mb-4">2. Booking & Payment</h2>
                        <ul class="space-y-2 text-gray-700">
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>All bookings must be made through the official website/app or authorized staff.</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Full payment must be completed to confirm the booking.</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Slot availability is on a first-come, first-served basis.</span>
                            </li>
                        </ul>
                    </div>

                    <!-- 3. Player Conduct & Discipline -->
                    <div class="mb-8">
                        <h2 class="text-2xl font-bold text-gray-800 mb-4">3. Player Conduct & Discipline</h2>
                        <ul class="space-y-2 text-gray-700">
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Players must maintain proper sportsmanship and discipline.</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Abusive language, violence, alcohol, smoking, or drugs are strictly prohibited.</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Management has the right to remove any player/team violating rules without refund.</span>
                            </li>
                        </ul>
                    </div>

                    <!-- 4. Equipment & Footwear -->
                    <div class="mb-8">
                        <h2 class="text-2xl font-bold text-gray-800 mb-4">4. Equipment & Footwear</h2>
                        <ul class="space-y-2 text-gray-700">
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Only non-marking sports shoes are allowed.</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Metal studs, spikes, or improper footwear are not permitted.</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Players are responsible for their personal belongings.</span>
                            </li>
                        </ul>
                    </div>

                    <!-- 5. Damage & Liability -->
                    <div class="mb-8">
                        <h2 class="text-2xl font-bold text-gray-800 mb-4">5. Damage & Liability</h2>
                        <ul class="space-y-2 text-gray-700">
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Any damage to turf property, nets, lights, or equipment will be charged to the booking party.</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Management is not responsible for injuries, accidents, or loss of personal items.</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Players play at their own risk.</span>
                            </li>
                        </ul>
                    </div>

                    <!-- 6. Age Restrictions -->
                    <div class="mb-8">
                        <h2 class="text-2xl font-bold text-gray-800 mb-4">6. Age Restrictions</h2>
                        <ul class="space-y-2 text-gray-700">
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Players under 18 years must be accompanied by a guardian or have prior consent.</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Management is not responsible for supervision of minors.</span>
                            </li>
                        </ul>
                    </div>

                    <!-- 7. Photography & Recording -->
                    <div class="mb-8">
                        <h2 class="text-2xl font-bold text-gray-800 mb-4">7. Photography & Recording</h2>
                        <ul class="space-y-2 text-gray-700">
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Management reserves the right to use photos/videos taken on the premises for promotional purposes.</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Personal recording for commercial use requires prior permission.</span>
                            </li>
                        </ul>
                    </div>

                    <!-- 8. Right to Refuse Service -->
                    <div class="mb-8">
                        <h2 class="text-2xl font-bold text-gray-800 mb-4">8. Right to Refuse Service</h2>
                        <ul class="space-y-2 text-gray-700">
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>Management reserves the right to refuse entry or cancel bookings if rules are violated or safety is compromised.</span>
                            </li>
                        </ul>
                    </div>

                    <!-- 9. Governing Law -->
                    <div class="mb-8">
                        <h2 class="text-2xl font-bold text-gray-800 mb-4">9. Governing Law</h2>
                        <ul class="space-y-2 text-gray-700">
                            <li class="flex items-start gap-2">
                                <span class="text-green-600 mt-1">•</span>
                                <span>These terms shall be governed by the laws of India, with jurisdiction in Lucknow, Uttar Pradesh.</span>
                            </li>
                        </ul>
                    </div>

                    <!-- Acceptance -->
                    <div class="bg-green-50 border-l-4 border-green-600 p-4 rounded">
                        <p class="text-green-800 font-semibold">
                            By booking a slot, you acknowledge that you have read, understood, and agree to abide by these Terms & Conditions.
                        </p>
                    </div>
                </div>

                <!-- Navigation Buttons -->
                <div class="flex gap-4 justify-center">
                    <button onclick="navigateTo('${ROUTES.BOOK}')" class="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition">
                        Book Now
                    </button>
                    <button onclick="navigateTo('${ROUTES.HOME}')" class="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold transition">
                        Back to Home
                    </button>
                </div>
            </div>
        </div>
    `;
}

// ============================================
// BOOKING RULES & CANCELLATION POLICY PAGE
// ============================================

function renderBookingRulesPage() {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <div class="min-h-screen bg-gray-50 py-12 px-4">
            <div class="max-w-5xl mx-auto">
                <!-- Header -->
                <div class="bg-white rounded-xl shadow-md p-8 mb-6">
                    <h1 class="text-3xl font-bold text-gray-800 mb-4">Booking Rules & Cancellation Policy</h1>
                    <p class="text-gray-600">Everything you need to know about bookings, timings, and cancellations.</p>
                </div>

                <!-- Two Column Layout -->
                <div class="grid md:grid-cols-2 gap-6">
                    <!-- Left Column: Booking Rules -->
                    <div class="bg-white rounded-xl shadow-md p-8">
                        <h2 class="text-2xl font-bold text-gray-800 mb-6">Booking Rules</h2>

                        <!-- Timings & Slot Usage -->
                        <div class="mb-6">
                            <h3 class="text-lg font-bold text-gray-800 mb-3">Timings & Slot Usage</h3>
                            <ul class="space-y-2 text-gray-700">
                                <li class="flex items-start gap-2">
                                    <span class="text-green-600 mt-1">•</span>
                                    <span>Players must start and end strictly within their booked time slot.</span>
                                </li>
                                <li class="flex items-start gap-2">
                                    <span class="text-green-600 mt-1">•</span>
                                    <span>Late arrival does not qualify for an extension or refund.</span>
                                </li>
                                <li class="flex items-start gap-2">
                                    <span class="text-green-600 mt-1">•</span>
                                    <span>Extra time usage may attract additional charges, subject to availability.</span>
                                </li>
                            </ul>
                        </div>

                        <!-- Weather Conditions -->
                        <div class="mb-6">
                            <h3 class="text-lg font-bold text-gray-800 mb-3">Weather Conditions</h3>
                            <ul class="space-y-2 text-gray-700">
                                <li class="flex items-start gap-2">
                                    <span class="text-green-600 mt-1">•</span>
                                    <span>In case of extreme weather where playing becomes unsafe, management may reschedule or issue a refund at its discretion.</span>
                                </li>
                                <li class="flex items-start gap-2">
                                    <span class="text-green-600 mt-1">•</span>
                                    <span>No refunds for minor weather discomfort where play is still possible.</span>
                                </li>
                            </ul>
                        </div>

                        <!-- General Notes -->
                        <div class="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
                            <h3 class="text-lg font-bold text-blue-800 mb-2">Important Notes</h3>
                            <ul class="space-y-1 text-blue-700 text-sm">
                                <li>• Partial play, early exit, or late arrival does not qualify for any refund.</li>
                                <li>• Management reserves the right to take the final decision in dispute cases.</li>
                            </ul>
                        </div>
                    </div>

                    <!-- Right Column: Cancellation Policy -->
                    <div class="bg-white rounded-xl shadow-md p-8">
                        <h2 class="text-2xl font-bold text-gray-800 mb-6">Cancellation Policy</h2>

                        <!-- User-Initiated Cancellation -->
                        <div class="mb-6">
                            <h3 class="text-lg font-bold text-gray-800 mb-4">1. User-Initiated Cancellation</h3>
                            
                            <div class="space-y-4">
                                <!-- Before 12 hours -->
                                <div class="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                                    <h4 class="font-bold text-green-800 mb-1">Before 12 hours</h4>
                                    <p class="text-green-700 font-semibold">100% refund will be issued</p>
                                </div>

                                <!-- 6-12 hours -->
                                <div class="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
                                    <h4 class="font-bold text-yellow-800 mb-1">Between 6-12 hours</h4>
                                    <p class="text-yellow-700 font-semibold">50% refund will be issued</p>
                                </div>

                                <!-- Within 6 hours -->
                                <div class="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                                    <h4 class="font-bold text-red-800 mb-1">Within 0-6 hours</h4>
                                    <p class="text-red-700 font-semibold">No refund</p>
                                </div>
                            </div>
                        </div>

                        <!-- No-Show Policy -->
                        <div class="mb-6">
                            <h3 class="text-lg font-bold text-gray-800 mb-3">2. No-Show Policy</h3>
                            <div class="bg-red-50 border border-red-200 p-4 rounded">
                                <p class="text-red-800">If you don't arrive for the booking without prior cancellation, it will be treated as a <strong>No-Show</strong>.</p>
                                <p class="text-red-700 font-semibold mt-2">No refund applicable</p>
                            </div>
                        </div>

                        <!-- Turf-Initiated Cancellation -->
                        <div class="mb-6">
                            <h3 class="text-lg font-bold text-gray-800 mb-3">3. Turf-Initiated Cancellation</h3>
                            <div class="bg-blue-50 border border-blue-200 p-4 rounded">
                                <p class="text-blue-800 mb-2">If we cancel due to maintenance, technical issues, or unavoidable circumstances:</p>
                                <ul class="space-y-1 text-blue-700">
                                    <li>• 100% refund, OR</li>
                                    <li>• Free rescheduling (your choice)</li>
                                </ul>
                            </div>
                        </div>

                        <!-- Refund Processing -->
                        <div class="bg-purple-50 border-l-4 border-purple-600 p-4 rounded">
                            <h3 class="text-lg font-bold text-purple-800 mb-2">Refund Processing Time</h3>
                            <p class="text-purple-700">All eligible refunds will be processed within <strong>12-24 hours</strong> to your original payment method.</p>
                        </div>
                    </div>
                </div>

                <!-- Back Button -->
                <div class="text-center mt-6">
                    <button onclick="navigateTo('${ROUTES.HOME}')" class="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition">
                        Back to Home
                    </button>
                </div>
            </div>
        </div>
    `;
}

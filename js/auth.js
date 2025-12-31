// Authentication Service

// Current user state
let currentUser = null;
let authStateListeners = [];

// Initialize auth state listener
auth.onAuthStateChanged(async (user) => {
    if (user) {
        // User is signed in
        try {
            const userDoc = await db.collection('users').doc(user.uid).get();
            if (userDoc.exists) {
                currentUser = {
                    id: user.uid,
                    email: user.email,
                    ...userDoc.data()
                };
            } else {
                currentUser = {
                    id: user.uid,
                    email: user.email,
                    name: user.displayName || '',
                    role: 'user'
                };
            }
        } catch (error) {
            console.error('Error fetching user data:', error);
            currentUser = {
                id: user.uid,
                email: user.email,
                role: 'user'
            };
        }
    } else {
        // User is signed out
        currentUser = null;
    }

    // Notify all listeners
    authStateListeners.forEach(listener => listener(currentUser));

    // Update UI
    updateNavbar();
    // Only call handleRouteChange if router.js has loaded
    if (typeof handleRouteChange === 'function') {
        handleRouteChange();
    }
});

// Subscribe to auth state changes
function onAuthStateChange(callback) {
    authStateListeners.push(callback);
    // Immediately call with current state
    callback(currentUser);
}

// Get current user
function getCurrentUser() {
    return currentUser;
}

// Check if user is admin
function isAdmin() {
    return currentUser && currentUser.role === 'admin';
}

// Sign up
async function signUp(email, password, name, phone) {
    try {
        // Create user account
        const userCredential = await auth.createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;

        // Update profile
        await user.updateProfile({
            displayName: name
        });

        // Create user document in Firestore
        await db.collection('users').doc(user.uid).set({
            name: name,
            email: email,
            phone: phone || '',
            role: 'user',
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        showAlert('Account created successfully!', 'success');
        return { success: true };
    } catch (error) {
        console.error('Sign up error:', error);
        let message = 'Failed to create account';

        if (error.code === 'auth/email-already-in-use') {
            message = 'Email already in use';
        } else if (error.code === 'auth/weak-password') {
            message = 'Password should be at least 6 characters';
        } else if (error.code === 'auth/invalid-email') {
            message = 'Invalid email address';
        }

        showAlert(message, 'error');
        return { success: false, error: message };
    }
}

// Sign in
async function signIn(email, password) {
    try {
        await auth.signInWithEmailAndPassword(email, password);
        showAlert('Signed in successfully!', 'success');
        return { success: true };
    } catch (error) {
        console.error('Sign in error:', error);
        let message = 'Failed to sign in';

        if (error.code === 'auth/user-not-found') {
            message = 'No account found with this email';
        } else if (error.code === 'auth/wrong-password') {
            message = 'Incorrect password';
        } else if (error.code === 'auth/invalid-email') {
            message = 'Invalid email address';
        } else if (error.code === 'auth/too-many-requests') {
            message = 'Too many failed attempts. Please try again later';
        }

        showAlert(message, 'error');
        return { success: false, error: message };
    }
}

// Sign in with Google
async function signInWithGoogle() {
    try {
        const provider = new firebase.auth.GoogleAuthProvider();
        const result = await auth.signInWithPopup(provider);
        const user = result.user;

        // Check if user document exists
        const userDoc = await db.collection('users').doc(user.uid).get();

        if (!userDoc.exists) {
            // Create user document for new Google users
            await db.collection('users').doc(user.uid).set({
                name: user.displayName || '',
                email: user.email,
                phone: '',
                role: 'user',
                photoURL: user.photoURL || '',
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });
        }

        showAlert('Signed in with Google successfully!', 'success');

        // Check if there's a saved booking state to restore
        const hasSavedBooking = sessionStorage.getItem('pendingBooking');
        if (hasSavedBooking) {
            // Don't call restoreBookingState here, let it be handled by app.js
            navigateTo(ROUTES.BOOK);
        } else {
            navigateTo(ROUTES.HOME);
        }

        return { success: true };
    } catch (error) {
        console.error('Google sign in error:', error);
        let message = 'Failed to sign in with Google';

        if (error.code === 'auth/popup-closed-by-user') {
            message = 'Sign in cancelled';
        } else if (error.code === 'auth/popup-blocked') {
            message = 'Popup blocked. Please allow popups for this site';
        } else if (error.code === 'auth/account-exists-with-different-credential') {
            message = 'An account already exists with this email';
        }

        showAlert(message, 'error');
        return { success: false, error: message };
    }
}


// Sign out
async function signOut() {
    try {
        await auth.signOut();
        showAlert('Signed out successfully', 'success');
        navigateTo(ROUTES.HOME);
        return { success: true };
    } catch (error) {
        console.error('Sign out error:', error);
        showAlert('Failed to sign out', 'error');
        return { success: false, error: error.message };
    }
}

// Reset password
async function resetPassword(email) {
    try {
        await auth.sendPasswordResetEmail(email);
        showAlert('Password reset email sent!', 'success');
        return { success: true };
    } catch (error) {
        console.error('Password reset error:', error);
        let message = 'Failed to send reset email';

        if (error.code === 'auth/user-not-found') {
            message = 'No account found with this email';
        } else if (error.code === 'auth/invalid-email') {
            message = 'Invalid email address';
        }

        showAlert(message, 'error');
        return { success: false, error: message };
    }
}

// Update profile
async function updateProfile(updates) {
    if (!currentUser) {
        return { success: false, error: 'Not authenticated' };
    }

    try {
        await db.collection('users').doc(currentUser.id).update({
            ...updates,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        // Update local user object
        Object.assign(currentUser, updates);

        showAlert('Profile updated successfully', 'success');
        return { success: true };
    } catch (error) {
        console.error('Update profile error:', error);
        showAlert('Failed to update profile', 'error');
        return { success: false, error: error.message };
    }
}

// Require authentication
function requireAuth() {
    if (!currentUser) {
        showAlert('Please sign in to continue', 'warning');
        navigateTo(ROUTES.LOGIN);
        return false;
    }
    return true;
}

// Require admin
function requireAdmin() {
    if (!currentUser) {
        showAlert('Please sign in to continue', 'warning');
        navigateTo(ROUTES.LOGIN);
        return false;
    }

    if (!isAdmin()) {
        showAlert('Access denied. Admin only.', 'error');
        navigateTo(ROUTES.HOME);
        return false;
    }

    return true;
}

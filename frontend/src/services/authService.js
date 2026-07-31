// Mock authentication service for Frontend-only UI

const mockUsers = {
    'superadmin@gmail.com': {
        _id: 'usr_superadmin_01',
        id: 'usr_superadmin_01',
        name: 'Super Administrator',
        email: 'superadmin@gmail.com',
        role: 'SUPER_ADMIN',
        mobile: '+91 98765 43210',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    },
    'owner@gmail.com': {
        _id: 'usr_owner_01',
        id: 'usr_owner_01',
        name: 'Rajesh Sharma (Turf Owner)',
        email: 'owner@gmail.com',
        role: 'OWNER',
        mobile: '+91 98765 12345',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
    },
    'staff@gmail.com': {
        _id: 'usr_staff_01',
        id: 'usr_staff_01',
        name: 'Amit Kumar (Arena Staff)',
        email: 'staff@gmail.com',
        role: 'STAFF',
        mobile: '+91 98765 67890',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
    },
    'customer@gmail.com': {
        _id: 'usr_customer_01',
        id: 'usr_customer_01',
        name: 'Rohan Verma',
        email: 'customer@gmail.com',
        role: 'CUSTOMER',
        mobile: '+91 98765 99999',
        avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=200'
    }
};

/**
 * Log in a user with email and password (Mock UI version)
 */
export const loginUser = async (email, password) => {
    // Simulate slight async response
    await new Promise((resolve) => setTimeout(resolve, 200));

    const userKey = (email || '').toLowerCase().trim();
    let matchedUser = mockUsers[userKey];

    if (!matchedUser) {
        // Fallback default mock user for any entered email
        matchedUser = {
            _id: 'usr_mock_' + Date.now(),
            id: 'usr_mock_' + Date.now(),
            name: email.split('@')[0] || 'Demo User',
            email: email,
            role: 'CUSTOMER',
            mobile: '+91 98765 00000',
            avatar: ''
        };
    }

    return {
        success: true,
        token: 'mock-jwt-token-' + Date.now(),
        user: matchedUser,
        message: 'Login successful'
    };
};

/**
 * Fetch current user profile (Mock UI version)
 */
export const getProfile = async () => {
    await new Promise((resolve) => setTimeout(resolve, 100));
    const storedUser = localStorage.getItem('user');
    const user = storedUser ? JSON.parse(storedUser) : mockUsers['superadmin@gmail.com'];
    return {
        success: true,
        data: user
    };
};

/**
 * Update current user profile details (Mock UI version)
 */
export const updateProfile = async (profileData) => {
    await new Promise((resolve) => setTimeout(resolve, 150));
    const storedUser = localStorage.getItem('user');
    const currentUser = storedUser ? JSON.parse(storedUser) : mockUsers['superadmin@gmail.com'];
    const updatedUser = { ...currentUser, ...profileData };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    return {
        success: true,
        data: updatedUser,
        message: 'Profile updated successfully'
    };
};

/**
 * Change current user password (Mock UI version)
 */
export const changePassword = async () => {
    await new Promise((resolve) => setTimeout(resolve, 150));
    return {
        success: true,
        message: 'Password updated successfully'
    };
};


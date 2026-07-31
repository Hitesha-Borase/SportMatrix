// UI Mock Service for Branch Management (Frontend Only)

const mockBranches = [
    {
        _id: 'br_001',
        id: 'br_001',
        branchName: 'Green Arena Football Turf',
        branchCode: 'GA-MUM-01',
        description: 'Premium FIFA certified artificial turf with floodlights and locker rooms.',
        ownerId: 'own_001',
        subscriptionPlanId: 'plan_pro',
        country: 'India',
        state: 'Maharashtra',
        city: 'Mumbai',
        zipCode: '400053',
        fullAddress: 'Andheri West, Mumbai, Maharashtra 400053',
        email: 'andheri@greenarena.com',
        mobile: '+91 98200 11111',
        alternateMobile: '+91 98200 22222',
        gstNumber: '27AAAAA0000A1Z5',
        timezone: 'Asia/Kolkata',
        currency: 'INR',
        logo: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=300&q=80&fit=crop',
        status: 'ACTIVE',
        createdAt: '2025-01-15'
    },
    {
        _id: 'br_002',
        id: 'br_002',
        branchName: 'Champion Cricket Academy',
        branchCode: 'CCA-BLR-01',
        description: 'Multi-pitch cricket coaching and turf arena with bowling machines.',
        ownerId: 'own_002',
        subscriptionPlanId: 'plan_enterprise',
        country: 'India',
        state: 'Karnataka',
        city: 'Bangalore',
        zipCode: '560034',
        fullAddress: 'Koramangala 4th Block, Bangalore 560034',
        email: 'koramangala@championcricket.com',
        mobile: '+91 98800 33333',
        alternateMobile: '',
        gstNumber: '29BBBBB1111B1Z2',
        timezone: 'Asia/Kolkata',
        currency: 'INR',
        logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=300&q=80&fit=crop',
        status: 'ACTIVE',
        createdAt: '2025-02-01'
    },
    {
        _id: 'br_003',
        id: 'br_003',
        branchName: 'Royal Cricket Ground',
        branchCode: 'RCG-IND-01',
        description: 'Floodlit box cricket turf with night tournament facilities.',
        ownerId: 'own_003',
        subscriptionPlanId: 'plan_starter',
        country: 'India',
        state: 'Madhya Pradesh',
        city: 'Indore',
        zipCode: '452010',
        fullAddress: 'Vijay Nagar, Indore, Madhya Pradesh 452010',
        email: 'info@royalkingdom.com',
        mobile: '+91 99770 44444',
        alternateMobile: '',
        gstNumber: '23CCCCC2222C1Z9',
        timezone: 'Asia/Kolkata',
        currency: 'INR',
        logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=300&q=80&fit=crop',
        status: 'ACTIVE',
        createdAt: '2024-12-10'
    },
    {
        _id: 'br_004',
        id: 'br_004',
        branchName: 'ProPlay Arena Vashi',
        branchCode: 'PPA-NAV-01',
        description: 'Covered rooftop multi-sport turf complex.',
        ownerId: 'own_001',
        subscriptionPlanId: 'plan_pro',
        country: 'India',
        state: 'Maharashtra',
        city: 'Mumbai',
        zipCode: '400703',
        fullAddress: 'Sector 17, Vashi, Navi Mumbai 400703',
        email: 'vashi@proplay.com',
        mobile: '+91 98200 55555',
        alternateMobile: '',
        gstNumber: '27DDDDD3333D1Z4',
        timezone: 'Asia/Kolkata',
        currency: 'INR',
        logo: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=300&q=80&fit=crop',
        status: 'INACTIVE',
        createdAt: '2025-02-20'
    }
];

let branchesState = [...mockBranches];

export const createBranch = async (branchData) => {
    await new Promise(r => setTimeout(r, 150));
    const newBranch = {
        _id: 'br_' + Date.now(),
        id: 'br_' + Date.now(),
        branchCode: 'BR-' + Math.floor(1000 + Math.random() * 9000),
        status: 'ACTIVE',
        createdAt: new Date().toISOString().split('T')[0],
        ...branchData
    };
    branchesState.unshift(newBranch);
    return { success: true, data: newBranch, message: 'Branch created successfully' };
};

export const getBranches = async (filters = {}) => {
    await new Promise(r => setTimeout(r, 100));
    let filtered = [...branchesState];

    if (filters.status && filters.status !== 'ALL') {
        filtered = filtered.filter(b => b.status === filters.status);
    }
    if (filters.ownerId && filters.ownerId !== 'ALL') {
        filtered = filtered.filter(b => b.ownerId === filters.ownerId);
    }
    if (filters.subscriptionPlanId && filters.subscriptionPlanId !== 'ALL') {
        filtered = filtered.filter(b => b.subscriptionPlanId === filters.subscriptionPlanId);
    }
    if (filters.search) {
        const q = filters.search.toLowerCase();
        filtered = filtered.filter(b => 
            (b.branchName && b.branchName.toLowerCase().includes(q)) ||
            (b.city && b.city.toLowerCase().includes(q)) ||
            (b.branchCode && b.branchCode.toLowerCase().includes(q))
        );
    }

    const page = parseInt(filters.page || 1, 10);
    const limit = parseInt(filters.limit || 10, 10);
    const total = filtered.length;
    const startIndex = (page - 1) * limit;
    const paginated = filtered.slice(startIndex, startIndex + limit);

    return {
        success: true,
        data: {
            branches: paginated,
            pagination: {
                total,
                page,
                limit,
                pages: Math.ceil(total / limit) || 1
            }
        }
    };
};

export const getBranchById = async (id) => {
    await new Promise(r => setTimeout(r, 100));
    const branch = branchesState.find(b => b._id === id || b.id === id) || branchesState[0];
    return { success: true, data: branch };
};

export const updateBranch = async (id, branchData) => {
    await new Promise(r => setTimeout(r, 150));
    branchesState = branchesState.map(b => (b._id === id || b.id === id) ? { ...b, ...branchData } : b);
    const updated = branchesState.find(b => b._id === id || b.id === id);
    return { success: true, data: updated, message: 'Branch updated successfully' };
};

export const changeBranchStatus = async (id, status) => {
    await new Promise(r => setTimeout(r, 150));
    branchesState = branchesState.map(b => (b._id === id || b.id === id) ? { ...b, status } : b);
    return { success: true, message: `Branch status updated to ${status}` };
};

export const deleteBranch = async (id) => {
    await new Promise(r => setTimeout(r, 150));
    branchesState = branchesState.filter(b => b._id !== id && b.id !== id);
    return { success: true, message: 'Branch deleted successfully' };
};

export const getDashboardStats = async () => {
    await new Promise(r => setTimeout(r, 100));
    const totalBranches = branchesState.length;
    const activeBranches = branchesState.filter(b => b.status === 'ACTIVE').length;
    const inactiveBranches = branchesState.filter(b => b.status === 'INACTIVE').length;
    const suspendedBranches = branchesState.filter(b => b.status === 'SUSPENDED').length;

    return {
        success: true,
        data: {
            totalBranches,
            activeBranches,
            inactiveBranches,
            suspendedBranches
        }
    };
};


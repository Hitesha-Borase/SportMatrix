// UI Mock Service for Super Admin Dashboard (Frontend Only)

export const getOverview = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: {
            totalOwners: 48,
            activeOwners: 42,
            totalBranches: 126,
            activeBranches: 118,
            totalBookings: 18450,
            totalRevenue: 24500000,
            platformCommission: 1225000,
            activeUsers: 9540,
            growthRate: '+18.4%',
            uptime: '99.9%'
        }
    };
};

export const getRevenueGrowth = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: [
            { month: 'Jan', revenue: 1400000, bookings: 1100 },
            { month: 'Feb', revenue: 1650000, bookings: 1320 },
            { month: 'Mar', revenue: 1900000, bookings: 1450 },
            { month: 'Apr', revenue: 2100000, bookings: 1600 },
            { month: 'May', revenue: 2350000, bookings: 1800 },
            { month: 'Jun', revenue: 2800000, bookings: 2100 },
            { month: 'Jul', revenue: 3100000, bookings: 2400 }
        ]
    };
};

export const getCommissionGrowth = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: [
            { month: 'Jan', commission: 70000 },
            { month: 'Feb', commission: 82500 },
            { month: 'Mar', commission: 95000 },
            { month: 'Apr', commission: 105000 },
            { month: 'May', commission: 117500 },
            { month: 'Jun', commission: 140000 },
            { month: 'Jul', commission: 155000 }
        ]
    };
};

export const getTopBranches = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: [
            { _id: 'br_001', branchName: 'Green Arena Football Turf', city: 'Mumbai', bookingsCount: 1450, totalRevenue: 1740000, rating: 4.8 },
            { _id: 'br_002', branchName: 'Champion Cricket Academy', city: 'Bangalore', bookingsCount: 1280, totalRevenue: 1920000, rating: 4.9 },
            { _id: 'br_003', branchName: 'Royal Cricket Ground', city: 'Indore', bookingsCount: 950, totalRevenue: 570000, rating: 4.7 },
            { _id: 'br_004', branchName: 'Skyline Football Turf', city: 'Mumbai', bookingsCount: 880, totalRevenue: 1232000, rating: 4.6 }
        ]
    };
};

export const getRecentActivities = async () => {
    await new Promise(r => setTimeout(r, 100));
    const now = Date.now();
    return {
        success: true,
        data: [
            { id: 'act_01', activity: 'Owner Created', details: 'Rajesh Sharma registered Green Arena Sports', timestamp: new Date(now - 10 * 60000).toISOString() },
            { id: 'act_02', activity: 'Branch Created', details: 'ProPlay Arena added Vashi Branch', timestamp: new Date(now - 25 * 60000).toISOString() },
            { id: 'act_03', activity: 'Subscription Assigned', details: 'Champion Sports upgraded to Enterprise Plan', timestamp: new Date(now - 60 * 60000).toISOString() },
            { id: 'act_04', activity: 'Payment Received', details: 'Received ₹24,999 for Enterprise Plan', timestamp: new Date(now - 180 * 60000).toISOString() },
            { id: 'act_05', activity: 'Commission Generated', details: '₹1,250 commission logged from Green Arena', timestamp: new Date(now - 300 * 60000).toISOString() }
        ]
    };
};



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
            totalUsers: 9540,
            activeUsers: 9540,
            activeSubscriptions: 42,
            monthlyGrowth: 18.4,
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
            { Month: 'Jan', Revenue: 1400000, month: 'Jan', revenue: 1400000 },
            { Month: 'Feb', Revenue: 1650000, month: 'Feb', revenue: 1650000 },
            { Month: 'Mar', Revenue: 1900000, month: 'Mar', revenue: 1900000 },
            { Month: 'Apr', Revenue: 2100000, month: 'Apr', revenue: 2100000 },
            { Month: 'May', Revenue: 2350000, month: 'May', revenue: 2350000 },
            { Month: 'Jun', Revenue: 2800000, month: 'Jun', revenue: 2800000 },
            { Month: 'Jul', Revenue: 3100000, month: 'Jul', revenue: 3100000 }
        ]
    };
};

export const getCommissionGrowth = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: [
            { Month: 'Jan', 'Commission Amount': 70000, month: 'Jan', commission: 70000 },
            { Month: 'Feb', 'Commission Amount': 82500, month: 'Feb', commission: 82500 },
            { Month: 'Mar', 'Commission Amount': 95000, month: 'Mar', commission: 95000 },
            { Month: 'Apr', 'Commission Amount': 105000, month: 'Apr', commission: 105000 },
            { Month: 'May', 'Commission Amount': 117500, month: 'May', commission: 117500 },
            { Month: 'Jun', 'Commission Amount': 140000, month: 'Jun', commission: 140000 },
            { Month: 'Jul', 'Commission Amount': 155000, month: 'Jul', commission: 155000 }
        ]
    };
};

export const getTopBranches = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: [
            { _id: 'br_001', 'Branch Name': 'Green Arena Football Turf', City: 'Mumbai', Revenue: 1740000, Bookings: 1450, Status: 'ACTIVE', branchName: 'Green Arena Football Turf', city: 'Mumbai', bookingsCount: 1450, totalRevenue: 1740000, status: 'ACTIVE' },
            { _id: 'br_002', 'Branch Name': 'Champion Cricket Academy', City: 'Bangalore', Revenue: 1920000, Bookings: 1280, Status: 'ACTIVE', branchName: 'Champion Cricket Academy', city: 'Bangalore', bookingsCount: 1280, totalRevenue: 1920000, status: 'ACTIVE' },
            { _id: 'br_003', 'Branch Name': 'Royal Cricket Ground', City: 'Indore', Revenue: 570000, Bookings: 950, Status: 'ACTIVE', branchName: 'Royal Cricket Ground', city: 'Indore', bookingsCount: 950, totalRevenue: 570000, status: 'ACTIVE' },
            { _id: 'br_004', 'Branch Name': 'Skyline Football Turf', City: 'Mumbai', Revenue: 1232000, Bookings: 880, Status: 'ACTIVE', branchName: 'Skyline Football Turf', city: 'Mumbai', bookingsCount: 880, totalRevenue: 1232000, status: 'ACTIVE' }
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



// UI Mock Service for Global Analytics (Frontend Only)

export const getOverview = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: {
            totalRevenue: 24500000,
            revenueGrowth: 18.5,
            totalBookings: 18450,
            bookingGrowth: 12.3,
            totalUsers: 9540,
            userGrowth: 15.2,
            activeBranches: 118,
            branchGrowth: 8.4
        }
    };
};

export const getRevenueAnalytics = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: [
            { label: '2026-01', revenue: 1400000 },
            { label: '2026-02', revenue: 1650000 },
            { label: '2026-03', revenue: 1900000 },
            { label: '2026-04', revenue: 2100000 },
            { label: '2026-05', revenue: 2350000 },
            { label: '2026-06', revenue: 2800000 },
            { label: '2026-07', revenue: 3100000 }
        ]
    };
};

export const getBookingAnalytics = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: [
            { month: 'Jan', completed: 950, cancelled: 40 },
            { month: 'Feb', completed: 1120, cancelled: 50 },
            { month: 'Mar', completed: 1300, cancelled: 45 },
            { month: 'Apr', completed: 1480, cancelled: 60 },
            { month: 'May', completed: 1650, cancelled: 55 },
            { month: 'Jun', completed: 1920, cancelled: 70 },
            { month: 'Jul', completed: 2200, cancelled: 65 }
        ]
    };
};

export const getUserAnalytics = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: [
            { month: 'Jan', newUsers: 450, totalUsers: 5400 },
            { month: 'Feb', newUsers: 580, totalUsers: 5980 },
            { month: 'Mar', newUsers: 640, totalUsers: 6620 },
            { month: 'Apr', newUsers: 720, totalUsers: 7340 },
            { month: 'May', newUsers: 810, totalUsers: 8150 },
            { month: 'Jun', newUsers: 950, totalUsers: 9100 },
            { month: 'Jul', newUsers: 1040, totalUsers: 10140 }
        ]
    };
};

export const getBranchAnalytics = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: [
            { month: 'Jan', active: 90, pending: 5 },
            { month: 'Feb', active: 98, pending: 7 },
            { month: 'Mar', active: 104, pending: 4 },
            { month: 'Apr', active: 110, pending: 6 },
            { month: 'May', active: 114, pending: 3 },
            { month: 'Jun', active: 118, pending: 5 }
        ]
    };
};

export const getSportsAnalytics = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: [
            { name: 'Football', share: 45, bookings: 8302 },
            { name: 'Cricket', share: 35, bookings: 6457 },
            { name: 'Badminton', share: 12, bookings: 2214 },
            { name: 'Basketball', share: 8, bookings: 1476 }
        ]
    };
};

export const getSubscriptionAnalytics = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: [
            { planName: 'Starter', count: 18, revenue: 17982 },
            { planName: 'Professional', count: 24, revenue: 59976 },
            { planName: 'Enterprise', count: 6, revenue: 29994 }
        ]
    };
};

export const getTopOwners = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: [
            { id: 'own_001', ownerName: 'Rajesh Sharma', businessName: 'Green Arena Sports', revenue: 485000, branches: 3 },
            { id: 'own_003', ownerName: 'Suresh Patil', businessName: 'Royal Cricket Ground', revenue: 750000, branches: 4 },
            { id: 'own_002', ownerName: 'Vikramaditya Roy', businessName: 'Champion Sports Hub', revenue: 320000, branches: 2 }
        ]
    };
};

export const getTopBranches = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: [
            { id: 'br_001', branchName: 'Green Arena Football Turf', city: 'Mumbai', bookings: 1450, revenue: 1740000 },
            { id: 'br_002', branchName: 'Champion Cricket Academy', city: 'Bangalore', bookings: 1280, revenue: 1920000 },
            { id: 'br_003', branchName: 'Royal Cricket Ground', city: 'Indore', bookings: 950, revenue: 570000 }
        ]
    };
};

export const getTopSports = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: [
            { id: 'sp_01', name: 'Football', totalBookings: 8302, totalRevenue: 12453000 },
            { id: 'sp_02', name: 'Cricket', totalBookings: 6457, totalRevenue: 8394100 },
            { id: 'sp_03', name: 'Badminton', totalBookings: 2214, totalRevenue: 2214000 }
        ]
    };
};

export const downloadReport = async (reportType = 'general', format = 'pdf') => {
    await new Promise(r => setTimeout(r, 200));
    const content = `Mock Report: ${reportType.toUpperCase()}\nGenerated at: ${new Date().toLocaleString()}\nFormat: ${format}`;
    return new Blob([content], { type: format === 'pdf' ? 'application/pdf' : 'text/csv' });
};


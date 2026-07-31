// UI Mock Service for Payment Logs (Frontend Only)

const mockPaymentLogs = [
    {
        _id: 'pay_001',
        id: 'pay_001',
        paymentId: 'PAY-20260731-0001',
        bookingId: 'BK-99120',
        customerName: 'Rahul Verma',
        amount: 1200,
        currency: 'INR',
        paymentMethod: 'UPI',
        status: 'SUCCESS',
        type: 'BOOKING_PAYMENT',
        branchName: 'Green Arena Football Turf',
        createdAt: '2026-07-31T10:15:00Z'
    },
    {
        _id: 'pay_002',
        id: 'pay_002',
        paymentId: 'PAY-20260731-0002',
        bookingId: 'BK-99121',
        customerName: 'Aman Deep',
        amount: 1500,
        currency: 'INR',
        paymentMethod: 'CREDIT_CARD',
        status: 'SUCCESS',
        type: 'BOOKING_PAYMENT',
        branchName: 'Champion Cricket Academy',
        createdAt: '2026-07-31T09:30:00Z'
    },
    {
        _id: 'pay_003',
        id: 'pay_003',
        paymentId: 'PAY-20260731-0003',
        bookingId: 'BK-99122',
        customerName: 'Priya Sharma',
        amount: 2499,
        currency: 'INR',
        paymentMethod: 'NET_BANKING',
        status: 'SUCCESS',
        type: 'SUBSCRIPTION_FEE',
        branchName: 'Royal Cricket Ground',
        createdAt: '2026-07-30T16:20:00Z'
    },
    {
        _id: 'pay_004',
        id: 'pay_004',
        paymentId: 'PAY-20260731-0004',
        bookingId: 'BK-99123',
        customerName: 'Vikas Singh',
        amount: 800,
        currency: 'INR',
        paymentMethod: 'UPI',
        status: 'FAILED',
        type: 'BOOKING_PAYMENT',
        branchName: 'ProPlay Arena Vashi',
        createdAt: '2026-07-30T14:10:00Z'
    }
];

export const getPaymentStats = async () => {
    await new Promise(r => setTimeout(r, 100));
    return {
        success: true,
        data: {
            totalTransactions: 1420,
            totalVolume: 1845000,
            successfulPayments: 1390,
            failedPayments: 30,
            pendingRefunds: 5
        }
    };
};

export const getPaymentLogs = async (params = {}) => {
    await new Promise(r => setTimeout(r, 100));
    let filtered = [...mockPaymentLogs];

    if (params.search) {
        const q = params.search.toLowerCase();
        filtered = filtered.filter(p => 
            p.paymentId.toLowerCase().includes(q) ||
            p.customerName.toLowerCase().includes(q) ||
            p.branchName.toLowerCase().includes(q)
        );
    }
    if (params.status && params.status !== 'ALL') {
        filtered = filtered.filter(p => p.status === params.status);
    }

    const page = parseInt(params.page || 1, 10);
    const limit = parseInt(params.limit || 20, 10);
    const total = filtered.length;
    const startIndex = (page - 1) * limit;

    return {
        success: true,
        data: filtered.slice(startIndex, startIndex + limit),
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit) || 1
        }
    };
};

export const getPaymentLogById = async (id) => {
    await new Promise(r => setTimeout(r, 100));
    const log = mockPaymentLogs.find(p => p._id === id || p.id === id || p.paymentId === id) || mockPaymentLogs[0];
    return { success: true, data: log };
};


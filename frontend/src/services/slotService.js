// UI Mock Service for Slot Management (Frontend Only)

const generateInitialSlots = () => {
    const today = new Date().toISOString().split('T')[0];
    const times = [
        { start: '06:00', end: '07:00', price: 800, peak: false },
        { start: '07:00', end: '08:00', price: 800, peak: false },
        { start: '08:00', end: '09:00', price: 800, peak: false },
        { start: '17:00', end: '18:00', price: 1200, peak: true },
        { start: '18:00', end: '19:00', price: 1200, peak: true },
        { start: '19:00', end: '20:00', price: 1200, peak: true },
        { start: '20:00', end: '21:00', price: 1200, peak: true },
        { start: '21:00', end: '22:00', price: 1000, peak: false }
    ];

    return times.map((t, idx) => ({
        _id: `slot_mock_${idx + 1}`,
        id: `slot_mock_${idx + 1}`,
        branchId: 'br_001',
        sportId: 'sp_master_01',
        courtName: idx % 2 === 0 ? 'Court A' : 'Court B',
        date: today,
        startTime: t.start,
        endTime: t.end,
        regularPrice: t.price,
        price: t.price,
        peakPrice: t.peak ? 1500 : 1000,
        isPeakHour: t.peak,
        status: idx === 3 ? 'BOOKED' : idx === 5 ? 'BLOCKED' : 'AVAILABLE',
        notes: idx === 5 ? 'Maintenance work' : ''
    }));
};

let slotsState = generateInitialSlots();

export const createSlot = async (payload) => {
    await new Promise(r => setTimeout(r, 150));
    const newSlot = {
        _id: 'slot_' + Date.now(),
        id: 'slot_' + Date.now(),
        status: 'AVAILABLE',
        ...payload
    };
    slotsState.push(newSlot);
    return { success: true, data: newSlot, message: 'Slot created successfully' };
};

export const getSlots = async (params = {}) => {
    await new Promise(r => setTimeout(r, 100));
    let filtered = [...slotsState];

    if (params.branchId) {
        filtered = filtered.filter(s => s.branchId === params.branchId);
    }
    if (params.date) {
        filtered = filtered.filter(s => s.date === params.date);
    }
    if (params.sportId) {
        filtered = filtered.filter(s => s.sportId === params.sportId);
    }
    if (params.courtName) {
        filtered = filtered.filter(s => s.courtName === params.courtName);
    }

    return { success: true, data: filtered.length ? filtered : slotsState };
};

export const getSlotById = async (id) => {
    await new Promise(r => setTimeout(r, 100));
    const slot = slotsState.find(s => s._id === id || s.id === id) || slotsState[0];
    return { success: true, data: slot };
};

export const updateSlot = async (id, payload) => {
    await new Promise(r => setTimeout(r, 150));
    slotsState = slotsState.map(s => (s._id === id || s.id === id) ? { ...s, ...payload } : s);
    const updated = slotsState.find(s => s._id === id || s.id === id);
    return { success: true, data: updated, message: 'Slot updated successfully' };
};

export const updateSlotStatus = async (id, status, notes = '') => {
    await new Promise(r => setTimeout(r, 150));
    slotsState = slotsState.map(s => (s._id === id || s.id === id) ? { ...s, status, notes } : s);
    return { success: true, message: `Slot status updated to ${status}` };
};

export const deleteSlot = async (id) => {
    await new Promise(r => setTimeout(r, 150));
    slotsState = slotsState.filter(s => s._id !== id && s.id !== id);
    return { success: true, message: 'Slot deleted successfully' };
};


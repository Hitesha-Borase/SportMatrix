// UI Mock Service for Holiday Management (Frontend Only)

const mockHolidays = [
    {
        _id: 'hol_001',
        id: 'hol_001',
        branchId: 'br_001',
        title: 'Holi National Holiday',
        startDate: '2026-03-25',
        endDate: '2026-03-25',
        reason: 'Public Holiday',
        isFullDay: true
    },
    {
        _id: 'hol_002',
        id: 'hol_002',
        branchId: 'br_001',
        title: 'Turf Turf Maintenance',
        startDate: '2026-04-10',
        endDate: '2026-04-11',
        reason: 'Pitch Relaying',
        isFullDay: true
    }
];

let holidaysState = [...mockHolidays];

export const createHoliday = async (payload) => {
    await new Promise(r => setTimeout(r, 150));
    const newHoliday = {
        _id: 'hol_' + Date.now(),
        id: 'hol_' + Date.now(),
        ...payload
    };
    holidaysState.push(newHoliday);
    return { success: true, data: newHoliday, message: 'Holiday created successfully' };
};

export const getHolidays = async (params = {}) => {
    await new Promise(r => setTimeout(r, 100));
    const filtered = holidaysState.filter(h => !params.branchId || h.branchId === params.branchId);
    return { success: true, data: filtered };
};

export const deleteHoliday = async (id) => {
    await new Promise(r => setTimeout(r, 150));
    holidaysState = holidaysState.filter(h => h._id !== id && h.id !== id);
    return { success: true, message: 'Holiday deleted successfully' };
};


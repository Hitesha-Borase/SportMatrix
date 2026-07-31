// UI Mock Service for Sports Management (Frontend Only)

const mockMasterSports = [
    { _id: 'sp_master_01', id: 'sp_master_01', name: 'Football', icon: '⚽', category: 'Team Sport', defaultSlotDuration: 60 },
    { _id: 'sp_master_02', id: 'sp_master_02', name: 'Cricket', icon: '🏏', category: 'Team Sport', defaultSlotDuration: 60 },
    { _id: 'sp_master_03', id: 'sp_master_03', name: 'Badminton', icon: '🏸', category: 'Racquet', defaultSlotDuration: 60 },
    { _id: 'sp_master_04', id: 'sp_master_04', name: 'Basketball', icon: '🏀', category: 'Team Sport', defaultSlotDuration: 60 },
    { _id: 'sp_master_05', id: 'sp_master_05', name: 'Tennis', icon: '🎾', category: 'Racquet', defaultSlotDuration: 60 }
];

const mockBranchSports = [
    {
        _id: 'bs_001',
        id: 'bs_001',
        branchId: 'br_001',
        sportId: { _id: 'sp_master_01', id: 'sp_master_01', name: 'Football', icon: '⚽' },
        name: 'Football',
        icon: '⚽',
        price: 1200,
        regularPrice: 1200,
        peakPrice: 1600,
        courts: 2,
        totalCourts: 2,
        openingTime: '06:00',
        closingTime: '23:00',
        slotDuration: 60,
        status: 'ACTIVE'
    },
    {
        _id: 'bs_002',
        id: 'bs_002',
        branchId: 'br_001',
        sportId: { _id: 'sp_master_02', id: 'sp_master_02', name: 'Box Cricket', icon: '🏏' },
        name: 'Box Cricket',
        icon: '🏏',
        price: 1000,
        regularPrice: 1000,
        peakPrice: 1400,
        courts: 1,
        totalCourts: 1,
        openingTime: '07:00',
        closingTime: '22:00',
        slotDuration: 60,
        status: 'ACTIVE'
    },
    {
        _id: 'bs_003',
        id: 'bs_003',
        branchId: 'br_001',
        sportId: { _id: 'sp_master_03', id: 'sp_master_03', name: 'Badminton', icon: '🏸' },
        name: 'Badminton',
        icon: '🏸',
        price: 600,
        regularPrice: 600,
        peakPrice: 900,
        courts: 2,
        totalCourts: 2,
        openingTime: '06:00',
        closingTime: '22:00',
        slotDuration: 60,
        status: 'ACTIVE'
    },
    {
        _id: 'bs_004',
        id: 'bs_004',
        branchId: 'br_001',
        sportId: { _id: 'sp_master_04', id: 'sp_master_04', name: 'Basketball', icon: '🏀' },
        name: 'Basketball',
        icon: '🏀',
        price: 1000,
        regularPrice: 1000,
        peakPrice: 1400,
        courts: 1,
        totalCourts: 1,
        openingTime: '07:00',
        closingTime: '21:00',
        slotDuration: 60,
        status: 'ACTIVE'
    }
];

let sportsState = [...mockBranchSports];

export const getMasterSports = async () => {
    await new Promise(r => setTimeout(r, 100));
    return { success: true, data: mockMasterSports };
};

export const getBranchSports = async (branchId) => {
    await new Promise(r => setTimeout(r, 100));
    const filtered = sportsState.filter(s => !branchId || s.branchId === branchId);
    return { success: true, data: filtered.length ? filtered : sportsState };
};

export const getSportById = async (id) => {
    await new Promise(r => setTimeout(r, 100));
    const sport = sportsState.find(s => s._id === id || s.id === id) || sportsState[0];
    return { success: true, data: sport };
};

export const activateSport = async (payload) => {
    await new Promise(r => setTimeout(r, 150));
    const master = mockMasterSports.find(m => m._id === payload.sportId || m.id === payload.sportId);
    const newSport = {
        _id: 'bs_' + Date.now(),
        id: 'bs_' + Date.now(),
        sportId: master ? { _id: master._id, id: master.id, name: master.name, icon: master.icon } : { _id: payload.sportId || 'sp_master_01', name: 'New Sport', icon: '🎾' },
        name: master ? master.name : 'New Sport',
        icon: master ? master.icon : '🎾',
        price: payload.regularPrice || 1000,
        regularPrice: payload.regularPrice || 1000,
        peakPrice: payload.peakPrice || 1500,
        courts: payload.totalCourts || 1,
        totalCourts: payload.totalCourts || 1,
        openingTime: payload.openingTime || '06:00',
        closingTime: payload.closingTime || '22:00',
        slotDuration: payload.slotDuration || 60,
        status: 'ACTIVE',
        ...payload
    };
    sportsState.push(newSport);
    return { success: true, data: newSport, message: 'Sport activated successfully' };
};

export const updateSport = async (id, payload) => {
    await new Promise(r => setTimeout(r, 150));
    sportsState = sportsState.map(s => (s._id === id || s.id === id) ? { ...s, ...payload } : s);
    const updated = sportsState.find(s => s._id === id || s.id === id);
    return { success: true, data: updated, message: 'Sport updated successfully' };
};

export const changeSportStatus = async (id, status) => {
    await new Promise(r => setTimeout(r, 150));
    sportsState = sportsState.map(s => (s._id === id || s.id === id) ? { ...s, status } : s);
    return { success: true, message: `Status updated to ${status}` };
};

export const deleteSport = async (id) => {
    await new Promise(r => setTimeout(r, 150));
    sportsState = sportsState.filter(s => s._id !== id && s.id !== id);
    return { success: true, message: 'Sport removed successfully' };
};


// Frontend UI Mock API client (No backend or MongoDB connection)
const api = {
    get: async () => ({ data: { success: true, data: [] } }),
    post: async () => ({ data: { success: true, data: {} } }),
    put: async () => ({ data: { success: true, data: {} } }),
    patch: async () => ({ data: { success: true, data: {} } }),
    delete: async () => ({ data: { success: true } })
};

export default api;


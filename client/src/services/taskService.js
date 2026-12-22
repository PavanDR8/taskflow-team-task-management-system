import api from './api';

// Remove empty filter values so they are not sent as "?status=".
const clean = (params = {}) => Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v != null));

export const getTasks = async (params) => (await api.get('/tasks', { params: clean(params) })).data.data.tasks;
export const getTask = async (id) => (await api.get(`/tasks/${id}`)).data.data.task;
export const createTask = async (payload) => (await api.post('/tasks', payload)).data.data.task;
export const updateTask = async (id, payload) => (await api.put(`/tasks/${id}`, payload)).data.data.task;
export const updateTaskStatus = async (id, status) => (await api.patch(`/tasks/${id}/status`, { status })).data.data.task;
export const deleteTask = async (id) => (await api.delete(`/tasks/${id}`)).data;

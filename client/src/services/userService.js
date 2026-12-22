import api from './api';

export const getUsers = async (params) => (await api.get('/users', { params })).data.data.users;
export const getUser = async (id) => (await api.get(`/users/${id}`)).data.data.user;

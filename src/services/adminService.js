import { request } from './http';

export const listUsers = (page) => request(`/admin/users?page=${page}&limit=10`);

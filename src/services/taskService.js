import { request } from './http';

export const listTasks = (params = {}) => request(`/tasks?${new URLSearchParams(params)}`);
export const getTask = (id) => request(`/tasks/${id}`);
export const createTask = (body) => request('/tasks', { method: 'POST', body });
export const updateTask = (id, body) => request(`/tasks/${id}`, { method: 'PATCH', body });
export const deleteTask = (id) => request(`/tasks/${id}`, { method: 'DELETE' });
export const uploadAttachment = (id, file) => {
  const body = new FormData();
  body.append('file', file);
  return request(`/tasks/${id}/attachments`, { method: 'POST', body });
};
export const deleteAttachment = (id, fileId) => request(`/tasks/${id}/attachments/${fileId}`, { method: 'DELETE' });
export const attachmentUrl = (id, fileId) => `/api/v1/tasks/${id}/attachments/${fileId}`;
export const summarise = (id) => request(`/tasks/${id}/summary`, { method: 'POST' });
export const ask = (id, question) => request(`/tasks/${id}/ask`, { method: 'POST', body: { question } });
export const listActivity = () => request('/activity');

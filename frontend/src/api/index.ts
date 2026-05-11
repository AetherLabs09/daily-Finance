import axios from '../utils/axios'

export const authAPI = {
  login: (data: { email: string; password: string }) => axios.post('/auth/login', data),
  register: (data: { username: string; email: string; password: string }) => axios.post('/auth/register', data)
}

export const magazineAPI = {
  getList: (params: { page?: number; limit?: number }) => axios.get('/magazine', { params }),
  getDetail: (id: number) => axios.get(`/magazine/${id}`),
  getArticles: (id: number) => axios.get(`/magazine/${id}/articles`),
  search: (params: { keyword?: string; category?: string }) => axios.get('/magazine/search', { params })
}

export const newsAPI = {
  getList: (params: { page?: number; limit?: number; category?: string }) => axios.get('/news', { params }),
  getHot: (params: { limit?: number }) => axios.get('/news/hot', { params }),
  getDetail: (id: number) => axios.get(`/news/${id}`),
  search: (params: { keyword?: string; category?: string }) => axios.get('/news/search', { params })
}

export const topicAPI = {
  getList: () => axios.get('/topic'),
  getHot: (params: { limit?: number }) => axios.get('/topic/hot', { params }),
  getDetail: (id: number) => axios.get(`/topic/${id}`),
  getArticles: (id: number) => axios.get(`/topic/${id}/articles`)
}

export const favoriteAPI = {
  getList: (params: { userId: string; folder?: string }) => axios.get('/favorite', { params }),
  getFolders: (params: { userId: string }) => axios.get('/favorite/folders', { params }),
  add: (data: { userId: string; articleType: string; articleId: number; folderName?: string }) => axios.post('/favorite', data),
  delete: (data: { userId: string; articleType: string; articleId: number }) => axios.delete('/favorite', { data })
}

export const noteAPI = {
  getList: (params: { userId: string; articleType?: string; articleId?: number }) => axios.get('/favorite/notes', { params }),
  add: (data: { userId: string; articleType: string; articleId: number; content: string; highlightText?: string }) => axios.post('/favorite/notes', data),
  update: (id: number, data: { content: string; highlightText?: string }) => axios.put(`/favorite/notes/${id}`, data),
  delete: (id: number) => axios.delete(`/favorite/notes/${id}`)
}

export const cacheAPI = {
  getList: (params: { userId: string }) => axios.get('/cache', { params }),
  check: (params: { userId: string; articleType: string; articleId: number }) => axios.get('/cache/check', { params }),
  add: (data: { userId: string; articleType: string; articleId: number; content: string }) => axios.post('/cache', data),
  delete: (data: { userId: string; articleType: string; articleId: number }) => axios.delete('/cache', { data }),
  clearAll: (params: { userId: string }) => axios.delete('/cache/all', { params })
}

export const subscriptionAPI = {
  getActive: (params: { userId: string }) => axios.get('/subscription/active', { params }),
  getList: (params: { userId: string }) => axios.get('/subscription', { params }),
  create: (data: { userId: string; type: string; durationDays: number }) => axios.post('/subscription', data),
  extend: (data: { userId: string; days: number }) => axios.post('/subscription/extend', data),
  cancel: (id: number) => axios.post(`/subscription/cancel/${id}`),
  redeem: (data: { userId: string; code: string }) => axios.post('/subscription/redeem', data)
}
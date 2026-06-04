import apiClient from './axios'

export const getAllServices = () => {
  return apiClient.get('/services')
}

export const getServiceById = (id) => {
  return apiClient.get(`/services/${id}`)
}
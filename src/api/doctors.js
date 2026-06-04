import apiClient from './axios'

export const getAllDoctors = () => {
  return apiClient.get('/doctors')
}

export const getDoctorById = (id) => {
  return apiClient.get(`/doctors/${id}`)
}
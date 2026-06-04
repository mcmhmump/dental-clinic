// import axios from 'axios'

// const apiClient = axios.create({
//   baseURL: 'https://sites.creatrix-digital.ru/dental-clinic/api/v1',
//   headers: {
//     'Content-Type': 'application/json',
//   },
//   timeout: 10000,
// })

// export default apiClient
import axios from 'axios'

const apiClient = axios.create({
  baseURL: '/api/dental-clinic/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

export default apiClient
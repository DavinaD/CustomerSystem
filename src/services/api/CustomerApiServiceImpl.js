import axios from 'axios'
import { CustomerApiService } from './CustomerApiService'
import { apiConfig } from '@/config/api'

/**
 * 真实接口实现（对接 SpringBoot）
 *
 * 【后期手动修改项1】接口请求地址的配置化
 * 原因：原型中为模拟数据，未真正调用后端 SpringBoot 接口。
 * 后期需将模拟数据替换为 axios/fetch 请求，并将 baseURL 提取到环境变量配置。
 * 建议：修改 .env 中 VITE_API_BASE_URL，并将 VITE_USE_MOCK=false
 */
export class CustomerApiServiceImpl extends CustomerApiService {
  constructor() {
    super()
    this.apiBaseUrl = apiConfig.baseURL
    this.http = axios.create({
      baseURL: this.apiBaseUrl,
      timeout: apiConfig.timeout,
      headers: { 'Content-Type': 'application/json' },
    })

    this.http.interceptors.response.use(
      (res) => res.data,
      (error) => {
        const message =
          error.response?.data?.message ||
          error.message ||
          '接口请求失败，请稍后重试'
        const err = new Error(message)
        err.code = error.response?.data?.code || 'API_ERROR'
        err.status = error.response?.status
        throw err
      },
    )
  }

  async list(params) {
    return this.http.get('/customers', { params })
  }

  async getById(id) {
    return this.http.get(`/customers/${id}`)
  }

  async save(payload) {
    return this.http.post('/customers', payload)
  }

  async update(id, payload) {
    return this.http.put(`/customers/${id}`, payload)
  }

  async delete(id) {
    return this.http.delete(`/customers/${id}`)
  }
}

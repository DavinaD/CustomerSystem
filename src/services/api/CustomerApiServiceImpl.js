import { CustomerApiService } from './CustomerApiService'

/**
 * 真实接口实现（对接 SpringBoot）
 * 当前 GitHub Pages 静态原型临时禁用所有 axios 网络请求，页面统一使用 MockCustomerApiService。
 *
 * 【后期手动修改项1】接口请求地址的配置化
 * 原因：原型中为模拟数据，未真正调用后端 SpringBoot 接口。
 * 后期需将模拟数据替换为 axios/fetch 请求，并将 baseURL 提取到环境变量配置。
 * 建议：修改 .env 中 VITE_API_BASE_URL，并将 VITE_USE_MOCK=false
 */
export class CustomerApiServiceImpl extends CustomerApiService {
  constructor() {
    super()
    /*
     * 静态发布临时禁用：
     *
     * this.apiBaseUrl = apiConfig.baseURL
     * this.http = axios.create({
     *   baseURL: this.apiBaseUrl,
     *   timeout: apiConfig.timeout,
     *   headers: { 'Content-Type': 'application/json' },
     * })
     *
     * this.http.interceptors.response.use(
     *   (res) => res.data,
     *   (error) => {
     *     const message =
     *       error.response?.data?.message ||
     *       error.message ||
     *       '接口请求失败，请稍后重试'
     *     const err = new Error(message)
     *     err.code = error.response?.data?.code || 'API_ERROR'
     *     err.status = error.response?.status
     *     throw err
     *   },
     * )
     */
  }

  async list(_params) {
    throw new Error('静态原型已禁用真实客户列表接口，请使用模拟数据服务')
  }

  async getById(_id) {
    throw new Error('静态原型已禁用真实客户详情接口，请使用模拟数据服务')
  }

  async save(_payload) {
    throw new Error('静态原型已禁用真实新增接口，请使用模拟数据服务')
  }

  async update(_id, _payload) {
    throw new Error('静态原型已禁用真实更新接口，请使用模拟数据服务')
  }

  async delete(_id) {
    throw new Error('静态原型已禁用真实删除接口，请使用模拟数据服务')
  }
}

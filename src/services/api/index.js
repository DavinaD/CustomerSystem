import { MockCustomerApiService } from './MockCustomerApiService'

/**
 * 静态原型发布版本强制使用模拟数据。
 * 临时禁用真实 Java/SpringBoot 接口，确保 GitHub Pages 脱离后端服务也能完整渲染。
 */
export function createCustomerApiService() {
  return new MockCustomerApiService()
}

export const customerApi = createCustomerApiService()

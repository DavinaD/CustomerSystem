import { apiConfig } from '@/config/api'
import { MockCustomerApiService } from './MockCustomerApiService'
import { CustomerApiServiceImpl } from './CustomerApiServiceImpl'

/** 根据环境切换模拟 / 真实实现（依赖倒置） */
export function createCustomerApiService() {
  if (apiConfig.useMock) {
    return new MockCustomerApiService()
  }
  return new CustomerApiServiceImpl()
}

export const customerApi = createCustomerApiService()

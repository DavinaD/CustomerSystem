/**
 * 接口地址配置化
 * 后期手动修改项1：将模拟切换为真实 SpringBoot 接口时，
 * 修改 VITE_API_BASE_URL 与 VITE_USE_MOCK，并在 CustomerApiServiceImpl 中对接。
 */
export const apiConfig = {
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  useMock: String(import.meta.env.VITE_USE_MOCK ?? 'true') !== 'false',
  timeout: 15000,
}

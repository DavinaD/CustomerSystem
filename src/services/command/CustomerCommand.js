/** 命令模式：客户操作抽象命令 */
export class CustomerCommand {
  constructor(apiService, payload) {
    this.apiService = apiService
    this.payload = payload
  }

  async execute() {
    throw new Error('Not implemented')
  }
}

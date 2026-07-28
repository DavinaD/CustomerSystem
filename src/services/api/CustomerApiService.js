/**
 * CustomerApiService 抽象接口
 * 前端模拟实现与真实 Api 实现均实现该接口，方便对接后端时切换。
 */
export class CustomerApiService {
  async list(_params) {
    throw new Error('Not implemented')
  }

  async getById(_id) {
    throw new Error('Not implemented')
  }

  async save(_payload) {
    throw new Error('Not implemented')
  }

  async update(_id, _payload) {
    throw new Error('Not implemented')
  }

  async delete(_id) {
    throw new Error('Not implemented')
  }
}

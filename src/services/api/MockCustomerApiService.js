import { CustomerApiService } from './CustomerApiService'
import { cloneCustomers, createId } from '@/data/mockCustomers'

/**
 * 模拟接口实现：本地内存数据 + 可模拟后端异常
 */
export class MockCustomerApiService extends CustomerApiService {
  constructor() {
    super()
    this._db = cloneCustomers()
    /** 设为 true 时下一次写操作会抛出模拟接口错误 */
    this.simulateErrorOnce = false
  }

  _delay(ms = 280) {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  _maybeThrow(action) {
    if (this.simulateErrorOnce) {
      this.simulateErrorOnce = false
      const err = new Error(`模拟后端异常：${action} 失败，请稍后重试`)
      err.code = 'MOCK_API_ERROR'
      err.status = 500
      throw err
    }
  }

  async list(params = {}) {
    await this._delay()
    const { page = 1, pageSize = 10, sortProp, sortOrder } = params
    let rows = [...this._db]

    if (sortProp) {
      rows.sort((a, b) => {
        const av = a[sortProp] ?? ''
        const bv = b[sortProp] ?? ''
        if (av === bv) return 0
        const cmp = av > bv ? 1 : -1
        return sortOrder === 'descending' ? -cmp : cmp
      })
    }

    const total = rows.length
    const start = (page - 1) * pageSize
    return {
      list: rows.slice(start, start + pageSize),
      total,
      page,
      pageSize,
    }
  }

  async getById(id) {
    await this._delay(180)
    const item = this._db.find((c) => c.id === id)
    if (!item) {
      const err = new Error('客户不存在')
      err.code = 'NOT_FOUND'
      err.status = 404
      throw err
    }
    return JSON.parse(JSON.stringify(item))
  }

  async save(payload) {
    await this._delay()
    this._maybeThrow('新增客户')
    const now = new Date().toISOString().slice(0, 19)
    const customer = {
      ...payload,
      id: createId(),
      createdAt: now,
      updatedAt: now,
      logs: [
        {
          id: 1,
          action: '创建客户',
          operator: '当前用户',
          time: now,
          detail: '新建客户档案',
        },
      ],
    }
    this._db.unshift(customer)
    return JSON.parse(JSON.stringify(customer))
  }

  async update(id, payload) {
    await this._delay()
    this._maybeThrow('更新客户')
    const idx = this._db.findIndex((c) => c.id === id)
    if (idx < 0) {
      const err = new Error('客户不存在')
      err.code = 'NOT_FOUND'
      err.status = 404
      throw err
    }
    const now = new Date().toISOString().slice(0, 19)
    const prev = this._db[idx]
    const logs = [
      ...(prev.logs || []),
      {
        id: (prev.logs?.length || 0) + 1,
        action: '更新信息',
        operator: '当前用户',
        time: now,
        detail: '编辑客户资料',
      },
    ]
    this._db[idx] = { ...prev, ...payload, id, updatedAt: now, logs }
    return JSON.parse(JSON.stringify(this._db[idx]))
  }

  async delete(id) {
    await this._delay()
    this._maybeThrow('删除客户')
    const idx = this._db.findIndex((c) => c.id === id)
    if (idx < 0) {
      const err = new Error('客户不存在')
      err.code = 'NOT_FOUND'
      err.status = 404
      throw err
    }
    this._db.splice(idx, 1)
    return true
  }

  /** 供筛选层使用：返回全量副本 */
  getAll() {
    return JSON.parse(JSON.stringify(this._db))
  }
}

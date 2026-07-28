import { reactive, computed } from 'vue'
import { customerApi } from '@/services/api'
import { filterContext } from '@/services/filter/FilterContext'
import { customerSubject } from '@/store/observers/CustomerObserver'
import { AddCommand, EditCommand, DeleteCommand, commandInvoker } from '@/services/command/commands'
import { apiErrorHandler } from '@/services/error/handlers'

/**
 * 简易响应式 Store（可平滑迁移 Pinia）
 * View → Service/Handler → Repository 分层中的数据管理层
 */
function createCustomerStore() {
  const state = reactive({
    allCustomers: [],
    criteria: {
      keyword: '',
      industry: '',
      level: '',
      status: '',
      dateRange: null,
    },
    sortProp: '',
    sortOrder: '',
    page: 1,
    pageSize: 10,
    loading: false,
    stats: {
      total: 0,
      following: 0,
      deal: 0,
    },
  })

  const filteredList = computed(() =>
    filterContext.apply(state.allCustomers, state.criteria),
  )

  const isEmpty = computed(() => state.allCustomers.length === 0)

  const isEmptyAfterFilter = computed(
    () => state.allCustomers.length > 0 && filteredList.value.length === 0,
  )

  const pagedList = computed(() => {
    let rows = [...filteredList.value]
    if (state.sortProp) {
      rows.sort((a, b) => {
        const av = a[state.sortProp] ?? ''
        const bv = b[state.sortProp] ?? ''
        if (av === bv) return 0
        const cmp = av > bv ? 1 : -1
        return state.sortOrder === 'descending' ? -cmp : cmp
      })
    }
    const start = (state.page - 1) * state.pageSize
    return rows.slice(start, start + state.pageSize)
  })

  const total = computed(() => filteredList.value.length)

  function refreshStats(list = state.allCustomers) {
    state.stats.total = list.length
    state.stats.following = list.filter((c) => c.status === '跟进中').length
    state.stats.deal = list.filter((c) => c.status === '成交').length
  }

  async function loadCustomers() {
    state.loading = true
    try {
      if (typeof customerApi.getAll === 'function') {
        state.allCustomers = customerApi.getAll()
      } else {
        const res = await customerApi.list({ page: 1, pageSize: 9999 })
        state.allCustomers = res.list || res.records || []
      }
      refreshStats()
      customerSubject.notify('loaded', state.allCustomers)
    } catch (error) {
      await apiErrorHandler.handle(error)
    } finally {
      state.loading = false
    }
  }

  function setCriteria(partial) {
    Object.assign(state.criteria, partial)
    state.page = 1
    customerSubject.notify('filterChanged', state.criteria)
  }

  function resetCriteria() {
    state.criteria.keyword = ''
    state.criteria.industry = ''
    state.criteria.level = ''
    state.criteria.status = ''
    state.criteria.dateRange = null
    state.page = 1
  }

  function setSort({ prop, order }) {
    state.sortProp = order ? prop : ''
    state.sortOrder = order || ''
  }

  function setPage(page) {
    state.page = page
  }

  function setPageSize(size) {
    state.pageSize = size
    state.page = 1
  }

  async function addCustomer(form) {
    const cmd = new AddCommand(customerApi, { ...form })
    const result = await commandInvoker.invoke(cmd)
    await loadCustomers()
    customerSubject.notify('added', result)
    return result
  }

  async function editCustomer(form) {
    const cmd = new EditCommand(customerApi, { ...form })
    const result = await commandInvoker.invoke(cmd)
    await loadCustomers()
    customerSubject.notify('updated', result)
    return result
  }

  async function removeCustomer(customer) {
    const cmd = new DeleteCommand(customerApi, { id: customer.id })
    await commandInvoker.invoke(cmd)
    await loadCustomers()
    customerSubject.notify('deleted', customer)
  }

  async function getCustomerById(id) {
    return customerApi.getById(id)
  }

  /** 演示：下一次写操作触发模拟接口错误 */
  function enableSimulateErrorOnce() {
    if ('simulateErrorOnce' in customerApi) {
      customerApi.simulateErrorOnce = true
    }
  }

  return {
    state,
    filteredList,
    pagedList,
    total,
    isEmpty,
    isEmptyAfterFilter,
    loadCustomers,
    setCriteria,
    resetCriteria,
    setSort,
    setPage,
    setPageSize,
    addCustomer,
    editCustomer,
    removeCustomer,
    getCustomerById,
    enableSimulateErrorOnce,
    refreshStats,
  }
}

export const customerStore = createCustomerStore()

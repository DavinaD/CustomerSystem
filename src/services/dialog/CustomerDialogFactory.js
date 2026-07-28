/**
 * 工厂模式：统一管理弹窗配置生成
 * 类型：new / edit / delete / error
 */
export class CustomerDialogFactory {
  static create(type, options = {}) {
    switch (type) {
      case 'new':
        return {
          type: 'new',
          title: '新增客户',
          width: '560px',
          confirmText: '提交',
          form: emptyForm(),
          ...options,
        }
      case 'edit':
        return {
          type: 'edit',
          title: '编辑客户',
          width: '560px',
          confirmText: '保存',
          form: { ...emptyForm(), ...options.customer },
          ...options,
        }
      case 'delete':
        return {
          type: 'delete',
          title: '删除确认',
          message: `确定删除客户「${options.customer?.name || ''}」吗？删除后不可恢复。`,
          confirmText: '确认删除',
          confirmType: 'danger',
          customer: options.customer,
          ...options,
        }
      case 'error':
        return {
          type: 'error',
          title: '操作失败',
          message: options.message || '系统异常，请稍后重试',
          confirmText: '我知道了',
          ...options,
        }
      default:
        throw new Error(`Unknown dialog type: ${type}`)
    }
  }
}

export function emptyForm() {
  return {
    id: undefined,
    name: '',
    contact: '',
    phone: '',
    email: '',
    industry: '',
    level: '普通',
    status: '潜在',
    address: '',
    remark: '',
  }
}

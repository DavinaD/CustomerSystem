import { ElMessageBox, ElMessage } from 'element-plus'
import { ErrorHandler } from './ErrorHandler'
import { CustomerDialogFactory } from '@/services/dialog/CustomerDialogFactory'

/**
 * 接口报错：统一错误消息弹窗
 */
export class ApiErrorHandler extends ErrorHandler {
  async handle(error, context = {}) {
    const config = CustomerDialogFactory.create('error', {
      message: error?.message || '接口请求失败',
      title: context.title || '接口异常',
    })
    try {
      await ElMessageBox.alert(config.message, config.title, {
        type: 'error',
        confirmButtonText: config.confirmText,
        closeOnClickModal: false,
      })
    } catch {
      /* dismissed */
    }
    return config
  }
}

/**
 * 校验错误：表单项下方提示（配合 Element Plus）
 */
export class ValidationErrorHandler extends ErrorHandler {
  handle(error, context = {}) {
    const message = error?.message || '表单校验未通过'
    if (context.silent) return message
    ElMessage.warning(message)
    return message
  }
}

export const apiErrorHandler = new ApiErrorHandler()
export const validationErrorHandler = new ValidationErrorHandler()

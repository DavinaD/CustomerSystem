import { ValidationStrategy } from './ValidationStrategy'

export class RequiredValidator extends ValidationStrategy {
  constructor(label = '该字段') {
    super()
    this.label = label
  }

  validate(value) {
    const empty =
      value === undefined ||
      value === null ||
      (typeof value === 'string' && !value.trim())
    if (empty) {
      return { valid: false, message: `${this.label}不能为空` }
    }
    return { valid: true }
  }
}

export class PhoneValidator extends ValidationStrategy {
  validate(value) {
    if (!value) return { valid: true }
    const ok = /^1[3-9]\d{9}$/.test(String(value).trim())
    return ok
      ? { valid: true }
      : { valid: false, message: '请输入正确的11位手机号码' }
  }
}

export class EmailValidator extends ValidationStrategy {
  validate(value) {
    if (!value) return { valid: true }
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim())
    return ok
      ? { valid: true }
      : { valid: false, message: '请输入正确的邮箱格式' }
  }
}

export class MaxLengthValidator extends ValidationStrategy {
  constructor(max, label = '该字段') {
    super()
    this.max = max
    this.label = label
  }

  validate(value) {
    if (!value) return { valid: true }
    if (String(value).length > this.max) {
      return { valid: false, message: `${this.label}不能超过${this.max}个字符` }
    }
    return { valid: true }
  }
}

/**
 * 组合多个校验策略
 */
export class CompositeValidator extends ValidationStrategy {
  constructor(validators = []) {
    super()
    this.validators = validators
  }

  validate(value, form) {
    for (const v of this.validators) {
      const result = v.validate(value, form)
      if (!result.valid) return result
    }
    return { valid: true }
  }
}

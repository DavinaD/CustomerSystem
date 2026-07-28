import {
  RequiredValidator,
  PhoneValidator,
  EmailValidator,
  MaxLengthValidator,
  CompositeValidator,
} from '@/services/validation/validators'

/**
 * 客户表单字段校验策略集合
 *
 * 【后期手动修改项2】字段校验规则与后端保持一致
 * 原因：原型中的校验规则（如手机格式、邮箱格式）为前端通用规则，
 * 后期需与后端 SpringBoot 定义的校验注解（如 @Pattern、@Email）精确匹配，
 * 避免前后端校验不一致。
 * 建议位置：本文件为每个字段建立与后端对应的校验策略实例。
 */
export const customerFieldValidators = {
  name: new CompositeValidator([
    new RequiredValidator('客户名称'),
    new MaxLengthValidator(50, '客户名称'),
  ]),
  contact: new CompositeValidator([
    new RequiredValidator('联系人'),
    new MaxLengthValidator(20, '联系人'),
  ]),
  phone: new CompositeValidator([
    new RequiredValidator('联系电话'),
    new PhoneValidator(),
  ]),
  email: new CompositeValidator([new EmailValidator()]),
  industry: new RequiredValidator('所属行业'),
  level: new RequiredValidator('客户等级'),
  status: new RequiredValidator('客户状态'),
  address: new MaxLengthValidator(200, '地址'),
  remark: new MaxLengthValidator(500, '备注'),
}

/**
 * 校验整个表单，返回 Element Plus 兼容的 rules 或错误映射
 */
export function validateCustomerForm(form) {
  const errors = {}
  let valid = true
  for (const [field, validator] of Object.entries(customerFieldValidators)) {
    const result = validator.validate(form[field], form)
    if (!result.valid) {
      valid = false
      errors[field] = result.message
    }
  }
  return { valid, errors }
}

/** 生成 Element Plus form rules（实时/提交校验） */
export function buildElementRules() {
  const rules = {}
  for (const [field, validator] of Object.entries(customerFieldValidators)) {
    rules[field] = [
      {
        validator: (_rule, value, callback) => {
          const result = validator.validate(value)
          if (!result.valid) callback(new Error(result.message))
          else callback()
        },
        trigger: ['blur', 'change'],
      },
    ]
  }
  return rules
}

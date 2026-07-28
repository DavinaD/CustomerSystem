/** 策略模式：校验规则抽象 */
export class ValidationStrategy {
  /**
   * @returns {{ valid: boolean, message?: string }}
   */
  validate(_value, _form) {
    return { valid: true }
  }
}

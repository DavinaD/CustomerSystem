/**
 * 观察者模式（轻度）：数据变更后通知订阅者刷新列表 / 统计
 */
export class CustomerSubject {
  constructor() {
    this.observers = new Set()
  }

  subscribe(observer) {
    this.observers.add(observer)
    return () => this.observers.delete(observer)
  }

  notify(event, payload) {
    this.observers.forEach((observer) => {
      try {
        observer.update?.(event, payload)
      } catch (e) {
        console.error(e)
      }
    })
  }
}

export const customerSubject = new CustomerSubject()

import router from '@/router'

/**
 * NavigationService：解耦菜单项与页面跳转
 */
export class NavigationService {
  navigateTo(path) {
    if (router.currentRoute.value.path !== path) {
      return router.push(path)
    }
  }

  navigateByMenu(menuItem) {
    if (!menuItem?.path) return
    return this.navigateTo(menuItem.path)
  }

  openCustomerDetail(id) {
    return router.push({ name: 'CustomerDetail', params: { id } })
  }

  backToList() {
    return router.push({ name: 'CustomerList' })
  }
}

export const navigationService = new NavigationService()

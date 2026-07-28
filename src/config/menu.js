/**
 * 菜单配置数组驱动导航，点击事件委托至 NavigationService
 */
export const menuItems = [
  {
    key: 'dashboard',
    label: '工作台',
    icon: 'Odometer',
    path: '/dashboard',
  },
  {
    key: 'customers',
    label: '客户管理',
    icon: 'User',
    path: '/customers',
  },
]

export const industryOptions = [
  { label: '互联网', value: '互联网' },
  { label: '金融', value: '金融' },
  { label: '制造业', value: '制造业' },
  { label: '教育', value: '教育' },
  { label: '医疗', value: '医疗' },
  { label: '零售', value: '零售' },
  { label: '其他', value: '其他' },
]

export const levelOptions = [
  { label: '普通', value: '普通' },
  { label: '重要', value: '重要' },
  { label: '战略', value: '战略' },
]

export const statusOptions = [
  { label: '潜在', value: '潜在' },
  { label: '跟进中', value: '跟进中' },
  { label: '成交', value: '成交' },
  { label: '流失', value: '流失' },
]

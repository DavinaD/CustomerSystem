# 客户管理系统后台前端交互原型

Vue 3 + Element Plus · B 端标准布局 · 商务蓝白风格

## 快速启动

```bash
npm install
npm run dev
```

浏览器访问控制台输出的本地地址（默认 `http://localhost:5173`）。

## 页面结构

| 路由 | 说明 |
|------|------|
| `/dashboard` | 工作台，展示客户统计摘要 |
| `/customers` | 客户列表：搜索筛选、排序分页、增删改查弹窗/抽屉 |
| `/customers/:id` | 客户详情页：完整信息 + 操作日志 |

## 分层与设计模式

```
View (Vue组件)  ←→  Service/Handler (业务逻辑)  ←→  Repository (数据/接口)
```

- **策略模式**：`services/filter/*`、`validators/CustomerValidator.js`
- **命令模式**：`services/command/*`（Add / Edit / Delete）
- **工厂模式**：`services/dialog/CustomerDialogFactory.js`
- **观察者模式**：`store/observers/CustomerObserver.js`
- **依赖倒置**：`CustomerApiService` 抽象 + Mock / Impl 切换

## 后期手动修改项

### 修改项1：接口请求地址的配置化

- **原因**：原型中为模拟数据，未真正调用后端 SpringBoot 接口。后期需在 `CustomerApiService` 的实现中，将模拟数据替换为 axios/fetch 请求，并将 baseURL 提取到环境变量配置。
- **建议位置**：`src/services/api/CustomerApiServiceImpl.js`，以及 `.env` 中的 `VITE_API_BASE_URL`；将 `VITE_USE_MOCK=false`。

### 修改项2：字段校验规则与后端保持一致

- **原因**：原型中的校验规则（如手机格式、邮箱格式）为前端通用规则，后期需与后端 SpringBoot 定义的校验注解（如 `@Pattern`、`@Email`）精确匹配，避免前后端校验不一致。
- **建议位置**：`src/validators/CustomerValidator.js`，为每个字段建立与后端对应的校验策略实例。

## 功能自检清单

1. 客户表格排序、分页
2. 顶部搜索 + 行业/等级/状态/日期筛选
3. 新增弹窗 + 前端校验 + 可模拟接口错误
4. 编辑弹窗回填与保存
5. 详情抽屉 / 详情页 + 操作日志
6. 删除二次确认
7. 空数据 / 筛选无结果 EmptyState
8. 表单字段校验提示
9. 接口报错统一弹窗（列表页「模拟接口报错」按钮）

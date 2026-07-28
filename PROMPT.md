# 本次完整提示词（原文归档）

项目目标：
构建一套客户管理系统后台前端交互原型，整体采用B端标准布局：左侧固定导航栏，右侧主内容区。界面风格简约商务，以商务蓝+白色为主，字体清晰层级分明，适配桌面端操作。

核心功能清单：
1、客户数据列表 – 表格展示客户信息，支持排序、分页。
2、顶部全局搜索 + 多条件筛选栏 – 支持按名称/电话搜索，按行业、等级、状态、日期范围筛选。
3、新增客户弹窗 – 表单包含必要字段，提交时含前端校验及模拟接口错误提示。
4、编辑客户弹窗 – 回填当前数据，支持修改并保存，逻辑同新增。
5、单独客户详情页/抽屉 – 展示客户完整信息及操作日志。
6、删除二次确认弹窗 – 点击删除后弹出确认框，确认后执行移除。
7、空数据状态页面 – 无数据或筛选无结果时展示引导提示。
8、表单填写错误校验提示 – 字段规则校验（必填、格式等），实时或提交时触发。
9、接口报错弹窗提示 – 模拟后端异常时弹出统一错误消息。

技术约束
前端技术栈：Vue 3 + Element Plus，组件风格与Element Plus高度贴合。
后端接口：采用Java + SpringBoot，原型需预留接口对接点。
所有按钮、弹窗、筛选、增删改查均可完成基础交互跳转。

面向对象设计与解耦方案
核心设计思想
单一职责原则：每个类/模块只处理一种关注点（展示、逻辑、数据操作）。
开闭原则：通过抽象接口扩展筛选、校验等行为，不修改已有代码。
依赖倒置：前端层依赖接口抽象，不直接依赖具体实现（如接口调用）。
使用设计模式：策略模式、命令模式、工厂模式、观察者模式（轻度），保持结构清晰但不增加不必要复杂度。

系统分层（抽象）
View (Vue组件)  ←→  Service/Handler (业务逻辑)  ←→  Repository (数据/接口)

使用到的设计模式及解耦点
模式	应用场景	作用
策略模式	筛选条件处理、表单校验规则、错误处理提示	将变化的筛选逻辑、校验规则封装为可替换的策略族，方便扩展新条件
命令模式	增/删/改/查操作	将操作请求封装为命令对象，支持撤销、日志记录，与调用者解耦
工厂模式	弹窗创建（新增/编辑/删除/错误提示）	统一管理弹窗配置生成，避免组件内散落创建逻辑
观察者模式	数据变更后刷新列表、统计卡片联动更新	客户数据变化时自动通知相关视图，避免手动耦合

功能模块与类/组件设计概览
模块1：客户列表与搜索筛选
CustomerListPage （视图）依赖 SearchFilterBar 组件。
FilterStrategy 接口：定义 apply(data, criteria)，具体实现有 KeywordFilter、IndustryFilter、StatusFilter 等。
FilterContext 持有多个策略并依次调用，返回过滤结果。
筛选条件变化通过事件触发，CustomerStore（或数据管理层）更新展示列表。

模块2：客户增删改查弹窗
CustomerDialogFactory：根据类型（new / edit / delete / error）创建弹窗配置与参数。
CustomerCommand 抽象类，子类 AddCommand、EditCommand、DeleteCommand。每个命令持有必要数据，并调用 CustomerApiService 的抽象接口。
CustomerApiService 接口定义 save、update、delete 等方法，前端模拟实现与真实Api实现均实现该接口，方便对接后端时切换。
表单校验采用 ValidationStrategy，具体如 RequiredValidator、PhoneValidator 等，可组合使用。

模块3：客户详情页/抽屉
CustomerDetailDrawer 视图，通过 CustomerStore 获取详情数据。
详情展示无复杂逻辑，遵循“视图仅渲染，数据来源于上层”。

模块4：错误处理与空状态
ErrorHandler 接口，实现 ApiErrorHandler（显示接口报错弹窗），ValidationErrorHandler（表单项下方提示）。
EmptyState 视图组件，接收 isEmpty 和 isEmptyAfterFilter 属性，展示不同文案与操作引导。

模块5：左侧导航与路由
使用菜单配置数组驱动，点击事件委托至 NavigationService，解耦菜单项与页面跳转。
不过度设计的边界
不引入完整状态管理库（如Vuex/Pinia）模拟时仅用简单的响应式Store，真实项目可平滑迁移。
命令模式仅封装操作，不强制实现undo/redo，避免过度抽象。
工厂模式仅用于弹窗创建，不泛化到所有组件。

## 后期手动修改项及原因（已标注）

### 修改项1：接口请求地址的配置化
- 原因：原型中为模拟数据，未真正调用后端SpringBoot接口。后期需在 CustomerApiService 的实现中，将模拟数据替换为 axios/fetch 请求，并将 baseURL 提取到环境变量配置。
- 建议位置：services/api/CustomerApiServiceImpl.js（或对应TS文件），增加 apiBaseUrl 配置。
- 本项目落地文件：`src/services/api/CustomerApiServiceImpl.js`、`.env`（`VITE_API_BASE_URL` / `VITE_USE_MOCK`）

### 修改项2：字段校验规则与后端保持一致
- 原因：原型中的校验规则（如手机格式、邮箱格式）为前端通用规则，后期需与后端SpringBoot定义的校验注解（如 @Pattern、@Email）精确匹配，避免前后端校验不一致。
- 建议位置：validators/CustomerValidator.js，为每个字段建立与后端对应的校验策略实例。
- 本项目落地文件：`src/validators/CustomerValidator.js`

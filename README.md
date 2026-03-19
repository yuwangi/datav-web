# 智慧大屏项目框架（Vue3 + TypeScript + Vite + ECharts + DataV）

一个开箱即用的智慧大屏类项目基础框架，集成 Vue3 + TypeScript + Vite、ECharts 图表与 DataV 大屏组件，包含示例布局与图表卡片，适合快速搭建数据可视化看板与展示大屏。

## 技术栈
- Vue 3 + TypeScript
- Vite 5 构建
- ECharts 5（按需使用 via vue-echarts）
- DataV Vue3 组件库（@kjgl77/datav-vue3）

## 快速开始
1. 环境准备：Node.js >= 18（推荐 18/20）
2. 安装依赖：
   - npm: `npm install`
   - yarn: `yarn`
   - pnpm: `pnpm install`
3. 启动开发：`npm run dev`
4. 类型检查：`npm run type-check`
5. 生产构建：`npm run build`，本地预览：`npm run preview`

## 目录结构
```
.
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── src
│   ├── App.vue
│   ├── env.d.ts
│   ├── main.ts
│   ├── styles.css
│   ├── components
│   │   └── EChartCard.vue
│   └── views
│       └── Dashboard.vue
└── public
```

## 开发说明
- 全局注册 DataV：`main.ts` 中 `app.use(DataV)`。
- 注册图表组件：`main.ts` 中 `app.component('v-chart', VueECharts)`。
- 示例页面：`src/views/Dashboard.vue` 布局含左/中/右三栏与页眉页脚。
- 图表卡片：`src/components/EChartCard.vue` 接收 `items` 数据并渲染柱状图。
- 样式：`src/styles.css` 定义基础色、网格布局与面板样式。

## ECharts 用法
- 在 `src/plugins/echarts.ts` 注册所需组件（Bar、Grid、Tooltip、Renderer）。
- 页面中通过 `<v-chart :option="option" autoresize />` 使用。
- 参见 `EChartCard.vue`，通过 `watchEffect` 响应式更新 `option` 数据。
- 如需更多图表类型，按需在插件中追加注册或拆分组件。

## DataV 用法
- 通过 `app.use(DataV)` 全量注册。
- 示例使用：`dv-border-box-*`、`dv-decoration-*`、`dv-digital-flop` 等装饰元素。

## 自定义与扩展
- 配色：修改 `src/styles.css` 的 CSS 变量。
- 布局：调整 `container` 的 CSS grid 行列比例与间距。
- 组件：在 `src/components/` 新增业务卡片组件并在 `Dashboard.vue` 组合使用。

## 部署建议
- 使用 `npm run build` 产出静态资源后，部署到任意静态服务器（Nginx、Vercel、Netlify 等）。
- 如需设置子路径，调整 `vite.config.ts` 中的 `base` 选项。

## 常见问题
- 首次运行样式空白：确认依赖安装完成且浏览器未拦截本地字体。
- 图表尺寸不自适应：确保使用 `autoresize` 且容器有明确宽高。
- DataV 组件未渲染：确认 `app.use(DataV)` 已调用。

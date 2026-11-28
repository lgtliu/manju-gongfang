# 漫剧工坊

AI 漫剧创作抖音小程序：从故事设定到剧本、分镜与成片预览的一站式创作工具。

基于 **Taro 4 + React 18 + TypeScript + Sass** 构建，可编译为抖音小程序，同时支持 H5 预览调试。

## 功能

- **题材模板**：悬疑推理、都市异能、古风仙侠、甜宠恋爱、科幻未来，一键带入设定
- **四步创作向导**
  1. 设定：题材、画风、主角名、集数
  2. 剧本：角色小传 + 分集大纲
  3. 分镜：景别、运镜、台词、时长
  4. 成片：封面海报、数据统计、播放预览
- **播放页**：播放进度模拟、分集切换、当前分镜高亮
- **作品库**：作品统计、继续创作、删除
- **本地持久化**：作品数据存入 `Storage`，无需后端即可跑通全流程

> 当前剧本与分镜由本地模板生成（`src/services/generator.ts`），仅用于流程演示。接入真实 AI 服务时替换该文件的生成逻辑即可。

## 技术栈

| 能力 | 方案 |
| --- | --- |
| 跨端框架 | Taro 4.1.9 |
| 视图层 | React 18 |
| 语言 | TypeScript 5 |
| 样式 | Sass（`designWidth: 750`） |
| 构建 | Webpack 5 |
| 规范 | ESLint + Stylelint + Commitlint + Husky |

## 目录结构

```text
manju-gongfang
├── config/                 # Taro 构建配置（dev / prod）
├── src/
│   ├── app.config.ts       # 页面注册与全局窗口配置
│   ├── app.ts / app.scss   # 应用入口与全局样式
│   ├── components/         # BottomNav 底部导航、WorkCard 作品卡片
│   ├── data/templates.ts   # 题材模板数据
│   ├── pages/
│   │   ├── index/          # 首页
│   │   ├── create/         # 创作向导（设定/剧本/分镜/成片）
│   │   ├── player/         # 播放页
│   │   ├── works/          # 作品库
│   │   └── mine/           # 我的
│   ├── services/
│   │   ├── generator.ts    # 剧本/分镜生成（可替换为后端 AI 接口）
│   │   └── storage.ts      # 作品本地存储
│   └── types/index.ts      # 领域类型定义
├── project.config.json     # 抖音开发者工具项目配置
└── types/global.d.ts
```

## 快速开始

```bash
# 安装依赖
npm install

# H5 预览（默认 http://localhost:10086）
npm run dev:h5

# 抖音小程序开发构建（输出到 dist/，监听变更）
npm run dev:tt

# 抖音小程序生产构建
npm run build:tt
```

## 在抖音开发者工具中运行

1. 先把 `project.config.json` 中的 `appid` 换成你自己的抖音小程序 AppID（当前为占位值 `touristappid`）。
2. 执行 `npm run dev:tt` 或 `npm run build:tt`。
3. 打开抖音开发者工具 → 导入项目，目录选择：
   - 仓库根目录（推荐，`miniprogramRoot` 已指向 `./dist`），或
   - 直接选择 `dist` 目录。
4. 导入后点击「编译」即可在模拟器中预览。

> 修改代码后需等待 Taro 重新构建，再在开发者工具中点击「编译」；若遇到构建缓存或权限异常，可在工具栏「清除缓存」后重试。

## 说明

- 生成内容均为本地模板模拟，不涉及真实 AI 调用与网络请求。
- 作品数据保存在本机 Storage，清除小程序缓存后会丢失。
- 如需接入后端，请将 `src/services/generator.ts` 中的同步生成函数改为调用你的 API，并保持返回结构符合 `src/types/index.ts`。

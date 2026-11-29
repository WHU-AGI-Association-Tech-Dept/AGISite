# 网站设计框架

这是一个可独立运行的 Astro 静态网站框架，保留深蓝主题、全屏封面、图文栏目、归档详情、作品筛选、团队卡片、联系页和响应式导航。滚动动效支持减少动态效果的系统设置。

页面中的名称、作者、日期、地点和正文均为示例数据。图片及标识使用本地 SVG 占位图，附件下载入口保留为空状态。

## 运行

需要 Node.js 22.12+ 和 pnpm。在本目录执行：

```sh
pnpm install --frozen-lockfile
pnpm dev
```

开发地址以终端输出为准。构建、预览与测试：

```sh
pnpm build
pnpm preview
pnpm test
```

## 修改位置

- `src/data/site.ts`：网站名称、导航、栏目、归档、作品、团队与合作伙伴。
- `src/content/news/`：归档正文，文件名对应 `reportSlug`。
- `src/data/showcase.ts`：作品封面及卡片布局。
- `src/styles/`：主题颜色、字体、响应式样式和动效。
- `src/components/`、`src/layouts/`、`src/pages/`：组件、布局及页面。
- `public/images/`：占位图；封面在 `HomeCover.astro` 中引用。
- `src/pages/contact.astro`：联系信息和社交平台按钮。

原部署域名和路径已移除。部署到子路径时，在 `astro.config.mjs` 中设置 `base`。原项目的仓库历史、部署工作流、真实照片、品牌标识、附件和资料文件未收录。

字体沿用 Google Fonts，网络不可用时使用系统字体。社交平台及下载按钮当前显示待填写或暂无内容的反馈，接入实际信息后再发布。

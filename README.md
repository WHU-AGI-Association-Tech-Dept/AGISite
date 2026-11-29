# 武汉大学 AGI 协会官网

当前版本用于确认官网的风格、页面结构和成员操作流程。视觉沿用 ZiQiangSite 的居中封面、双语栏目标题、固定介绍与连续图文、全宽图片过渡和成果卡片排版；信息结构参考 Sundai 的协会介绍、社区组织、成果与活动。

## 本地运行

需要 Node.js 22.12+ 和 pnpm。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开 http://localhost:3000。

```sh
pnpm test
pnpm typecheck
pnpm build
```

构建输出在 `out/`。当前使用静态导出，后续接入服务端认证、数据与文件存储时，需要调整 `next.config.mjs` 的部署方式。

## 已有页面

| 地址 | 内容 |
| --- | --- |
| `/` | 协会封面、简介、四个导航入口、成果与活动预览 |
| `/about` | 协会介绍与联系方式区域 |
| `/departments` | 部门介绍框架 |
| `/showcase` | 成果列表、分类筛选与搜索 |
| `/showcase/[slug]` | 成果详情 |
| `/events` | 活动列表 |
| `/events/[slug]` | 活动详情 |
| `/login` | 成员登录界面与演示入口 |
| `/member` | 成果填写、本地演示稿的保存、编辑与删除 |

登录为浏览器内的交互演示，不提供真实身份认证或访问控制。演示稿不会上传，也不会公开发布。尚未提供的部门设置、成果和活动已在页面标注为示例。

## 代码位置

- `src/data/site.ts` 集中维护网站名称、导航、部门、成果和活动示例。
- `src/app/` 按栏目分页面，公共布局位于 `layout.tsx`。
- `src/components/` 放导航、卡片、列表、登录和成果表单。
- `src/app/globals.css` 包含公共主题与响应式规则，`src/app/home.css` 包含首页参考布局，`HomeMotion.tsx` 管理首页滚动动效。
- `src/lib/demo.ts` 包含演示稿校验及成果筛选。
- `ref/` 保存参考资料，未参与官网编译。

协作边界和后续任务见 [框架说明](docs/framework.md)。

校园图片的来源与许可见 [图片说明](docs/image-credits.md)。

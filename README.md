# 楊的工作台 · 公开入口测试站

[浏览示例站](https://yang-14.github.io/self-website-preview/)

本仓库仅包含测试用的公开站点示例。访客可以按分类、名称或域名查找资源，选择学术平台后按回车或点击搜索。站主登录将在后续阶段接入。

## 本地开发

使用 Node.js 24 和 pnpm 11.25.0。

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm test:e2e
```

默认访问 `http://127.0.0.1:5173/self-website-preview/`。检查命令依次执行类型检查、单元测试、构建和产物检查。浏览器测试依赖已生成的 dist，Windows 使用 Edge，其他系统先执行 `pnpm exec playwright install chromium`。可指定 `TEST_URL` 验证含末尾斜杠的实际站点。

## 迁移预览

先在仓库外备份原始页面。执行 `pnpm migrate "旧页路径"` 生成本机对照表和预览数据，再用 `pnpm dev:legacy` 查看。请勿提交原页、备份、预览和草稿。构建仅校验并读取 [示例收藏](data/bookmarks.json)，不会自动导入本机预览。

## 测试部署

[工作流](.github/workflows/pages.yml) 监听 main 分支的代码和指定收藏文件，只将 dist 上传至 Pages。站点根目录的 version.json 用于核对提交与源文件版本。首次公开或更改实际收藏需站主另行确认。

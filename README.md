# CustoMeow Help Center

这是独立的 Mintlify 双语文档项目。英文入口为 index.mdx，中文入口为 zh/index.mdx。导航与配色由 docs.json 控制，截图放大与引导卡片位于 snippets。

## 本地预览

使用 Node.js 22 或 24 和 npm。在项目根目录执行以下命令。

```sh
npm ci
npm run dev
```

浏览器打开 http://localhost:3001/ 或 http://localhost:3001/zh/ 。如果端口被占用，以终端输出为准。执行 npm run check 检查内部链接。正文图片从原有 CDN 加载，需要联网。

## 维护

- 中英文文章按同一文件名配对。迁移来源与待复核事项见 maintenance/sources.md。
- 公共组件、样式、导航和写作规范均由本项目独立维护。补充素材时参照 maintenance/visual-guidelines.md。
- 本地草稿放入 drafts，避免上传客户数据。
- 远程仓库为 [lduo/CustoMeow](https://github.com/lduo/CustoMeow)，文档开发分支为 `Leon`。当前项目未配置线上部署或旧站重定向。

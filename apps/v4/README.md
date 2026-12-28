# shadcn/ui 中文文档站

文档位于 `content/docs`，注册表目录数据位于 `registry/directory.json`。同步基准为 [shadcn/ui 上游提交 7d685c2bd](https://github.com/shadcn-ui/ui/commit/7d685c2bd)。

在仓库根目录运行以下命令，启动文档站。

```bash
pnpm install
pnpm v4:dev
```

访问 [本地文档站](http://localhost:4000/docs)。运行 `pnpm v4:build` 可生成生产版本。文档站会在启动开发服务器和构建时生成注册表及组件示例。

## AdSense

广告默认关闭。在生产构建环境中设置 `ADSENSE_PUBLISHER_ID`（`ca-pub-…` 或 `pub-…`），重新构建并部署后，`/ads.txt` 即可用于站点验证。确保 `shadcn.com.cn/ads.txt` 能返回该文件，或跳转到 `www.shadcn.com.cn/ads.txt`。

站点获批且完成隐私声明和适用的同意设置后，创建一个响应式展示广告单元，把其中的 `data-ad-slot` 数字填入 `ADSENSE_DOCS_SLOT_ID`，然后重新构建部署。保持 AdSense 后台的自动广告关闭。文档页模板会在 CLI、主题设置和 React Hook Form 三篇文档末尾启用一个广告位。清空广告位 ID 并重新部署即可关闭广告，同时保留站点验证记录。

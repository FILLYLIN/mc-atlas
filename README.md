# MC Atlas · Minecraft Java 26.3 源码图谱

这是一个中文静态研究站。直接打开 `index.html` 即可离线检索。所有脚本、语言包、实验记录和场景图都在仓库内。阅读外部资料需要网络。

- 首页可按 `/` 搜索，方向键与回车选择候选。支持类型、方法、字段、译名、注册 ID 和研究专题。
- `classes.html` 收录 9,884 个类型，支持在类型内筛选成员。成员行号取自本地符号索引，部分起始行包含注解。VS Code 链接依赖匹配的本地源码目录。
- `mechanisms.html` 包含 14 个专题和 [GTMC 中文原文](https://www.techmc.wiki/zh)索引。题图为游戏实拍，实验依据以各章注明的代码分支、条件和读数为准。
- `objects.html` 包含 6 类注册对象和按需加载的名称语言包。
- `tests.html` 包含 6 个交互模型、9 组服务器专项实验、原有 7 项检查。普通 TNT 点燃已测，复制假说未实测。

## 维护

基础构建和校验使用 Node.js 22 或更高版本，无需安装 npm 依赖。编辑 `tools/chapters.mjs` 和 `tools/gtmc.json` 后运行以下命令。生成器按类名和方法解析行号，重建机制章节、目录与参考文献，保留手写的入口页面。

```sh
node tools/build.mjs
node tools/verify.mjs
node tools/verify-controls.mjs
```

本地 `mc-code-workspace` 负责基础数据。可选的索引更新命令读取其中的 `index/26.3/symbols.json`，仅提取成员名、简化签名、类别与行号。请勿用上游旧版站点模板覆盖此仓库。

```sh
node tools/index-members.mjs <mc-code-workspace>
node tools/build.mjs
```

构建时会从 `assets/data/` 下的 `roles.js`、`members.js` 和 `objects.js` 生成类型目录 `lookup.js`、成员提示 `symbols.js` 及按类型分组的 `detail/` 文件。更新源数据时请一起构建、校验和发布这些文件。首页在输入查询后才请求目录，源码页在检索 Java 成员时加载名称与行号，打开抽屉时只读取对应的一组完整签名。

## 手机端验证

可选工具 `node tools/verify-mobile.cjs` 使用 `playwright-core` 和已安装的 Edge。设置 `BROWSER_CHANNEL=chrome` 可以改用 Chrome。脚本仅在本机回环地址临时提供静态文件，关闭缓存，以 390×844 触屏、120 ms 延迟、1.6 Mbps 下行和 4 倍 CPU 降速测试四个入口页，随后在多种窗口尺寸下验证导航、检索、分批加载和离线访问。

- `--repeat` 重复三轮性能采样，`--touch-only` 仅运行交互测试。输出的 `gzipKB` 按资源编码后正文大小统计，包含已下载的邻近图片。时间单位为毫秒。
- `--measure` 只采集性能和菜单点击结果，可配合环境变量 `ATLAS_PREVIEW_ROOT` 对比另一份静态站点目录。
- 更新游戏截图后，使用安装了 `sharp` 的环境运行 `node tools/previews.cjs`，连同原图一起发布 `assets/art/preview/`。日常阅读与搜索不依赖这两个工具包。

## 复现实验

已配置 26.3 测试服及 Java 25 时，可运行 `node tools/trials.mjs <mc-code-workspace>`。工具读取既有的服务器包与测试服配置中的许可文件，创建新的临时测试目录，仅监听本机回环地址和随机端口。它会在新世界内放置方块、生成实体、冻结游戏、按步推进并记录命令输出。运行结束后服务器关闭，临时世界保留在控制台显示的路径。脚本会覆盖 `assets/data/trials.js`，请在更新正文前核对读数并运行验证脚本。

## 来源与许可

站点页面与自研脚本按 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 共享。引用的游戏实拍、光影项目和 GTMC 资料各有来源与许可，详见 [关于与实拍署名](method.html#credits)。本站用于个人学习与研究，与 Mojang Studios 和 Microsoft 无关联。游戏相关内容的权利归各自权利人所有，仓库不分发游戏客户端或反编译源码正文。

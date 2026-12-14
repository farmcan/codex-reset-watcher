# 重置寺

[进入寺院](https://resetcat.pages.dev/?view=temple) · [钟楼](https://resetcat.pages.dev/?view=temple#subscribe) · [旧版](https://resetcat.pages.dev/?view=classic) · [English](https://resetcat.pages.dev/en/?view=temple)

首页默认展示重置寺，两个版本的顶部都有切换入口。显式链接覆盖浏览器偏好。禁用本地存储时，仍可用链接切换。停用 JavaScript 时保留原来的文档。浏览器不能创建 WebGL 上下文时使用本项目渲染的静帧，按钮仍可用。

- 大殿可敲木鱼，左上角小猫仍可甩鞭。两种互动共用求重置计数，不触发个人用卡。静音与暂停动画各自独立。
- 钟楼沿用原来各平台的邀请、二维码及 RSS。打开钟楼时有提示音，真正的订阅要在平台完成。个人 DING 范围仍由服务端配置决定。站内音效只在网页打开且浏览器允许播放时生效。
- 天机阁汇总动态，藏经阁保留官方确认原帖、已核验样本和回测。只有仍有效的 A1/A2 确认可以进入首页的确认时间。观察到单个账号恢复不代表所有人都已到账。
- 抽任务签从现有任务卡抽取一项。个人额度沿用当前站点现有的浏览器快照页面。

## 维护

`public/index.html` 与英文首页本身就是可用的旧版。新版按需把同一套控件放入原生对话框，关闭时原位放回。原来的轮询与状态处理在 `public/app.js`，新版监听 `watcher:status`，不会增加轮询频率。模型、字体和纹理均从本站加载或在本地生成。池面用程序生成的近似倒影，未增加第二次全场景渲染。

使用 Node 22，运行 `npm ci`、`npm run build:temple`。模型源码在 `temple/`，与网站一起提交产物 `public/temple/world.mjs`。改变主视角或模型时用 `CHROME=1 npm run posters:temple` 从本地 WebGL 画面捕获静帧。检查步骤为 `npm run check`、`npm run db:migrate:local`、`npm run dev -- --local --port 18989`，另开终端执行 `npm run test:temple` 与 `CAT_WHIP_ORIGIN=http://127.0.0.1:18989 npm run test:cat-whip`。寺院测试仅向本机写入模拟心愿，指定远端 `TEMPLE_ORIGIN` 后只读检查。

## 造型依据与许可

- [数字故宫](https://github.com/zghstart/digital-forbidden-city/blob/6f56fe8fb879da8a4c61bb1b29b79c771248e327/src/utils/geometry.ts) 的 MIT 曲面实现用于屋盖。Three.js r180、曲面代码和马善政字体子集的许可见 [credits.txt](../public/temple/credits.txt)。
- [万法归一殿馆藏模型](https://sketchfab.com/3d-models/model-of-the-golden-temple-wan-fa-gui-yi-hall-97673d5721d743328022c282b77b33ae)、[初祖庵大殿结构](https://www.nature.com/articles/s40494-025-01926-1)、[北京古寺银杏](https://english.visitbeijing.com.cn/article/4KEeYKExGE4)、[四合院](https://sketchfab.com/3d-models/traditional-chinese-siheyuan-courtyard-a18881525cfd4fe882e739c9c7cee752)用于对比台基、层檐、柱网和晚秋配色。
- [钟楼](https://sketchfab.com/3d-models/fbx-ab3fed3d8f9d441393cebd9f297cedf0)、[铜钟](https://sketchfab.com/3d-models/chinese-bell-optimized-d5e1a97c065645d286690d52f6493e03)、[清代木鱼与槌](https://sketchfab.com/3d-models/muyu-and-beater-acf73ce452f44feca20726ad374bbcdf)、[木纹木鱼](https://sketchfab.com/3d-models/muyu-wood-wooden-fish-3590e8ad35ae4c58be8759bc12296446)、[木鱼与底座](https://sketchfab.com/3d-models/muyu-fce1cb06c32e49caa3c9f68d079edc26)仅作造型参考。未移植外部模型、图片和录音。木鱼与钟声由 Web Audio 合成。

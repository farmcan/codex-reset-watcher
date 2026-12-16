# 重置寺

[进入寺院](https://resetcat.pages.dev/?view=temple) · [钟楼](https://resetcat.pages.dev/?view=temple#subscribe) · [旧版](https://resetcat.pages.dev/?view=classic) · [English](https://resetcat.pages.dev/en/?view=temple)

中英文首页默认展示经典看板。点击「3D 预览」或打开带 `?view=temple` 的链接可以进入重置寺。预览时切换语言会保留当前版本，点「旧版」即可返回看板。普通链接始终打开看板，即使浏览器以前记住了新版。停用 JavaScript 时保留原来的文档。浏览器不能创建 WebGL 上下文时使用本项目渲染的静帧，按钮仍可用。

- 大殿可敲木鱼，左上角小猫仍可甩鞭。木鱼与小猫每次各记一愿，上一次香记十愿。三者共用求重置计数，不触发个人用卡。静音与暂停动画各自独立。
- 钟楼沿用原来各平台的邀请、二维码及 RSS。打开钟楼时有提示音，真正的订阅要在平台完成。个人 DING 范围仍由服务端配置决定。站内音效只在网页打开且浏览器允许播放时生效。
- 天机阁汇总动态，藏经阁保留官方确认原帖、已核验样本和回测。只有仍有效的 A1/A2 确认可以进入首页的确认时间。观察到单个账号恢复不代表所有人都已到账。
- 抽任务签从现有任务卡抽取一项。个人额度沿用当前站点现有的浏览器快照页面。

## 冬日漫游

[从石桥自己走](https://resetcat.pages.dev/?view=temple#walk) 或 [从桥头自动步行到大殿](https://resetcat.pages.dev/?view=temple#hall)。在全景中点主殿，镜头会跟随穿红披风的旅人。也可以点[赏檐](https://resetcat.pages.dev/?view=temple#roof)，拖动看歇山顶、三层斗拱、瓦当与檐铃。底栏木鱼、钟楼和藏经阁保留原有快捷入口。无 WebGL 时只能看静帧和使用看板功能。

- 电脑用 WASD 行走，左右方向键转动镜头，拖动画面环顾，E 操作。手机左侧摇杆移动，右手滑动转头。点可达的地面也能走过去。按 Esc 或点「全景」返回。
- 上方七个地点可带路，走动就能接手。抵达后点右下角按钮或场景里的木鱼、香炉、书卷与铜钟。到牌位前能读祈福题字。香烟持续约半分钟。
- 室内外共 39 位虚拟人物。靠近时点对话气泡或按 F，可请对方指路。人物数与真实访客数无关。镜头靠近门框时自动拉近，走出后恢复跟随距离。
- 大殿右手边的莲纹砖可以翻开题名、修改或抹去。题名只在当前浏览器的网站存储中保存，不加入心愿请求，不在访客间同步。共用设备的人可以翻看，清除网站数据会删除题名。
- 连续步行与自动带路共用可通行范围，台阶、门槛、供桌、柱子和桥栏限制路线。室内构件在首次入寺时创建。主像、猫住持、莲台、供器、斗拱、格扇、牌位、雪树与香烟由本站代码生成。

## 维护

`public/index.html` 与英文首页本身就是可用的旧版。新版按需把同一套控件放入原生对话框，关闭时原位放回。原来的轮询与状态处理在 `public/app.js`，新版监听 `watcher:status`，不会增加轮询频率。模型、字体和纹理均从本站加载或在本地生成。池面用程序生成的近似倒影，未增加第二次全场景渲染。

使用 Node 22，运行 `npm ci`、`npm run build:temple`。模型源码在 `temple/`，与网站一起提交产物 `public/temple/world.mjs`。改变主视角或模型时用 `CHROME=1 npm run posters:temple` 从本地 WebGL 画面捕获静帧。检查步骤为 `npm run check`、`npm run db:migrate:local`、`npm run dev -- --local --port 18989`，另开终端执行 `npm run test:walk`、`npm run test:temple` 与 `CAT_WHIP_ORIGIN=http://127.0.0.1:18989 npm run test:cat-whip`。寺院测试仅向本机写入模拟心愿，指定远端 `TEMPLE_ORIGIN` 后只读检查。

上香在实时站通过一次 `POST /api/engagement/like` 提交 `ritual: "incense"`。服务端用一条写入语句和现有计数触发器记十愿，不接受客户端指定倍数。浏览器在同一页内复用未确认的事件 ID，收到服务端确认才显示「功德 +10」。GitHub Pages 快照只展示香烟。运行 `npm run test:walk` 会在本机 D1 模拟已入账但两次回执丢失，检查自动及手动重试均不重复计数，新一次上香仍记十愿。

## 造型依据与许可

- 本次以[杭州灵隐寺介绍的大雄宝殿](https://www.lingyinsi.org/detail_22_15352.html)为主参考，采用七开间、四进深、三重檐。结合[雪后灵隐寺](https://www.ichanfeng.com/detail616.html)的瓦面、积雪和庭前香炉调整冬季配色。为适应移动视角重新安排了距离、柱距、厅堂高度与前庭，不按实测比例复原原寺。
- [南禅寺与佛光寺像设布局](https://m.thepaper.cn/baijiahao_18883877)用于比较佛坛与通道。[福安殿堂实景](https://www.ndwww.cn/xspd/faxw/2025/0325/305646.shtml)、[长生禄位](https://donation.plb-sea.org/detail_bplaque)与[国博莲花纹方砖](https://www.chnmuseum.cn/zp/zpml/kgfjp/202111/t20211116_252175.shtml)分别参考供桌、立式分层牌位、砖面纹样。楹联和题字为场景创作。
- [故宫文渊阁](https://www.dpm.org.cn/classify_detail/181819.html)与[《四库全书》](https://www.dpm.org.cn/ancient/mingqing/181019.html)用于比较书架与书衣配色。
- 结合[杭州网冬日香客](https://pic.hangzhou.com.cn/hzyx/content/content_9168710.html)将人群布置在桥头、殿前和香炉周围，参考[故宫屋脊构造图](https://www.dpm.org.cn/Uploads/file/2025/02/13/1739432353eIvyvIZcw260.pdf#page=2)调整正脊、垂脊和戗脊。
- 第三人称镜头对照 [third-person-camera-rig-threejs](https://github.com/m2-md/third-person-camera-rig-threejs/blob/344746e2ccbf7c698e66b5c99f38e943c701fed8/src/occlusion.ts) 的遮挡处理及 [camera-controls](https://github.com/yomotsu/camera-controls/tree/c51601107e266097edf6a9caa57bfa9eaa77427c) 的环绕操作。人物巡游参考 [Yuka 路径跟随](https://github.com/Mugen87/yuka/blob/10591304811222d6856020d5de129b39ef43b58d/src/steering/behaviors/FollowPathBehavior.js)。本站利用原有通行边界与路点实现上述交互，未引入这三项依赖。
- [数字故宫](https://github.com/zghstart/digital-forbidden-city/blob/6f56fe8fb879da8a4c61bb1b29b79c771248e327/src/utils/geometry.ts) 的 MIT 曲面实现用于屋盖。Three.js r180、曲面代码和马善政字体子集的许可见 [credits.txt](../public/temple/credits.txt)。
- [万法归一殿馆藏模型](https://sketchfab.com/3d-models/model-of-the-golden-temple-wan-fa-gui-yi-hall-97673d5721d743328022c282b77b33ae)、[初祖庵大殿结构](https://www.nature.com/articles/s40494-025-01926-1)、[北京古寺银杏](https://english.visitbeijing.com.cn/article/4KEeYKExGE4)、[四合院](https://sketchfab.com/3d-models/traditional-chinese-siheyuan-courtyard-a18881525cfd4fe882e739c9c7cee752)用于初版台基、层檐、柱网与秋景的比较。
- [钟楼](https://sketchfab.com/3d-models/fbx-ab3fed3d8f9d441393cebd9f297cedf0)、[铜钟](https://sketchfab.com/3d-models/chinese-bell-optimized-d5e1a97c065645d286690d52f6493e03)、[清代木鱼与槌](https://sketchfab.com/3d-models/muyu-and-beater-acf73ce452f44feca20726ad374bbcdf)、[木纹木鱼](https://sketchfab.com/3d-models/muyu-wood-wooden-fish-3590e8ad35ae4c58be8759bc12296446)、[木鱼与底座](https://sketchfab.com/3d-models/muyu-fce1cb06c32e49caa3c9f68d079edc26)仅作造型参考。未移植外部模型、图片和录音。木鱼与钟声由 Web Audio 合成。

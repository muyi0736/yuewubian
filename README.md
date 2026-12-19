# 月无边 · 月月的小站

给月月做的个人介绍页。纯静态 `HTML + CSS + JS`，没有框架、没有外部 CDN，图片和字体都在本地，双击 `index.html` 就能看。

## 本地预览

在当前目录运行：

```powershell
python -m http.server 8899
```

然后打开 `http://127.0.0.1:8899/`。也可以直接双击 `index.html`。

## 目录

```
月月主页/
├─ index.html              页面内容
├─ README.md
├─ assets/
│  ├─ style.css            全部样式
│  ├─ app.js               交互脚本
│  ├─ hero-*.webp          形象插画（桌面 2000/1280、手机 4:5 竖裁）
│  ├─ logo-*.webp          月月的小头像（来自你给的第二张图）
│  ├─ favicon.png / apple-touch-icon.png / og-cover.jpg
│  ├─ stickers/            28 张表情包（5 个分类），每张有 480px 和 900px 两版
│  ├─ gallery/             5 张月夜书房细节裁图（主视觉裁切）
│  └─ fonts/               Noto Serif SC / Noto Sans SC 子集（OFL，见 LICENSE）
└─ preview/                交付时的页面截图
```

## 内容来源

- **B 站**：月无边呦（UID `1028347085`）  
  <https://space.bilibili.com/1028347085>  
  粉丝 98、关注 494、等级 LV5、年度大会员，签名「什么时候我才能做出来优质视频呀！！！」。数据读取于 2026-12-19，会随时间变化。
- **QQ 群**：1021181385（页面上点击大号群号可复制）。
- **图片**：主视觉来自你发的第一张图；头像/logo 来自第二张图；28 张表情包从 `表情库_单人双人版.zip` 的 `B_月月` 文件夹里挑选，都已压缩成 WebP；`gallery/` 里的 5 张是主视觉的局部裁切。
- **文案**：初版介绍文案，可以按月月本人或你的想法继续改。

## 已实现

- 响应式：桌面、平板、手机（320px 起不横向溢出）
- 星空、月牙、流星、滚动显隐、吸顶毛玻璃导航、当前栏目高亮
- 手机端下拉菜单
- 「月夜书房」细节画廊
- 表情包分类筛选（全部 / 问候 / 卖萌 / 开心 / 日常 / 打气）
- 表情包点击放大（`<dialog>` 灯箱），支持 ← → 切换、Esc 关闭；筛选后只在当前结果内循环
- 「随机抽一张月月」（跟随当前筛选结果）
- 月月小问答（`<details>` 折叠，无 JS 也可用）
- 点击 QQ 群号复制 + toast 提示
- 外链直达 B 站主页

## 秘密小屋（互动层）

- **推门进屋**：首屏是一扇门，点「推门」打开后露出书房；开门状态存在 sessionStorage。
- **月亮碎片 ×7**：门后、星象仪卡片背面（先翻面）、「好耶」连点 3 次、切到「打气」分类、展开最后一条小问答、页脚点「月光」、停留 60 秒后接住一颗流星。
  进度存 `localStorage('yue-moon-hunt')`，右上角 `☾ n/7` 显示；集齐触发「满月」并弹出隐藏表情包；页脚「重新找一遍月亮」可重置。
  开发调试时访问 `?hunt-test` 可把流星等待缩短到 2 秒。
- 画廊卡片可翻面看小故事；粉丝/关注数字滚动计数；表情包悬停抖动、灯箱弹入；「按住，摇一摇月月」；小问答答案逐字浮现；页脚月光。
- 氛围：鼠标星屑、星空视差、流星；彩蛋：在页面上键入 `yueliang` 触发星星雨。
- `prefers-reduced-motion` 下关闭所有自动动画；无 JS 时门直接敞开、内容完整可读。

## 想改的话

- 改文字：直接编辑 `index.html`；`<meta name="description">` 里也有站点描述。
- 换图：把 `assets/` 里的同名文件替换掉即可（或改 `index.html` 里的路径）。
- 改配色 / 字号：`assets/style.css` 顶部 `:root` 里的一组变量。
- 表情包列表：`#sticker-grid` 里每个 `<a class="sticker">` 一项，改 `data-title`、`data-en`、`data-category` 与图片文件名；分类按钮在 `#sticker-grid` 上方。
- 小问答：`#faq` 里的 `<details>` 一项一条；画廊在 `#study`。
- 数据变化：小档案里的 98 / 494 / LV5 / 年度大会员为 2026-12-20 读取的数据，可手动更新。

## 已部署

- **正式地址**：<https://yuewubian.cn/>（已启用 HTTPS；`http://` 和 `www.yuewubian.cn` 都会 301 到主域名）
- **托管**：GitHub Pages，仓库 `muyi0736/yuewubian`
- **阿里云 DNS**：`@` 四条 A 记录 → GitHub Pages（185.199.108–111.153）；`www` CNAME → `muyi0736.github.io`
- **ICP 备案**：已提交腾讯云备案，等待审核中。备案通过后计划把域名切到 `49.232.19.163`（Ubuntu 26.04 + Nginx，站点已在 `/var/www/yuewubian` 就绪）。
- 修改后提交到仓库的 `main` 分支，GitHub Pages 会自动重新发布。

字体授权：Noto Serif SC、Noto Sans SC 使用 SIL Open Font License 1.1（`assets/fonts/LICENSE-Noto-OFL.txt`）。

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
│  ├─ stickers/            16 张表情包，每张有 480px 和 900px 两版
│  └─ fonts/               Noto Serif SC / Noto Sans SC 子集（OFL，见 LICENSE）
└─ preview/                交付时的页面截图
```

## 内容来源

- **B 站**：月无边呦（UID `1028347085`）  
  <https://space.bilibili.com/1028347085>  
  粉丝 98、关注 494、等级 LV5、年度大会员，签名「什么时候我才能做出来优质视频呀！！！」。数据读取于 2026-12-19，会随时间变化。
- **QQ 群**：1021181385（页面上点击大号群号可复制）。
- **图片**：主视觉来自你发的第一张图；头像/logo 来自第二张图；16 张表情包从 `表情库_单人双人版.zip` 的 `B_月月` 文件夹里挑选，都已压缩成 WebP。
- **文案**：初版介绍文案，可以按月月本人或你的想法继续改。

## 已实现

- 响应式：桌面、平板、手机（320px 起不横向溢出）
- 星空、月牙、流星、滚动显隐、吸顶毛玻璃导航、当前栏目高亮
- 手机端下拉菜单
- 表情包点击放大（`<dialog>` 灯箱），支持 ← → 切换、Esc 关闭
- 「随机抽一张月月」
- 点击 QQ 群号复制 + toast 提示
- 外链直达 B 站主页

## 想改的话

- 改文字：直接编辑 `index.html`；`<meta name="description">` 里也有站点描述。
- 换图：把 `assets/` 里的同名文件替换掉即可（或改 `index.html` 里的路径）。
- 改配色 / 字号：`assets/style.css` 顶部 `:root` 里的一组变量。
- 表情包列表：`#sticker-grid` 里每个 `<a class="sticker">` 一项，改 `data-title`、`data-en` 与图片文件名。
- 数据变化：小档案里的 98 / 494 / LV5 / 年度大会员为 2026-12-19 数据，可手动更新。

## 还没有做的

- **未部署、未绑定域名**。`yuewubian.cn` 目前实名审核中、无 ICP 备案；如果部署在国内服务器，需要先完成备案。
- 没有表单 / 评论 / 登录 / 后台 —— 个人展示页不需要这些。

字体授权：Noto Serif SC、Noto Sans SC 使用 SIL Open Font License 1.1（`assets/fonts/LICENSE-Noto-OFL.txt`）。

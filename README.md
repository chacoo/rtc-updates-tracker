# RTC Updates Tracker

按日期归档的音视频与 RTC 技术动态静态站点。主页展示各期更新摘要与分布预览，点击任意日期卡片即可进入当期完整页面，查看每条更新的技术细节与引用来源。

## 目录结构

```text
rtc-updates-tracker/
├── index.html                 # 主页：按日期排序的预览与归档列表
├── reports/
│   ├── manifest.js            # 期数索引清单（主页读取此文件渲染列表）
│   └── 2026-12-22.html        # 2026-12-22 期详情页
└── README.md
```

## 跟踪范围
- **WebRTC 与浏览器生态**：W3C WebRTC 规范草案、Chrome / Chromium 版本更新、WebKit / Safari 动态
- **声网（Agora）**：声网文档中心与 Agora Docs 发版说明、ConvoAI 平台更新、官网年度公告
- **Android 开发者文档**：Jetpack Media3、编解码、相机与音频平台变更
- **Apple 开发者文档**：AVFoundation、AVKit、AVAudioSession、VideoToolbox 等媒体框架更新
- **行业新闻**：实时多模态、超低延迟直播与 Voice AI 工程化工具链动态

## 新增一期报告
1. 在 `reports/` 目录下新增对应日期的 HTML 文件，例如 `reports/2026-12-29.html`（页内返回链接指向 `../index.html`）。
2. 在 `reports/manifest.js` 的 `window.REPORTS_MANIFEST` 数组中追加一条元数据记录（`date`、`title`、`href`、`summary`、`totalItems`、`totalSources`、`counts`、`highlights`）。
3. 提交并推送至 GitHub，Cloudflare Pages 会自动重新部署。

## 部署到 Cloudflare Pages
1. 在 Cloudflare 控制台进入 **Workers & Pages**，选择 **Create application > Import an existing Git repository**。
2. 授权并选中 `rtc-updates-tracker` 仓库。
3. 构建配置：
   - **Framework preset**：留空（None）
   - **Build command**：留空
   - **Build output directory**：`/`
4. 点击 **Save and Deploy** 即可上线，后续 `git push` 到主分支会自动更新。

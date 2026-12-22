// 归档索引清单：新增一期报告时，在 reports/ 下放入 YYYY-MM-DD.html，并在下方数组追加一条记录即可。
window.REPORTS_MANIFEST = [
  {
    date: '2026-12-22',
    title: '2026 音视频与 RTC 技术动态追踪（首期全景盘点）',
    href: 'reports/2026-12-22.html',
    summary: '核验并汇总 2026 年全年至 12 月 22 日的 24 条高信号音视频与 RTC 更新，涵盖 WebRTC 标准与 Chromium/Safari、声网（Agora）RTC SDK 与 ConvoAI、Android Media3 / API 37、Apple 27 平台媒体框架及行业前沿动态。',
    totalItems: 24,
    totalSources: 35,
    span: '2026-02 — 2026-12',
    counts: {
      'WebRTC': 5,
      '声网 Agora': 8,
      'Android': 4,
      'Apple': 4,
      '行业新闻': 3
    },
    highlights: [
      'Jetpack Media3 1.12.0-rc02 发布，Android 17 (API 37) 推进 VVC 与后台音频限制',
      'OpenAI 发布 GPT-Live-1.2（原生全双工视频）；LiveKit 密集上线 MCP/CLI 3.0 与 Agent Evals',
      '声网 RTC SDK v4.7.1 发布，ConvoAI Platform 20261127 与 Agent Studio 文档上线',
      'Apple 27 平台重构 AVAudioSession 生命周期通知模型并推出 AVSystemRouting / Now Playing'
    ]
  }
];

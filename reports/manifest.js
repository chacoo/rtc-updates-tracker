// 归档索引清单：新增一期报告时，在 reports/ 下放入 YYYY-MM-DD.html，并在下方数组追加一条记录即可。
window.REPORTS_MANIFEST = [
  {
    date: '2026-12-25',
    title: '音视频与 RTC 每周技术动态（2026-12-25）',
    href: 'reports/2026-12-25.html',
    summary: '汇总 2026-12-18 至 2026-12-25 期间新增的 5 条已核验音视频与 RTC 动态（已排除 12-22 首期已收录条目），涵盖 Agora ConvoAI Platform 20261221 GA、Safari TP 259 WebCodecs/WebRTC 修复、LiveKit WakeWord 2 与 Decision Models，以及 Meta Muse Realtime Voice 1.0。',
    totalItems: 5,
    totalSources: 7,
    span: '2026-12-18 — 2026-12-25',
    counts: {
      'WebRTC': 1,
      '声网 Agora': 1,
      'Android': 0,
      'Apple': 0,
      '行业新闻': 3
    },
    highlights: [
      'Agora Conversational AI Platform 20261221 正式 GA，上线端到端实时语音 Agent 与 v3 服务端 SDK',
      'LiveKit 开源发布 WakeWord 2（Apache 2.0，89% 检出率、451 KB ESP32 端侧唤醒）并开放 Decision Models 实时护栏',
      'Safari Technology Preview 259 扩展 WebCodecs 10/12-bit 与 Alpha 平面格式，修复 4 项 WebRTC 问题',
      'Meta 开放 Muse Realtime Voice 1.0 实时语音模型（$1.41/hr，同步登陆 LiveKit Inference 与 Pipecat）'
    ]
  },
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

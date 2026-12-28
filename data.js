/* Bilingual structured content for Ping Wenchao's Portfolio (EN default / ZH-CN) */

window.PORTFOLIO_DATA = {
  meta: {
    en: {
      title: "Ping Wenchao — Backend Systems & AI Engineering",
      description:
        "Ping Wenchao — Computer Science at Universiti Putra Malaysia. Backend systems, distributed ledgers, and AI engineering.",
    },
    zh: {
      title: "平文超 (Ping Wenchao) — 后端架构与 AI 工程",
      description:
        "平文超个人主页：马来西亚博特拉大学计算机科学在读，专注高并发后端架构与 AI 工程。",
    },
  },

  ui: {
    en: {
      brandName: "Ping Wenchao",
      navOverview: "Overview",
      navWork: "Work",
      navStack: "Stack",
      navContact: "Contact",
      heroEyebrow: "UNIVERSITI PUTRA MALAYSIA · COMPUTER SCIENCE",
      heroTitle: "Ping Wenchao",
      heroSubtitle: "Backend Systems & AI Engineering",
      heroBio:
        "Building high-concurrency distributed services, multi-agent LLM platforms, and developer tools.",
      ctaWork: "Selected Work",
      ctaGithub: "GitHub",
      ctaEmail: "Copy Email",
      overviewKicker: "Overview",
      overviewTitle: "Engineering Profile",
      focusLabel: "Core Focus",
      focusItems: [
        {
          title: "Distributed Backend Systems",
          desc: "Strong-consistency double-entry ledgers, atomic Redis Lua scripts, Kafka KRaft batched pipelines, and concurrency verification.",
        },
        {
          title: "AI & Agent Engineering",
          desc: "LangGraph multi-agent orchestration, Hybrid BM25 + pgvector RAG, SSRF-hardened MCP tooling, and streaming voice pipelines.",
        },
      ],
      metricsLabel: "Benchmarks & Scale",
      metrics: [
        {
          value: "8,023 TPS",
          desc: "LedgerFlow k6 · P99 38.14 ms",
          href: "https://github.com/pingwenchao/LedgerFlow",
        },
        {
          value: "84 / 84",
          desc: "Testcontainers race & chaos suite",
          href: "https://github.com/pingwenchao/LedgerFlow",
        },
        {
          value: "54.9M",
          desc: "Events in Tmall Medallion Lake",
          href: "https://github.com/pingwenchao/CCS4406_Group_Project_Tmall",
        },
        {
          value: "15+ Projects",
          desc: "Backend · AI Agents · Flutter",
          href: "https://github.com/pingwenchao?tab=repositories",
        },
      ],
      eduLabel: "Education & Location",
      eduSchool: "Universiti Putra Malaysia (UPM)",
      eduDegree: "B.S. Computer Science · Faculty of Computer Science & IT",
      eduLocation: "Kuala Lumpur / Selangor, MY",
      shipLabel: "Recent Releases",
      ships: [
        {
          repo: "SpendWise",
          repoName: "Group2_SpendWise",
          note: "Apple Wallet emerald icon, Mint Aura polish, clear quota labels & Release APK",
          tag: "v3.0.2",
          href: "https://github.com/pingwenchao/Group2_SpendWise/releases/tag/v3.0.2",
        },
        {
          repo: "Doraemon AI",
          repoName: "doraemon-ai",
          note: "Initial v1.0.0 release: streaming voice, MCP pocket, Electron pet & CI",
          tag: "v1.0.0",
          href: "https://github.com/pingwenchao/doraemon-ai/releases/tag/v1.0.0",
        },
        {
          repo: "DeAI",
          repoName: "deai",
          note: "Best-of-N refiner, voice fingerprint & lossless .docx patcher",
          tag: "v3.0.0",
          href: "https://github.com/pingwenchao/deai/releases/tag/v3.0.0",
        },
        {
          repo: "HirePilot",
          repoName: "HirePilot",
          note: "Online Eval A/B arena, SSRF webhooks & 6-job-family engine",
          tag: "Live",
          href: "https://hire-pilot-coral.vercel.app",
        },
      ],
      workKicker: "Selected Work",
      workTitle: "Featured Projects",
      filters: [
        { id: "all", label: "All" },
        { id: "ai", label: "AI & Agents" },
        { id: "backend", label: "Backend & Data" },
        { id: "apps", label: "Apps & Tools" },
      ],
      btnDetails: "Architecture",
      btnRepo: "GitHub",
      btnLive: "Live Demo",
      btnRelease: "Release",
      btnCopyLink: "Copy Link",
      archiveLabel: "More Repositories",
      stackKicker: "Stack",
      stackTitle: "Technologies",
      contactTitle: "Get in Touch",
      contactDesc:
        "Open to backend infrastructure, distributed systems, and AI engineering internships or collaboration.",
      contactEmailBtn: "Send Email",
      contactCopyBtn: "Copy Email",
      footerNote: "© 2026 Ping Wenchao",
      footerProfile: "GitHub",
      footerRepos: "Repositories",
      toastCopied: "Email copied: pingwenchao2003@outlook.com",
      toastLinkCopied: "Project link copied",
      modalArchHeading: "Architecture & Key Decisions",
      modalOutcomesHeading: "Verified Outcomes",
      modalPreviewHeading: "Visual Previews",
      modalStackHeading: "Tech Stack",
      modalCloseLabel: "Close dialog",
    },

    zh: {
      brandName: "平文超 · Ping Wenchao",
      navOverview: "概览",
      navWork: "代表项目",
      navStack: "技术栈",
      navContact: "联系我",
      heroEyebrow: "马来西亚博特拉大学 (UPM) · 计算机科学",
      heroTitle: "平文超",
      heroSubtitle: "后端架构与 AI 工程方向",
      heroBio:
        "专注于高并发分布式后端服务、多智能体 LLM 平台与开发者工具。",
      ctaWork: "代表项目",
      ctaGithub: "GitHub",
      ctaEmail: "复制邮箱",
      overviewKicker: "Overview",
      overviewTitle: "工程画像",
      focusLabel: "核心方向",
      focusItems: [
        {
          title: "高并发与分布式后端",
          desc: "强一致复式记账引擎、Redis 原子 Lua 脚本、Kafka KRaft 批量持久化链路与并发竞态验证。",
        },
        {
          title: "AI 与智能体工程",
          desc: "LangGraph 多智能体编排、BM25 + pgvector 混合检索 RAG、SSRF 加固 MCP 工具链与流式语音管道。",
        },
      ],
      metricsLabel: "工程指标与规模",
      metrics: [
        {
          value: "8,023 TPS",
          desc: "LedgerFlow k6 · P99 38.14 ms",
          href: "https://github.com/pingwenchao/LedgerFlow",
        },
        {
          value: "84 / 84",
          desc: "Testcontainers 并发/混沌测试通过",
          href: "https://github.com/pingwenchao/LedgerFlow",
        },
        {
          value: "54.9M",
          desc: "天猫双十一湖仓管道事件规模",
          href: "https://github.com/pingwenchao/CCS4406_Group_Project_Tmall",
        },
        {
          value: "15+ 项目",
          desc: "后端系统 · AI Agent · Flutter",
          href: "https://github.com/pingwenchao?tab=repositories",
        },
      ],
      eduLabel: "教育背景与所在地",
      eduSchool: "马来西亚博特拉大学（UPM）",
      eduDegree: "计算机科学本科 · 计算机科学与信息技术学院",
      eduLocation: "马来西亚 · 吉隆坡 / 雪兰莪",
      shipLabel: "近期发布",
      ships: [
        {
          repo: "SpendWise",
          repoName: "Group2_SpendWise",
          note: "Apple Wallet 翡翠绿图标、Mint Aura 细节打磨、配额清晰化与自动发版 APK",
          tag: "v3.0.2",
          href: "https://github.com/pingwenchao/Group2_SpendWise/releases/tag/v3.0.2",
        },
        {
          repo: "Doraemon AI",
          repoName: "doraemon-ai",
          note: "首版 v1.0.0 发布：流式语音、MCP 四次元口袋、Electron 桌宠与 CI",
          tag: "v1.0.0",
          href: "https://github.com/pingwenchao/doraemon-ai/releases/tag/v1.0.0",
        },
        {
          repo: "DeAI",
          repoName: "deai",
          note: "Best-of-N 精炼、个人声纹指纹与无损 Word 修订模式回填",
          tag: "v3.0.0",
          href: "https://github.com/pingwenchao/deai/releases/tag/v3.0.0",
        },
        {
          repo: "HirePilot",
          repoName: "HirePilot",
          note: "在线评测 A/B Arena、SSRF Webhook 与六大岗位体系",
          tag: "在线演示",
          href: "https://hire-pilot-coral.vercel.app",
        },
      ],
      workKicker: "Selected Work",
      workTitle: "核心代表项目",
      filters: [
        { id: "all", label: "全部" },
        { id: "ai", label: "AI 与智能体" },
        { id: "backend", label: "后端与大数据" },
        { id: "apps", label: "应用与工具" },
      ],
      btnDetails: "架构详情",
      btnRepo: "GitHub",
      btnLive: "在线演示",
      btnRelease: "版本发布",
      btnCopyLink: "复制链接",
      archiveLabel: "更多仓库与工具",
      stackKicker: "Stack",
      stackTitle: "技术栈",
      contactTitle: "联系方式",
      contactDesc:
        "欢迎交流后端基础设施、分布式系统与 AI 工程相关的实习或合作机会。",
      contactEmailBtn: "发送邮件",
      contactCopyBtn: "复制邮箱",
      footerNote: "© 2026 平文超",
      footerProfile: "GitHub",
      footerRepos: "全部仓库",
      toastCopied: "已复制邮箱：pingwenchao2003@outlook.com",
      toastLinkCopied: "已复制项目直达链接",
      modalArchHeading: "系统架构与核心设计",
      modalOutcomesHeading: "量化成果与工程验证",
      modalPreviewHeading: "效果预览",
      modalStackHeading: "技术栈",
      modalCloseLabel: "关闭窗口",
    },
  },

  projects: [
    {
      id: "ledgerflow",
      repoName: "LedgerFlow",
      category: "backend",
      layout: "wide",
      repoUrl: "https://github.com/pingwenchao/LedgerFlow",
      liveUrl: null,
      liveType: null,
      badge: { en: "Java 17 · CI Passing", zh: "Java 17 · CI 通过" },
      catLabel: { en: "Distributed Backend", zh: "分布式后端" },
      title: { en: "LedgerFlow", zh: "LedgerFlow 分布式计费与账本引擎" },
      desc: {
        en: "High-concurrency real-time billing and distributed double-entry ledger engine combining a strong-consistency core path with a hot-account micro-billing pipeline.",
        zh: "高并发实时计费与分布式复式记账引擎，融合强一致核心账务链路与热点账户高速微计费管道。",
      },
      proof: {
        en: "8,023.39 TPS · P99 38.14 ms (k6 200-VU) · 84/84 Testcontainers race tests",
        zh: "8,023.39 TPS · P99 38.14 ms（k6 200-VU）· 84/84 Testcontainers 竞态测试通过",
      },
      tags: ["Java 17", "Spring Boot 3", "MySQL 8", "Redis Lua", "Kafka KRaft", "k6"],
      details: {
        en: {
          arch: [
            "<strong>Dual-Path Isolation:</strong> Path A handles Deposit, Direct Charge, Pre-Auth Hold/Capture/Refund via 16-way sharded counterparties, <code>PESSIMISTIC_WRITE</code>, and <code>@Version</code> CAS; Path B meters high-frequency micro-charges atomically in Redis 7 Lua with cluster hash tags.",
            "<strong>Bounded Sync Ack + Batched Persistence:</strong> Kafka KRaft batches up to 100 micro-charge events per flush with ordered <code>account_id ASC</code> locking to eliminate deadlocks, routing poison/transient faults to partitioned DLQ.",
            "<strong>Idempotency & Drift Repair:</strong> Mandatory <code>Idempotency-Key</code> with SHA-256 request fingerprinting, immutable minor-unit double-entry rows, and CAS Redis drift repair.",
          ],
          outcomes: [
            "Sustained <strong>8,023.39 TPS</strong> at <strong>38.14 ms P99</strong> over a 60s / 200-VU k6 benchmark.",
            "<strong>84/84 Testcontainers</strong> concurrent race, chaos, and HTTP contract tests passing in GitHub Actions CI.",
            "Micrometer + Prometheus + pre-provisioned Grafana observability stack with OpenAPI / Swagger UI.",
          ],
        },
        zh: {
          arch: [
            "<strong>双路径架构隔离：</strong>核心强一致链路支持充值、直扣、预授权冻结/核销/退款，采用 16 路分片对手方、<code>PESSIMISTIC_WRITE</code> 与 <code>@Version</code> CAS；热点微计费链路通过 Redis 7 原子 Lua（带 Hash Tag）完成毫秒级防超卖预扣。",
            "<strong>有界同步确认 + 批量落库：</strong>Kafka KRaft 消费者按 <code>account_id ASC</code> 有序加锁批量写入 MySQL（单批最多 100 条）避免死锁，并将异常消息分流至分区死信队列（DLQ）。",
            "<strong>全链路幂等与漂移修复：</strong>强制 <code>Idempotency-Key</code> 结合 SHA-256 请求指纹防重，底层采用整数最小货币单位不可变复式分录，并内置 CAS 缓存漂移修复。",
          ],
          outcomes: [
            "k6 60 秒 / 200 并发压测实测 <strong>8,023.39 TPS</strong>，<strong>P99 延迟 38.14 ms</strong>。",
            "<strong>84/84 项 Testcontainers</strong> 并发竞态、混沌故障与契约测试在 CI 中全部通过。",
            "配套 Micrometer + Prometheus + 预置 Grafana 监控看板与 Swagger OpenAPI 文档。",
          ],
        },
      },
    },

    {
      id: "hirepilot",
      repoName: "HirePilot",
      category: "ai",
      layout: "wide",
      repoUrl: "https://github.com/pingwenchao/HirePilot",
      liveUrl: "https://hire-pilot-coral.vercel.app",
      liveType: "live",
      badge: { en: "Multi-Agent · Live", zh: "多智能体 · 已部署" },
      catLabel: { en: "AI Platform · Full-Stack", zh: "AI 平台 · 全栈" },
      title: { en: "HirePilot", zh: "HirePilot 多智能体简历筛选与反注水平台" },
      desc: {
        en: "Full-stack multi-agent technical resume screening and anti-inflation platform with LangGraph orchestration, code-level Hybrid RAG, and real-time SSE batch streaming.",
        zh: "全栈多智能体技术简历评估与反注水平台，集成 LangGraph 状态机编排、代码级混合检索 RAG 与实时 SSE 批量评估流。",
      },
      proof: {
        en: "LangGraph 4-Node · BM25 + pgvector HNSW · Redis Streams DLQ · 183 tests",
        zh: "LangGraph 四节点 · BM25 + pgvector HNSW · Redis Streams DLQ · 183 项测试",
      },
      tags: ["Python", "LangGraph", "FastAPI", "pgvector", "Redis Streams", "Next.js 15"],
      details: {
        en: {
          arch: [
            "<strong>4-Node LangGraph State Machine:</strong> Planner (batch-cached JD rubric) → Analyzer (Tier-1 LLM + Hybrid RAG + calibration memory) → Verifier (IP-pinned SSRF-hardened GitHub MCP check) → Reflector critic with bounded self-correction loops.",
            "<strong>Zero-Loss Async Queue:</strong> FastAPI gateway hashes uploads into Redis L1 parse cache and dispatches jobs via Redis Streams (<code>XREADGROUP</code> / <code>XAUTOCLAIM</code> / DLQ) with real-time SSE progress streaming.",
            "<strong>Enterprise & Evaluation Suite:</strong> 6 universal job families, blind screening mode, online eval A/B arena dashboard, workspace RBAC, SSRF-hardened webhooks, and Next.js 15 UI.",
          ],
          outcomes: [
            "<strong>183 automated tests</strong> and 13 SQL migrations verified continuously in GitHub Actions CI.",
            "Tiered LLM routing with sliding-window circuit breaker prevents cascading provider failures.",
            "Live production frontend deployed on Vercel at <code>hire-pilot-coral.vercel.app</code>.",
          ],
        },
        zh: {
          arch: [
            "<strong>LangGraph 四节点状态机：</strong>Planner（批次缓存 JD 评分标准）→ Analyzer（轻量模型 + 混合 RAG + 人工校准记忆）→ Verifier（IP 固定防 SSRF 的 GitHub MCP 核验）→ Reflector 批判审校与受控重评闭环。",
            "<strong>零丢失异步队列：</strong>FastAPI 网关对上传文件做 SHA-256 解析缓存，经 Redis Streams（<code>XREADGROUP</code> / <code>XAUTOCLAIM</code> / DLQ）调度并发 Worker，并通过 SSE 实时推送进度。",
            "<strong>企业级与评测体系：</strong>支持 6 大通用岗位族、盲评模式、在线模型/Rubric A/B Arena 评测看板、团队 RBAC、SSRF 加固 Webhook 与 Next.js 15 前端。",
          ],
          outcomes: [
            "累计 <strong>183 项自动化测试</strong>与 13 份数据库迁移脚本，持续通过 GitHub Actions CI。",
            "内置分级 LLM 路由与滑动窗口熔断器，有效抵御上游模型限流与超时。",
            "前端已部署至 Vercel（<code>hire-pilot-coral.vercel.app</code>）可直接访问。",
          ],
        },
      },
    },

    {
      id: "deai",
      repoName: "deai",
      category: "ai",
      layout: "third",
      repoUrl: "https://github.com/pingwenchao/deai",
      liveUrl: "https://github.com/pingwenchao/deai/releases/tag/v3.0.0",
      liveType: "release",
      badge: { en: "v3.0.0 · ★1", zh: "v3.0.0 · ★1" },
      catLabel: { en: "Agent Skill · NLP", zh: "Agent Skill · NLP" },
      title: { en: "DeAI", zh: "DeAI 降 AI 率与文风重构工具链" },
      desc: {
        en: "Zero-dependency Agent Skill for Claude Code, Codex, Cursor, and Antigravity to eliminate AI writing patterns while locking 100% factual fidelity.",
        zh: "面向 Claude Code / Codex / Cursor / Antigravity 的零第三方依赖中英双语 Skill，去除 AI 腔同时 100% 锁死事实数据与专业术语。",
      },
      proof: {
        en: "Zero deps Python · Fast-DetectGPT curvature · Lossless .docx Track Changes",
        zh: "零依赖 Python · Fast-DetectGPT 曲率热力图 · 无损 Word 修订模式回填",
      },
      tags: ["Python", "Zero-Deps", "NLP", "LaTeX AST", ".docx XML"],
      previews: [
        {
          src: "https://raw.githubusercontent.com/pingwenchao/deai/main/assets/ppl-heatmap-preview.png",
          caption: { en: "Sentence Predictability Heatmap", zh: "逐句热点热力图" },
        },
        {
          src: "https://raw.githubusercontent.com/pingwenchao/deai/main/assets/verify-diff-preview.png",
          caption: { en: "Side-by-Side Verification Diff Gate", zh: "并排 Diff 与门禁报告" },
        },
      ],
      details: {
        en: {
          arch: [
            "<strong>Statistical & Syntactic Diagnostics:</strong> Zero-dependency scanner measuring sliding-window burstiness, Chinese clause-pacing variance, Fast-DetectGPT conditional curvature, and per-sentence predictability heatmaps.",
            "<strong>Best-of-N Refiner & Voice Fingerprinting:</strong> Rewrites templates against the author's own writing style fingerprint with strict term locking and an epistemic certainty / negation diff gate.",
            "<strong>Document-Native Pipelines:</strong> Native LaTeX (<code>.tex</code>) AST protected-span locking and lossless Microsoft Word (<code>.docx</code>) Track Changes (<code>&lt;w:ins&gt;</code>/<code>&lt;w:del&gt;</code>) XML patcher.",
          ],
          outcomes: [
            "Published <strong>v3.0.0</strong> with reproducible 10-case benchmark corpus and CI validation gate.",
            "Generates interactive HTML perplexity heatmaps and side-by-side verification diff reports with zero pip installs.",
          ],
        },
        zh: {
          arch: [
            "<strong>统计与句法双重诊断：</strong>零依赖扫描引擎融合滑动窗口突发性、中文分句节奏方差、Fast-DetectGPT 条件概率曲率与逐句可预测性热点热力图。",
            "<strong>Best-of-N 精炼与个人声纹：</strong>提取作者个人写作指纹并锁定专业术语，配套事实确定性/否定边界 Diff 门禁，杜绝改写失真或滑向口语化。",
            "<strong>原生文档级处理：</strong>支持 LaTeX（<code>.tex</code>）AST 保护区锁定与无损 Word（<code>.docx</code>）修订模式（<code>&lt;w:ins&gt;</code>/<code>&lt;w:del&gt;</code>）直接回填。",
          ],
          outcomes: [
            "已发布 <strong>v3.0.0</strong>，附带 10 组可复现中英基准测试集与自动化 CI 校验门禁。",
            "零第三方依赖即可生成可视化逐句热力图与并排校验 HTML Diff 报告。",
          ],
        },
      },
    },

    {
      id: "doraemon-ai",
      repoName: "doraemon-ai",
      category: "ai",
      layout: "third",
      repoUrl: "https://github.com/pingwenchao/doraemon-ai",
      liveUrl: "https://github.com/pingwenchao/doraemon-ai/releases/tag/v1.0.0",
      liveType: "release",
      badge: { en: "v1.0.0 · CI Passing", zh: "v1.0.0 · CI 通过" },
      catLabel: { en: "Voice AI · Desktop", zh: "语音 AI · 桌面伴侣" },
      title: { en: "Doraemon AI", zh: "Doraemon AI 哆啦A梦桌宠伴侣" },
      desc: {
        en: "Hardware-decoupled AI desktop companion featuring streaming voice conversation, semantic long-term memory, emotion state machine, and MCP 4D-Pocket tools.",
        zh: "前后端与硬件解耦的自研 AI 哆啦A梦伴侣，具备低延迟流式语音对话、语义长期记忆、情绪状态机与 MCP 四次元口袋道具生态。",
      },
      proof: {
        en: "v1.0.0 · SenseVoice/VAD · Streaming TTS · Electron + Pi/ESP32 protocol",
        zh: "v1.0.0 · SenseVoice/VAD · 流式 TTS · Electron + 树莓派/ESP32 协议",
      },
      tags: ["Python", "FastAPI", "WebSocket", "MCP", "Electron", "Three.js"],
      details: {
        en: {
          arch: [
            "<strong>Soul-First Decoupled Architecture:</strong> FastAPI + WebSocket brain supports DeepSeek, Gemini, Ollama, and OpenAI-compatible backends with automatic vision routing on screen captures.",
            "<strong>Real-Time Voice & Emotion Engine:</strong> SenseVoice ASR + Silero VAD + offline openWakeWord + sentence-level parallel streaming TTS with instant barge-in interruption and lip-sync.",
            "<strong>Multi-Embodiment Clients:</strong> Transparent borderless Electron desktop pet supporting SVG / 3D (VRM/GLB) / Live2D avatars plus a unified hardware WebSocket protocol for Raspberry Pi & ESP32.",
          ],
          outcomes: [
            "Released <strong>v1.0.0</strong> with GitHub Actions CI passing across all 4 roadmap milestones (Issues #1–#8).",
            "Persistent SQLite + semantic memory with automated daily observation diary and proactive reminders.",
          ],
        },
        zh: {
          arch: [
            "<strong>“先造灵魂、再造身体”解耦架构：</strong>FastAPI + WebSocket 大脑统一接入 DeepSeek / Gemini / 本地 Ollama，截屏提问时自动路由至视觉模型。",
            "<strong>低延迟流式语音与情绪状态机：</strong>集成 SenseVoice 识别、Silero VAD、离线唤醒词与句级并行流式 TTS，支持跨分片情绪标签解析、音量驱动嘴型同步与随时打断。",
            "<strong>多端虚拟/实体躯体：</strong>Electron 透明无边框悬浮桌宠支持 SVG / 3D (Three.js/VRM/GLB) / Live2D 切换，并预留树莓派 / ESP32 硬件客户端统一协议。",
          ],
          outcomes: [
            "已正式发布 <strong>v1.0.0</strong> 并接入 GitHub Actions CI，4 大里程碑（Issue #1–#8）全部完成。",
            "具备 SQLite + 语义向量长期记忆、每日观察日记与定时主动关怀提醒机制。",
          ],
        },
      },
    },

    {
      id: "spendwise",
      repoName: "Group2_SpendWise",
      category: "apps",
      layout: "third",
      repoUrl: "https://github.com/pingwenchao/Group2_SpendWise",
      liveUrl: "https://github.com/pingwenchao/Group2_SpendWise/releases/tag/v3.0.2",
      liveType: "release",
      badge: { en: "v3.0.2 · APK CI", zh: "v3.0.2 · 自动发版" },
      catLabel: { en: "Mobile · Fintech", zh: "移动应用 · 个人财务" },
      title: { en: "SpendWise", zh: "SpendWise 离线优先学生财务应用" },
      desc: {
        en: "Offline-first Flutter expense & receipt tracker with SQLite primary storage, Firebase cloud sync, Gemini 2.5 Flash AI advisor, and Family Groups AA bill splitting.",
        zh: "离线优先的 Flutter 学生财务与小票管理应用，基于 SQLite 本地主库 + Firebase 云同步，内置 Gemini 2.5 Flash AI 顾问与家庭群组 AA 分账。",
      },
      proof: {
        en: "v3.0.2 · 8 Currencies · Gemini Receipt OCR · Auto Release APK CI",
        zh: "v3.0.2 · 8 国货币 · Gemini 小票识别 · 自动发布 Release APK",
      },
      tags: ["Flutter", "Dart", "SQLite", "Firebase", "Gemini 2.5", "GitHub Actions"],
      details: {
        en: {
          arch: [
            "<strong>Offline-First Sync Engine:</strong> Integer-sen SQLite v4 primary ledger with deterministic UUID v5 defaults, conflict-safe Cloud Firestore sync, and progressive &lt;150 KB receipt thumbnail compression.",
            "<strong>AI Financial Advisor & OCR:</strong> PII-free ledger context builder powers Gemini 2.5 Flash multi-turn Q&A and 1-tap receipt auto-fill, with automatic Offline Smart Mode fallback.",
            "<strong>Collaborative Finance & Release Automation:</strong> Real-time Family Groups with hardened Firestore rules, AA bill splitting, 8-currency FX, Mint Aura v3 UI, and 2-stage CI publishing versioned APKs.",
          ],
          outcomes: [
            "Shipped <strong>v3.0.2</strong> with Apple Wallet emerald icon, simplified 2-button header, clear quota labels, Mint Aura polish, and automated Release APK CI.",
            "Accessible Text-to-Speech monthly summaries and multi-currency export (CSV / PDF).",
          ],
        },
        zh: {
          arch: [
            "<strong>离线优先同步架构：</strong>以整数分精度 SQLite v4 为本地主库，结合确定性 UUID v5 分类、Cloud Firestore 双向同步与 &lt;150 KB 渐进式小票缩略图压缩。",
            "<strong>Gemini AI 财务顾问与识别：</strong>无 PII 账本上下文构建器驱动 Gemini 2.5 Flash 多轮问答与拍照小票一键填充，断网自动回退本地智能模式。",
            "<strong>协作分账与自动化发布：</strong>实时家庭群组与加固 Firestore 规则、AA 账单分摊、8 币种汇率换算、Mint Aura v3 视觉设计，以及两阶段 CI 自动打包发布版本化 APK。",
          ],
          outcomes: [
            "已迭代至 <strong>v3.0.2</strong>，升级 Apple Wallet 翡翠绿图标、双按钮顶栏、清晰配额标签与 Mint Aura 细节打磨，CI/CD 自动分发 Release APK。",
            "支持无障碍月度语音财务播报（TTS）与多币种 CSV / PDF 导出。",
          ],
        },
      },
    },

    {
      id: "tmall-lakehouse",
      repoName: "CCS4406_Group_Project_Tmall",
      category: "backend",
      layout: "full",
      repoUrl: "https://github.com/pingwenchao/CCS4406_Group_Project_Tmall",
      liveUrl: "https://ccs4406groupprojecttmall-vw59rpxdchtafvhtrftavg.streamlit.app/",
      liveType: "live",
      badge: { en: "Live BI Dashboard", zh: "在线 BI 看板" },
      catLabel: { en: "Big Data · Lakehouse", zh: "大数据 · 湖仓一体" },
      title: { en: "Tmall Double-11 Repeat-Buyer Lakehouse", zh: "天猫双十一复购预测大数据湖仓平台" },
      desc: {
        en: "End-to-end Big Data analytics pipeline built on Medallion Parquet Data Lake, Apache Spark 3.5 MLlib, MongoDB 7.0 / Atlas, and a 6-tab Streamlit executive BI dashboard.",
        zh: "端到端大数据分析与复购预测管道，贯通 Medallion Parquet 湖仓、Apache Spark 3.5 MLlib、MongoDB 7.0 / Atlas 与 6 页签在线 Streamlit 决策 BI 看板。",
      },
      proof: {
        en: "54.93M events · 260,864 × 36 Gold matrix · Buyer-disjoint split · 1,000× Bootstrap CI",
        zh: "54.93M 行为日志 · 260,864 × 36 黄金特征矩阵 · 零泄露切分 · 1000 次 Bootstrap 置信区间",
      },
      tags: ["PySpark 3.5", "Spark MLlib", "Parquet Lake", "MongoDB Atlas", "Streamlit", "Plotly"],
      details: {
        en: {
          arch: [
            "<strong>Medallion Bronze → Silver → Gold Lakehouse:</strong> Explicit StructType PySpark ingestion into monthly Snappy Parquet partitions, full null/duplicate/leakage audit (excluding post-Nov-11 clicks), producing a 260,864 × 36 zero-null Gold feature matrix.",
            "<strong>Leakage-Free Modeling & Segmentation:</strong> Buyer-disjoint 60/20/20 split across Logistic Regression, Random Forest, and GBT classifiers with demographic ablation, 1,000× buyer-level Bootstrap 95% CIs, and K-Means persona clustering.",
            "<strong>Cloud BI Serving:</strong> Publishes 5 indexed MongoDB Atlas collections (212k user profiles + 52k scored pairs) serving a 6-tab Streamlit + Plotly dashboard with cohort filtering and What-If attribution.",
          ],
          outcomes: [
            "Processed <strong>54.93M user behavior events</strong> cleanly from SHA-256 verified raw archive to cloud BI serving.",
            "Deployed publicly on <strong>Streamlit Cloud + MongoDB Atlas</strong> with instant indexed user lookup and model switcher.",
          ],
        },
        zh: {
          arch: [
            "<strong>Medallion 青铜→白银→黄金湖仓：</strong>显式 StructType PySpark 入湖并按月 Snappy 分区压缩，完成全列空值/重复/时间穿越审计（剔除双十一后泄露点击），生成 260,864 × 36 零空值黄金特征矩阵。",
            "<strong>零泄露建模与人群分群：</strong>按买家严格互斥的 60/20/20 切分训练 LR / RF / GBT 分类器，配合特征消融、1,000 次买家级 Bootstrap 95% 置信区间与 K-Means 客群画像聚类。",
            "<strong>在线云端 BI 服务：</strong>将 5 个带索引的 MongoDB Atlas 集合（21.2 万用户画像 + 5.2 万打分样本）接入 6 页签 Streamlit + Plotly 看板，支持全局客群筛选、模型实时切换与 ROI 归因模拟。",
          ],
          outcomes: [
            "端到端处理 <strong>5,493 万条平台行为事件</strong>，全链路可复现并支持 Google Colab 一键运行。",
            "已部署至 <strong>Streamlit Cloud + MongoDB Atlas</strong>，支持毫秒级索引查询与实时策略推演。",
          ],
        },
      },
    },
  ],

  archive: [
    {
      name: "CCS4600-Mini-Project-Group7-LFB",
      url: "https://github.com/228163-Leo/CCS4600-Mini-Project-Group7-LFB",
      lang: "Jupyter / Python",
      desc: {
        en: "London Fire Brigade 6-min SLA-breach prediction & demand projection — Ch6 baseline modeling, leakage/SMOTE ablations, and IF-THEN rule mining (PR #21).",
        zh: "伦敦消防局（LFB）6 分钟 SLA 违约预测与需求预测小组项目，负责 Ch 6 基准建模、数据泄露/SMOTE 消融与 IF-THEN 规则挖掘（PR #21）。",
      },
    },
    {
      name: "hire-candidate-grabber",
      url: "https://github.com/pingwenchao/hire-candidate-grabber",
      lang: "JavaScript",
      desc: {
        en: "Tampermonkey userscript for Feishu Hire — reduces 100-candidate logging from ~30 min to 1–2 min with JSON/CSV export & checkpoint resume.",
        zh: "飞书招聘候选人一键采集油猴脚本，支持断点续抓、联系方式补全与 JSON/CSV 导出，将 100 人录入耗时从 30 分钟缩至 1–2 分钟。",
      },
    },
    {
      name: "CCS4600-Klang-Valley-Transit-Analytics",
      url: "https://github.com/pingwenchao/CCS4600-Klang-Valley-Transit-Analytics",
      lang: "Jupyter / Python",
      desc: {
        en: "Klang Valley public transport ridership analytics & 6-month demand projection integrating Rapid KL, data.gov.my, and Open-Meteo weather data.",
        zh: "马来西亚巴生谷公共交通客流分析与 6 个月需求预测，融合 Rapid KL、data.gov.my 与 Open-Meteo 气象数据。",
      },
    },
    {
      name: "CCS4202_GroupProject_ApexAlgorithms-DroneRescue",
      url: "https://github.com/pingwenchao/CCS4202_GroupProject_ApexAlgorithms-DroneRescue",
      lang: "Java",
      desc: {
        en: "0/1 Knapsack optimization simulator for emergency drone rescue scheduling comparing Greedy heuristics against exact Dynamic Programming.",
        zh: "面向应急无人机救援调度的 0/1 背包算法仿真系统，系统对比贪心启发式与精确动态规划策略。",
      },
    },
    {
      name: "TaskForce-Project",
      url: "https://github.com/pingwenchao/TaskForce-Project",
      lang: "Java · Spring Boot",
      desc: {
        en: "Web-based collaborative task management application built with Spring Boot.",
        zh: "基于 Spring Boot 构建的 Web 协作任务管理系统。",
      },
    },
  ],

  stack: [
    {
      title: { en: "Languages", zh: "编程语言" },
      items: ["Java (17+)", "Python (3.12)", "TypeScript / JavaScript", "Dart", "SQL"],
    },
    {
      title: { en: "Backend & Distributed", zh: "后端与分布式" },
      items: [
        "Spring Boot 3 · FastAPI",
        "MySQL 8 · PostgreSQL (pgvector)",
        "Redis (Lua · Streams)",
        "Apache Kafka (KRaft)",
        "Docker · Testcontainers · k6",
      ],
    },
    {
      title: { en: "AI & Agent Systems", zh: "AI 与智能体" },
      items: [
        "LangGraph Multi-Agent",
        "Hybrid RAG (BM25 + HNSW + RRF)",
        "Model Context Protocol (MCP)",
        "Gemini · DeepSeek · OpenAI APIs",
        "SenseVoice · Spark MLlib",
      ],
    },
    {
      title: { en: "Frontend, Mobile & Data", zh: "前端、移动与数据" },
      items: [
        "Next.js 15 · Vanilla Web",
        "Flutter · SQLite · Firebase",
        "Electron · Three.js",
        "PySpark · Parquet · MongoDB",
        "Streamlit · GitHub Actions CI/CD",
      ],
    },
  ],
};

/**
 * Eureka Authentic Interactive & Auto-Playing Product Demo (macOS Desktop Style)
 * Fully Bilingual (English default "en", live Chinese "zh" synced with site language toggle)
 * - 100% system Lucide/Eureka SVG icons (zero raw emoji UI icons)
 * - Random default guest avatar from Eureka's 8 system guest avatars
 * - Real Eureka preset bot SVG avatars with synced blink + jump animations (from SubagentReplyAvatar.tsx)
 * - Real Partner navigation icon doze / wake-jump / sleep-settle animations (from AppNavigation.module.css)
 * - 4 completely fictional scenarios (Home & Code, Extensions, Automation, Partner)
 */

const SCENE_ORDER = ["code", "extensions", "automation", "partner"];

const GUEST_AVATARS = Array.from(
  { length: 8 },
  (_, i) => `./assets/demo-avatars/guest/guest-avatar-${i + 1}.jpg`
);

const BOT_AVATARS = {
  athena: "./assets/demo-avatars/bots/16-athena.svg",
  ada: "./assets/demo-avatars/bots/07-ada.svg",
  astronomer: "./assets/demo-avatars/bots/27-the-astronomer.svg",
  socrates: "./assets/demo-avatars/bots/08-socrates.svg"
};

/* ---------- Bilingual Demo Content Packs (100% Fictional in Both EN & ZH) ---------- */
const DEMO_COPY = {
  en: {
    autoBtn: "⏸ Auto",
    playBtn: "▶ Play",
    autoAria: "Pause auto-play",
    playAria: "Resume auto-play",
    guestTitle: "Guest account",
    scenes: {
      code: {
        pill: "01 · Home & Code",
        sub: "Task conversation, edited file summary & inline diff"
      },
      extensions: {
        pill: "02 · Extensions",
        sub: "Search organization skills & install in one click"
      },
      automation: {
        pill: "03 · Automation",
        sub: "Step-by-step workflow scrubber, results table & logs"
      },
      partner: {
        pill: "04 · Partner",
        sub: "Create a recurring scheduled task & manage runs"
      }
    },
    code: {
      newTask: "New task",
      tasksTab: "Tasks",
      filesTab: "Files",
      recentTasks: "Recent tasks",
      last30: "Last 30 days",
      taskList: [
        "Tighten jump physics in hero.ts",
        "Add cloud parallax layer to stage 2",
        "Tune title screen chiptune loop",
        "Draft arcade high-score board",
        "Fix wall-slide dust particles",
        "Export pixel font atlas metrics"
      ],
      title: "Tighten jump physics in hero.ts",
      userMsg:
        "The jump in <code>src/physics/hero.ts</code> feels too floaty. Increase gravity and add a small dust puff on landing.",
      time1: "Today 14:15",
      time2: "Today 14:16",
      processSummary: "Process details · 4 stages · 3 tool calls",
      processLines: [
        "<code>read_file</code> src/physics/hero.ts (lines 1–64)",
        "<code>edit_file</code> src/physics/hero.ts (+4 -1)",
        "<code>run_command</code> npm test -- physics · 14/14 passed"
      ],
      proseLead: "Updated <strong>src/physics/hero.ts</strong>.",
      proseBullets: [
        "Raised <code>GRAVITY</code> from <code>640</code> to <code>980</code> for a snappier jump arc.",
        "Added a 6-particle landing dust puff and subtle squash-and-stretch.",
        "Ran <code>npm test -- physics</code> — all 14 physics tests passed."
      ],
      editedOne: "Edited 1 file",
      usage: "654 in · 168 out · 21,902 cache R",
      placeholder: "Describe your idea...",
      effortLabel: "Effort",
      effortVal: "High",
      send: "Send",
      justNow: "Just now",
      replyHint:
        "Nice prompt! Download Eureka Desktop to inspect files, apply edits, and run tests on your own local projects."
    },
    ext: {
      sidebarTitle: "Organization extensions",
      global: "Global",
      project: "Project",
      plugins: "Plugins",
      skills: "Skills",
      mcp: "MCP",
      installed: "Installed",
      reload: "Reload",
      allCap: "All capabilities",
      searchPh: "Search capabilities, tags, authors, or departments...",
      details: "Details",
      install: "Install",
      installing: "Installing...",
      manage: "Manage",
      autoQuery: "arcade",
      empty: (q) => `No fictional skills matched "<strong>${q}</strong>". Try "arcade" or clear search.`,
      catalog: [
        {
          id: "pixel-atlas",
          name: "Pixel Atlas Helper",
          iconKey: "sparkles",
          tint: "#1b3a4b",
          iconColor: "#7dd3fc",
          type: "Skills",
          desc: "Packs sprite sheets, trims alpha edges, and verifies frame timing for 2D arcade prototypes.",
          tags: ["Sprites", "Arcade", "Assets"],
          author: "Maya · Game Lab",
          installed: true
        },
        {
          id: "arcade-physics",
          name: "Arcade Physics Tuner",
          iconKey: "zap",
          tint: "#28294a",
          iconColor: "#a5b4fc",
          type: "Skills",
          desc: "Benchmarks jump curves, coyote time, and landing squash parameters across level presets.",
          tags: ["Physics", "Arcade", "Testing"],
          author: "Leo · Indie Studio",
          installed: false
        },
        {
          id: "socratic-coach",
          name: "Socratic Prompt Coach",
          avatarSrc: BOT_AVATARS.socrates,
          tint: "#2e2c26",
          type: "Skills",
          desc: "Clarifies goals, edge cases, and acceptance criteria through concise questions before coding.",
          tags: ["Planning", "Prompts", "Review"],
          author: "Nora · Core",
          installed: true
        },
        {
          id: "comic-sorter",
          name: "Storybook Panel Sorter",
          iconKey: "bookOpen",
          tint: "#26362b",
          iconColor: "#86efac",
          type: "Skills",
          desc: "Numbers hand-drawn panels, cleans blank scans, and exports print-ready chapter bundles.",
          tags: ["Comics", "Layout", "Export"],
          author: "Sam · Creative",
          installed: false
        },
        {
          id: "chiptune-synth",
          name: "Chiptune Loop Synth",
          iconKey: "music",
          tint: "#35263d",
          iconColor: "#d8b4fe",
          type: "Skills",
          desc: "Composes lightweight 8-bit sound effects and seamless retro loops with zero dependencies.",
          tags: ["Audio", "Arcade", "8-bit"],
          author: "Kai · Sound Lab",
          installed: false
        },
        {
          id: "potluck-formatter",
          name: "Potluck Recipe Formatter",
          iconKey: "utensils",
          tint: "#22382c",
          iconColor: "#6ee7b7",
          type: "Skills",
          desc: "Standardizes ingredient lists, dietary badges, and serving counts into clean Markdown tables.",
          tags: ["Docs", "JSON", "Templates"],
          author: "Iris · Community",
          installed: false
        }
      ]
    },
    auto: {
      sidebarTitle: "Automation",
      myApps: "My apps",
      market: "Market",
      installed: "Installed",
      apps: [
        { id: "potluck", name: "Weekly Potluck Planner", iconKey: "workflow", tint: "#2d3460", color: "#93c5fd" },
        { id: "sprite", name: "Pixel Sprite Renamer", iconKey: "sparkles", tint: "#1e3a38", color: "#6ee7b7" },
        { id: "comic", name: "Comic Panel Sorter", iconKey: "bookOpen", tint: "#432931", color: "#fda4af" },
        { id: "boardgame", name: "Boardgame Night Picker", iconKey: "dice", tint: "#3a3220", color: "#fcd34d" }
      ],
      appTitle: "Weekly Potluck Planner",
      configure: "Configure",
      runBtn: "Run Pipeline",
      runningBtn: "Running...",
      statusRunning: "Running",
      statusCompleted: "Completed",
      statusReady: "Ready",
      totalSteps: "6 steps",
      completedSteps: (n) => `${n} steps completed`,
      runTime: "Today, 2:18 PM",
      workflowTitle: "Workflow · Run Pipeline",
      follow: "Follow execution",
      stepPrefix: (n) => `Step ${n}/6`,
      inspectIo: "Inspect I/O",
      resultsTab: "Results",
      logsTab: "Logs",
      download: "Download",
      cols: ["Course", "Dish ID", "Dish Name", "Contributor"],
      steps: [
        { idx: "01", name: "Parse Notes", tag: "Script", ms: "9ms", summary: "Loaded 36 raw rows from potluck_notes.csv." },
        { idx: "02", name: "Clean Rows", tag: "Script", ms: "6ms", summary: "Trimmed whitespace and removed 4 duplicate entries." },
        { idx: "03", name: "Filter Diet", tag: "Rule", ms: "14ms", summary: "Tagged vegetarian-friendly & nut-free options." },
        { idx: "04", name: "Balance Courses", tag: "AI Step", ms: "310ms", summary: "Balanced 4 mains, 4 sides, 3 desserts, 1 drink." },
        { idx: "05", name: "Build Summary", tag: "Template", ms: "18ms", summary: "Generated potluck_summary.md for group chat." },
        { idx: "06", name: "Export JSON", tag: "Script", ms: "11ms", summary: "Export complete: 12 balanced dishes ready." }
      ],
      results: [
        { course: "Main", id: "PTL-104", dish: "Roasted Mushroom Risotto", contributor: "Maya · Studio A" },
        { course: "Main", id: "PTL-108", dish: "Lemon Herb Focaccia", contributor: "Leo · Studio B" },
        { course: "Main", id: "PTL-111", dish: "Charred Eggplant Pasta", contributor: "Nora · Library" },
        { course: "Side", id: "PTL-112", dish: "Crispy Sesame Snap Peas", contributor: "Sam · Workshop" },
        { course: "Side", id: "PTL-115", dish: "Heirloom Tomato Salad", contributor: "Iris · Garden" },
        { course: "Dessert", id: "PTL-119", dish: "Honey Fig Galette", contributor: "Kai · Sound Lab" },
        { course: "Dessert", id: "PTL-122", dish: "Matcha Shortbread Bites", contributor: "Mina · Arcade" },
        { course: "Drink", id: "PTL-124", dish: "Spiced Pear Botanical Fizz", contributor: "Owen · Commons" }
      ],
      logs: [
        { time: "14:18:01", msg: "Starting Weekly Potluck Planner v1.2.0 (6 steps)" },
        { time: "14:18:01", msg: "[01 Parse Notes] Read potluck_notes.csv — 36 rows parsed" },
        { time: "14:18:01", msg: "[02 Clean Rows] Normalized titles and dropped 4 duplicates" },
        { time: "14:18:02", msg: "[03 Filter Diet] Verified vegetarian-friendly & allergen flags" },
        { time: "14:18:02", msg: "[04 Balance Courses] Grouped 12 dishes across 4 course slots" },
        { time: "14:18:02", msg: "[05 Build Summary] Rendered potluck_summary.md (1.4 KB)" },
        { time: "14:18:03", msg: "[06 Export JSON] Wrote potluck_menu.json (3.8 KB) — Completed", ok: true }
      ]
    },
    partner: {
      sidebarTitle: "Partner",
      buddies: ["Athena", "Ada", "Stargazer"],
      tabs: { chat: "Chat", tasks: "Tasks", settings: "Settings" },
      tasksTitle: "Tasks",
      task1Name: "Monday Book-Club Prompts",
      task1Meta: (runs) => `Every Monday · 09:00 · Next run Mon 09:00${runs > 0 ? ` · Ran ${runs}x` : ""}`,
      task2Name: "Friday Indie Game Digest",
      task2Meta: "Every Friday · 17:00 · Next run Fri 17:00",
      enabled: "Enabled",
      paused: "Paused",
      pause: "Pause",
      resume: "Resume",
      runNow: "Run now",
      settingsTitle: "Partner Settings",
      personaLabel: "Persona",
      personaDesc: "Warm, curious book-club & reading companion who drafts weekly prompts.",
      modelLabel: "Model",
      modelDesc: "eureka-coder-2 · Effort Medium",
      toolsLabel: "Tools",
      toolsDesc: "Read-only workspace files · Local scheduler",
      userMsg:
        "Every Monday at 09:00, check our fictional book-club reading list, pick 3 fun discussion prompts, and drop a short note here.",
      time: "Today 14:21",
      aiIntro:
        "I've prepared a recurring task for <strong>Monday Book-Club Prompts</strong>. Review the schedule below and confirm to activate it.",
      cardCreatedTitle: "Scheduled task created",
      cardConfirmTitle: "Confirm scheduled task",
      cardSubSuffix: " · Every Monday 09:00",
      deliveredHere: "Delivered to this chat",
      manageTasks: "Manage tasks",
      cardInstr:
        "Read <code>reading_list.md</code>, select 3 playful discussion prompts, and post a brief summary to this chat.",
      dl: [
        ["Schedule", "Every Monday 09:00 · Local time"],
        ["First run", "Mon, 09:00"],
        ["Capability", "Read-only workspace tools"],
        ["Delivery", "This chat"]
      ],
      edit: "Edit",
      create: "Create",
      afterCreate:
        "All set! <strong>Monday Book-Club Prompts</strong> is active. Click <strong>Manage tasks</strong> anytime to pause or trigger a manual run.",
      composerPh: "Message Athena",
      send: "Send",
      replyHint:
        "Sounds great! In Eureka Desktop, Athena can turn that into a live scheduled task right in this chat."
    }
  },

  zh: {
    autoBtn: "⏸ 自动",
    playBtn: "▶ 播放",
    autoAria: "暂停自动演示",
    playAria: "继续自动演示",
    guestTitle: "游客账号",
    scenes: {
      code: {
        pill: "01 · 主页与编码",
        sub: "任务对话、文件改动汇总与行内 Diff"
      },
      extensions: {
        pill: "02 · 扩展安装",
        sub: "搜索组织技能并一键安装启用"
      },
      automation: {
        pill: "03 · 自动化运行",
        sub: "分段步骤进度、结果数据表与运行日志"
      },
      partner: {
        pill: "04 · 智能搭子",
        sub: "对话创建本机定时任务并随时管理"
      }
    },
    code: {
      newTask: "新建任务",
      tasksTab: "任务",
      filesTab: "文件",
      recentTasks: "最近任务",
      last30: "最近 30 天",
      taskList: [
        "优化 hero.ts 中的角色跳跃手感",
        "为第 2 关添加云层视差滚动",
        "微调标题界面的 8-bit 循环配乐",
        "起草街机排行榜计分板",
        "修复贴墙滑行时的烟尘粒子",
        "导出像素字体图集度量表"
      ],
      title: "优化 hero.ts 中的角色跳跃手感",
      userMsg:
        "<code>src/physics/hero.ts</code> 里的跳跃感觉太飘了，帮我加大一点重力，并在落地时加一个小尘土特效。",
      time1: "今天 14:15",
      time2: "今天 14:16",
      processSummary: "过程详情 · 4 个阶段 · 3 次工具调用",
      processLines: [
        "<code>read_file</code> src/physics/hero.ts（第 1–64 行）",
        "<code>edit_file</code> src/physics/hero.ts（+4 -1）",
        "<code>run_command</code> npm test -- physics · 14/14 通过"
      ],
      proseLead: "已更新 <strong>src/physics/hero.ts</strong>。",
      proseBullets: [
        "将重力常量 <code>GRAVITY</code> 从 <code>640</code> 提升至 <code>980</code>，跳跃抛物线更干脆利落。",
        "在角色落地瞬间加入了 6 粒子扬尘特效与轻微挤压回弹动画。",
        "已运行 <code>npm test -- physics</code>，14 项物理单测全部通过。"
      ],
      editedOne: "已编辑 1 个文件",
      usage: "输入 654 · 输出 168 · 缓存读取 21,902",
      placeholder: "描述你的想法...",
      effortLabel: "思考深度",
      effortVal: "高",
      send: "发送",
      justNow: "刚刚",
      replyHint:
        "好点子！下载 Eureka 桌面端，即可直接在你自己的本地项目上读代码、改文件并跑测试。"
    },
    ext: {
      sidebarTitle: "组织扩展",
      global: "全局",
      project: "项目",
      plugins: "插件",
      skills: "技能",
      mcp: "MCP",
      installed: "已安装",
      reload: "重载",
      allCap: "全部能力",
      searchPh: "搜索能力名称、标签、作者或团队...",
      details: "查看详情",
      install: "安装",
      installing: "安装中...",
      manage: "管理",
      autoQuery: "街机",
      empty: (q) => `没有找到匹配“<strong>${q}</strong>”的虚构技能，试试搜索“街机”或清空关键词。`,
      catalog: [
        {
          id: "pixel-atlas",
          name: "像素图集打包助手",
          iconKey: "sparkles",
          tint: "#1b3a4b",
          iconColor: "#7dd3fc",
          type: "技能",
          desc: "自动拼合精灵图集、裁切透明留白并校验 2D 街机原型帧率。",
          tags: ["精灵图", "街机", "美术"],
          author: "林溪 · 游戏工坊",
          installed: true
        },
        {
          id: "arcade-physics",
          name: "街机物理手感调优",
          iconKey: "zap",
          tint: "#28294a",
          iconColor: "#a5b4fc",
          type: "技能",
          desc: "对比不同关卡预设的跳跃曲线、土狼时间与落地挤压参数。",
          tags: ["物理", "街机", "测试"],
          author: "周屿 · 独立小组",
          installed: false
        },
        {
          id: "socratic-coach",
          name: "苏格拉底式提问教练",
          avatarSrc: BOT_AVATARS.socrates,
          tint: "#2e2c26",
          type: "技能",
          desc: "动手写代码前用几个精炼问题帮你理清目标、边界条件与验收标准。",
          tags: ["规划", "提问", "评审"],
          author: "许诺 · 核心团队",
          installed: true
        },
        {
          id: "comic-sorter",
          name: "手绘分镜整理器",
          iconKey: "bookOpen",
          tint: "#26362b",
          iconColor: "#86efac",
          type: "技能",
          desc: "自动为漫画手稿编号、清理空白扫描页并导出可印刷合集。",
          tags: ["漫画", "排版", "导出"],
          author: "陈默 · 创意部",
          installed: false
        },
        {
          id: "chiptune-synth",
          name: "8-bit 街机音效合成",
          iconKey: "music",
          tint: "#35263d",
          iconColor: "#d8b4fe",
          type: "技能",
          desc: "零外部依赖生成轻量 8-bit 复古音效与无缝循环背景配乐。",
          tags: ["音频", "街机", "复古"],
          author: "阿凯 · 声学实验室",
          installed: false
        },
        {
          id: "potluck-formatter",
          name: "聚餐食谱排版器",
          iconKey: "utensils",
          tint: "#22382c",
          iconColor: "#6ee7b7",
          type: "技能",
          desc: "把零散的菜品报名统一整理为含过敏原标记与份数的规范表格。",
          tags: ["文档", "JSON", "模板"],
          author: "苏禾 · 社区组",
          installed: false
        }
      ]
    },
    auto: {
      sidebarTitle: "自动化",
      myApps: "我的应用",
      market: "市场",
      installed: "已安装",
      apps: [
        { id: "potluck", name: "周末聚餐排单器", iconKey: "workflow", tint: "#2d3460", color: "#93c5fd" },
        { id: "sprite", name: "像素精灵批量命名", iconKey: "sparkles", tint: "#1e3a38", color: "#6ee7b7" },
        { id: "comic", name: "漫画分镜自动排序", iconKey: "bookOpen", tint: "#432931", color: "#fda4af" },
        { id: "boardgame", name: "桌游之夜抽签器", iconKey: "dice", tint: "#3a3220", color: "#fcd34d" }
      ],
      appTitle: "周末聚餐排单器",
      configure: "配置参数",
      runBtn: "运行流程",
      runningBtn: "运行中...",
      statusRunning: "运行中",
      statusCompleted: "已完成",
      statusReady: "就绪",
      totalSteps: "共 6 步",
      completedSteps: (n) => `已完成 ${n} 步`,
      runTime: "今天 14:18",
      workflowTitle: "流程 · 菜单编排",
      follow: "跟随执行",
      stepPrefix: (n) => `第 ${n}/6 步`,
      inspectIo: "查看输入输出",
      resultsTab: "结果",
      logsTab: "日志",
      download: "下载",
      cols: ["分类", "菜品编号", "菜品名称", "提供者"],
      steps: [
        { idx: "01", name: "读取报名表", tag: "脚本", ms: "9ms", summary: "从 potluck_notes.csv 读取了 36 条原始报名。" },
        { idx: "02", name: "清洗去重", tag: "脚本", ms: "6ms", summary: "清理空白行并合并了 4 条重复菜品。" },
        { idx: "03", name: "忌口筛查", tag: "规则", ms: "14ms", summary: "已标注素食友好与无坚果菜品标签。" },
        { idx: "04", name: "均衡配菜", tag: "AI 步骤", ms: "310ms", summary: "均衡搭配了 4 道主菜、4 道配菜、3 道甜点与 1 款饮品。" },
        { idx: "05", name: "生成摘要", tag: "模板", ms: "18ms", summary: "已渲染群聊通知用的 potluck_summary.md。" },
        { idx: "06", name: "导出菜单", tag: "脚本", ms: "11ms", summary: "导出完成：共整理 12 道均衡菜品。" }
      ],
      results: [
        { course: "主菜", id: "PTL-104", dish: "黑松露烤蘑菇烩饭", contributor: "林溪 · 工作室 A" },
        { course: "主菜", id: "PTL-108", dish: "迷迭香柠檬佛卡夏", contributor: "周屿 · 工作室 B" },
        { course: "主菜", id: "PTL-111", dish: "炭烤茄子番茄意面", contributor: "许诺 · 书房组" },
        { course: "配菜", id: "PTL-112", dish: "芝麻脆拌甜豆荚", contributor: "陈默 · 工坊组" },
        { course: "配菜", id: "PTL-115", dish: "传家宝番茄罗勒沙拉", contributor: "苏禾 · 花园组" },
        { course: "甜点", id: "PTL-119", dish: "蜂蜜无花果薄派", contributor: "阿凯 · 声学组" },
        { course: "甜点", id: "PTL-122", dish: "宇治抹茶酥饼", contributor: "米娜 · 街机组" },
        { course: "饮品", id: "PTL-124", dish: "香料梨子气泡饮", contributor: "欧文 · 公共区" }
      ],
      logs: [
        { time: "14:18:01", msg: "启动 周末聚餐排单器 v1.2.0（共 6 步）" },
        { time: "14:18:01", msg: "[01 读取报名表] 解析 potluck_notes.csv — 共 36 条记录" },
        { time: "14:18:01", msg: "[02 清洗去重] 规范菜品名称并去除 4 条重复项" },
        { time: "14:18:02", msg: "[03 忌口筛查] 已完成素食友好与过敏原标记" },
        { time: "14:18:02", msg: "[04 均衡配菜] 已按 4 个餐别均衡分组 12 道菜品" },
        { time: "14:18:02", msg: "[05 生成摘要] 已渲染 potluck_summary.md（1.4 KB）" },
        { time: "14:18:03", msg: "[06 导出菜单] 已写入 potluck_menu.json（3.8 KB）— 执行完成", ok: true }
      ]
    },
    partner: {
      sidebarTitle: "搭子",
      buddies: ["雅典娜", "阿达", "观星者"],
      tabs: { chat: "对话", tasks: "任务", settings: "设置" },
      tasksTitle: "定时任务",
      task1Name: "周一读书会选题",
      task1Meta: (runs) => `每周一 · 09:00 · 下次运行 周一 09:00${runs > 0 ? ` · 已运行 ${runs} 次` : ""}`,
      task2Name: "周五独立游戏速递",
      task2Meta: "每周五 · 17:00 · 下次运行 周五 17:00",
      enabled: "已启用",
      paused: "已暂停",
      pause: "暂停",
      resume: "恢复",
      runNow: "立即运行",
      settingsTitle: "搭子设置",
      personaLabel: "人设与风格",
      personaDesc: "温和好奇的虚构读书会与阅读搭子，擅长每周提炼有趣的讨论题。",
      modelLabel: "指定模型",
      modelDesc: "eureka-coder-2 · 思考深度 中",
      toolsLabel: "授权能力",
      toolsDesc: "只读工作区文档 · 本机定时调度器",
      userMsg:
        "每周一早上 09:00，帮我读一下虚构读书会的书单，挑 3 个有趣的讨论问题，整理成短笔记发在这里。",
      time: "今天 14:21",
      aiIntro:
        "我已经为你准备好「<strong>周一读书会选题</strong>」循环定时任务，请核对下方时间与能力范围后点击创建。",
      cardCreatedTitle: "定时任务已创建",
      cardConfirmTitle: "确认定时任务",
      cardSubSuffix: " · 每周一 09:00",
      deliveredHere: "结果将送达当前对话",
      manageTasks: "管理任务",
      cardInstr:
        "读取 <code>reading_list.md</code>，挑选 3 个轻松有趣的讨论题，并将简短摘要发送到本对话。",
      dl: [
        ["执行频率", "每周一 09:00 · 本机时间"],
        ["首次运行", "下周一 09:00"],
        ["授权范围", "只读工作区文件"],
        ["投递位置", "当前对话"]
      ],
      edit: "修改",
      create: "创建",
      afterCreate:
        "搞定！「<strong>周一读书会选题</strong>」已生效，点击「<strong>管理任务</strong>」可随时暂停或手动试跑。",
      composerPh: "给雅典娜发消息...",
      send: "发送",
      replyHint:
        "没问题！在 Eureka 桌面端里，雅典娜可以直接把你的这句话变成一条可执行的本机定时任务。"
    }
  }
};

function getDemoLang() {
  return document.documentElement.getAttribute("data-lang") === "zh" ? "zh" : "en";
}

/* ---------- Lucide / Eureka System SVG Icons ---------- */
function ico(paths, size = 14) {
  return `<svg class="eu-svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

const ICONS = {
  arrowLeft: (s = 13) => ico(`<path d="m15 18-6-6 6-6"/>`, s),
  arrowRight: (s = 13) => ico(`<path d="m9 18 6-6-6-6"/>`, s),
  stepPrev: (s = 13) => ico(`<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>`, s),
  stepNext: (s = 13) => ico(`<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>`, s),
  panelLeft: (s = 15) => ico(`<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>`, s),
  panelRight: (s = 15) => ico(`<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>`, s),
  folder: (s = 14) => ico(`<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>`, s),
  squarePen: (s = 14) => ico(`<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>`, s),
  messageSquare: (s = 14) => ico(`<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>`, s),
  search: (s = 13) => ico(`<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>`, s),
  chevronDown: (s = 12) => ico(`<path d="m6 9 6 6 6-6"/>`, s),
  chevronRight: (s = 12) => ico(`<path d="m9 18 6-6-6-6"/>`, s),
  moreHorizontal: (s = 14) => ico(`<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>`, s),
  plus: (s = 14) => ico(`<path d="M5 12h14"/><path d="M12 5v14"/>`, s),
  cpu: (s = 13) => ico(`<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>`, s),
  send: (s = 13) => ico(`<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>`, s),
  fileDiff: (s = 15) => ico(`<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M12 7v8m-4-4h8M8 18h8"/>`, s),
  globe: (s = 13) => ico(`<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>`, s),
  plug: (s = 14) => ico(`<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>`, s),
  layers: (s = 14) => ico(`<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>`, s),
  mcp: (s = 14) => ico(`<rect width="7" height="7" x="14" y="3" rx="1"/><path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3"/>`, s),
  refresh: (s = 13) => ico(`<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>`, s),
  sliders: (s = 13) => ico(`<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>`, s),
  grid: (s = 13) => ico(`<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>`, s),
  list: (s = 13) => ico(`<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>`, s),
  eye: (s = 12) => ico(`<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>`, s),
  download: (s = 12) => ico(`<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>`, s),
  store: (s = 13) => ico(`<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/>`, s),
  workflow: (s = 14) => ico(`<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>`, s),
  play: (s = 12) => ico(`<polygon points="6 3 20 12 6 21 6 3"/>`, s),
  crosshair: (s = 13) => ico(`<circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/>`, s),
  check: (s = 14) => ico(`<path d="M20 6 9 17l-5-5"/>`, s),
  loader: (s = 14) => ico(`<path d="M21 12a9 9 0 1 1-6.219-8.56"/>`, s),
  braces: (s = 13) => ico(`<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>`, s),
  calendar: (s = 15) => ico(`<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>`, s),
  zap: (s = 15) => ico(`<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>`, s),
  bookOpen: (s = 15) => ico(`<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>`, s),
  music: (s = 15) => ico(`<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>`, s),
  utensils: (s = 14) => ico(`<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>`, s),
  sparkles: (s = 15) => ico(`<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>`, s),
  dice: (s = 14) => ico(`<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M16 8h.01"/><path d="M8 8h.01"/><path d="M8 16h.01"/><path d="M16 16h.01"/><path d="M12 12h.01"/>`, s)
};

/* ---------- Authentic Rail SVG Icons (from features/workspace/ui/Navigation*Icon.tsx) ---------- */
function renderRailIcon(id, selected, partnerPhase = "sleeping") {
  if (id === "code") {
    return selected
      ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z"/><path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/></svg>`;
  }
  if (id === "extensions") {
    return selected
      ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3a3 3 0 0 0-3 3v2.25a3 3 0 0 0 3 3h2.25a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3H6ZM15.75 3a3 3 0 0 0-3 3v2.25a3 3 0 0 0 3 3H18a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3h-2.25ZM6 12.75a3 3 0 0 0-3 3V18a3 3 0 0 0 3 3h2.25a3 3 0 0 0 3-3v-2.25a3 3 0 0 0-3-3H6ZM17.625 13.5a.75.75 0 0 0-1.5 0v2.625H13.5a.75.75 0 0 0 0 1.5h2.625v2.625a.75.75 0 0 0 1.5 0v-2.625h2.625a.75.75 0 0 0 0-1.5h-2.625V13.5Z"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="6.75" height="6.75" x="3.75" y="3.75" rx="2.25"/><rect width="6.75" height="6.75" x="13.5" y="3.75" rx="2.25"/><rect width="6.75" height="6.75" x="13.5" y="13.5" rx="2.25"/><rect width="6.75" height="6.75" x="3.75" y="13.5" rx="2.25"/></svg>`;
  }
  if (id === "automation") {
    return selected
      ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 0 1 .75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 0 1 9.75 22.5a.75.75 0 0 1-.75-.75v-4.131A15.838 15.838 0 0 1 6.382 15H2.25a.75.75 0 0 1-.75-.75 6.75 6.75 0 0 1 7.815-6.666ZM15 6.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z" clip-rule="evenodd"/><path d="M5.26 17.242a.75.75 0 1 0-.897-1.203 5.243 5.243 0 0 0-2.05 5.022.75.75 0 0 0 .625.627 5.243 5.243 0 0 0 5.022-2.051.75.75 0 1 0-1.202-.897 3.744 3.744 0 0 1-3.008 1.51c0-1.23.592-2.323 1.51-3.008Z"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.25c2.45 2.05 3.75 5.45 3.75 9.75 0 1.65-.45 2.75-1.25 3.5h-5c-.8-.75-1.25-1.85-1.25-3.5 0-4.3 1.3-7.7 3.75-9.75Z"/><path d="M8.3 12.25 5.25 14.75a1.5 1.5 0 0 0-.5 1.12V18.5l3.75-2"/><path d="M15.7 12.25 18.75 14.75a1.5 1.5 0 0 1 .5 1.12V18.5l-3.75-2"/><circle cx="12" cy="10" r="1.5"/><path d="M10.25 19.5c.45.85 1.05 1.25 1.75 1.25s1.3-.4 1.75-1.25"/></svg>`;
  }
  const svg = selected
    ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M2.9 11.9C2.9 6 6.8 2.2 12 2.2C17.2 2.2 21.1 6 21.1 11.9C21.1 15.9 20.75 19.3 19.65 20.35C18.55 21.4 17.05 19.3 15.7 20.15C14.35 21 13.45 21.8 12 21.8C10.55 21.8 9.65 21 8.3 20.15C6.95 19.3 5.45 21.4 4.35 20.35C3.25 19.3 2.9 15.9 2.9 11.9Z M5.49 12.13Q8.15 7.47 10.81 12.13A0.8 0.8 0 0 1 9.39 12.87Q8.15 9.93 6.91 12.87A0.8 0.8 0 0 1 5.49 12.13Z M13.19 12.13Q15.85 7.47 18.51 12.13A0.8 0.8 0 0 1 17.09 12.87Q15.85 9.93 14.61 12.87A0.8 0.8 0 0 1 13.19 12.13Z"/></svg>`
    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.8 13.3C3.8 7.9 7.3 4 12 4s8.2 3.9 8.2 9.3v5.7a2 2 0 0 1-2 2H5.8a2 2 0 0 1-2-2v-5.7Z"/><path d="M6.35 12.5Q8.15 14.5 9.95 12.5"/><path d="M14.05 12.5Q15.85 14.5 17.65 12.5"/></svg>`;
  return `<span class="eu-partner-rail-anim" data-phase="${partnerPhase}">${svg}</span>`;
}

/* ---------- Synced Preset Bot Avatar Blink & Jump Engine (Ported from SubagentReplyAvatar.tsx) ---------- */
const BOT_JUMP_DURATION = 1460;
const svgTextCache = new Map();
const animatedBlobCache = new Map();

function fetchBotSvg(src) {
  if (svgTextCache.has(src)) return svgTextCache.get(src);
  const p = fetch(src)
    .then((res) => {
      if (!res.ok) throw new Error("Failed to load bot avatar");
      return res.text();
    })
    .catch((err) => {
      svgTextCache.delete(src);
      throw err;
    });
  svgTextCache.set(src, p);
  return p;
}

function injectBotMotionCss(svg, mode) {
  if (mode === "blink") {
    return svg.replace(
      /<svg\b[^>]*>/,
      (tag) => `${tag}<style>
        .bot-body, .bot-eye { transform-box: fill-box; }
        .bot-body { transform-origin: 50% 92%; animation: body-idle 4.2s ease-in-out infinite; }
        .bot-eye { transform-origin: center; animation: eye-blink 3.8s ease-in-out infinite; }
        @keyframes body-idle {
          0%, 100% { transform: none; }
          50% { transform: translateY(-3px) scale(1.015); }
        }
        @keyframes eye-blink {
          0%, 84%, 100% { transform: scaleY(1); }
          88% { transform: scaleY(0.1); }
          92% { transform: scaleY(1); }
          95% { transform: scaleY(0.12); }
          98% { transform: scaleY(1); }
        }
      </style>`
    );
  }
  const timing = `${BOT_JUMP_DURATION}ms ease-in-out ${mode === "running" ? "infinite" : "1"}`;
  return svg.replace(
    /<svg\b[^>]*>/,
    (tag) => `${tag}<style>
      .bot-body, .bot-eye { transform-box: fill-box; }
      .bot-body { transform-origin: 50% 92%; animation: body-motion ${timing}; }
      .bot-eye { transform-origin: center; animation: eye-motion ${timing}; }
      @keyframes body-motion {
        0%, 100% { transform: none; }
        24% { transform: scale(1.035); }
        48% { transform: scale(1.075, 0.94); }
        68% { transform: translateY(-22px) rotate(-5deg); }
        88% { transform: scale(1.04, 0.965); }
      }
      @keyframes eye-motion {
        0%, 70%, 100% { transform: none; }
        25% { transform: translateX(6px); }
        37% { transform: translateX(6px) scaleY(0.13); }
        47% { transform: translateX(3px); }
      }
    </style>`
  );
}

async function getAnimatedBotUrl(src, mode) {
  const key = `${src}::${mode}`;
  if (mode !== "once" && animatedBlobCache.has(key)) {
    return animatedBlobCache.get(key);
  }
  const svg = await fetchBotSvg(src);
  const blobUrl = URL.createObjectURL(new Blob([injectBotMotionCss(svg, mode)], { type: "image/svg+xml" }));
  if (mode !== "once") {
    animatedBlobCache.set(key, blobUrl);
  }
  return blobUrl;
}

function hydrateAnimatedBotAvatars(rootEl) {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  rootEl.querySelectorAll("img[data-bot-src]").forEach((img) => {
    const src = img.getAttribute("data-bot-src");
    const defaultMode = img.getAttribute("data-bot-mode") || "blink";
    if (!src) return;

    void getAnimatedBotUrl(src, defaultMode)
      .then((url) => {
        if (img.isConnected) img.src = url;
      })
      .catch(() => {});

    const wrap = img.closest(".eu-bot-avatar-wrap");
    if (wrap && !wrap.dataset.hoverBound) {
      wrap.dataset.hoverBound = "1";
      let busy = false;
      wrap.addEventListener("pointerenter", (ev) => {
        if (busy || ev.pointerType === "touch") return;
        busy = true;
        void getAnimatedBotUrl(src, "once")
          .then((onceUrl) => {
            if (!img.isConnected) return;
            img.src = onceUrl;
            setTimeout(() => {
              URL.revokeObjectURL(onceUrl);
              busy = false;
              if (img.isConnected) {
                void getAnimatedBotUrl(src, defaultMode)
                  .then((idleUrl) => {
                    if (img.isConnected) img.src = idleUrl;
                  })
                  .catch(() => {});
              }
            }, BOT_JUMP_DURATION + 40);
          })
          .catch(() => {
            busy = false;
          });
      });
    }
  });
}

function renderExtIconTile(item, size = "md") {
  if (item.avatarSrc) {
    return `<span class="eu-ext-icon ${size} is-avatar"><img src="${item.avatarSrc}" alt="" draggable="false" /></span>`;
  }
  const iconSize = size === "sm" ? 12 : 16;
  const fn = ICONS[item.iconKey] || ICONS.layers;
  return `<span class="eu-ext-icon ${size}" style="background:${item.tint};color:${item.iconColor || "#e2e8f0"}">${fn(iconSize)}</span>`;
}

function renderBotAvatar(src, sizeClass = "", mode = "blink") {
  return `
    <span class="eu-bot-avatar-wrap ${sizeClass}" aria-hidden="true">
      <img src="${src}" data-bot-src="${src}" data-bot-mode="${mode}" alt="" draggable="false" />
    </span>
  `;
}

export function initEurekaDemo() {
  const host = document.getElementById("eureka-live-demo");
  if (!host) return;

  const guestAvatarUrl = GUEST_AVATARS[Math.floor(Math.random() * GUEST_AVATARS.length)];

  const state = {
    lang: getDemoLang(),
    scene: "code",
    prevScene: "code",
    partnerPhase: "sleeping",
    autoPlay: true,
    hasStarted: false,
    codeDiffExpanded: true,
    codeProcessExpanded: false,
    extQuery: "",
    extInstalled: new Set(["pixel-atlas", "socratic-coach"]),
    extBusyId: null,
    autoStepCount: 0,
    autoRunningIdx: -1,
    autoFocusedIdx: 5,
    autoTab: "results",
    autoInspectOpen: false,
    partnerTab: "chat",
    scheduleCreated: false,
    scheduleEnabled: true,
    scheduleRunCount: 0
  };

  let timers = [];
  function clearTimers() {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
  }
  function later(fn, ms) {
    const id = setTimeout(fn, ms);
    timers.push(id);
    return id;
  }

  function pack() {
    return DEMO_COPY[state.lang] || DEMO_COPY.en;
  }

  function mountShell() {
    const P = pack();
    host.innerHTML = `
      <div class="ed-controls">
        <div class="ed-scene-pills" role="tablist" aria-label="Interactive Eureka product demo scenes">
          ${SCENE_ORDER.map(
            (id) => `
            <button type="button" class="ed-scene-pill ${state.scene === id ? "is-active" : ""}" data-demo-scene="${id}" role="tab" aria-selected="${state.scene === id ? "true" : "false"}">
              <span>${P.scenes[id].pill}</span>
            </button>
          `
          ).join("")}
        </div>
        <div class="ed-playback-tools">
          <span class="ed-scene-sub" id="ed-scene-sub">${P.scenes[state.scene].sub}</span>
          <button type="button" class="ed-play-btn" id="ed-play-toggle" aria-label="${state.autoPlay ? P.autoAria : P.playAria}">${state.autoPlay ? P.autoBtn : P.playBtn}</button>
        </div>
      </div>

      <div class="ed-window is-macos" id="ed-window">
        <div class="ed-titlebar">
          <div class="ed-tb-left">
            <div class="ed-mac-lights" aria-hidden="true">
              <span class="is-close"></span>
              <span class="is-min"></span>
              <span class="is-max"></span>
            </div>
            <div class="ed-tb-nav-group" aria-hidden="true">
              <span>${ICONS.arrowLeft(13)}</span>
              <span>${ICONS.arrowRight(13)}</span>
            </div>
          </div>
          <div class="ed-mac-title">
            <img src="./assets/logo-black.png" alt="" class="ed-tb-logo" aria-hidden="true" />
            <span>Eureka</span>
          </div>
          <div class="ed-tb-right" aria-hidden="true"></div>
        </div>

        <div class="ed-body">
          <nav class="ed-rail" id="ed-rail" aria-label="Eureka workspace navigation">
            <div class="ed-rail-items" id="ed-rail-items"></div>
            <div class="ed-rail-foot">
              <div class="ed-rail-user" title="${P.guestTitle}">
                <img src="${guestAvatarUrl}" alt="${P.guestTitle}" draggable="false" />
              </div>
            </div>
          </nav>

          <aside class="ed-sidebar" id="ed-sidebar"></aside>
          <section class="ed-main" id="ed-main"></section>
        </div>

        <div class="ed-cursor" id="ed-cursor" aria-hidden="true"></div>
      </div>
    `;

    host.querySelectorAll("[data-demo-scene]").forEach((btn) => {
      btn.addEventListener("click", () => {
        playScene(btn.getAttribute("data-demo-scene"), true);
      });
    });

    host.querySelector("#ed-play-toggle")?.addEventListener("click", () => setAutoPlay(!state.autoPlay));
  }

  function els() {
    return {
      winEl: host.querySelector("#ed-window"),
      railItemsEl: host.querySelector("#ed-rail-items"),
      sidebarEl: host.querySelector("#ed-sidebar"),
      mainEl: host.querySelector("#ed-main"),
      cursorEl: host.querySelector("#ed-cursor"),
      subEl: host.querySelector("#ed-scene-sub"),
      playBtn: host.querySelector("#ed-play-toggle"),
      pillBtns: host.querySelectorAll("[data-demo-scene]")
    };
  }

  function moveCursorTo(targetEl, click = false) {
    const { winEl, cursorEl } = els();
    if (!targetEl || !winEl || !cursorEl) return;
    const wRect = winEl.getBoundingClientRect();
    const tRect = targetEl.getBoundingClientRect();
    if (!wRect.width || !tRect.width) return;
    const x = tRect.left - wRect.left + tRect.width * 0.5;
    const y = tRect.top - wRect.top + tRect.height * 0.5;
    cursorEl.style.opacity = "1";
    cursorEl.style.transform = `translate3d(${x - 14}px, ${y - 14}px, 0)`;
    if (click) {
      later(() => {
        cursorEl.classList.add("is-clicking");
        later(() => cursorEl.classList.remove("is-clicking"), 240);
      }, 340);
    }
  }

  function hideCursor() {
    const { cursorEl } = els();
    if (cursorEl) cursorEl.style.opacity = "0";
  }

  function renderRail() {
    const { railItemsEl } = els();
    const P = pack();
    if (!railItemsEl) return;
    railItemsEl.innerHTML = SCENE_ORDER.map((id) => {
      const selected = state.scene === id;
      return `
        <button type="button" class="ed-rail-btn ${selected ? "is-active" : ""}" data-rail-scene="${id}" aria-current="${selected ? "page" : "false"}" title="${P.scenes[id].pill}">
          ${renderRailIcon(id, selected, state.partnerPhase)}
        </button>
      `;
    }).join("");

    const partnerSpan = railItemsEl.querySelector(".eu-partner-rail-anim");
    if (partnerSpan && (state.partnerPhase === "waking" || state.partnerPhase === "settling")) {
      partnerSpan.addEventListener(
        "animationend",
        () => {
          state.partnerPhase = state.scene === "partner" ? "awake" : "sleeping";
          partnerSpan.setAttribute("data-phase", state.partnerPhase);
        },
        { once: true }
      );
    }

    railItemsEl.querySelectorAll("[data-rail-scene]").forEach((btn) => {
      btn.addEventListener("click", () => {
        playScene(btn.getAttribute("data-rail-scene"), true);
      });
    });
  }

  function syncNav(scene) {
    const P = pack();
    const { pillBtns, subEl } = els();
    if (scene === "partner" && state.prevScene !== "partner") {
      state.partnerPhase = "waking";
    } else if (scene !== "partner" && state.prevScene === "partner") {
      state.partnerPhase = "settling";
    } else {
      state.partnerPhase = scene === "partner" ? "awake" : "sleeping";
    }
    state.prevScene = scene;

    pillBtns.forEach((b) => {
      const id = b.getAttribute("data-demo-scene");
      const on = id === scene;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
      const span = b.querySelector("span");
      if (span) span.textContent = P.scenes[id].pill;
    });
    if (subEl) subEl.textContent = P.scenes[scene].sub;
    renderRail();
  }

  /* ---------- SCENE 1: HOME & CODE ---------- */
  function renderCodeSidebar() {
    const C = pack().code;
    return `
      <div class="eu-sb-top">
        <span class="eu-sb-title">Eureka</span>
        <span class="eu-icon-quiet" aria-hidden="true">${ICONS.panelLeft(15)}</span>
      </div>
      <div class="eu-project-select">
        <span class="eu-icon-muted">${ICONS.folder(14)}</span>
        <span class="eu-proj-name">olympus-arcade</span>
        <span class="eu-proj-path">~/olympus-arcade</span>
        <span class="eu-chev">${ICONS.chevronDown(12)}</span>
      </div>
      <button type="button" class="eu-new-task-btn">
        <span class="eu-icon-muted">${ICONS.squarePen(14)}</span>
        <span>${C.newTask}</span>
      </button>
      <div class="eu-seg-bar">
        <span class="is-on">${ICONS.messageSquare(13)} ${C.tasksTab}</span>
        <span>${ICONS.folder(13)} ${C.filesTab}</span>
      </div>
      <div class="eu-sb-section-head">
        <span>${C.recentTasks}</span>
        <span class="eu-icon-quiet">${ICONS.search(13)}</span>
      </div>
      <div class="eu-sb-group-label">${C.last30}</div>
      <div class="eu-task-list">
        ${C.taskList.map((t, i) => `<div class="eu-task-row ${i === 0 ? "is-active" : ""}">${t}</div>`).join("")}
      </div>
    `;
  }

  function renderCodeMain() {
    const C = pack().code;
    return `
      <header class="eu-chat-header">
        <div class="eu-chat-title">
          <span class="eu-icon-muted">${ICONS.messageSquare(15)}</span>
          <strong>${C.title}</strong>
          <span class="eu-icon-quiet">${ICONS.moreHorizontal(14)}</span>
        </div>
        <span class="eu-icon-quiet" aria-hidden="true">${ICONS.panelRight(15)}</span>
      </header>

      <div class="eu-chat-scroll" id="eu-code-stream">
        <div class="eu-chat-inner">
          <div class="eu-user-wrap ed-step" data-step="1">
            <div class="eu-user-bubble">${C.userMsg}</div>
            <div class="eu-time-right">${C.time1}</div>
          </div>

          <div class="eu-ai-turn">
            <button type="button" class="eu-process-btn ed-step" data-step="2" id="eu-process-toggle" aria-expanded="${state.codeProcessExpanded}">
              <span class="eu-proc-chev">${state.codeProcessExpanded ? ICONS.chevronDown(12) : ICONS.chevronRight(12)}</span>
              <span>${C.processSummary}</span>
            </button>
            <div class="eu-process-drawer" id="eu-process-drawer" ${state.codeProcessExpanded ? "" : "hidden"}>
              ${C.processLines.map((l) => `<div>${ICONS.check(12)} ${l}</div>`).join("")}
            </div>

            <div class="eu-model-caption ed-step" data-step="2">eureka-coder-2</div>

            <div class="eu-ai-prose ed-step" data-step="3">
              <p>${C.proseLead}</p>
              <ul>
                ${C.proseBullets.map((b) => `<li>${b}</li>`).join("")}
              </ul>
            </div>

            <section class="eu-written-card ed-step" data-step="4" aria-label="${C.editedOne}">
              <header class="eu-written-head">
                <span class="eu-written-ico" aria-hidden="true">${ICONS.fileDiff(14)}</span>
                <span class="eu-written-title">${C.editedOne}</span>
                <span class="eu-change-stats"><em class="add">+4</em> <em class="del">-1</em></span>
              </header>
              <button type="button" class="eu-written-row" id="eu-diff-toggle" aria-expanded="${state.codeDiffExpanded}">
                <span class="eu-file-tag">TS</span>
                <span class="eu-file-path"><span class="muted">src/physics/</span>hero.ts</span>
                <span class="eu-change-stats"><em class="add">+4</em> <em class="del">-1</em></span>
              </button>
              <div class="eu-diff-box" id="eu-diff-box" ${state.codeDiffExpanded ? "" : "hidden"}>
                <div class="eu-diff-line">  export function stepHero(player: Hero, dt: number) {</div>
                <div class="eu-diff-line is-del">-   const GRAVITY = 640;</div>
                <div class="eu-diff-line is-add">+   const GRAVITY = 980;</div>
                <div class="eu-diff-line">    if (player.justLanded) {</div>
                <div class="eu-diff-line is-add">+     spawnDustPuff(player.pos, { count: 6, fadeMs: 280 });</div>
                <div class="eu-diff-line is-add">+     player.squash(1.12, 0.88);</div>
                <div class="eu-diff-line">    }</div>
              </div>
            </section>

            <div class="eu-usage-foot ed-step" data-step="5">
              <span>${C.usage}</span>
              <span>${C.time2}</span>
            </div>
          </div>
        </div>
      </div>

      <form class="eu-composer-wrap" id="eu-demo-composer">
        <div class="eu-composer-box">
          <input type="text" placeholder="${C.placeholder}" aria-label="${C.placeholder}" />
          <div class="eu-composer-bar">
            <div class="eu-comp-left">
              <span class="eu-icon-muted">${ICONS.plus(15)}</span>
              <span class="eu-comp-sel">${ICONS.cpu(13)} eureka-coder-2 ${ICONS.chevronDown(11)}</span>
              <span class="eu-comp-sel"><span class="muted">${C.effortLabel}</span> ${C.effortVal} ${ICONS.chevronDown(11)}</span>
            </div>
            <div class="eu-comp-right">
              <span class="eu-ctx-ring"></span>
              <button type="submit" class="eu-send-btn">${ICONS.send(12)} ${C.send}</button>
            </div>
          </div>
        </div>
      </form>
    `;
  }

  /* ---------- SCENE 2: EXTENSIONS ---------- */
  function renderExtensionsSidebar() {
    const E = pack().ext;
    const installedItems = E.catalog.filter((c) => state.extInstalled.has(c.id));
    return `
      <div class="eu-sb-top">
        <span class="eu-sb-title eu-sb-ellipsis">${E.sidebarTitle}</span>
        <span class="eu-chev">${ICONS.chevronDown(12)}</span>
      </div>
      <div class="eu-seg-bar">
        <span class="is-on">${ICONS.globe(13)} ${E.global}</span>
        <span>${ICONS.folder(13)} ${E.project}</span>
      </div>
      <div class="eu-ext-nav">
        <div class="eu-ext-nav-item">${ICONS.plug(14)} ${E.plugins}</div>
        <div class="eu-ext-nav-item is-active">${ICONS.layers(14)} ${E.skills}</div>
        <div class="eu-ext-nav-item">${ICONS.mcp(14)} ${E.mcp}</div>
      </div>
      <div class="eu-sb-section-head">
        <span>${E.installed} <strong id="eu-ext-count">${installedItems.length}</strong></span>
        <span class="eu-icon-quiet">${ICONS.search(13)}</span>
      </div>
      <div class="eu-installed-list" id="eu-installed-list">
        ${installedItems
          .map(
            (item) => `
          <div class="eu-installed-row">
            ${renderExtIconTile(item, "sm")}
            <span>${item.name}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderExtensionsGridCards() {
    const E = pack().ext;
    const q = state.extQuery.trim().toLowerCase();
    const filtered = E.catalog.filter((item) => {
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    if (!filtered.length) {
      return `<div class="eu-ext-empty">${E.empty(state.extQuery)}</div>`;
    }

    return filtered
      .map((item) => {
        const installed = state.extInstalled.has(item.id);
        const busy = state.extBusyId === item.id;
        return `
        <article class="eu-ext-card" data-ext-card="${item.id}">
          <div class="eu-ext-card-top">
            ${renderExtIconTile(item, "md")}
            <div class="eu-ext-meta">
              <h4>${item.name}</h4>
              <span class="eu-cap-badge">${item.type}</span>
            </div>
          </div>
          <p class="eu-ext-desc">${item.desc}</p>
          <div class="eu-ext-tags">
            ${item.tags.map((t) => `<span>${t}</span>`).join("")}
          </div>
          <div class="eu-ext-foot">
            <span class="eu-ext-author">${item.author}</span>
            <div class="eu-ext-actions">
              <button type="button" class="eu-btn-ghost-sm">${ICONS.eye(12)} ${E.details}</button>
              <button type="button" class="${installed ? "eu-btn-manage" : "eu-btn-install"}" data-ext-toggle="${item.id}" ${busy ? "disabled" : ""}>
                ${busy ? `${ICONS.loader(12)} ${E.installing}` : installed ? `${ICONS.sliders(12)} ${E.manage}` : `${ICONS.download(12)} ${E.install}`}
              </button>
            </div>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function renderExtensionsMain() {
    const E = pack().ext;
    return `
      <header class="eu-ext-header">
        <div class="eu-ext-title">
          <span class="eu-icon-muted">${ICONS.layers(15)}</span>
          <strong>${E.skills}</strong>
        </div>
        <button type="button" class="eu-btn-outline-sm" id="eu-ext-reload">${ICONS.refresh(13)} ${E.reload}</button>
      </header>

      <div class="eu-ext-toolbar">
        <span class="eu-filter-pill">${ICONS.sliders(13)} ${E.allCap} ${ICONS.chevronDown(12)}</span>
        <div class="eu-search-box">
          <span class="eu-icon-quiet">${ICONS.search(13)}</span>
          <input type="text" id="eu-ext-search" value="${state.extQuery}" placeholder="${E.searchPh}" aria-label="${E.searchPh}" />
        </div>
        <div class="eu-view-toggle" aria-hidden="true">
          <span class="is-on">${ICONS.grid(13)}</span>
          <span>${ICONS.list(13)}</span>
        </div>
      </div>

      <div class="eu-ext-grid" id="eu-ext-grid">
        ${renderExtensionsGridCards()}
      </div>
    `;
  }

  /* ---------- SCENE 3: AUTOMATION ---------- */
  function renderAutomationSidebar() {
    const A = pack().auto;
    return `
      <div class="eu-sb-top">
        <span class="eu-sb-title">${A.sidebarTitle}</span>
        <span class="eu-sb-plus">${ICONS.plus(12)} ${ICONS.chevronDown(11)}</span>
      </div>
      <div class="eu-seg-bar">
        <span class="is-on">${ICONS.folder(13)} ${A.myApps}</span>
        <span>${ICONS.store(13)} ${A.market}</span>
      </div>
      <div class="eu-sb-section-head">
        <span>${A.installed} ${A.apps.length}</span>
        <span class="eu-icon-quiet">${ICONS.search(13)}</span>
      </div>
      <div class="eu-installed-list">
        ${A.apps
          .map(
            (app, idx) => `
          <div class="eu-installed-row ${idx === 0 ? "is-active" : ""}">
            <span class="eu-ext-icon sm" style="background:${app.tint};color:${app.color}">${(ICONS[app.iconKey] || ICONS.workflow)(12)}</span>
            <span>${app.name}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderAutomationMain() {
    const A = pack().auto;
    const done = state.autoStepCount;
    const running = state.autoRunningIdx >= 0;
    const focusedIdx = Math.min(Math.max(state.autoFocusedIdx, 0), A.steps.length - 1);
    const focused = A.steps[focusedIdx];
    const focusedStatus =
      focusedIdx === state.autoRunningIdx ? "running" : focusedIdx < done ? "completed" : "idle";

    return `
      <div class="eu-auto-page">
        <header class="eu-run-header">
          <div class="eu-run-title">
            <span class="eu-app-badge-ico">${ICONS.workflow(14)}</span>
            <strong>${A.appTitle}</strong>
            <span class="eu-run-ver mono">v1.2.0</span>
          </div>
          <div class="eu-run-actions">
            <button type="button" class="eu-btn-outline-sm">${ICONS.sliders(13)} ${A.configure}</button>
            <button type="button" class="eu-btn-run-split" id="eu-auto-run-btn">
              <span class="eu-run-btn-label">${running ? `${ICONS.loader(12)} ${A.runningBtn}` : `${ICONS.play(12)} ${A.runBtn}`}</span>
              <span class="eu-split-chev">${ICONS.chevronDown(11)}</span>
            </button>
          </div>
        </header>

        <div class="eu-run-summary">
          <span class="eu-run-status" data-state="${running ? "running" : done === 6 ? "completed" : "idle"}">
            <span class="eu-status-dot"></span>
            <span>${running ? A.statusRunning : done === 6 ? A.statusCompleted : A.statusReady}</span>
          </span>
          <span>${A.totalSteps}</span>
          <span>${A.completedSteps(done)}</span>
          <time>${A.runTime}</time>
        </div>

        <section class="eu-flow-card">
          <div class="eu-stage-head">
            <div class="eu-stage-left">
              <strong>${A.workflowTitle}</strong>
              <span class="eu-stage-counter mono">${done}/6</span>
            </div>
            <span class="eu-follow-tag">${ICONS.crosshair(13)} ${A.follow}</span>
          </div>

          <div class="eu-stage-body">
            <div class="eu-scrubber-track">
              ${A.steps
                .map((s, idx) => {
                  const st = idx === state.autoRunningIdx ? "running" : idx < done ? "completed" : "idle";
                  return `
                  <button type="button" class="eu-scrub-seg" data-step-idx="${idx}" data-status="${st}" data-focused="${idx === focusedIdx}">
                    <span class="eu-scrub-bar"></span>
                    <span class="eu-scrub-label">
                      <span class="mono">${s.idx}</span>
                      <span>${s.name}</span>
                    </span>
                  </button>
                `;
                })
                .join("")}
            </div>

            <div class="eu-focus-card" data-status="${focusedStatus}">
              <div class="eu-focus-lead">
                <span class="eu-focus-glyph" data-status="${focusedStatus}">
                  ${
                    focusedStatus === "completed"
                      ? ICONS.check(14)
                      : focusedStatus === "running"
                      ? `<span class="eu-spin">${ICONS.loader(14)}</span>`
                      : `<span class="eu-idle-dot"></span>`
                  }
                </span>
                <div class="eu-focus-meta">
                  <div class="eu-focus-row">
                    <span class="eu-focus-step mono">${A.stepPrefix(focusedIdx + 1)}</span>
                    <strong>${focused.name}</strong>
                    <span class="eu-focus-tag">${focused.tag}</span>
                    <span class="eu-focus-ms mono">${focused.ms}</span>
                  </div>
                  <div class="eu-focus-sub">${focused.summary}</div>
                </div>
              </div>
              <div class="eu-focus-actions">
                <button type="button" class="eu-step-nav" id="eu-step-prev" aria-label="Previous step">${ICONS.stepPrev(13)}</button>
                <button type="button" class="eu-step-nav" id="eu-step-next" aria-label="Next step">${ICONS.stepNext(13)}</button>
                <button type="button" class="eu-btn-outline-sm ${state.autoInspectOpen ? "is-on" : ""}" id="eu-inspect-io">${ICONS.braces(13)} ${A.inspectIo}</button>
              </div>
            </div>

            ${
              state.autoInspectOpen
                ? `<pre class="eu-io-preview mono">{ "step": "${focused.name}", "input": "potluck_notes.csv", "status": "${focusedStatus}", "records": 12 }</pre>`
                : ""
            }
          </div>
        </section>

        <section class="eu-data-card">
          <div class="eu-data-head">
            <div class="eu-data-tabs" role="tablist">
              <button type="button" class="eu-data-tab ${state.autoTab === "results" ? "is-active" : ""}" data-auto-tab="results">
                ${A.resultsTab} <span class="eu-tab-num">${done === 6 ? A.results.length : done * 2}</span>
              </button>
              <button type="button" class="eu-data-tab ${state.autoTab === "logs" ? "is-active" : ""}" data-auto-tab="logs">
                ${A.logsTab} <span class="eu-tab-num">${Math.max(1, done + 1)}</span>
              </button>
            </div>
            <button type="button" class="eu-btn-outline-sm">${ICONS.download(12)} ${A.download} ${ICONS.chevronDown(11)}</button>
          </div>

          ${
            state.autoTab === "results"
              ? `
            <div class="eu-table-wrap">
              <table class="eu-table">
                <thead>
                  <tr>
                    ${A.cols.map((c) => `<th>${c}</th>`).join("")}
                  </tr>
                </thead>
                <tbody>
                  ${A.results
                    .slice(0, done === 6 ? A.results.length : Math.max(2, done))
                    .map(
                      (r) => `
                    <tr>
                      <td>${r.course}</td>
                      <td class="mono">${r.id}</td>
                      <td>${r.dish}</td>
                      <td>${r.contributor}</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          `
              : `
            <div class="eu-logs-list mono">
              ${A.logs
                .slice(0, Math.min(A.logs.length, done + 1))
                .map(
                  (l) => `
                <div class="eu-log-row ${l.ok ? "is-ok" : ""}">
                  <time>${l.time}</time>
                  <span>${l.msg}</span>
                </div>
              `
                )
                .join("")}
            </div>
          `
          }
        </section>
      </div>
    `;
  }

  /* ---------- SCENE 4: PARTNER ---------- */
  function renderPartnerSidebar() {
    const PT = pack().partner;
    const avatars = [BOT_AVATARS.athena, BOT_AVATARS.ada, BOT_AVATARS.astronomer];
    return `
      <div class="eu-sb-top">
        <span class="eu-sb-title">${PT.sidebarTitle}</span>
        <span class="eu-sb-plus">${ICONS.plus(12)}</span>
      </div>
      <div class="eu-partner-list">
        ${PT.buddies
          .map(
            (name, i) => `
          <div class="eu-partner-row ${i === 0 ? "is-active" : ""}">
            ${renderBotAvatar(avatars[i], "size-sb", "blink")}
            <span>${name}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderPartnerMain() {
    const PT = pack().partner;
    const isTasks = state.partnerTab === "tasks";
    return `
      <header class="eu-partner-header">
        <div class="eu-partner-id">
          ${renderBotAvatar(BOT_AVATARS.athena, "size-hdr", "blink")}
          <strong>${PT.buddies[0]}</strong>
        </div>
        <div class="eu-partner-tabs" role="tablist">
          <button type="button" class="${state.partnerTab === "chat" ? "is-active" : ""}" data-partner-tab="chat">${PT.tabs.chat}</button>
          <button type="button" class="${state.partnerTab === "tasks" ? "is-active" : ""}" data-partner-tab="tasks">${PT.tabs.tasks}</button>
          <button type="button" class="${state.partnerTab === "settings" ? "is-active" : ""}" data-partner-tab="settings">${PT.tabs.settings}</button>
        </div>
      </header>

      ${
        isTasks
          ? `
        <div class="eu-partner-tasks-pane">
          <div class="eu-tasks-panel-inner">
            <h3>${PT.tasksTitle}</h3>
            <article class="eu-sched-panel-row">
              <span class="eu-sched-glyph">${ICONS.calendar(16)}</span>
              <div class="eu-sched-panel-info">
                <div class="eu-sched-panel-top">
                  <h4>${PT.task1Name}</h4>
                  <span class="eu-sched-badge ${state.scheduleEnabled ? "is-enabled" : ""}">
                    <span class="dot"></span>
                    <span>${state.scheduleEnabled ? PT.enabled : PT.paused}</span>
                  </span>
                </div>
                <p>${PT.task1Meta(state.scheduleRunCount)}</p>
              </div>
              <div class="eu-sched-panel-btns">
                <button type="button" class="eu-btn-outline-sm" id="eu-task-pause">${state.scheduleEnabled ? PT.pause : PT.resume}</button>
                <button type="button" class="eu-btn-outline-sm" id="eu-task-run">${PT.runNow}</button>
              </div>
            </article>
            <article class="eu-sched-panel-row">
              <span class="eu-sched-glyph">${ICONS.calendar(16)}</span>
              <div class="eu-sched-panel-info">
                <div class="eu-sched-panel-top">
                  <h4>${PT.task2Name}</h4>
                  <span class="eu-sched-badge is-enabled">
                    <span class="dot"></span>
                    <span>${PT.enabled}</span>
                  </span>
                </div>
                <p>${PT.task2Meta}</p>
              </div>
              <div class="eu-sched-panel-btns">
                <button type="button" class="eu-btn-outline-sm">${PT.pause}</button>
                <button type="button" class="eu-btn-outline-sm">${PT.runNow}</button>
              </div>
            </article>
          </div>
        </div>
      `
          : state.partnerTab === "settings"
          ? `
        <div class="eu-partner-tasks-pane">
          <div class="eu-tasks-panel-inner">
            <h3>${PT.settingsTitle}</h3>
            <div class="eu-settings-card">
              <div><strong>${PT.personaLabel}</strong><p>${PT.personaDesc}</p></div>
              <div><strong>${PT.modelLabel}</strong><p class="mono">${PT.modelDesc}</p></div>
              <div><strong>${PT.toolsLabel}</strong><p>${PT.toolsDesc}</p></div>
            </div>
          </div>
        </div>
      `
          : `
        <div class="eu-chat-scroll" id="eu-partner-stream">
          <div class="eu-chat-inner">
            <div class="eu-user-wrap ed-step" data-step="1">
              <div class="eu-user-bubble">${PT.userMsg}</div>
              <div class="eu-time-right">${PT.time}</div>
            </div>

            <div class="eu-partner-reply-row">
              <div class="eu-partner-reply-avatar ed-step" data-step="2">
                ${renderBotAvatar(BOT_AVATARS.athena, "size-reply", state.scheduleCreated ? "blink" : "once")}
              </div>
              <div class="eu-ai-turn" style="flex:1;min-width:0">
                <div class="eu-ai-prose ed-step" data-step="2">
                  <p>${PT.aiIntro}</p>
                </div>

                <article class="eu-sched-card ed-step" data-step="3" id="eu-sched-card">
                  <header class="eu-sched-head">
                    <span class="eu-sched-glyph">${state.scheduleCreated ? ICONS.check(16) : ICONS.calendar(16)}</span>
                    <div>
                      <h4>${state.scheduleCreated ? PT.cardCreatedTitle : PT.cardConfirmTitle}</h4>
                      <p>${PT.task1Name}${state.scheduleCreated ? PT.cardSubSuffix : ""}</p>
                    </div>
                  </header>
                  ${
                    state.scheduleCreated
                      ? `
                    <div class="eu-sched-created-bar">
                      <span>${PT.deliveredHere}</span>
                      <button type="button" class="eu-btn-manage-task" id="eu-manage-tasks-btn">${PT.manageTasks}</button>
                    </div>
                  `
                      : `
                    <p class="eu-sched-instr">${PT.cardInstr}</p>
                    <dl class="eu-sched-dl">
                      ${PT.dl.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}
                    </dl>
                    <div class="eu-sched-foot">
                      <button type="button" class="eu-btn-ghost-sm">${PT.edit}</button>
                      <button type="button" class="eu-btn-create-sched" id="eu-create-sched-btn">${PT.create}</button>
                    </div>
                  `
                  }
                </article>

                ${
                  state.scheduleCreated
                    ? `
                  <div class="eu-ai-prose ed-step is-shown" style="margin-top:4px">
                    <p>${PT.afterCreate}</p>
                  </div>
                `
                    : ""
                }
              </div>
            </div>
          </div>
        </div>

        <form class="eu-partner-composer" id="eu-demo-composer">
          <div class="eu-partner-pill">
            <span class="eu-pill-plus">${ICONS.plus(14)}</span>
            <input type="text" placeholder="${PT.composerPh}" aria-label="${PT.composerPh}" />
            <span class="eu-ctx-ring"></span>
            <button type="submit" class="eu-send-btn">${ICONS.send(12)} ${PT.send}</button>
          </div>
        </form>
      `
      }
    `;
  }

  /* ---------- EVENT BINDING ---------- */
  function bindSceneEvents() {
    const { mainEl } = els();
    if (!mainEl) return;
    const P = pack();

    const composer = mainEl.querySelector("#eu-demo-composer");
    if (composer) {
      composer.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = composer.querySelector("input");
        const val = input?.value?.trim();
        if (!val) return;
        setAutoPlay(false);
        const inner = mainEl.querySelector(".eu-chat-inner");
        const scroller = mainEl.querySelector(".eu-chat-scroll");
        if (inner && scroller) {
          const u = document.createElement("div");
          u.className = "eu-user-wrap is-shown";
          u.innerHTML = `<div class="eu-user-bubble"></div><div class="eu-time-right">${P.code.justNow}</div>`;
          u.querySelector(".eu-user-bubble").textContent = val;
          inner.appendChild(u);

          later(() => {
            const a = document.createElement("div");
            a.className = "eu-ai-prose is-shown";
            a.innerHTML = `<p>${state.scene === "partner" ? P.partner.replyHint : P.code.replyHint}</p>`;
            inner.appendChild(a);
            scroller.scrollTop = scroller.scrollHeight;
          }, 260);
          scroller.scrollTop = scroller.scrollHeight;
        }
        input.value = "";
      });
    }

    if (state.scene === "code") {
      const procBtn = mainEl.querySelector("#eu-process-toggle");
      const procDrawer = mainEl.querySelector("#eu-process-drawer");
      procBtn?.addEventListener("click", () => {
        state.codeProcessExpanded = !state.codeProcessExpanded;
        procBtn.setAttribute("aria-expanded", String(state.codeProcessExpanded));
        const chev = procBtn.querySelector(".eu-proc-chev");
        if (chev) chev.innerHTML = state.codeProcessExpanded ? ICONS.chevronDown(12) : ICONS.chevronRight(12);
        if (procDrawer) procDrawer.hidden = !state.codeProcessExpanded;
      });

      const diffBtn = mainEl.querySelector("#eu-diff-toggle");
      const diffBox = mainEl.querySelector("#eu-diff-box");
      diffBtn?.addEventListener("click", () => {
        state.codeDiffExpanded = !state.codeDiffExpanded;
        diffBtn.setAttribute("aria-expanded", String(state.codeDiffExpanded));
        if (diffBox) diffBox.hidden = !state.codeDiffExpanded;
      });
    }

    if (state.scene === "extensions") {
      const searchEl = mainEl.querySelector("#eu-ext-search");
      searchEl?.addEventListener("input", () => {
        setAutoPlay(false);
        state.extQuery = searchEl.value;
        refreshExtensionsGrid();
      });

      mainEl.querySelector("#eu-ext-reload")?.addEventListener("click", () => {
        state.extQuery = "";
        if (searchEl) searchEl.value = "";
        refreshExtensionsGrid();
      });

      bindExtensionCardButtons();
    }

    if (state.scene === "automation") {
      const stepCount = P.auto.steps.length;
      mainEl.querySelector("#eu-auto-run-btn")?.addEventListener("click", () => {
        clearTimers();
        runAutomationSequence(false);
      });

      mainEl.querySelectorAll("[data-step-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.autoFocusedIdx = Number(btn.getAttribute("data-step-idx"));
          renderCurrentSceneUI();
        });
      });

      mainEl.querySelector("#eu-step-prev")?.addEventListener("click", () => {
        state.autoFocusedIdx = Math.max(0, state.autoFocusedIdx - 1);
        renderCurrentSceneUI();
      });

      mainEl.querySelector("#eu-step-next")?.addEventListener("click", () => {
        state.autoFocusedIdx = Math.min(stepCount - 1, state.autoFocusedIdx + 1);
        renderCurrentSceneUI();
      });

      mainEl.querySelector("#eu-inspect-io")?.addEventListener("click", () => {
        state.autoInspectOpen = !state.autoInspectOpen;
        renderCurrentSceneUI();
      });

      mainEl.querySelectorAll("[data-auto-tab]").forEach((tab) => {
        tab.addEventListener("click", () => {
          state.autoTab = tab.getAttribute("data-auto-tab");
          renderCurrentSceneUI();
        });
      });
    }

    if (state.scene === "partner") {
      mainEl.querySelectorAll("[data-partner-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.partnerTab = btn.getAttribute("data-partner-tab");
          renderCurrentSceneUI(true);
        });
      });

      mainEl.querySelector("#eu-create-sched-btn")?.addEventListener("click", () => {
        state.scheduleCreated = true;
        renderCurrentSceneUI(true);
      });

      mainEl.querySelector("#eu-manage-tasks-btn")?.addEventListener("click", () => {
        state.partnerTab = "tasks";
        renderCurrentSceneUI(true);
      });

      mainEl.querySelector("#eu-task-pause")?.addEventListener("click", () => {
        state.scheduleEnabled = !state.scheduleEnabled;
        renderCurrentSceneUI(true);
      });

      mainEl.querySelector("#eu-task-run")?.addEventListener("click", () => {
        state.scheduleRunCount += 1;
        renderCurrentSceneUI(true);
      });
    }
  }

  function bindExtensionCardButtons() {
    const { mainEl } = els();
    mainEl?.querySelectorAll("[data-ext-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-ext-toggle");
        toggleExtensionInstall(id);
      });
    });
  }

  function refreshExtensionsGrid() {
    const { mainEl, sidebarEl } = els();
    const grid = mainEl?.querySelector("#eu-ext-grid");
    if (grid) {
      grid.innerHTML = renderExtensionsGridCards();
      bindExtensionCardButtons();
    }
    if (sidebarEl) sidebarEl.innerHTML = renderExtensionsSidebar();
  }

  function toggleExtensionInstall(id) {
    if (state.extInstalled.has(id)) {
      state.extInstalled.delete(id);
      refreshExtensionsGrid();
      return;
    }
    state.extBusyId = id;
    refreshExtensionsGrid();
    later(() => {
      state.extBusyId = null;
      state.extInstalled.add(id);
      refreshExtensionsGrid();
    }, 480);
  }

  function renderCurrentSceneUI(instantSteps = false) {
    const { sidebarEl, mainEl, winEl } = els();
    if (!sidebarEl || !mainEl || !winEl) return;

    if (state.scene === "code") {
      sidebarEl.innerHTML = renderCodeSidebar();
      mainEl.innerHTML = renderCodeMain();
    } else if (state.scene === "extensions") {
      sidebarEl.innerHTML = renderExtensionsSidebar();
      mainEl.innerHTML = renderExtensionsMain();
    } else if (state.scene === "automation") {
      sidebarEl.innerHTML = renderAutomationSidebar();
      mainEl.innerHTML = renderAutomationMain();
    } else {
      sidebarEl.innerHTML = renderPartnerSidebar();
      mainEl.innerHTML = renderPartnerMain();
    }

    if (instantSteps) {
      mainEl.querySelectorAll(".ed-step").forEach((el) => el.classList.add("is-shown"));
    }
    bindSceneEvents();
    hydrateAnimatedBotAvatars(winEl);
  }

  /* ---------- AUTOMATED PLAYBACK ---------- */
  function revealStepsSequentially(delays, afterFn, doneDelay) {
    const { mainEl } = els();
    const steps = mainEl ? mainEl.querySelectorAll(".ed-step") : [];
    steps.forEach((el) => {
      const stepNum = Number(el.getAttribute("data-step")) - 1;
      el.classList.remove("is-shown");
      later(() => {
        el.classList.add("is-shown");
        const scroller = mainEl.querySelector(".eu-chat-scroll");
        if (scroller) scroller.scrollTop = scroller.scrollHeight;
      }, delays[stepNum] ?? stepNum * 550);
    });
    if (afterFn) afterFn();
    later(() => {
      hideCursor();
      if (state.autoPlay) advanceToNext();
    }, doneDelay);
  }

  function runExtensionsSequence(scheduleNext) {
    const { mainEl } = els();
    const queryText = pack().ext.autoQuery;
    state.extQuery = "";
    state.extBusyId = null;
    state.extInstalled = new Set(["pixel-atlas", "socratic-coach"]);
    renderCurrentSceneUI();

    const searchInput = mainEl?.querySelector("#eu-ext-search");
    later(() => moveCursorTo(searchInput, true), 260);
    for (let i = 1; i <= queryText.length; i++) {
      later(() => {
        state.extQuery = queryText.slice(0, i);
        const inp = els().mainEl?.querySelector("#eu-ext-search");
        if (inp) inp.value = state.extQuery;
        refreshExtensionsGrid();
      }, 720 + i * 140);
    }

    const typeDone = 720 + queryText.length * 140 + 420;
    later(() => {
      const installBtn = els().mainEl?.querySelector('[data-ext-toggle="arcade-physics"]');
      moveCursorTo(installBtn, true);
    }, typeDone);

    later(() => {
      toggleExtensionInstall("arcade-physics");
    }, typeDone + 420);

    later(() => {
      hideCursor();
    }, typeDone + 1400);

    if (scheduleNext) {
      later(() => {
        if (state.autoPlay) advanceToNext();
      }, typeDone + 4200);
    }
  }

  function runAutomationSequence(scheduleNext) {
    const steps = pack().auto.steps;
    state.autoStepCount = 0;
    state.autoRunningIdx = 0;
    state.autoFocusedIdx = 0;
    state.autoTab = "results";
    state.autoInspectOpen = false;
    renderCurrentSceneUI();

    steps.forEach((_, idx) => {
      later(() => {
        state.autoStepCount = idx;
        state.autoRunningIdx = idx;
        state.autoFocusedIdx = idx;
        renderCurrentSceneUI();
      }, idx * 460);
    });

    later(() => {
      state.autoStepCount = steps.length;
      state.autoRunningIdx = -1;
      state.autoFocusedIdx = steps.length - 1;
      renderCurrentSceneUI();
      hideCursor();
    }, steps.length * 460 + 180);

    if (scheduleNext) {
      later(() => {
        if (state.autoPlay) advanceToNext();
      }, steps.length * 460 + 3000);
    }
  }

  function playScene(scene, fromUser = false) {
    clearTimers();
    state.scene = scene;
    syncNav(scene);

    if (scene === "code") {
      state.codeDiffExpanded = true;
      state.codeProcessExpanded = false;
      renderCurrentSceneUI();
      if (!fromUser) {
        moveCursorTo(host.querySelector('[data-rail-scene="code"]'), true);
        later(hideCursor, 850);
      } else {
        hideCursor();
      }
      revealStepsSequentially([200, 820, 1500, 2250, 2900], null, 6800);
    } else if (scene === "extensions") {
      if (!fromUser) {
        moveCursorTo(host.querySelector('[data-rail-scene="extensions"]'), true);
        later(() => runExtensionsSequence(true), 520);
      } else {
        hideCursor();
        runExtensionsSequence(true);
      }
    } else if (scene === "automation") {
      state.autoStepCount = 0;
      state.autoRunningIdx = -1;
      state.autoFocusedIdx = 0;
      state.autoTab = "results";
      state.autoInspectOpen = false;
      renderCurrentSceneUI();
      const runBtn = els().mainEl?.querySelector("#eu-auto-run-btn");
      if (!fromUser) {
        moveCursorTo(host.querySelector('[data-rail-scene="automation"]'), true);
        later(() => moveCursorTo(runBtn, true), 480);
        later(() => runAutomationSequence(true), 950);
      } else {
        hideCursor();
        later(() => runAutomationSequence(true), 240);
      }
    } else if (scene === "partner") {
      state.partnerTab = "chat";
      state.scheduleCreated = false;
      state.scheduleEnabled = true;
      state.scheduleRunCount = 0;
      renderCurrentSceneUI();
      if (!fromUser) {
        moveCursorTo(host.querySelector('[data-rail-scene="partner"]'), true);
        later(hideCursor, 850);
      } else {
        hideCursor();
      }
      revealStepsSequentially(
        [200, 880, 1650],
        () => {
          later(() => {
            const createBtn = els().mainEl?.querySelector("#eu-create-sched-btn");
            if (createBtn) moveCursorTo(createBtn, true);
          }, 2650);
          later(() => {
            if (state.scene === "partner" && state.partnerTab === "chat" && !state.scheduleCreated) {
              state.scheduleCreated = true;
              renderCurrentSceneUI(true);
            }
          }, 3120);
          later(hideCursor, 3600);
        },
        7200
      );
    }
  }

  function advanceToNext() {
    const idx = SCENE_ORDER.indexOf(state.scene);
    const next = SCENE_ORDER[(idx + 1) % SCENE_ORDER.length];
    playScene(next, false);
  }

  function setAutoPlay(val) {
    state.autoPlay = val;
    const P = pack();
    const { playBtn } = els();
    if (playBtn) {
      playBtn.textContent = state.autoPlay ? P.autoBtn : P.playBtn;
      playBtn.setAttribute("aria-label", state.autoPlay ? P.autoAria : P.playAria);
    }
    if (!state.autoPlay) {
      hideCursor();
    } else {
      playScene(state.scene, true);
    }
  }

  // Initial mount
  mountShell();
  renderRail();

  // Live sync whenever the visitor toggles EN <-> 中文!
  window.addEventListener("eureka-lang-changed", (ev) => {
    const nextLang = ev.detail?.lang === "zh" ? "zh" : "en";
    if (nextLang === state.lang) return;
    state.lang = nextLang;
    state.extQuery = "";
    const P = pack();
    const { playBtn } = els();
    if (playBtn) {
      playBtn.textContent = state.autoPlay ? P.autoBtn : P.playBtn;
      playBtn.setAttribute("aria-label", state.autoPlay ? P.autoAria : P.playAria);
    }
    syncNav(state.scene);
    if (state.hasStarted) {
      playScene(state.scene, true);
    } else {
      renderCurrentSceneUI(true);
    }
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !state.hasStarted) {
          hasStarted();
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(host);
  } else {
    hasStarted();
  }

  function hasStarted() {
    state.hasStarted = true;
    playScene(state.scene, true);
  }
}

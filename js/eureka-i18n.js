/**
 * Eureka Official Website Bilingual i18n (Default: English "en", Toggleable: "zh")
 * Covers every visible string across nav, hero, legend, 4 scenes, more capabilities,
 * quick start (desktop + source + mini workspace), and footer.
 */

export const I18N = {
  en: {
    pageTitle: "Eureka — Built for your spark.",
    pageDesc:
      "Eureka is a local AI team workbench built on pi coding agent. Beyond reading projects, editing code, and handling files, it connects organization and marketplace tools to build your own automation apps and smart buddies.",

    "nav.features": "Features",
    "nav.quickstart": "Quick Start",
    "nav.download": "Download",
    "nav.themeDark": "Dark",
    "nav.themeLight": "Light",

    "hero.title": "Built for your spark.",
    "hero.desc":
      "Eureka is a local AI team workbench built on pi coding agent. Beyond reading projects, editing code, and handling files, it connects organization and marketplace tools to build your own automation apps and smart buddies.",
    "hero.ctaDownload": "Download for Windows",
    "hero.ctaGithub": "View on GitHub",

    "legend.quote":
      'Over two millennia ago, Archimedes grasped buoyancy and leapt from his bath shouting <em>“Εὕρηκα!”</em><br />Great ideas never wait on schedule—we just want the right tools already in your hands when inspiration strikes.',

    // Scene 1: Home
    "scene1.label": "Home",
    "scene1.title": "Think aloud with a sharp colleague under the stoa",
    "scene1.body":
      "Reasoning, tool calls, and file edits stay fully transparent. When goals are fuzzy it asks clarifying questions first; complex work can enter <strong>Plan Mode</strong> to align before touching files. <strong>Fork any message</strong> into a fresh session or explore parallel paths with <strong>Git worktree</strong>. Project files, Git Diff, and multi-format previews sit right beside you, with <strong>4 tool permission tiers</strong> per session—all stored locally.",
    "scene1.chip1": "Plan Mode & Clarification",
    "scene1.chip2": "Session Fork & Worktree",
    "scene1.chip3": "4 Tool Permission Tiers",
    "scene1.chip4": "Local Files & Diff Preview",

    // Scene 2: Extensions
    "scene2.label": "Extensions",
    "scene2.title": "Bring your team’s methods and tools<br />straight into the workbench",
    "scene2.body":
      "No hand-editing config files or pasting raw tokens around. Manage organization and marketplace <strong>Plugins, Skills, and native MCP tools</strong> in one place, install at <strong>Global or Project scope</strong>, and invoke them right inside the composer. Enterprise connectors authenticate per request via your local host—<strong>credentials never touch disk or enter model context</strong>, and project extensions wait for explicit trust.",
    "scene2.chip1": "Plugins · Skills · Native MCP",
    "scene2.chip2": "Global & Project Scope",
    "scene2.chip3": "Zero-Plaintext Personal Auth",
    "scene2.chip4": "Project Trust Gate",

    // Scene 3: Automation
    "scene3.label": "Automation",
    "scene3.title": "Turn repetitive chores into<br />a transparent, obedient little machine",
    "scene3.body":
      "Skip dragging fragile node graphs. Describe local scripts, AI steps, and browser tasks in plain conversation—<strong>trial-run on a small sample first</strong>, verify results, then save. Re-run anytime via a clean parameter form with <strong>live step progress, Inspect I/O, result tables, and logs</strong>. Share apps via ZIP or your organization market while keeping every teammate’s <strong>sessions and run data isolated locally</strong>.",
    "scene3.chip1": "Chat-Built · Trial-Verified",
    "scene3.chip2": "Local Scripts + Isolated Browser",
    "scene3.chip3": "White-Box Steps & I/O",
    "scene3.chip4": "Easy Sharing · Local Isolation",

    // Scene 4: Partner
    "scene4.label": "Partner",
    "scene4.title": "Raise specialized buddies<br />who work right on schedule",
    "scene4.body":
      "Move past one-size-fits-all prompt presets. Tailor dedicated buddies for different workflows—configure each with its own <strong>persona, model, knowledge base</strong>, and exact Skill &amp; MCP grants. Chat directly anytime or delegate subtasks from complex sessions, and turn a single sentence into a <strong>local scheduled task</strong>—confirmed for cadence and scope before running, delivering finished digests right back to chat.",
    "scene4.chip1": "Dedicated Persona & Knowledge",
    "scene4.chip2": "Scoped Skills & MCP",
    "scene4.chip3": "Confirmed Local Schedules",
    "scene4.chip4": "Direct Chat & Delegation",

    // More Capabilities
    "more.title": "And the thoughtful details beyond",
    "more.a.title": "Scan to Control Remotely",
    "more.a.body":
      "Step away without waiting at your desk—<strong>pair via QR code</strong> on your phone to monitor runs, send follow-ups, and browse project files. Everything still executes locally, and device access can be revoked anytime.",
    "more.b.title": "Built-In Browser & Recording",
    "more.b.body":
      "Open an isolated side-panel browser with separate login profiles per account. <strong>Record real web actions</strong> as you click and let AI turn them into replayable steps—no brittle hand-written selectors.",
    "more.c.title": "Multi-Model & Usage Heatmap",
    "more.c.body":
      "Connect multiple providers or custom models with upstream auto-discovery and one-click connection tests. Built-in <strong>subscription quota monitors, token &amp; cache-hit heatmaps</strong> keep usage crystal clear.",
    "more.d.title": "Minimap, Image Gen & Pixel Pet",
    "more.d.body":
      "Jump through long sessions with a live <strong>turn minimap</strong> and generate images natively in chat. Desktop also ships with a <strong>customizable pixel cat pet</strong>, completion chimes, and signed silent updates.",

    // Quick Start
    "guide.title": "Quick Start",
    "guide.tabDesktop": "Windows Desktop",
    "guide.tabSource": "Run from Source",
    "guide.s1.title": "Download & Install",
    "guide.s1.body":
      "Download <code>Eureka_*_x64-setup.exe</code> and run it. The installer bundles the local server and Node.js—nothing else to install.",
    "guide.s2.title": "Sign In or Skip",
    "guide.s2.body":
      "Sign in with Haze for organization plugins and automation apps, or click “Skip” to try local chat and project tools right away.",
    "guide.s3.title": "Configure a Model",
    "guide.s3.body":
      "Open “Settings → Models”, sign in to a provider or add an API key, then pick an available model.",
    "guide.s4.title": "Start a Task",
    "guide.s4.body":
      "Create a new task, choose your workspace folder, and describe what you want to build or explore.",

    "guide.data.title": "Where Your Data Lives",
    "guide.data.desc":
      "Sessions and settings stay on your machine and are shared with pi. Model inference and plugin queries go only to the providers and services you configure.",
    "guide.data.c1": "# Session history",
    "guide.data.c2": "# Custom models",
    "guide.data.c3": "# MCP config",
    "guide.data.foot":
      "Get updates anytime via “Help → Check for Updates” or the sidebar update entry.",

    "guide.peek.title": "Workbench at a Glance",
    "guide.peek.desc":
      "Project navigation, conversation input, and model controls live cleanly in one focused window.",
    "guide.peek.newTask": "New task",
    "guide.peek.tasks": "Tasks",
    "guide.peek.files": "Files",
    "guide.peek.recent": "Recent tasks",
    "guide.peek.days": "Last 30 days",
    "guide.peek.t1": "Tighten jump physics",
    "guide.peek.t2": "Add cloud parallax layer",
    "guide.peek.t3": "Weekly book-club prompts",
    "guide.peek.sub": "Bring your ideas to life with Eureka.",
    "guide.peek.ph": "Describe your idea...",
    "guide.peek.effort": "High",
    "guide.peek.send": "Send",

    "guide.src.title": "Launch in Four Commands",
    "guide.src.desc":
      "Requires Node.js 22.19.0+, npm, and Git. No global pi installation needed.",
    "guide.src.copy": "Copy",
    "guide.src.copied": "Copied ✓",
    "guide.src.copyManual": "Copy manually",
    "guide.other.title": "Other Launch Commands",
    "guide.other.dev": "Development",
    "guide.other.start": "Production",
    "guide.other.desktop": "Desktop Dev",
    "guide.other.cli": "CLI Launch",
    "guide.other.browser": "Install Browser",
    "guide.other.note":
      "Organization features such as the plugin marketplace require Haze sign-in.",

    "footer.tagline": "Eureka · Local AI workbench built on pi coding agent · MIT License",
    "footer.issues": "Issues",
    "footer.releases": "Releases"
  },

  zh: {
    pageTitle: "Eureka — 为你的灵感而准备",
    pageDesc:
      "Eureka 是基于 pi coding agent 的本地 AI 团队工作台，除了可以阅读项目修改代码和处理文件，也可以连接组织与市场工具构建你自己的自动化应用和智能搭子。",

    "nav.features": "功能",
    "nav.quickstart": "快速开始",
    "nav.download": "下载",
    "nav.themeDark": "黑夜模式",
    "nav.themeLight": "白昼模式",

    "hero.title": "为你的灵感而准备。",
    "hero.desc":
      "Eureka 是基于 pi coding agent 的本地 AI 团队工作台，除了可以阅读项目修改代码和处理文件，也可以连接组织与市场工具构建你自己的自动化应用和智能搭子。",
    "hero.ctaDownload": "下载 Windows 安装包",
    "hero.ctaGithub": "在 GitHub 上查看",

    "legend.quote":
      "两千多年前，阿基米德刚想通浮力原理，顾不上穿好衣袍就高喊着<em>“Εὕρηκα！”</em>冲出了浴缸。<br />好点子从来不按部就班，我们只希望灵光乍现时，你手边正好有趁手的工具。",

    // Scene 1: Home
    "scene1.label": "主页",
    "scene1.title": "像在柱廊下找一位懂行的老友聊开",
    "scene1.body":
      "思考过程、工具调用与文件改动全程透明。需求模糊时会先向你澄清，复杂任务可进入<strong>计划模式</strong>先对齐方案再动手；支持从任意消息<strong>分叉新会话</strong>或配合 <strong>Git worktree</strong> 并行试路。项目文件、Git Diff 与多格式预览就在手边，每个会话独立控制<strong>四档工具权限</strong>，所有记录全部留在你本机。",
    "scene1.chip1": "计划模式与主动澄清",
    "scene1.chip2": "会话分叉与 Worktree",
    "scene1.chip3": "四档工具权限",
    "scene1.chip4": "本机文件与 Diff 预览",

    // Scene 2: Extensions
    "scene2.label": "扩展",
    "scene2.title": "把团队沉淀的方法和工具，<br />随手装进工作台",
    "scene2.body":
      "不必手改配置文件，也不用四处粘贴明文密钥。在一个界面里统一管理组织与市场的<strong>插件、技能与原生 MCP 工具</strong>，按<strong>全局或项目作用域</strong>一键安装，在输入框里随选随用。企业业务能力由本机宿主按个人身份实时鉴权，<strong>凭据绝不落盘、也不暴露给模型</strong>，项目级扩展经信任确认后才加载，省心又安心。",
    "scene2.chip1": "插件 · 技能 · 原生 MCP",
    "scene2.chip2": "全局 / 项目双作用域",
    "scene2.chip3": "零明文个人鉴权",
    "scene2.chip4": "项目信任门禁",

    // Scene 3: Automation
    "scene3.label": "自动化",
    "scene3.title": "把重复的活，<br />打造成一台透明听话的小机器",
    "scene3.body":
      "不用拖拖拽拽拼节点，用一句话就能在对话里把本地脚本、AI 判断和网页操作编排成可复用的应用——<strong>先用少量数据试跑验明结果</strong>，确认靠谱再保存。以后只需填参数一键复跑，<strong>每一步进度、输入输出、结果表格与日志</strong>都清晰可查；支持打包或上架组织市场分享给同事，而每个人的<strong>登录态与运行数据依然严格隔离在各自本机</strong>。",
    "scene3.chip1": "对话生成 · 试跑验证",
    "scene3.chip2": "本地脚本 + 隔离浏览器",
    "scene3.chip3": "白盒步骤与 I/O 追踪",
    "scene3.chip4": "一键分享 · 数据隔离",

    // Scene 4: Partner
    "scene4.label": "搭子",
    "scene4.title": "养几位术业有专攻、<br />还会按时干活的专属搭子",
    "scene4.body":
      "告别千篇一律的提示词模板。你可以为不同岗位和习惯定制专属搭子——单独配好<strong>人设、指定模型、参考知识库</strong>，并精准勾选它能用的技能与 MCP 工具。平时既可以随时找它私聊，也能在复杂任务中交给它协同处理；一句话就能定下<strong>本机定时任务</strong>，先核对频率与权限再启用，到点自动把整理好的结果送回对话框。",
    "scene4.chip1": "独立人设与知识库",
    "scene4.chip2": "按需绑定技能与 MCP",
    "scene4.chip3": "先确认的本机定时任务",
    "scene4.chip4": "私聊与协同委派",

    // More Capabilities
    "more.title": "不止于此，细节同样趁手",
    "more.a.title": "扫码远程连本机",
    "more.a.body":
      "离开工位也不用干等，手机<strong>扫码配对</strong>即可远程查看进度、继续发任务、浏览项目文件；执行仍在你本机完成，设备授权随时可撤销。",
    "more.b.title": "内置浏览器与操作录制",
    "more.b.body":
      "侧边直接打开内置浏览器，不同账号登录环境彼此隔离；支持<strong>录制网页操作</strong>并交给 AI 沉淀为复跑步骤，告别手写脆弱脚本。",
    "more.c.title": "多模型与用量热力图",
    "more.c.body":
      "自由切换多家服务商或自定义模型，自动发现上游模型并一键测速；内置<strong>订阅余量监控、Token 与缓存命中热力图</strong>，花销一目了然。",
    "more.d.title": "小地图、生图与像素桌宠",
    "more.d.body":
      "长对话自带<strong>节点小地图</strong>一键跳转，聊天里即可原生生图；桌面端还内置<strong>可换皮肤的像素小猫桌宠</strong>、完工提示音与静默签名更新。",

    // Quick Start
    "guide.title": "快速开始",
    "guide.tabDesktop": "Windows 桌面端",
    "guide.tabSource": "从源码运行",
    "guide.s1.title": "下载安装",
    "guide.s1.body":
      "下载 <code>Eureka_*_x64-setup.exe</code> 并安装。安装包自带本地服务和 Node.js，不用另外装任何东西。",
    "guide.s2.title": "登录或跳过",
    "guide.s2.body":
      "用 Haze 登录可以使用组织插件和自动化应用；也可以点“跳过登录”，先体验对话和项目文件功能。",
    "guide.s3.title": "配置模型",
    "guide.s3.body":
      "打开“设置 → 模型”，登录模型服务商或添加 API Key，然后选一个可用的模型。",
    "guide.s4.title": "开始任务",
    "guide.s4.body": "新建任务、选择工作目录，描述你想做的事。",

    "guide.data.title": "数据存在哪里",
    "guide.data.desc":
      "会话和配置都保存在本机，与 pi 共用。模型推理和业务查询会发送到你配置的模型服务和插件服务。",
    "guide.data.c1": "# 会话记录",
    "guide.data.c2": "# 自定义模型",
    "guide.data.c3": "# MCP 配置",
    "guide.data.foot": "在“帮助 → 检查更新”或左侧栏更新入口获取新版本。",

    "guide.peek.title": "工作台界面一览",
    "guide.peek.desc": "项目导航、对话输入与模型选择集中在同一窗口，干净顺手。",
    "guide.peek.newTask": "新建任务",
    "guide.peek.tasks": "任务",
    "guide.peek.files": "文件",
    "guide.peek.recent": "最近任务",
    "guide.peek.days": "最近 30 天",
    "guide.peek.t1": "优化角色跳跃手感",
    "guide.peek.t2": "添加云层视差滚动",
    "guide.peek.t3": "整理读书会每周选题",
    "guide.peek.sub": "在这里，和 Eureka 一起把想法变成现实。",
    "guide.peek.ph": "描述你的想法...",
    "guide.peek.effort": "高",
    "guide.peek.send": "发送",

    "guide.src.title": "四行命令启动",
    "guide.src.desc": "需要 Node.js 22.19.0 及以上、npm 和 Git，不需要全局安装 pi。",
    "guide.src.copy": "复制",
    "guide.src.copied": "已复制 ✓",
    "guide.src.copyManual": "请手动复制",
    "guide.other.title": "其他启动方式",
    "guide.other.dev": "开发模式",
    "guide.other.start": "构建后运行",
    "guide.other.desktop": "桌面端开发",
    "guide.other.cli": "命令行启动",
    "guide.other.browser": "安装浏览器",
    "guide.other.note": "插件市场等组织能力需要 Haze 登录。",

    "footer.tagline": "Eureka · 基于 pi coding agent 的本地 AI 工作台 · MIT License",
    "footer.issues": "反馈问题",
    "footer.releases": "发行版本"
  }
};

export function getActiveLang() {
  return document.documentElement.getAttribute("data-lang") === "zh" ? "zh" : "en";
}

function updateMiniGreeting(lang) {
  const el = document.getElementById("mini-home-greeting");
  if (!el) return;
  const h = new Date().getHours();
  if (lang === "zh") {
    const period = h >= 6 && h < 12 ? "上午好" : h >= 12 && h < 18 ? "下午好" : "晚上好";
    el.textContent = `${period}，神秘用户`;
  } else {
    const period = h >= 6 && h < 12 ? "Good morning" : h >= 12 && h < 18 ? "Good afternoon" : "Good evening";
    el.textContent = `${period}, Mystery user`;
  }
}

export function syncThemeLabelForLang(lang) {
  const dict = I18N[lang] || I18N.en;
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    const label = btn.querySelector("[data-theme-label]");
    if (label) {
      label.textContent = isDark ? dict["nav.themeLight"] : dict["nav.themeDark"];
    }
    btn.setAttribute(
      "aria-label",
      lang === "zh"
        ? isDark
          ? "切换为白昼浅色模式"
          : "切换为黑夜深色模式"
        : isDark
          ? "Switch to light mode"
          : "Switch to dark mode"
    );
  });
}

export function applySiteLang(rawLang, persist = true) {
  const lang = rawLang === "zh" ? "zh" : "en";
  const dict = I18N[lang];

  document.documentElement.setAttribute("data-lang", lang);
  document.documentElement.setAttribute("lang", lang === "zh" ? "zh-CN" : "en");
  document.title = dict.pageTitle;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute("content", dict.pageDesc);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key && dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
    const active = btn.getAttribute("data-lang-choice") === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  syncThemeLabelForLang(lang);
  updateMiniGreeting(lang);
  window.dispatchEvent(new CustomEvent("eureka-lang-changed", { detail: { lang } }));

  if (persist) {
    try {
      localStorage.setItem("eureka-web-lang", lang);
    } catch {
      // ignore storage errors
    }
  }
}

export function initSiteI18n() {
  let initial = "en";
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    const saved = localStorage.getItem("eureka-web-lang");
    if (paramLang === "zh" || paramLang === "en") {
      initial = paramLang;
    } else if (saved === "zh" || saved === "en") {
      initial = saved;
    }
  } catch {
    initial = "en";
  }

  applySiteLang(initial, false);

  document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-lang-choice");
      applySiteLang(next, true);
    });
  });
}

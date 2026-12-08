/* Shared runtime for the Eureka website: theme, GitHub release, doc tabs, copy. */

/**
 * Shared Interactive Runtime for Eureka Official Website Previews:
 * 1. Light / Dark (白昼 / 黑夜) mode switcher + postMessage sync with Preview Studio
 * 2. Live GitHub Releases fetcher (is-zoop/Eureka) with verified v0.9.1 fallback
 * 3. Documentation multi-tab switcher & one-click command copy
 * 4. Release notes formatted drawer
 */

const FALLBACK_RELEASE = {
  tag_name: "v0.9.1",
  name: "Eureka v0.9.1",
  published_at: "2026-11-30T01:12:56Z",
  html_url: "https://github.com/is-zoop/Eureka/releases/tag/v0.9.1",
  releases_latest_url: "https://github.com/is-zoop/Eureka/releases/latest",
  installer_name: "Eureka_0.9.1_x64-setup.exe",
  installer_url: "https://github.com/is-zoop/Eureka/releases/download/v0.9.1/Eureka_0.9.1_x64-setup.exe",
  installer_size_mb: "Windows x64 NSIS",
  sha256_url: "https://github.com/is-zoop/Eureka/releases/download/v0.9.1/SHA256SUMS.txt",
  sig_url: "https://github.com/is-zoop/Eureka/releases/download/v0.9.1/Eureka_0.9.1_x64-setup.exe.sig",
  manifest_url: "https://github.com/is-zoop/Eureka/releases/latest/download/latest.json",
  body: [
    "### Eureka v0.9.1 发行摘要",
    "- 内置本地服务与 Node.js 运行时，开箱即用，无需单独安装 Node.js 或 pi CLI",
    "- 支持会话分支（独立新会话 Fork 与会话内分支切换）及 Git Worktree 同项目聚合",
    "- 支持在对话中生成、试运行、校验并保存可复用的自动化应用（支持 ZIP 导入导出）",
    "- 支持 Haze 组织插件市场、本地 Skills 管理与原生 MCP 状态检视",
    "- Windows 桌面端内置侧边 WebView2 浏览器、系统托盘驻留与 Ed25519 签名静默更新"
  ].join("\n"),
  source: "fallback"
};

export const EUREKA_FEATURES = [
  {
    id: "01",
    greek: "ΔΙΑΛΟΓΟΣ",
    icon: "icon:owl",
    title: "AI 深度对话与计划模式",
    desc: "流式呈现模型回复、推理思考链与每一次工具调用细节；支持自由切换模型与思考深度，遇到模糊需求自动发起澄清提问，并通过 Plan 计划模式先谋后动。"
  },
  {
    id: "02",
    greek: "ΒΙΒΛΙΟΘΗΚΗ",
    icon: "icon:scroll",
    title: "本地项目与会话管理",
    desc: "所有历史对话按项目工作区自动归档于本机 ~/.pi/agent/sessions/，与 pi CLI 原生互通；随时恢复、重命名、导出离线 HTML 卷宗，并实时洞察上下文窗口与 Token 用量。"
  },
  {
    id: "03",
    greek: "ΚΛΑΔΟΣ",
    icon: "icon:branch",
    title: "双轨对话分支演进",
    desc: "既可从任意历史节点一键 Fork 出独立的新会话文件（形成父子会话树），也可在同一会话内原地回溯、修改提示词并横向切换多条探索分支。"
  },
  {
    id: "04",
    greek: "ΚΩΔΙΞ",
    icon: "icon:codex",
    title: "文件浏览器与 Git Diff",
    desc: "在对话中直接拖放或引用文件、目录与图像；右侧工作台原生浏览项目目录树、审阅 Git 变更差异，并即时预览源码、Markdown、图片、音频、PDF 与 DOCX。"
  },
  {
    id: "05",
    greek: "ΠΟΛΥΕΔΡΟΝ",
    icon: "icon:polyhedron",
    title: "多模型服务与连接测试",
    desc: "统一管理各大模型服务商 OAuth 登录与 API Key，支持配置自定义兼容服务商、一键探测上游模型列表、绑定价格目录并在线验证连通性。"
  },
  {
    id: "06",
    greek: "ΤΕΧΝΗ",
    icon: "icon:amphora",
    title: "插件市场、Skills 与原生 MCP",
    desc: "接入 Haze 组织插件市场与本地技能库，在输入框按需启用扩展能力；内置原生 MCP 运行时与实时连接状态面板，遵循严格的个人密钥与工具边界校验。"
  },
  {
    id: "07",
    greek: "ΑΥΤΟΜΑΤΟΝ",
    icon: "icon:antikythera",
    title: "可复用自动化应用工坊",
    desc: "用自然语言描述文件处理、数据清洗或网页采集流程，在对话中生成、小样本试运行并保存为独立应用；支持表单化填参复跑、画布与日志检视及 ZIP 导出分享。"
  },
  {
    id: "08",
    greek: "ΝΑΟΣ",
    icon: "icon:templeWindow",
    title: "Windows 桌面工作区与侧边浏览器",
    desc: "桌面安装包内置 Node 运行时与侧边 WebView2 浏览器，支持多账号隔离浏览环境处理网页任务；具备系统托盘常驻与 Ed25519 数字签名应用内静默升级。"
  },
  {
    id: "09",
    greek: "ΣΤΥΛΟΙ",
    icon: "icon:worktree",
    title: "Git Worktree 并行副本",
    desc: "一键为新分支创建或切换独立的 Git Worktree 工作目录，多任务并行开发互不干扰，且同一仓库下的所有 Worktree 会话依旧自动聚合在同一项目名下。"
  }
];

function formatBytes(bytes) {
  if (!bytes || Number.isNaN(Number(bytes))) return "";
  const mb = Number(bytes) / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderMarkdownLite(md) {
  if (!md) return "<p>暂无发行说明。</p>";
  const lines = String(md).trim().split(/\r?\n/);
  let html = "";
  let inList = false;
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      if (inList) {
        html += "</ul>";
        inList = false;
      }
      continue;
    }
    if (line.startsWith("### ")) {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<h4>${escapeHtml(line.slice(4))}</h4>`;
    } else if (line.startsWith("## ")) {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<h4>${escapeHtml(line.slice(3))}</h4>`;
    } else if (/^[-*]\s+/.test(line)) {
      if (!inList) { html += "<ul>"; inList = true; }
      const item = escapeHtml(line.replace(/^[-*]\s+/, ""))
        .replace(/`([^`]+)`/g, "<code>$1</code>");
      html += `<li>${item}</li>`;
    } else {
      if (inList) { html += "</ul>"; inList = false; }
      const p = escapeHtml(line).replace(/`([^`]+)`/g, "<code>$1</code>");
      html += `<p>${p}</p>`;
    }
  }
  if (inList) html += "</ul>";
  return html;
}

function normalizeGitHubRelease(raw) {
  if (!raw || !raw.tag_name) return FALLBACK_RELEASE;
  const assets = Array.isArray(raw.assets) ? raw.assets : [];
  const exeAsset =
    assets.find((a) => /setup\.exe$/i.test(a.name)) ||
    assets.find((a) => /\.exe$/i.test(a.name)) ||
    assets.find((a) => /\.msi$/i.test(a.name));
  const shaAsset = assets.find((a) => /SHA256SUMS/i.test(a.name));
  const sigAsset = assets.find((a) => /\.sig$/i.test(a.name));
  const manifestAsset = assets.find((a) => a.name === "latest.json");

  return {
    tag_name: raw.tag_name,
    name: raw.name || `Eureka ${raw.tag_name}`,
    published_at: raw.published_at || FALLBACK_RELEASE.published_at,
    html_url: raw.html_url || FALLBACK_RELEASE.html_url,
    releases_latest_url: "https://github.com/is-zoop/Eureka/releases/latest",
    installer_name: exeAsset?.name || `Eureka_${raw.tag_name.replace(/^v/, "")}_x64-setup.exe`,
    installer_url: exeAsset?.browser_download_url || raw.html_url || FALLBACK_RELEASE.installer_url,
    installer_size_mb: exeAsset?.size ? `${formatBytes(exeAsset.size)} · Windows x64` : "Windows x64 NSIS",
    sha256_url: shaAsset?.browser_download_url || FALLBACK_RELEASE.sha256_url,
    sig_url: sigAsset?.browser_download_url || FALLBACK_RELEASE.sig_url,
    manifest_url: manifestAsset?.browser_download_url || FALLBACK_RELEASE.manifest_url,
    body: raw.body && raw.body.trim() ? raw.body : FALLBACK_RELEASE.body,
    source: "github-live"
  };
}

async function fetchLatestEurekaRelease() {
  const cacheKey = "eureka_github_latest_release_v1";
  try {
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && Date.now() - parsed.ts < 5 * 60 * 1000) {
        return normalizeGitHubRelease(parsed.data);
      }
    }
  } catch {
    // ignore sessionStorage error
  }

  // Try local proxy first only on localhost/127.0.0.1 (server.mjs), otherwise direct GitHub API
  const isLocalHost =
    window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost";
  const endpoints = isLocalHost
    ? ["/api/releases/latest", "https://api.github.com/repos/is-zoop/Eureka/releases/latest"]
    : ["https://api.github.com/repos/is-zoop/Eureka/releases/latest"];

  for (const url of endpoints) {
    if (url.startsWith("/") && window.location.protocol === "file:") continue;
    try {
      const res = await fetch(url, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!res.ok) continue;
      const data = await res.json();
      if (data && data.tag_name) {
        try {
          sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), data }));
        } catch {
          // ignore
        }
        return normalizeGitHubRelease(data);
      }
    } catch {
      // try next endpoint
    }
  }
  return FALLBACK_RELEASE;
}

function applyReleaseToDom(rel) {
  document.querySelectorAll("[data-release-version]").forEach((el) => {
    el.textContent = rel.tag_name;
  });
  document.querySelectorAll("[data-release-title]").forEach((el) => {
    el.textContent = rel.name;
  });
  document.querySelectorAll("[data-release-date]").forEach((el) => {
    el.textContent = formatDate(rel.published_at);
  });
  document.querySelectorAll("[data-release-installer-name]").forEach((el) => {
    el.textContent = rel.installer_name;
  });
  document.querySelectorAll("[data-release-installer-size]").forEach((el) => {
    el.textContent = rel.installer_size_mb;
  });
  document.querySelectorAll("[data-release-installer-url]").forEach((el) => {
    el.setAttribute("href", rel.installer_url);
  });
  document.querySelectorAll("[data-release-sha-url]").forEach((el) => {
    el.setAttribute("href", rel.sha256_url);
  });
  document.querySelectorAll("[data-release-sig-url]").forEach((el) => {
    el.setAttribute("href", rel.sig_url);
  });
  document.querySelectorAll("[data-release-page-url]").forEach((el) => {
    el.setAttribute("href", rel.html_url);
  });
  document.querySelectorAll("[data-release-status]").forEach((el) => {
    el.textContent =
      rel.source === "github-live"
        ? `已同步 GitHub Releases 最新正式版 (${rel.tag_name})`
        : `GitHub Releases 最新稳定版 (${rel.tag_name})`;
  });
  document.querySelectorAll("[data-release-notes]").forEach((el) => {
    el.innerHTML = renderMarkdownLite(rel.body);
  });
}

const THEME_MOON_SVG =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
const THEME_SUN_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';

function setupTheme() {
  const root = document.documentElement;
  const params = new URLSearchParams(window.location.search);
  const urlTheme = params.get("theme");
  const defaultTheme = root.getAttribute("data-default-theme") || "light";
  let saved = null;
  try {
    saved = localStorage.getItem("eureka-greek-theme");
  } catch {
    // ignore
  }
  const initial =
    urlTheme === "dark" || urlTheme === "light"
      ? urlTheme
      : saved === "dark" || saved === "light"
        ? saved
        : defaultTheme;

  function applyTheme(theme, notifyParent = false) {
    root.setAttribute("data-theme", theme);
    document.querySelectorAll(".eureka-brand-logo").forEach((img) => {
      img.setAttribute(
        "src",
        theme === "dark" ? "./assets/logo-white.png" : "./assets/logo-black.png"
      );
    });
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      const label = btn.querySelector("[data-theme-label]");
      const icon = btn.querySelector("[data-theme-icon]");
      const isZh = root.getAttribute("data-lang") === "zh";
      if (theme === "dark") {
        if (icon) icon.innerHTML = THEME_SUN_SVG;
        if (label) label.textContent = isZh ? "白昼模式" : "Light";
        btn.setAttribute("aria-label", isZh ? "切换为白昼浅色模式" : "Switch to light mode");
      } else {
        if (icon) icon.innerHTML = THEME_MOON_SVG;
        if (label) label.textContent = isZh ? "黑夜模式" : "Dark";
        btn.setAttribute("aria-label", isZh ? "切换为黑夜深色模式" : "Switch to dark mode");
      }
    });
    try {
      localStorage.setItem("eureka-greek-theme", theme);
    } catch {
      // ignore
    }
    if (notifyParent && window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "eureka-preview-theme-changed", theme }, "*");
    }
  }

  applyTheme(initial, false);

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  });

  window.addEventListener("message", (event) => {
    if (event.data && event.data.type === "eureka-set-theme") {
      const t = event.data.theme === "dark" ? "dark" : "light";
      applyTheme(t, false);
    }
  });
}

function setupDocTabs() {
  const tabButtons = document.querySelectorAll("[data-doc-tab]");
  const panels = document.querySelectorAll("[data-doc-panel]");
  if (!tabButtons.length) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-doc-tab");
      tabButtons.forEach((b) => {
        const active = b.getAttribute("data-doc-tab") === target;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      panels.forEach((p) => {
        const active = p.getAttribute("data-doc-panel") === target;
        p.classList.toggle("is-active", active);
        p.hidden = !active;
      });
    });
  });
}

function setupCopyButtons() {
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-copy-target");
      const target = id ? document.getElementById(id) : null;
      const text = target ? target.textContent.trim() : btn.getAttribute("data-copy-text") || "";
      if (!text) return;
      const prev = btn.textContent;
      const isZh = document.documentElement.getAttribute("data-lang") === "zh";
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = isZh ? "已复制 ✓" : "Copied ✓";
      } catch {
        btn.textContent = isZh ? "请手动复制" : "Copy manually";
      }
      setTimeout(() => {
        const curZh = document.documentElement.getAttribute("data-lang") === "zh";
        btn.textContent = curZh ? "复制" : "Copy";
      }, 1800);
    });
  });
}

function mountFeatureCards() {
  const container = document.querySelector("[data-feature-grid]");
  if (!container) return;
  const variant = container.getAttribute("data-feature-variant") || "academy";

  container.innerHTML = EUREKA_FEATURES.map((f) => {
    if (variant === "archimedes") {
      return `
        <article class="feature-card">
          <div class="feature-meta">
            <span class="feature-index">PROP. ${f.id}</span>
            <span class="feature-greek">${f.greek}</span>
          </div>
          <div class="feature-head">
            <div class="feature-etching" data-greek-art="${f.icon}"></div>
            <h3>${f.title}</h3>
          </div>
          <p>${f.desc}</p>
        </article>
      `;
    }
    if (variant === "parthenon") {
      return `
        <article class="feature-card">
          <div class="feature-top-row">
            <span class="feature-roman">№ ${f.id} · ${f.greek}</span>
            <div class="feature-etching" data-greek-art="${f.icon}"></div>
          </div>
          <h3>${f.title}</h3>
          <p>${f.desc}</p>
        </article>
      `;
    }
    return `
      <article class="feature-card">
        <div class="feature-card-header">
          <div class="feature-etching" data-greek-art="${f.icon}"></div>
          <span class="feature-greek-pill">${f.id} · ${f.greek}</span>
        </div>
        <h3>${f.title}</h3>
        <p>${f.desc}</p>
      </article>
    `;
  }).join("");
}

export async function initEurekaPage() {
  mountFeatureCards();
  setupTheme();
  setupDocTabs();
  setupCopyButtons();
  applyReleaseToDom(FALLBACK_RELEASE);
  const live = await fetchLatestEurekaRelease();
  applyReleaseToDom(live);
}

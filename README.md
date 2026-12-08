# Eureka Website

Official static website for [Eureka](https://github.com/is-zoop/Eureka) — a local AI team workbench built on pi coding agent.

- **Bilingual (EN / 中文)**: English by default with instant in-page Simplified Chinese switching.
- **Day & Night Classical Greek Valley Backdrop**: Three pixel-aligned oil-painting landscapes (`Day`, `Golden Sunset`, `Starlit Night`) with smooth setting-sun / rising-moon transitions, daytime birds, nighttime meadow fireflies, and theme-color protective veils.
- **Interactive Product Demo**: Four bilingual scenarios (`Home & Code`, `Extensions`, `Automation`, `Partner`) rendered natively in HTML/CSS/JS with zero build step.
- **GitHub Pages Ready**: Plain static HTML, CSS, and ES Modules using relative paths, plus `.nojekyll` at the repository root.

## Local Preview

```bash
npm run dev
```

Or with Python:

```bash
python3 -m http.server 4173
```

Then visit http://127.0.0.1:4173.

## Deploy to GitHub Pages

This repository includes `.github/workflows/deploy-pages.yml` to publish automatically on every push to `main`:

1. In GitHub repository **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.
2. Push to `main` (or trigger **Deploy Eureka Website to GitHub Pages** manually in the **Actions** tab).
3. The site will publish to `https://is-zoop.github.io/Eureka_website/`.

---

## 中文说明

[Eureka](https://github.com/is-zoop/Eureka) 官方网站纯静态站点：默认英文、支持一键切换简体中文；支持白昼/黑夜双模式及古典油画古希腊山谷的日落月升过渡、白天随机飞鸟与夜晚近景萤火虫，内含 4 个可交互工作台演示场景与 GitHub Releases 最新安装包同步。

本地运行 `npm run dev` 后访问 http://127.0.0.1:4173 即可预览；推送到 `main` 分支根目录即可直接通过 GitHub Pages 发布。

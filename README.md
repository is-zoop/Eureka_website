# Eureka website

Static project site for [Eureka](https://github.com/is-zoop/Eureka). English is the default; the page includes a Simplified Chinese toggle. It is plain HTML, CSS, and JavaScript, with relative paths, so the same folder works when opened locally and when published on GitHub Pages under a project subpath.

Language and theme are stored only in this browser (`eureka-site-locale`, `eureka-site-theme`). Latin text uses self-hosted [Plus Jakarta Sans](assets/fonts/OFL-PlusJakartaSans.txt). Chinese text uses the system sans (PingFang SC, HarmonyOS Sans SC, MiSans, Microsoft YaHei UI, or Noto Sans SC).

## Preview

Open `index.html` in a browser, or serve this folder:

```bash
python3 -m http.server 4173
```

Then visit http://127.0.0.1:4173

## Deploy to GitHub Pages

1. Put these files at the root of a repository (or a branch): `index.html` must be at the top level, not inside another folder.
2. Push the files. `.nojekyll` is included so GitHub Pages does not run Jekyll.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**. Select that branch and the `/ (root)` folder.
5. After deployment, the site is available at the Pages URL. A project site is served from a subpath such as `https://<user>.github.io/<repo>/`. Relative links keep working there.

You can switch the Pages source to GitHub Actions later. This folder does not include a workflow.

## 预览与部署

页面默认是英文，可在页内切换到简体中文。直接用浏览器打开 `index.html`，或在本目录运行 `python3 -m http.server 4173` 后访问 http://127.0.0.1:4173 。

部署到 GitHub Pages 时，把本目录作为站点根目录（`index.html` 位于仓库根目录）。在仓库 **Settings → Pages** 中选择从分支的 `/ (root)` 发布。已包含 `.nojekyll`，因此 Pages 不会用 Jekyll 处理这些文件。项目站点会挂在类似 `https://<user>.github.io/<repo>/` 的子路径下，页面使用相对路径，可以正常访问。

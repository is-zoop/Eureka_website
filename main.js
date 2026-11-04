(function () {
  var root = document.documentElement;
  var titles = {
    en: "Eureka — Local team AI workbench",
    zh: "Eureka — 本地团队AI工作台"
  };
  var descriptions = {
    en: "Eureka is a local team AI workbench for Windows and the browser. Use AI to make sharing and collaboration easier.",
    zh: "Eureka 是面向 Windows 和浏览器的本地团队 AI 工作台。使用 AI，让分享和协作更轻松。"
  };
  var themeLabels = {
    en: ["Switch to dark theme", "Switch to light theme"],
    zh: ["切换到深色主题", "切换到浅色主题"]
  };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var narrow = window.matchMedia("(max-width: 820px)");

  function locale() {
    return root.getAttribute("data-locale") === "zh" ? "zh" : "en";
  }

  function isDark() {
    var theme = root.getAttribute("data-theme");
    if (theme === "dark") return true;
    if (theme === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function syncTheme() {
    var button = document.getElementById("theme-toggle");
    var dark = isDark();
    var labels = themeLabels[locale()];
    if (button) {
      button.setAttribute("aria-pressed", dark ? "true" : "false");
      button.setAttribute("aria-label", dark ? labels[1] : labels[0]);
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#101010" : "#f6f6f4");
  }

  function applyLocale(next) {
    var zh = next === "zh";
    if (zh) {
      root.lang = "zh-CN";
      root.setAttribute("data-locale", "zh");
    } else {
      root.lang = "en";
      root.removeAttribute("data-locale");
    }
    document.title = titles[zh ? "zh" : "en"];
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = descriptions[zh ? "zh" : "en"];
    document.querySelectorAll("[data-locale-set]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-locale-set") === (zh ? "zh" : "en") ? "true" : "false");
    });
    document.querySelectorAll("[data-alt-en]").forEach(function (img) {
      img.alt = img.getAttribute(zh ? "data-alt-zh" : "data-alt-en") || "";
    });
    var langGroup = document.getElementById("lang-switch");
    if (langGroup) langGroup.setAttribute("aria-label", zh ? "语言" : "Language");
    var siteNav = document.getElementById("site-nav");
    if (siteNav) siteNav.setAttribute("aria-label", zh ? "页面区块" : "Sections");
    document.querySelectorAll("[data-aria-en]").forEach(function (el) {
      el.setAttribute("aria-label", el.getAttribute(zh ? "data-aria-zh" : "data-aria-en"));
    });
    document.querySelectorAll(".term-copy-text").forEach(function (el) {
      if (!el.parentElement.classList.contains("is-copied")) {
        el.textContent = el.getAttribute(zh ? "data-zh" : "data-en");
      }
    });
    try { localStorage.setItem("eureka-site-locale", zh ? "zh" : "en"); } catch (err) {}
    syncTheme();
  }

  document.querySelectorAll("[data-locale-set]").forEach(function (button) {
    button.addEventListener("click", function () {
      applyLocale(button.getAttribute("data-locale-set"));
    });
  });

  var themeButton = document.getElementById("theme-toggle");
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("eureka-site-theme", next); } catch (err) {}
      syncTheme();
    });
  }

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
    if (!root.hasAttribute("data-theme")) syncTheme();
  });

  document.querySelectorAll(".picker").forEach(function (picker) {
    var tabs = Array.prototype.slice.call(picker.querySelectorAll(".pick-btn"));
    var stage = picker.querySelector(".pick-stage");

    function placePanels() {
      if (!stage) return;
      tabs.forEach(function (tab) {
        var panel = document.getElementById(tab.getAttribute("aria-controls"));
        if (!panel) return;
        if (narrow.matches) tab.after(panel);
        else stage.appendChild(panel);
      });
    }

    function selectTab(tab, focus) {
      tabs.forEach(function (other) {
        var on = other === tab;
        var panel = document.getElementById(other.getAttribute("aria-controls"));
        other.setAttribute("aria-selected", on ? "true" : "false");
        other.tabIndex = on ? 0 : -1;
        if (!panel) return;
        panel.classList.toggle("is-shown", on);
        panel.setAttribute("aria-hidden", on ? "false" : "true");
      });
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () { selectTab(tab, false); });
      tab.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowDown" || event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
        if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === "Home") next = tabs[0];
        if (event.key === "End") next = tabs[tabs.length - 1];
        if (!next) return;
        event.preventDefault();
        selectTab(next, true);
      });
    });

    if (tabs.length) selectTab(tabs[0], false);
    placePanels();
    narrow.addEventListener("change", placePanels);
  });

  document.querySelectorAll(".term-copy").forEach(function (button) {
    button.addEventListener("click", function () {
      var text = button.getAttribute("data-copy") || "";
      var label = button.querySelector(".term-copy-text");
      var zh = locale() === "zh";
      function show(done) {
        if (!label) return;
        label.textContent = label.getAttribute(done ? (zh ? "data-zh-done" : "data-en-done") : (zh ? "data-zh" : "data-en"));
        button.classList.toggle("is-copied", done);
      }
      var finish = function () {
        show(true);
        window.setTimeout(function () { show(false); }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(finish).catch(function () {});
      }
    });
  });

  var logo = document.querySelector(".logo-stage");
  var hero = document.querySelector(".hero");
  if (logo && hero && !reduceMotion.matches) {
    hero.addEventListener("mousemove", function (event) {
      var box = hero.getBoundingClientRect();
      var x = ((event.clientX - box.left) / box.width - 0.5) * 18;
      var y = ((event.clientY - box.top) / box.height - 0.5) * 12;
      logo.style.setProperty("--px", x.toFixed(2) + "px");
      logo.style.setProperty("--py", y.toFixed(2) + "px");
    });
    hero.addEventListener("mouseleave", function () {
      logo.style.setProperty("--px", "0px");
      logo.style.setProperty("--py", "0px");
    });
  }

  if (!reduceMotion.matches && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  applyLocale(locale());
})();

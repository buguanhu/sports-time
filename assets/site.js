const LANG_KEY = "situp.site.lang";

const PAGE_META = {
  "index.html": {
    zh: {
      title: "随练 · Anyworkout — 每一次起身，都算数",
      description: "随练 Anyworkout（App Store：随练-仰卧起坐 / Anyworkout-situp）：iPhone 与 Apple Watch 双端自动计数训练应用。抬腕即用，数据留在本机。"
    },
    en: {
      title: "Anyworkout — Every rep counts",
      description: "Anyworkout (App Store: Anyworkout-situp / 随练-仰卧起坐): rep counting for iPhone, Apple Watch and iPad. Wrist-first, private by default."
    }
  },
  "privacy.html": {
    zh: {
      title: "隐私政策 · 随练 Anyworkout",
      description: "随练 Anyworkout（App Store：随练-仰卧起坐 / Anyworkout-situp）隐私政策：数据收集、本地存储、设备同步、健康权限与删除方式。"
    },
    en: {
      title: "Privacy Policy · Anyworkout",
      description: "Anyworkout privacy policy: what the app processes, where data is stored, how devices sync, health permissions and deletion."
    }
  },
  "support.html": {
    zh: {
      title: "开发者支持 · 随练 Anyworkout",
      description: "随练 Anyworkout（App Store：随练-仰卧起坐 / Anyworkout-situp）开发者支持：问题反馈模板、签名配置、计数不准、设备同步与小组件常见问题。"
    },
    en: {
      title: "Developer Support · Anyworkout",
      description: "Anyworkout support: issue template, signing setup, counting accuracy, device sync and widget troubleshooting."
    }
  }
};

function storedLang() {
  try {
    return localStorage.getItem(LANG_KEY);
  } catch (error) {
    return null;
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch (error) {
    /* storage may be unavailable */
  }
}

function currentPage() {
  const file = location.pathname.split("/").pop();
  return file && file.length > 0 ? file : "index.html";
}

function applyLang(lang) {
  const next = lang === "en" ? "en" : "zh";
  document.documentElement.dataset.lang = next;
  document.documentElement.lang = next === "en" ? "en" : "zh-CN";

  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.setLang === next));
  });

  const toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.setAttribute("aria-label", next === "en" ? "Toggle navigation" : "打开导航");
  }

  const meta = PAGE_META[currentPage()]?.[next];
  if (meta) {
    document.title = meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", meta.description);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute(
        "aria-label",
        open
          ? document.documentElement.dataset.lang === "en" ? "Close navigation" : "关闭导航"
          : document.documentElement.dataset.lang === "en" ? "Toggle navigation" : "打开导航"
      );
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const buttons = document.querySelectorAll(".lang-btn");
  if (!buttons.length) return;

  const fromUrl = new URLSearchParams(location.search).get("lang");
  applyLang(fromUrl || storedLang() || "zh");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const next = button.dataset.setLang === "en" ? "en" : "zh";
      applyLang(next);
      saveLang(next);
    });
  });
});

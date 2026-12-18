/* global Zotero, document, window, MutationObserver */

"use strict";

(() => {
  const ROOT_ID = "zotero-deepseek-translate-prefs";
  const PREFIX = "deepseek-translate.";
  let initialized = false;
  let statusTimer = null;

  function getPref(name, fallback) {
    try {
      const value = Zotero.Prefs.get(`${PREFIX}${name}`);
      return value === undefined || value === null ? fallback : value;
    }
    catch (_) {
      return fallback;
    }
  }

  function setPref(name, value) {
    Zotero.Prefs.set(`${PREFIX}${name}`, value);
  }

  function initialize() {
    if (initialized) {
      return;
    }
    const doc = document;
    const root = doc.getElementById(ROOT_ID);
    if (!root) {
      return;
    }

    const ui = {
      apiKey: doc.getElementById("ds-pref-api-key"),
      showKey: doc.getElementById("ds-pref-show-key"),
      apiKeyLink: doc.getElementById("ds-pref-api-key-link"),
      baseURL: doc.getElementById("ds-pref-base-url"),
      model: doc.getElementById("ds-pref-model"),
      sourceLang: doc.getElementById("ds-pref-source-lang"),
      targetLang: doc.getElementById("ds-pref-target-lang"),
      imageContext: doc.getElementById("ds-pref-image-context"),
      listProgressColor: doc.getElementById("ds-pref-list-progress-color"),
      save: doc.getElementById("ds-pref-save"),
      test: doc.getElementById("ds-pref-test"),
      status: doc.getElementById("ds-pref-status"),
    };

    if (Object.values(ui).some(value => !value)) {
      return;
    }
    initialized = true;

    const plugin = Zotero.DeepSeekTranslate;

    const setStatus = (message, kind = "info") => {
      ui.status.textContent = message || "";
      ui.status.dataset.kind = kind;
      if (statusTimer) {
        window.clearTimeout(statusTimer);
        statusTimer = null;
      }
      if (message && kind === "info") {
        statusTimer = window.setTimeout(() => {
          if (ui.status.textContent === message) {
            ui.status.textContent = "";
            ui.status.dataset.kind = "";
          }
        }, 9000);
      }
    };

    ui.apiKey.value = String(getPref("apiKey", "") || "");
    if (!ui.apiKey.value && plugin?.hasFallbackApiKey?.()) {
      ui.apiKey.placeholder = "留空则复用 Zotero AI Assistant 的 DeepSeek Key";
    }
    ui.baseURL.value = String(getPref("baseURL", "https://api.deepseek.com") || "https://api.deepseek.com");
    ui.model.value = plugin ? plugin.normalizeModel(getPref("model", "deepseek-flash")) : "deepseek-flash";
    ui.sourceLang.value = getPref("sourceLang", "auto");
    ui.targetLang.value = getPref("targetLang", "zh-CN");
    ui.imageContext.checked = getPref("imageContext", true) !== false;
    const listProgressColor = String(
      getPref("listProgressColor", "#62B6B7") || "#62B6B7"
    );
    ui.listProgressColor.value = /^#[0-9a-f]{6}$/i.test(listProgressColor)
      ? listProgressColor
      : "#62B6B7";
    if (!ui.sourceLang.value) {
      ui.sourceLang.value = "auto";
    }
    if (!ui.targetLang.value) {
      ui.targetLang.value = "zh-CN";
    }

    ui.showKey.addEventListener("change", () => {
      ui.apiKey.type = ui.showKey.checked ? "text" : "password";
    });

    ui.apiKeyLink.addEventListener("click", (event) => {
      event.preventDefault();
      try {
        Zotero.launchURL(ui.apiKeyLink.href);
      }
      catch (_) {
        // Ignore.
      }
    });

    ui.save.addEventListener("click", () => {
      if (!plugin) {
        setStatus("插件尚未加载完成，请稍后重试。", "error");
        return;
      }
      try {
        const apiKey = ui.apiKey.value.trim();
        const baseURL = plugin.normalizeBaseURL(ui.baseURL.value);
        const model = plugin.normalizeModel(ui.model.value);
        const sourceLang = ui.sourceLang.value || "auto";
        const targetLang = ui.targetLang.value || "zh-CN";
        const imageContext = !!ui.imageContext.checked;
        const listProgressColor = /^#[0-9a-f]{6}$/i.test(ui.listProgressColor.value)
          ? ui.listProgressColor.value
          : "#62B6B7";

        // The API key is intentionally written last: the plugin observes it and
        // uses the other new settings if it needs to retry a pending selection.
        setPref("baseURL", baseURL);
        setPref("model", model);
        setPref("sourceLang", sourceLang);
        setPref("targetLang", targetLang);
        setPref("imageContext", imageContext);
        setPref("listProgressColor", listProgressColor);
        setPref("apiKey", apiKey);

        ui.apiKey.value = apiKey;
        ui.baseURL.value = baseURL;
        const fallbackAvailable = !!plugin.hasFallbackApiKey?.();
        setStatus(
          apiKey
            ? "设置已保存。回到阅读器，重新选中文字即可翻译。"
            : fallbackAvailable
              ? "设置已保存。API Key 留空，将复用 Zotero AI Assistant 中的 DeepSeek API Key。"
              : "设置已保存，但还没有填写 API Key。",
          apiKey ? "success" : "info"
        );
      }
      catch (error) {
        setStatus(error?.message || String(error), "error");
      }
    });

    ui.test.addEventListener("click", async () => {
      if (!plugin) {
        setStatus("插件尚未加载完成，请稍后重试。", "error");
        return;
      }
      ui.test.disabled = true;
      setStatus("正在测试连接…", "info");
      try {
        const result = await plugin.testConnection({
          baseURL: ui.baseURL.value,
          apiKey: ui.apiKey.value,
        });
        const models = Array.isArray(result?.models) ? result.models : [];
        const detail = models.length ? `可用模型：${models.join("、")}。` : "";
        setStatus(`连接成功。${detail}（记得点击“保存设置”）`, "success");
      }
      catch (error) {
        setStatus(error?.message || String(error), "error");
      }
      finally {
        ui.test.disabled = false;
      }
    });
  }

  function boot() {
    const doc = document;
    if (doc.getElementById(ROOT_ID)) {
      initialize();
      return;
    }

    const observer = new MutationObserver(() => {
      if (document.getElementById(ROOT_ID)) {
        observer.disconnect();
        initialize();
      }
    });
    observer.observe(doc.documentElement, { childList: true, subtree: true });

    const timeout = setTimeout(() => observer.disconnect(), 15000);
    const originalDisconnect = observer.disconnect.bind(observer);
    observer.disconnect = () => {
      clearTimeout(timeout);
      originalDisconnect();
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  }
  else {
    boot();
  }
})();

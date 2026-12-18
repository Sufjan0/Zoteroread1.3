/* global Zotero, Services, APP_SHUTDOWN */

"use strict";

function logBootstrapError(stage, error) {
  const message = `[DeepSeek Translate bootstrap] ${stage}: ${error?.message || error}`;
  try {
    Zotero.logError(error);
    Zotero.debug(message);
  }
  catch (_) {
    // Ignore logging failures.
  }
  try {
    Services.console.logStringMessage(message);
  }
  catch (_) {
    // Ignore logging failures.
  }
}

function install(data, reason) {
}

async function startup({ id, version, resourceURI, rootURI }, reason) {
  if (!rootURI) {
    rootURI = resourceURI.spec;
  }
  if (!rootURI.endsWith("/")) {
    rootURI += "/";
  }

  try {
    const ctx = { rootURI };
    ctx._globalThis = ctx;

    Services.scriptloader.loadSubScript(`${rootURI}content/translate.js`, ctx);

    if (!Zotero.DeepSeekTranslate) {
      throw new Error("content/translate.js did not register Zotero.DeepSeekTranslate");
    }

    // Do not make Zotero's add-on startup wait for reader/UI readiness.
    // The plugin initializes asynchronously and registers its own retries.
    Zotero.DeepSeekTranslate.startup({ id, version, rootURI }).catch(error => {
      logBootstrapError("startup", error);
    });
  }
  catch (error) {
    logBootstrapError("startup", error);
  }
}

async function onMainWindowLoad({ window }, reason) {
  try {
    await Zotero.DeepSeekTranslate?.onMainWindowLoad(window);
  }
  catch (error) {
    logBootstrapError("onMainWindowLoad", error);
  }
}

async function onMainWindowUnload({ window }, reason) {
  try {
    await Zotero.DeepSeekTranslate?.onMainWindowUnload(window);
  }
  catch (error) {
    logBootstrapError("onMainWindowUnload", error);
  }
}

async function shutdown({ id, version, resourceURI, rootURI }, reason) {
  if (reason === APP_SHUTDOWN) {
    return;
  }

  try {
    await Zotero.DeepSeekTranslate?.shutdown();
  }
  catch (error) {
    logBootstrapError("shutdown", error);
  }

  try {
    delete Zotero.DeepSeekTranslate;
  }
  catch (_) {
    // Ignore.
  }
}

async function uninstall(data, reason) {
}

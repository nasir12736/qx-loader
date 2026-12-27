// ==UserScript==
// @name         Quotex All-In-One (iOS ShadowRef + Coder1 + Demo Watermark Remover)
// @namespace    quotexcoder.combined
// @version      35.2.0
// @description  iOS ShadowRef early hook followed by Quotex Multi-Tool with Demo Watermark Remover (SPA Safe)
// @match        *://*.quotex.io/*
// @match        *://quotex.io/*
// @match        *://*.quotex.com/*
// @match        *://*.qxbroker.com/*
// @match        *://*.market-qx.info/*
// @match        *://*.market-qx.pro/*
// @match        *://*.market-qtx.trade/*
// @match        *://*.market-qx.trade/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

// ============================================================
// PART 1 (START): iOS SHADOW REF HOOK (document-start)
// ============================================================
(function () {
  try {
    if (window.__qxShadowRef) return;
    var proto = Element.prototype;
    var desc = Object.getOwnPropertyDescriptor(proto, 'attachShadow');
    var native = desc && desc.value;
    if (typeof native !== 'function') return;
    var roots = new WeakMap();
    var hosts = [];
    var canRef = typeof WeakRef === 'function';
    function prune() {
      hosts = hosts.filter(function (ref) { var h = canRef ? ref.deref() : ref; return !!h && roots.has(h); });
    }
    var wrapped = {
      attachShadow: function (init) {
        var root = native.apply(this, arguments);
        try {
          if ((this.localName || '').indexOf('qx-') === 0) {
            roots.set(this, root);
            if (hosts.length >= 300) prune();
            if (hosts.length < 300) hosts.push(canRef ? new WeakRef(this) : this);
          }
        } catch (e) {}
        return root;
      }
    }.attachShadow;
    try {
      var text = Function.prototype.toString.call(native);
      Object.defineProperty(wrapped, 'toString', { value: function () { return text; }, configurable: true });
    } catch (e) {}
    Object.defineProperty(proto, 'attachShadow', { value: wrapped, writable: desc.writable, enumerable: desc.enumerable, configurable: desc.configurable });
    Object.defineProperty(window, '__qxShadowRef', {
      configurable: false, enumerable: false, writable: false,
      value: function (host) {
        if (host) return roots.get(host) || null;
        prune();
        return hosts.map(function (ref) { var h = canRef ? ref.deref() : ref; return h && h.isConnected ? { host: h, root: roots.get(h) } : null; }).filter(Boolean);
      }
    });
  } catch (e) {}
})();

// ============================================================
// PART 2 (END): 4-DECODE-UPDATED IOS D2L
// ============================================================
/* QuotexCoder Premium V13.3 — Demo Balance Currency Display Fixed + Deposit Trigger + Full Backend */
(function () {
  "use strict";

  var PAGE = (typeof unsafeWindow !== "undefined") ? unsafeWindow : window;
  if (PAGE.__QUOTEXCODER_V13__) return;
  PAGE.__QUOTEXCODER_V13__ = true;
  window.__QUOTEXCODER_V13__ = true;

  var BRAND = "QuotexCoder";
  var WA = "https://wa.me/923033489690";
  var TG = "https://t.me/QuotexCoder1";
  var WA_CHANNEL = "https://whatsapp.com/channel/0029VbBagjc3wtbCtmbAQ534";
  var TG_CHANNEL = "https://t.me/devquotex1";

  var LOG = function (m, d) { try { console.log("%c[QX]", "color:#00ffaa;font-weight:bold", m, d || ""); } catch (e) {} };
  LOG("🚀 QuotexCoder V13.3 loading (Demo Balance Currency Fixed)");

  // ============================================================
  // 0. SHADOW REF FALLBACK
  // ============================================================
  if (typeof window.__qxShadowRef !== "function") {
    (function () {
      var roots = new WeakMap(), hosts = [], canRef = typeof WeakRef === "function";
      function prune() { hosts = hosts.filter(function (r) { var h = canRef ? r.deref() : r; return !!h && roots.has(h); }); }
      var orig = Element.prototype.attachShadow;
      if (typeof orig === "function") {
        Element.prototype.attachShadow = function (init) {
          var root = orig.apply(this, arguments);
          try {
            if ((this.localName || "").indexOf("qx-") === 0) {
              roots.set(this, root);
              if (hosts.length >= 300) prune();
              if (hosts.length < 300) hosts.push(canRef ? new WeakRef(this) : this);
            }
          } catch (e) {}
          return root;
        };
      }
      window.__qxShadowRef = function (host) {
        if (host) return roots.get(host) || null;
        prune();
        return hosts.map(function (r) { var h = canRef ? r.deref() : r; return h && h.isConnected ? { host: h, root: roots.get(h) } : null; }).filter(Boolean);
      };
    })();
  }

  // ============================================================
  // 1. GLOBAL STATE + CONFIG
  // ============================================================
  PAGE.__qxBalance = 0;
  PAGE.__qxLevel = "icon-profile-level-standart";
  PAGE.__qxWhatsappActive = false;
  PAGE.__qxFloatingText = "";
  PAGE.__qxFloatingTextActive = false;

  var KEY_DEMO_TEXT = "qx_demo_balance_text";
  var CONTROL_URL = "https://raw.githubusercontent.com/QuotexCoder1/yns/refs/heads/main/yns.json";
  var UID = localStorage.getItem("qx_uid") || "uid_" + Math.floor(Math.random() * 900000 + 100000);
  localStorage.setItem("qx_uid", UID);
  var perUser = function (k) { return "qx_" + UID + "_" + k; };

  function getDeviceFingerprint() {
    var data = [navigator.userAgent, navigator.language, screen.width + "x" + screen.height, screen.colorDepth, new Date().getTimezoneOffset(), navigator.hardwareConcurrency || "unknown", navigator.platform || "unknown"].join("|");
    var hash = 0;
    for (var i = 0; i < data.length; i++) { hash = ((hash << 5) - hash) + data.charCodeAt(i); hash |= 0; }
    return "dev_" + Math.abs(hash).toString(36);
  }
  var DEVICE_ID = getDeviceFingerprint();
  var DEVICE_KEY = "qx_device_uid_shown_" + DEVICE_ID;
  function hasShownUIDOnDevice() { return localStorage.getItem(DEVICE_KEY) === "true"; }
  function markUIDShownOnDevice() { localStorage.setItem(DEVICE_KEY, "true"); }
  function saveAccess(uid) { localStorage.setItem(perUser("access_expiry"), Date.now() + 864000000); }
  function hasAccess(uid) { return Number(localStorage.getItem(perUser("access_expiry")) || 0) > Date.now(); }

  function money(v) {
    var n = parseFloat(String(v).replace(/[^\d.-]/g, ""));
    if (!isFinite(n)) return "$10,000.00";
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  }
  function getDemoText() { return localStorage.getItem(KEY_DEMO_TEXT) || ""; }
  function getDemoBalanceFormatted() {
    var stored = getDemoText().trim();
    if (stored) {
      var num = parseFloat(stored.replace(/[^\d.-]/g, ""));
      if (isFinite(num) && /^\$?\s*-?\d/.test(stored)) return money(num);
      return stored;
    }
    if (CONFIG.customDemoDisplay) {
      var c = String(CONFIG.customDemoDisplay).trim();
      var cn = parseFloat(c.replace(/[^\d.-]/g, ""));
      if (isFinite(cn) && /^\$?\s*-?\d/.test(c)) return money(cn);
      return c;
    }
    var def = Number(CONFIG.customDemoBalance);
    return money(isFinite(def) && def > 0 ? def : 10000);
  }
  function __qxComputeLevel(bal) {
    if (bal >= 10000) return "icon-profile-level-vip";
    if (bal >= 5000) return "icon-profile-level-pro";
    return "icon-profile-level-standart";
  }

  var CONFIG = {
    lname: "QuotexCoder",
    baseBalance: 10000,
    customDisplayBalance: null,
    customDemoBalance: 10000,
    customDemoDisplay: "$10,000.00",
    flagCode: "flag-pk",
    leaderboardAvatar: "",
    leaderboardCountry: "",
    lbStats: { count: "", profitable: "", profit: "", average: "", min: "", max: "" },
    brokerStats: { count: "", profitable: "", profit: "", average: "", turnover: "", hedged: "", min: "", max: "", maxProfit: "" },
    positionOverride: "",
    greenMode: "auto",
    greenWidth: 50,
    leaderboardPopupEnabled: true,
    analyticsEnabled: true,
    profitStatsEnabled: true,
    tradesStatsEnabled: true,
    customTradesCount: "",
    customProfitableTrades: "",
    customTradesProfit: "",
    customAverageProfit: "",
    customMinTrade: "",
    customMaxTrade: "",
    amountMode: "auto",
    manualProfit: "",
    manualLoss: false
  };
  PAGE.__qxLbSettings = CONFIG;

  var cardData = {
    get name() { return CONFIG.lname; }, set name(v) { CONFIG.lname = v; },
    get flag() { return CONFIG.flagCode; }, set flag(v) { CONFIG.flagCode = v; },
    get avatar() { return CONFIG.leaderboardAvatar; }, set avatar(v) { CONFIG.leaderboardAvatar = v; },
    get positionOverride() { return CONFIG.positionOverride; }, set positionOverride(v) { CONFIG.positionOverride = v; },
    get greenMode() { return CONFIG.greenMode; }, set greenMode(v) { CONFIG.greenMode = v; },
    get greenWidth() { return CONFIG.greenWidth; }, set greenWidth(v) { CONFIG.greenWidth = v; },
    get balance() { return CONFIG.manualProfit; }, set balance(v) { CONFIG.manualProfit = v; },
    get loss() { return CONFIG.manualLoss; }, set loss(v) { CONFIG.manualLoss = v; },
    get amountMode() { return CONFIG.amountMode; }, set amountMode(v) { CONFIG.amountMode = v; },
    get initialBalance() { return CONFIG.baseBalance; }, set initialBalance(v) { CONFIG.baseBalance = v; },
    get leaderboardPopupEnabled() { return CONFIG.leaderboardPopupEnabled; }, set leaderboardPopupEnabled(v) { CONFIG.leaderboardPopupEnabled = v; },
    get analyticsEnabled() { return CONFIG.analyticsEnabled; }, set analyticsEnabled(v) { CONFIG.analyticsEnabled = v; },
    get profitStatsEnabled() { return CONFIG.profitStatsEnabled; }, set profitStatsEnabled(v) { CONFIG.profitStatsEnabled = v; },
    get tradesStatsEnabled() { return CONFIG.tradesStatsEnabled; }, set tradesStatsEnabled(v) { CONFIG.tradesStatsEnabled = v; },
    get customTradesCount() { return CONFIG.customTradesCount; }, set customTradesCount(v) { CONFIG.customTradesCount = v; },
    get customProfitableTrades() { return CONFIG.customProfitableTrades; }, set customProfitableTrades(v) { CONFIG.customProfitableTrades = v; },
    get customTradesProfit() { return CONFIG.customTradesProfit; }, set customTradesProfit(v) { CONFIG.customTradesProfit = v; },
    get customAverageProfit() { return CONFIG.customAverageProfit; }, set customAverageProfit(v) { CONFIG.customAverageProfit = v; },
    get customMinTrade() { return CONFIG.customMinTrade; }, set customMinTrade(v) { CONFIG.customMinTrade = v; },
    get customMaxTrade() { return CONFIG.customMaxTrade; }, set customMaxTrade(v) { CONFIG.customMaxTrade = v; }
  };

  try {
    var savedCfg = JSON.parse(localStorage.getItem("qc_config") || "null");
    if (savedCfg) Object.assign(CONFIG, savedCfg);
    CONFIG.leaderboardAvatar = localStorage.getItem("qc_avatar") || "";
    CONFIG.leaderboardCountry = localStorage.getItem("qc_country") || "";
    var savedLb = JSON.parse(localStorage.getItem("qc_lb_stats") || "null");
    if (savedLb) Object.assign(CONFIG.lbStats, savedLb);
    var savedBa = JSON.parse(localStorage.getItem("qc_broker_stats") || "null");
    if (savedBa) Object.assign(CONFIG.brokerStats, savedBa);
    var savedBal = JSON.parse(localStorage.getItem("qx_suite_balance") || "null");
    if (savedBal) {
      if (savedBal.demo) CONFIG.customDemoBalance = Number(savedBal.demo);
      if (savedBal.display) CONFIG.customDemoDisplay = String(savedBal.display);
    }
    var savedCard = JSON.parse(localStorage.getItem("quotex_your_card") || "null");
    if (savedCard) {
      if (savedCard.name) CONFIG.lname = savedCard.name;
      if (savedCard.flag) CONFIG.flagCode = savedCard.flag;
      if (savedCard.positionOverride !== undefined) CONFIG.positionOverride = savedCard.positionOverride;
      if (savedCard.greenMode) CONFIG.greenMode = savedCard.greenMode;
      if (savedCard.greenWidth !== undefined) CONFIG.greenWidth = savedCard.greenWidth;
      if (savedCard.amountMode) CONFIG.amountMode = savedCard.amountMode;
      if (savedCard.manualProfit !== undefined) CONFIG.manualProfit = savedCard.manualProfit;
      if (savedCard.manualLoss !== undefined) CONFIG.manualLoss = savedCard.manualLoss;
      ["leaderboardPopupEnabled","analyticsEnabled","profitStatsEnabled","tradesStatsEnabled",
       "customTradesCount","customProfitableTrades","customTradesProfit","customAverageProfit",
       "customMinTrade","customMaxTrade"].forEach(function (k) {
        if (savedCard[k] !== undefined) CONFIG[k] = savedCard[k];
      });
    }
  } catch (e) {}

  function saveConfig() {
    try {
      localStorage.setItem("qc_config", JSON.stringify({
        lname: CONFIG.lname, baseBalance: CONFIG.baseBalance,
        customDisplayBalance: CONFIG.customDisplayBalance,
        customDemoBalance: CONFIG.customDemoBalance,
        customDemoDisplay: CONFIG.customDemoDisplay,
        flagCode: CONFIG.flagCode, positionOverride: CONFIG.positionOverride,
        greenMode: CONFIG.greenMode, greenWidth: CONFIG.greenWidth,
        amountMode: CONFIG.amountMode, manualProfit: CONFIG.manualProfit, manualLoss: CONFIG.manualLoss
      }));
      localStorage.setItem("quotex_your_card", JSON.stringify({
        name: CONFIG.lname, flag: CONFIG.flagCode,
        positionOverride: CONFIG.positionOverride,
        greenMode: CONFIG.greenMode, greenWidth: CONFIG.greenWidth,
        amountMode: CONFIG.amountMode, manualProfit: CONFIG.manualProfit, manualLoss: CONFIG.manualLoss,
        leaderboardPopupEnabled: CONFIG.leaderboardPopupEnabled,
        analyticsEnabled: CONFIG.analyticsEnabled,
        profitStatsEnabled: CONFIG.profitStatsEnabled,
        tradesStatsEnabled: CONFIG.tradesStatsEnabled,
        customTradesCount: CONFIG.customTradesCount,
        customProfitableTrades: CONFIG.customProfitableTrades,
        customTradesProfit: CONFIG.customTradesProfit,
        customAverageProfit: CONFIG.customAverageProfit,
        customMinTrade: CONFIG.customMinTrade,
        customMaxTrade: CONFIG.customMaxTrade
      }));
    } catch (e) {}
  }
  function saveCard() { saveConfig(); }

  // ============================================================
  // 1b. UI HELPERS
  // ============================================================
  function showToast(msg, isSuccess) {
    var existing = document.getElementById('qx-toast');
    if (existing) existing.remove();
    var toast = document.createElement('div');
    toast.id = 'qx-toast';
    toast.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(100px);padding:14px 24px;border-radius:14px;background:' + (isSuccess ? 'linear-gradient(135deg,#00ffaa,#00c853)' : 'linear-gradient(135deg,#ff3e3e,#c62828)') + ';color:' + (isSuccess ? '#0a1420' : '#fff') + ';font:900 13px system-ui,sans-serif;z-index:9999999999;box-shadow:0 10px 40px rgba(0,0,0,.5);transition:.4s cubic-bezier(.34,1.56,.64,1);';
    toast.textContent = msg;
    document.body.appendChild(toast);
    requestAnimationFrame(function() { toast.style.transform = 'translateX(-50%) translateY(0)'; });
    setTimeout(function() {
      toast.style.transform = 'translateX(-50%) translateY(100px)';
      setTimeout(function() { toast.remove(); }, 400);
    }, 2500);
  }
  function qxIsFullscreen() { return !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement); }
  function qxEnterFullscreen() {
    var el = document.documentElement;
    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else if (el.mozRequestFullScreen) el.mozRequestFullScreen();
  }
  function qxExitFullscreen() {
    if (document.exitFullscreen) document.exitFullscreen();
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    else if (document.mozCancelFullScreen) document.mozCancelFullScreen();
  }
  var lastSig = '';

  // ============================================================
  // 2. WATERMARK CLEANER
  // ============================================================
  (function () {
    var _origGetContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type) {
      var args = Array.prototype.slice.call(arguments, 1);
      var ctx = _origGetContext.apply(this, [type].concat(args));
      if (!ctx) return ctx;
      if (type === "webgl" || type === "webgl2" || type === "experimental-webgl") {
        if (!ctx.__qcPatched) {
          ctx.__qcPatched = true;
          try {
            var _origShaderSource = ctx.shaderSource.bind(ctx);
            ctx.shaderSource = function (shader, source) {
              return _origShaderSource(shader, String(source).replace(/[Dd][Ee][Mm][Oo]/g, "    ").replace(/demo/gi, "    "));
            };
            var origDrawArrays = ctx.drawArrays.bind(ctx);
            var origDrawElements = ctx.drawElements.bind(ctx);
            var origUniform4f = ctx.uniform4f.bind(ctx);
            var skipNext = false;
            ctx.uniform4f = function (loc, x, y, z, w) { if (w !== undefined && w < 0.4 && w > 0) skipNext = true; return origUniform4f(loc, x, y, z, w); };
            ctx.drawArrays = function (mode, first, count) { if (skipNext) { skipNext = false; return; } return origDrawArrays(mode, first, count); };
            ctx.drawElements = function (mode, count, t, offset) { if (skipNext) { skipNext = false; return; } return origDrawElements(mode, count, t, offset); };
          } catch (e) {}
        }
      }
      return ctx;
    };
    function injectWmCss() {
      if (document.getElementById("__qc_wm_css__") || !document.head) return;
      var s = document.createElement("style"); s.id = "__qc_wm_css__";
      s.textContent = '[class*="watermark"],[class*="Watermark"],[id*="watermark"],[id*="Watermark"],[class*="demo-label"],[class*="demoLabel"],[class*="demo-badge"],[class*="demoBadge"],[class*="demo-overlay"],[class*="demoOverlay"],[data-watermark],[class*="demo-stamp"]{display:none !important;opacity:0 !important;visibility:hidden !important;pointer-events:none !important;}';
      document.head.appendChild(s);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", injectWmCss);
    else injectWmCss();
    setInterval(injectWmCss, 2500);
  })();

  // ============================================================
  // 3. URL MASKING + BONUS HIDER
  // ============================================================
  function maskUrl() {
    try {
      if (location.pathname.indexOf("/demo-trade") !== -1) {
        var next = location.pathname.replace(/\/demo-trade/g, "/trade");
        history.replaceState(history.state, "", next + location.search + location.hash);
      }
      if (/demo trading/i.test(document.title)) document.title = document.title.replace(/demo trading/i, "Live trading");
    } catch (e) {}
  }
  (function () {
    if (document.getElementById("__qc_bonus_css__") || !document.head) return;
    var s = document.createElement("style"); s.id = "__qc_bonus_css__";
    s.textContent = 'header [class*="RPr2q"],header picture[class*="aajMA"],header [class*="welcome-banner" i],.jwCqQ.o97hH.hZ1iS{display:none !important}';
    document.head.appendChild(s);
  })();

  // ============================================================
  // 4. EXACT NATIVE HEADER + DRAWER (with robust demo balance format)
  // ============================================================
  var draw = (function () {
    var ref = window.__qxShadowRef;
    if (typeof ref !== "function") return { sync: function () {}, disconnect: function () {}, getActiveBalance: function () { return { num: null, text: null }; }, getMenus: function () { return []; } };

    var DEMO_USE = ['use[*|href$="#icon-academic"]', 'use[xlink\\:href$="#icon-academic"]'];
    function iconUrl(svg) { return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '") center/contain no-repeat'; }
    var TIERS = {
      standard: { sprite: "icon-profile-level-standart", name: "STANDARD:", profit: "+0% profit",
        icon: iconUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 17" fill="none"><path d="M5.05566 10.5466L4.30542 13.3466C4.25301 13.5422 4.33215 13.7491 4.50159 13.8605C4.54403 13.888 4.58978 13.9081 4.63687 13.9207C4.77814 13.9585 4.93237 13.9287 5.051 13.8337L7.28606 12.0437L5.05566 10.5466Z" fill="#35CB01"/><path d="M16.9012 2.41432C16.7887 2.27871 16.61 2.21658 16.4378 2.25522L0.953858 5.70908C0.770789 5.74997 0.630067 5.89603 0.594982 6.08009C0.560339 6.26492 0.639064 6.45166 0.794221 6.556L4.22453 8.85853L14.1089 4.13719L5.87703 9.96713L11.626 13.8259C11.6689 13.8542 11.7162 13.876 11.7657 13.8892C11.8478 13.9112 11.9353 13.9107 12.0187 13.8865C12.1522 13.8472 12.2616 13.7504 12.317 13.6235L16.9697 2.89985C17.0398 2.73745 17.0135 2.55053 16.9012 2.41432Z" fill="#35CB01"/></svg>') },
      pro: { sprite: "icon-profile-level-pro", name: "PRO:", profit: "+2% profit",
        icon: iconUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 17" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M17.4994 3.24342C17.4825 1.80043 16.7441 1.00569 15.4202 1.00569C14.9079 1.00569 14.4141 1.12497 14.0914 1.22449C14.1235 0.634677 14.124 0.2706 14.124 0.252503L14.124 0H3.8762V0.252469C3.8762 0.261103 3.87707 0.630925 3.90957 1.22479C3.58684 1.1252 3.09264 1.00569 2.57976 1.00569C1.25595 1.00569 0.517546 1.80039 0.500612 3.24342C0.483944 4.663 0.807674 5.92664 1.46274 6.99931C2.10588 8.05246 2.92792 8.68707 3.50429 9.03391C4.42744 9.58952 5.35005 9.70615 5.96152 9.70615C6.11226 9.70615 6.25749 9.69904 6.39333 9.68503L6.41946 9.68207C6.7151 10.0005 7.03381 10.2555 7.37438 10.4451C7.62543 10.5848 7.80004 10.8284 7.85987 11.1085C7.52137 11.2138 7.2749 11.5301 7.2749 11.9029C7.2749 12.284 7.53266 12.6058 7.88285 12.7038V13.7634H6.51681V14.8692H5.16876V17H12.8314V14.8692H11.4834V13.7634H10.1173V12.7038C10.4675 12.6058 10.7253 12.284 10.7253 11.9029C10.7253 11.5301 10.4788 11.2138 10.1403 11.1085C10.2002 10.8284 10.3747 10.5848 10.6258 10.4451C10.9656 10.256 11.2865 9.99959 11.5814 9.6822C11.6859 9.69379 11.8425 9.70611 12.0384 9.70611H12.0386C12.65 9.70611 13.5726 9.58942 14.4956 9.03388C15.072 8.687 15.8941 8.05243 16.5372 6.99928C17.1924 5.92664 17.5161 4.66297 17.4994 3.24342ZM13.9578 2.82316C14.2999 2.70929 14.7432 2.59446 15.1404 2.59446C15.4734 2.59446 15.7131 2.67582 15.853 2.83627C16.0138 3.0207 16.0656 3.33052 16.007 3.75722C15.7628 5.53464 14.9922 6.92207 13.837 7.66388C13.4346 7.92229 13.0013 8.02905 12.6381 8.06697C13.4063 6.4521 13.7781 4.42597 13.9578 2.82316ZM5.32042 7.98178C4.8925 7.05787 4.54965 5.91397 4.30132 4.58189C4.18697 3.9685 4.1034 3.37015 4.04227 2.8235C3.70008 2.70957 3.25635 2.59458 2.85888 2.59458C2.52592 2.59458 2.28612 2.6759 2.14624 2.83635C1.98544 3.02072 1.93364 3.33057 1.99224 3.75731C2.23638 5.53472 3.00703 6.92212 4.1622 7.66396C4.56442 7.92224 4.99752 8.02896 5.36057 8.06699L5.35521 8.0557C5.34357 8.0312 5.33191 8.00665 5.32042 7.98178Z" fill="#FF8A00"/><circle cx="8.99956" cy="5.40898" r="1.54545" fill="white"/></svg>') },
      vip: { sprite: "icon-profile-level-vip", name: "VIP:", profit: "+4% profit",
        icon: iconUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 17" fill="none"><path d="M11.9383 4.45269L10.2262 1H7.82899L6.27246 4.45269H11.9383Z" fill="#B366FF"/><path d="M6.18457 5.60352L8.98997 14.445L12.2115 5.60352H6.18457Z" fill="#B366FF"/><path d="M0.5 5.60352L8.41142 15.9999L8.41713 15.9851L5.11329 5.60352H0.5Z" fill="#B366FF"/><path d="M6.70626 1H2.75716L0.5 4.45269H5.14973L6.70626 1Z" fill="#B366FF"/><path d="M13.087 4.45269H17.5002L15.2436 1H11.375L13.087 4.45269Z" fill="#B366FF"/><path d="M9.49902 15.9316L9.52237 15.9999L17.4999 5.60352H13.3052L9.49902 15.9316Z" fill="#B366FF"/></svg>') }
    };

    var canSwapIcon = false;
    try { canSwapIcon = typeof CSS !== "undefined" && CSS.supports("selector(:has(*))"); } catch (_) {}
    var GREEN = "var(--color-green,var(--success,#0faf59))";
    var MONEY_RE = /^(?:\$\s*)?[\d,]+(?:\.\d{1,2})?\s*\$?$/;
    var TIER_NAME_RE = /^(standard|pro|vip)(:?)$/i;
    var PROFIT_RE = /^\+\d+%\s+profit$/i;

    var drawerSheets = [], sizes = new WeakMap(), optLooks = null, drawerInfo = "closed";
    var timer = null, stopped = false, styledRoots = [], color = null, sheetCss = "";
    var sheet = null;
    try { if (typeof CSSStyleSheet === "function" && CSSStyleSheet.prototype.replaceSync) sheet = new CSSStyleSheet(); } catch (_) {}

    function fmtMoney(n) { return "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    function parseMoney(t) { var n = parseFloat(String(t || "").replace(/[^0-9.-]/g, "")); return isFinite(n) ? n : null; }
    function tierFor(amount) { if (amount != null && amount >= 10000) return "vip"; if (amount != null && amount >= 5000) return "pro"; return "standard"; }
    function readBalance(root) {
      var el = root && root.querySelector ? root.querySelector(".balance") : null;
      var txt = el ? (el.textContent || "").trim() : "";
      var n = parseMoney(txt);
      if (n != null) return { num: n, text: MONEY_RE.test(txt) ? txt : fmtMoney(n) };
      var hidden = !!txt && !/\d/.test(txt);
      try { var raw = CONFIG.customDemoBalance; var sn = parseMoney(raw); if (sn != null) return { num: sn, text: hidden ? null : fmtMoney(sn) }; } catch (_) {}
      return { num: null, text: null };
    }
    function savedDemoText() {
      var raw = (CONFIG.customDemoDisplay || "").trim();
      if (!raw) {
        try {
          var b = JSON.parse(localStorage.getItem("qx_suite_balance") || "{}") || {};
          if (b.display) raw = String(b.display).trim();
          else if (b.demo) raw = String(b.demo).trim();
        } catch (_) {}
      }
      if (!raw) {
        var stored = getDemoText().trim();
        if (stored) raw = stored;
      }
      if (raw) {
        var n = parseMoney(raw);
        if (n != null && /^\$?\s*-?\d/.test(raw)) return fmtMoney(n);
        return raw;
      }
      return fmtMoney(10000);
    }
    function buildCss(tierKey) {
      var c = color || GREEN;
      var icon = (TIERS[tierKey] || TIERS.standard).icon;
      var out = ".name.demo{visibility:hidden!important;position:relative!important}" +
        '.name.demo::after{content:"Live";visibility:visible!important;position:absolute!important;left:0!important;top:0!important;white-space:nowrap!important;color:' + c + "!important}";
      out += "@media(min-width:768px){.name.demo{font-size:0!important;line-height:normal!important}" +
        '.name.demo::after{content:"Live Account";position:static!important;display:block!important;font-size:var(--qx-live-label-size,12px)!important;line-height:normal!important}' +
        ".name.demo::before,.name.demo *{visibility:hidden!important}}";
      if (canSwapIcon) {
        DEMO_USE.forEach(function (sel) { out += "svg:has(>" + sel + "){background:" + icon + "!important}" + sel + "{visibility:hidden!important}"; });
      }
      return out;
    }
    function liveColor(root) {
      var css = "";
      try { Array.prototype.forEach.call(root.querySelectorAll("style:not([data-qx-native-live])"), function (s) { css += s.textContent || ""; }); } catch (_) {}
      try { (root.adoptedStyleSheets || []).forEach(function (own) { if (own !== sheet) Array.prototype.forEach.call(own.cssRules, function (r) { css += r.cssText; }); }); } catch (_) {}
      var rule = css.match(/\.name\.(?:real|live)\b[^{}]*\{([^}]*)\}/);
      var value = rule && rule[1].match(/(?:^|;)\s*color\s*:\s*([^;!}]+)/);
      return value ? value[1].trim() : null;
    }
    function paint(root, tierKey) {
      if (!color) color = liveColor(root);
      var css = buildCss(tierKey);
      if (sheet) {
        try {
          if (css !== sheetCss) { sheet.replaceSync(css); sheetCss = css; }
          var list = Array.prototype.slice.call(root.adoptedStyleSheets || []);
          if (list.indexOf(sheet) < 0) { list.push(sheet); root.adoptedStyleSheets = list; }
          if (styledRoots.indexOf(root) < 0) styledRoots.push(root);
          return;
        } catch (e) { sheet = null; }
      }
      var style = root.querySelector("style[data-qx-native-live]");
      if (!style) { style = document.createElement("style"); style.dataset.qxNativeLive = "1"; root.appendChild(style); }
      if (style.textContent !== css) style.textContent = css;
      if (styledRoots.indexOf(root) < 0) styledRoots.push(root);
    }
    function esc(text) { return String(text).replace(/\\/g, "\\\\").replace(/"/g, '\\"'); }
    function pathOf(el, root) {
      var parts = [];
      for (var node = el; node && node !== root && node.nodeType === 1 && node !== document.documentElement; node = node.parentNode) {
        var k = 1, sib = node;
        while ((sib = sib.previousElementSibling)) k++;
        parts.unshift(node.localName + ":nth-child(" + k + ")");
        if (node === document.body) break;
      }
      return parts.join(">");
    }
    function leafTexts(root) {
      var out = [];
      Array.prototype.forEach.call(root.querySelectorAll("*"), function (el) {
        if (el.children.length || el.localName === "style" || el.localName === "script") return;
        var t = (el.textContent || "").trim();
        if (t) out.push({ el: el, text: t });
      });
      try {
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
        var node;
        while ((node = walker.nextNode())) {
          var val = (node.data || "").trim();
          if (!val) continue;
          var parent = node.parentElement;
          if (!parent || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(parent.localName)) continue;
          if (parent.children.length > 0) {
            if (!out.some(function (o) { return o.el === parent; })) {
              out.push({ el: parent, text: val, textNode: node });
            }
          }
        }
      } catch (_) {}
      return out;
    }
    function sizedText(root, el, text) {
      var sel = pathOf(el, root), size = sizes.get(root) || "";
      if (!size) {
        try { size = getComputedStyle(el).fontSize || ""; } catch (_) { size = ""; }
        if (!/^\d+(\.\d+)?px$/.test(size) || parseFloat(size) === 0) size = ""; else sizes.set(root, size);
      }
      var content = '"' + esc(text) + '"';
      if (size) return sel + "{font-size:0!important}" + sel + "::after{content:" + content + "!important;font-size:" + size + "!important}";
      return sel + "{visibility:hidden!important;position:relative!important}" + sel + "::after{content:" + content + "!important;visibility:visible!important;position:absolute!important;left:0!important;top:0!important;white-space:nowrap!important}";
    }
    function sameCase(word, like) {
      if (like === like.toLowerCase()) return word.toLowerCase();
      if (like === like.toUpperCase() || word === "VIP") return word;
      return word.charAt(0) + word.slice(1).toLowerCase();
    }
    function isChecked(entry) {
      try {
        return !!entry.root.querySelector(".checked") || entry.host.hasAttribute("checked") || entry.host.hasAttribute("selected") ||
          entry.host.getAttribute("aria-checked") === "true" || /(^|\s)(checked|active|selected)(\s|$)/.test(entry.host.className || "");
      } catch (_) { return false; }
    }

    function patchDemoEntryText(entry) {
      if (!entry || !entry.root || !entry.host) return;
      var hostTag = entry.host.localName || "";
      var rootText = "";
      try { rootText = (entry.root.textContent || ""); } catch (_) {}
      var isDemoOption = false;
      if (hostTag === "qx-usermenu-account-option" && /demo/i.test(rootText)) isDemoOption = true;
      if (!isDemoOption) return;
      var target = savedDemoText();
      try {
        var walker = document.createTreeWalker(entry.root, NodeFilter.SHOW_TEXT, null, false);
        var node;
        while ((node = walker.nextNode())) {
          var val = (node.data || "").trim();
          if (!val) continue;
          var parent = node.parentElement;
          if (!parent || /^(SCRIPT|STYLE|NOSCRIPT|INPUT|TEXTAREA)$/.test(parent.localName)) continue;
          if (/^\$?\s*\d[\d,]*(?:\.\d{1,2})?$/.test(val) && val !== target) {
            node.data = target;
          }
        }
      } catch (_) {}
    }

    var OPT_PARTS = [[" .root", false], [".root", false], [".control", true], [".indicator", true], [".root>span:last-child", false]];
    var OPT_PROPS = ["background-color", "background-image", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color", "border-top-width", "opacity", "transform", "box-shadow", "color", "outline-color", "content", "display", "visibility", "fill", "stroke", "font-weight"];
    function snap(root) {
      var out = {};
      OPT_PARTS.forEach(function (part) {
        var el = root.querySelector(part[0]); if (!el) return;
        ["", "::before", "::after"].forEach(function (pseudo) {
          var cs = null; try { cs = getComputedStyle(el, pseudo || null); } catch (_) { cs = null; }
          if (!cs) return;
          var o = {};
          OPT_PROPS.concat(part[1] ? ["width", "height"] : []).forEach(function (prop) { o[prop] = cs.getPropertyValue(prop) || ""; });
          out[part[0] + pseudo] = o;
        });
      });
      return out;
    }
    function checkedRules(root) {
      var out = "", sheets = [];
      try { Array.prototype.forEach.call(root.querySelectorAll("style"), function (st) { if (st.sheet && !st.dataset.qxNativeDrawer) sheets.push(st.sheet); }); } catch (_) {}
      try { (root.adoptedStyleSheets || []).forEach(function (own) { if (!drawerSheets.some(function (e) { return e.sheet === own; })) sheets.push(own); }); } catch (_) {}
      sheets.forEach(function (own) {
        try {
          Array.prototype.forEach.call(own.cssRules, function (rule) {
            var sel = rule.selectorText || "";
            if (!rule.style || !/checked|selected|active/i.test(sel)) return;
            var plain = sel.replace(/:host\(\s*(?:\.(?:checked|selected|active)|\[(?:aria-)?(?:checked|selected|active)[^\]]*\])\s*\)/gi, ":host")
              .replace(/\.(?:checked|selected|active)(?![\w-])/gi, "").replace(/\[(?:aria-)?(?:checked|selected|active)[^\]]*\]/gi, "");
            if (plain === sel || !plain.trim() || /(^|,)\s*(,|$)/.test(plain) || /:not\(\s*\)/.test(plain)) return;
            var body = "";
            for (var i = 0; i < rule.style.length; i++) { var prop = rule.style.item(i); body += prop + ":" + rule.style.getPropertyValue(prop) + "!important;"; }
            if (body) out += plain + "{" + body + "}";
          });
        } catch (_) {}
      });
      return out;
    }
    function optionLooks(live, demo) {
      if (optLooks) return optLooks;
      var tainted = drawerSheets.some(function (e) { return (e.root === live.root || e.root === demo.root) && !!e.css; });
      if (tainted || !isChecked(demo) || isChecked(live)) return null;
      var on = snap(demo.root), off = snap(live.root), liveCss = checkedRules(demo.root), demoCss = "", n = liveCss ? 1 : 0;
      Object.keys(on).forEach(function (key) {
        if (!off[key]) return;
        Object.keys(on[key]).forEach(function (prop) {
          var a = on[key][prop], b = off[key][prop];
          if (!a || !b || a === b) return;
          liveCss += key + "{" + prop + ":" + a + "!important}";
          demoCss += key + "{" + prop + ":" + b + "!important}";
          n++;
        });
      });
      if (!n) return null;
      optLooks = { live: liveCss, demo: demoCss, n: n };
      return optLooks;
    }
    function applyDrawer(root, css) {
      var e = null;
      for (var i = 0; i < drawerSheets.length; i++) if (drawerSheets[i].root === root) e = drawerSheets[i];
      if (!e) { if (!css) return; e = { root: root, sheet: null, style: null, css: null }; drawerSheets.push(e); }
      var canAdopt = false;
      try { canAdopt = typeof CSSStyleSheet === "function" && typeof CSSStyleSheet.prototype.replaceSync === "function" && "adoptedStyleSheets" in root; } catch (_) {}
      if (canAdopt) {
        try {
          if (!e.sheet) e.sheet = new CSSStyleSheet();
          if (e.css !== css) { e.sheet.replaceSync(css); e.css = css; }
          var list = Array.prototype.slice.call(root.adoptedStyleSheets || []);
          if (list.indexOf(e.sheet) < 0) { list.push(e.sheet); root.adoptedStyleSheets = list; }
          return;
        } catch (_) {}
      }
      var holder = root === document ? (document.head || document.documentElement) : root;
      if (!e.style || e.style.parentNode !== holder) {
        if (!css) { e.css = css; return; }
        e.style = document.createElement("style"); e.style.dataset.qxNativeDrawer = "1"; holder.appendChild(e.style);
      }
      if (e.style.textContent !== css) e.style.textContent = css;
      e.css = css;
    }
    function clearDrawers(forget) {
      drawerSheets.forEach(function (e) {
        try { applyDrawer(e.root, ""); } catch (_) {}
        if (!forget) return;
        try { if (e.sheet) e.root.adoptedStyleSheets = Array.prototype.filter.call(e.root.adoptedStyleSheets || [], function (own) { return own !== e.sheet; }); } catch (_) {}
        try { if (e.style) e.style.remove(); } catch (_) {}
      });
      if (forget) drawerSheets = [];
      sizes = new WeakMap(); if (forget) optLooks = null;
    }
    function hostCss(menus, activeBal, tierKey) {
      var info = TIERS[tierKey] || TIERS.standard, out = [], parts = [], live = null, demo = null, seen = [];
      menus.forEach(function (entry) {
        if (!entry || !entry.root || !entry.host || !entry.root.querySelectorAll) return;
        var tag = entry.host.localName;
        if (tag === "qx-protected-icon") {
          var use = entry.root.querySelector("use");
          var cur = use ? (use.getAttribute("xlink:href") || use.getAttribute("href") || "") : "";
          if (!use || !use.parentElement || cur.indexOf("icon-profile-level") < 0) return;
          seen.push("icon");
          if (cur.slice(cur.indexOf("#") + 1) === info.sprite) return;
          var svg = pathOf(use.parentElement, entry.root);
          out.push({ root: entry.root, css: svg + "{background:" + info.icon + "!important}" + svg + ">use{visibility:hidden!important}" });
        } else if (tag === "qx-protected-text") {
          var leaves = leafTexts(entry.root);
          leaves.forEach(function (leaf) {
            var tm = leaf.text.match(TIER_NAME_RE);
            if (tm) {
              seen.push("level");
              var word = sameCase(info.name.replace(/:$/, ""), tm[1]);
              if (tm[1] !== word) out.push({ root: entry.root, css: sizedText(entry.root, leaf.el, word + tm[2]) });
            } else if (PROFIT_RE.test(leaf.text)) {
              seen.push("profit");
              if (leaf.text !== info.profit) out.push({ root: entry.root, css: sizedText(entry.root, leaf.el, info.profit) });
            } else if (MONEY_RE.test(leaf.text)) {
              parts.push({ kind: "money", entry: entry, leaf: leaf });
            }
          });
        } else if (tag === "qx-usermenu-account-option") {
          var label = leafTexts(entry.root).map(function (l) { return l.text; }).join(" ");
          var kind = /demo/i.test(label) ? "demo" : /live|real/i.test(label) ? "live" : isChecked(entry) ? "demo" : "live";
          parts.push({ kind: kind, entry: entry });
          if (kind === "demo") demo = entry; else live = entry;
          leafTexts(entry.root).forEach(function (leaf) {
            if (/^\$?\s*\d[\d,]*(?:\.\d{1,2})?$/.test(leaf.text)) {
              parts.push({ kind: "money", entry: entry, leaf: leaf });
            }
          });
        }
      });
      if (live && demo) {
        try { parts.sort(function (x, y) { var rel = x.entry.host.compareDocumentPosition(y.entry.host); return rel & 1 ? 0 : rel & 4 ? -1 : rel & 2 ? 1 : 0; }); } catch (_) {}
        var owner = "", saved = savedDemoText();
        parts.forEach(function (part) {
          if (part.kind !== "money") { owner = part.kind; return; }
          var want = owner === "live" ? (activeBal && activeBal.text) : owner === "demo" ? saved : null;
          owner = "";
          if (want) seen.push("amount");
          if (want && part.leaf && part.leaf.text !== want) {
            out.push({ root: part.entry.root, css: sizedText(part.entry.root, part.leaf.el, want) });
          }
        });
        var looks = optionLooks(live, demo);
        if (looks) out.push({ root: live.root, css: looks.live });
        out.push({ root: demo.root, css: (looks ? looks.demo : "") + ".indicator,.indicator::before,.indicator::after{opacity:0!important;visibility:hidden!important}" });
        seen.push("rows:" + (looks ? looks.n : "unread"));
      } else if (demo) {
        var saved2 = savedDemoText();
        leafTexts(demo.root).forEach(function (leaf) {
          if (/^\$?\s*\d[\d,]*(?:\.\d{1,2})?$/.test(leaf.text) && leaf.text !== saved2) {
            out.push({ root: demo.root, css: sizedText(demo.root, leaf.el, saved2) });
          }
        });
      }
      if (seen.length) drawerInfo = seen.join(" ");
      return out;
    }
    function tick() {
      if (timer !== null) clearTimeout(timer); timer = null;
      if (stopped) return;
      var menus = [];
      try { menus = ref() || []; } catch (e) { menus = []; }
      var activeBal = { num: null, text: null }, demoMode = false;
      menus.forEach(function (entry) {
        try {
          if (!entry || !entry.root || !entry.host || entry.host.localName !== "qx-usermenu-trigger") return;
          if (entry.root.querySelector(".name.demo") || entry.root.querySelector('use[xlink\\:href$="#icon-academic"],use[href$="#icon-academic"]')) demoMode = true;
          var bal = readBalance(entry.root);
          if (bal.num != null) activeBal = bal;
          paint(entry.root, tierFor(bal.num));
        } catch (e) {}
      });
      menus.forEach(function (entry) { try { patchDemoEntryText(entry); } catch (_) {} });
      if (!demoMode && !styledRoots.length && /demo-trade/i.test(location.pathname || "")) demoMode = true;
      if (activeBal.num == null) activeBal = readBalance(null);
      var tierKey = tierFor(activeBal.num);
      if (!demoMode) { drawerInfo = "off"; clearDrawers(false); return; }
      drawerInfo = "closed";
      var wanted = []; try { wanted = hostCss(menus, activeBal, tierKey); } catch (e) {}
      wanted.forEach(function (item) { try { applyDrawer(item.root, item.css); } catch (e) {} });
      drawerSheets = drawerSheets.filter(function (e) {
        if (wanted.some(function (item) { return item.root === e.root; })) return true;
        try { applyDrawer(e.root, ""); } catch (_) {}
        return menus.some(function (entry) { return entry && entry.root === e.root; });
      });
    }
    function schedule() { if (timer === null && !stopped) timer = setTimeout(tick, 16); }
    var pageObserver = typeof MutationObserver === "function" ? new MutationObserver(function () { if (!styledRoots.length) schedule(); }) : null;
    if (pageObserver) pageObserver.observe(document.documentElement, { childList: true, subtree: true });
    var discoveryTimer = setInterval(tick, 300);
    document.addEventListener("click", schedule, true);
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("focus", tick);
    window.addEventListener("pageshow", tick);
    window.addEventListener("popstate", tick);
    tick(); setTimeout(tick, 100); setTimeout(tick, 400); setTimeout(tick, 1200);
    return {
      sync: tick,
      disconnect: function () {
        stopped = true; clearInterval(discoveryTimer); if (timer !== null) clearTimeout(timer);
        if (pageObserver) pageObserver.disconnect();
        document.removeEventListener("click", schedule, true);
        document.removeEventListener("visibilitychange", tick);
        window.removeEventListener("focus", tick);
        window.removeEventListener("pageshow", tick);
        window.removeEventListener("popstate", tick);
        styledRoots.forEach(function (root) {
          try { if (sheet) root.adoptedStyleSheets = Array.prototype.filter.call(root.adoptedStyleSheets || [], function (own) { return own !== sheet; }); } catch (_) {}
          try { Array.prototype.forEach.call(root.querySelectorAll("style[data-qx-native-live]"), function (s) { s.remove(); }); } catch (_) {}
        });
        styledRoots = []; clearDrawers(true);
      },
      getActiveBalance: function () { return readBalance(null); },
      getMenus: function () { try { return ref() || []; } catch (_) { return []; } }
    };
  })();

  // ============================================================
  // 4b. LIGHT DOM DEMO BALANCE PATCHER (fallback for non-shadow drawer)
  // ============================================================
  function patchLightDemoBalance() {
    try {
      var target = getDemoBalanceFormatted();
      var nodes = document.querySelectorAll('span,div,p,strong,b,em,td,dd,li,button,label');
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        if (!el || !el.isConnected) continue;
        var txt = (el.textContent || "").trim();
        if (!/^demo\s*account$/i.test(txt)) continue;
        var container = el.closest('li, [class*="option"], [class*="account"], [role="option"]') || el.parentElement;
        if (!container) continue;
        var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
        var node;
        while ((node = walker.nextNode())) {
          var val = (node.data || "").trim();
          if (!val) continue;
          var p = node.parentElement;
          if (!p || /^(SCRIPT|STYLE|INPUT|TEXTAREA)$/.test(p.localName)) continue;
          if (/^\$?\s*\d[\d,]*(?:\.\d{1,2})?$/.test(val) && val !== target) {
            node.data = target;
          }
        }
      }
    } catch (_) {}
  }

  // ============================================================
  // 5. LEADERBOARD + ANALYTICS + HISTORY
  // ============================================================
  function num(text) { var n = parseFloat(String(text == null ? "" : text).replace(/[^0-9.-]/g, "")); return isNaN(n) ? null : n; }
  function settingsDemo() {
    var menus = draw.getMenus ? draw.getMenus() : [];
    for (var i = 0; i < menus.length; i++) {
      if (menus[i].host.localName !== "qx-usermenu-trigger") continue;
      var balance = menus[i].root.querySelector(".balance");
      if (balance && num(balance.textContent) != null) return num(balance.textContent);
    }
    try { var v = window.settings && window.settings.demoBalance; if (v != null && num(v) != null) return num(v); } catch (_) {}
    return null;
  }
  function baseAmount() {
    var saved = null; try { saved = localStorage.getItem("qx_suite_base"); } catch (_) {}
    var n = num(saved); if (n != null && n > 0) return n;
    n = CONFIG.baseBalance != null ? num(CONFIG.baseBalance) : null;
    return n != null ? n : 10000;
  }
  function selectedFlag() {
    var value = CONFIG.flagCode;
    try { value = localStorage.getItem("qx_suite_flag") || value; } catch (_) {}
    return /^flag-[a-z]{2}$/i.test(value || "") ? String(value).toLowerCase() : null;
  }
  function selectedCountry() {
    var country = CONFIG.leaderboardCountry;
    try { country = localStorage.getItem("qx_leaderboard_country") || country; } catch (_) {}
    if (country && String(country).trim()) return String(country).trim();
    var flag = selectedFlag(); if (!flag) return null;
    var code = flag.slice(5).toUpperCase();
    if (code === "PK") return "Pakistan";
    try { return new Intl.DisplayNames(["en"], { type: "region" }).of(code); } catch (_) { return code; }
  }
  function countryFlag(root) {
    var flag = selectedFlag(); if (!root || !flag) return;
    root.querySelectorAll("svg").forEach(function (svg) {
      var use = svg.querySelector("use"); if (!use) return;
      var href = use.getAttribute("href") || use.getAttribute("xlink:href") || "";
      if (!/#flag-[a-z]{2}$/i.test(href)) return;
      var next = (href.split("#")[0] || "/profile/images/flags.svg") + "#" + flag;
      ["href", "xlink:href"].forEach(function (attr) { if (use.getAttribute(attr) !== next) use.setAttribute(attr, next); });
      var cls = (svg.getAttribute("class") || "").replace(/\bflag-[a-z]{2}\b/gi, "").trim() + " " + flag;
      if (svg.getAttribute("class") !== cls.trim()) svg.setAttribute("class", cls.trim());
    });
  }
  function setText(el, text) { if (el && text != null && el.textContent !== text) el.textContent = text; }
  function keepOriginal(el) { if (el && el.dataset.qxOrig === undefined) el.dataset.qxOrig = el.textContent; return el ? el.dataset.qxOrig : ""; }
  function swapWord(word) {
    var to = /^demo$/i.test(word) ? "live" : "demo";
    if (word === word.toUpperCase()) return to.toUpperCase();
    if (word[0] === word[0].toUpperCase()) return to[0].toUpperCase() + to.slice(1);
    return to;
  }
  var ACCOUNT_LABEL = /^(demo|live)(\s+account)?$/i;
  function swapLabel(el, both) {
    var cur = (el.textContent || "").trim();
    if (el.dataset.qxSet !== undefined && cur === el.dataset.qxSet) return;
    var m = cur.match(ACCOUNT_LABEL); if (!m) return;
    if (!both && !/^demo$/i.test(m[1])) return;
    var next = cur.replace(/^(demo|live)/i, swapWord(m[1]));
    el.dataset.qxOrig = cur; el.dataset.qxSet = next; setText(el, next);
  }
  function leaves(root) { return Array.prototype.filter.call(root.querySelectorAll("*"), function (el) { return !el.children.length; }); }
  function shownOrOriginal(el) {
    if (!el) return ""; var cur = el.textContent || "";
    return el.dataset.qxSet !== undefined && cur.trim() === el.dataset.qxSet ? (el.dataset.qxOrig || "") : cur;
  }
  function putText(el, text) {
    if (!el || text == null) return;
    var cur = (el.textContent || "").trim(); if (cur === text) return;
    if (el.dataset.qxSet === undefined || cur !== el.dataset.qxSet) el.dataset.qxOrig = el.textContent;
    el.dataset.qxSet = text;
    var node = el.firstChild;
    if (node && node.nodeType === 3 && el.childNodes.length === 1) node.data = text; else el.textContent = text;
  }
  function takeBack(el) {
    if (!el || el.dataset.qxOrig === undefined) return;
    if ((el.textContent || "").trim() === el.dataset.qxSet) el.textContent = el.dataset.qxOrig;
    delete el.dataset.qxOrig; delete el.dataset.qxSet;
  }

  // ============================================================
  // 5a. NEW: EaUMS LEADERBOARD CARD PATCHER (PATCH #1)
  // ============================================================
  function patchEaUMSCards(name) {
    if (!name) return;
    var cards = document.querySelectorAll(".EaUMS");
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var nameEl = card.querySelector(".m7793 p");
      if (!nameEl) continue;
      var cur = (nameEl.textContent || "").trim();
      var shouldUpdate = (cur === "" || cur === "N" || cur.length <= 1 || cur === name);
      if (!shouldUpdate) continue;
      if (cur !== name) nameEl.textContent = name;
      if (typeof selectedFlag === "function") {
        var fl = selectedFlag();
        if (fl) {
          var svg = card.querySelector("svg");
          if (svg) {
            var use = svg.querySelector("use");
            if (use) {
              var next = "#" + fl;
              if (use.getAttribute("href") !== next) use.setAttribute("href", next);
              if (use.getAttribute("xlink:href") !== next) use.setAttribute("xlink:href", next);
            }
            svg.setAttribute("class", fl);
            svg.setAttribute("aria-label", "Flag " + fl.slice(5).toUpperCase());
          }
        }
      }
    }
  }

  var STAT_KEYS = {
    "trades count": ["count", false], "profitable trades": ["profitable", false],
    "trades profit": ["profit", true], "average profit": ["average", true],
    "net turnover": ["turnover", true], "hedged trades": ["hedged", true],
    "min trade amount": ["min", true], "max trade amount": ["max", true],
    "max trade profit": ["maxProfit", true]
  };
  function bridgeAnalytics() {
    var profile = document.querySelector(".lH01n"), country = selectedCountry();
    if (profile) { countryFlag(profile); var lv = profile.querySelector(".B5Vqs"); if (country && lv) setText(lv, country); }
    var blocks = document.querySelectorAll(".analytics__profile-block"), nativeDemo = null;
    Array.prototype.forEach.call(blocks, function (b) {
      if (/in the demo/i.test(b.textContent || "")) nativeDemo = keepOriginal(b.querySelector(".analytics__profile-value"));
    });
    var real = settingsDemo();
    var live = CONFIG.customDisplayBalance ? String(CONFIG.customDisplayBalance) : (real != null ? money(real) : nativeDemo);
    if (blocks.length) {
      Array.prototype.forEach.call(blocks, function (b) {
        var value = b.querySelector(".analytics__profile-value"); if (!value) return;
        var label = (b.textContent || "").replace(value.textContent || "", "");
        if (/location/i.test(label) && country) setText(value, country);
        else if (/in the demo/i.test(label)) setText(value, getDemoBalanceFormatted());
        else if (/in the account/i.test(label) && live) { keepOriginal(value); setText(value, live); }
      });
    }
    var stats = CONFIG.brokerStats || {};
    document.querySelectorAll(".analytics__profile-statistics__item").forEach(function (item) {
      var label = item.querySelector(".analytics__profile-statistics__item-label");
      var key = label && STAT_KEYS[(label.textContent || "").trim().toLowerCase()];
      if (!key || stats[key[0]] === undefined || stats[key[0]] === "") return;
      var n = num(stats[key[0]]); if (n == null) return;
      var target = item.querySelector(".analytics__profile-statistics__item-money") || item.querySelector(".analytics__profile-statistics__item-value");
      keepOriginal(target);
      setText(target, key[1] ? n.toLocaleString("en-US", { maximumFractionDigits: 2 }) + " $" : String(Math.round(n)));
    });
  }

  // ============================================================
  // 5b. LEADERBOARD POPUP + GREEN LINE + POSITION
  // ============================================================
  var TOP3_CAP = 30000;
  function getMyCardBalance() {
    if (CONFIG.amountMode === "manual") {
      var amt = parseFloat(CONFIG.manualProfit);
      if (!isFinite(amt)) amt = 0;
      return CONFIG.manualLoss ? -Math.abs(amt) : Math.abs(amt);
    }
    var real = settingsDemo(); var base = baseAmount();
    if (real != null) return Math.round((real - base) * 100) / 100;
    return 0;
  }
  function formatAmount(raw, isLoss) {
    if (raw === null || raw === undefined || raw === "") return "";
    var n = parseFloat(String(raw).replace(/[^\d.-]/g, ""));
    if (!isFinite(n)) return "";
    n = Math.abs(n);
    var formatted = n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return isLoss ? formatted + " $" : "$" + formatted;
  }
  function formatAmountForRank(amount, isLoss, rank) {
    if (isLoss) return formatAmount(amount, true);
    var n = Math.abs(parseFloat(amount) || 0);
    if (rank && rank <= 3 && n > TOP3_CAP) return "$" + TOP3_CAP.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "+";
    return formatAmount(amount, false);
  }
  function parseBalance(text) { if (!text) return 0; var n = parseFloat(String(text).replace(/[^\d.-]/g, "")); return isFinite(n) ? n : 0; }

  function moneyLeaf(root) {
    return leaves(root).filter(function (el) { return /^-?\$[\d,.]+\+?$/.test(shownOrOriginal(el).trim()); })[0] || null;
  }
  function leaderboardCard() {
    var old = document.querySelector(".LUxAg"); if (old) return old;
    var labels = document.querySelectorAll("span,p,div");
    for (var i = 0; i < labels.length; i++) {
      var label = labels[i];
      if (!Array.prototype.some.call(label.childNodes, function (node) { return node.nodeType === 3 && /^your position\s*:/i.test((node.textContent || "").trim()); })) continue;
      for (var node = label.parentElement, depth = 0; node && depth < 5; node = node.parentElement, depth++) {
        if (node === document.body) break;
        if (moneyLeaf(node)) { node.dataset.qxLbCard = "1"; return node; }
      }
    }
    return null;
  }
  function leaderboardRows(card) {
    var old = Array.from(document.querySelectorAll(".R9W3v")); if (old.length) return old;
    for (var panel = card.parentElement, depth = 0; panel && depth < 4; panel = panel.parentElement, depth++) {
      var rows = [];
      leaves(panel).filter(function (el) { return !card.contains(el) && /^-?\$[\d,.]+\+?$/.test(shownOrOriginal(el).trim()); }).forEach(function (amount) {
        for (var row = amount.parentElement, n = 0; row && row !== panel && n < 4; row = row.parentElement, n++) {
          if (row.contains(card)) break;
          if (leaves(row).some(function (el) { return /^\d{1,4}$/.test(shownOrOriginal(el).trim()); }) || row.querySelector('use[href*="#flag-"],use[xlink\\:href*="#flag-"]')) {
            if (rows.indexOf(row) < 0) rows.push(row); break;
          }
        }
      });
      if (rows.length) return rows;
    }
    return [];
  }
  var avatarStyle = document.createElement("style");
  avatarStyle.textContent = 'img[data-qx-own-avatar]{object-position:-9999px!important}[data-qx-own-avatar]>*{visibility:hidden!important}[data-qx-own-avatar]{background-image:var(--qx-own-avatar)!important;background-size:cover!important;background-position:center!important}';
  (document.head || document.documentElement).appendChild(avatarStyle);

  function ownAvatar(row) {
    if (!row) return;
    var photo = CONFIG.leaderboardAvatar || "";
    if (!/^data:image\/(?:png|jpeg|webp|gif);base64,[a-z0-9+/=]+$/i.test(photo) && !/^https?:\/\//i.test(photo)) {
      photo = "";
    }

    row.querySelectorAll('.o4tys, [class*="avatar" i], picture, img').forEach(function (el) {
      if (el.querySelector('use[href*="#flag-"],use[xlink\\:href*="#flag-"]')) return;
      var flagEl = row.querySelector('use[href*="#flag-"],use[xlink\\:href*="#flag-"]');
      if (flagEl && (el.compareDocumentPosition(flagEl) & 4)) return;
      if (/medal|podium|rank|rating|place|position|bronze|silver|gold/i.test(
        (el.getAttribute("src") || "") + " " + (el.getAttribute("alt") || "") + " " + el.className
      )) return;

      var img = el.tagName === "IMG" ? el : el.querySelector("img");
      if (img) {
        if (img.dataset.qxAvatarStyle === undefined) {
          img.dataset.qxAvatarStyle = img.getAttribute("style") || "";
        }

        if (photo) {
          if (img.dataset.qxOrigSrc === undefined) {
            img.dataset.qxOrigSrc = img.getAttribute("src") || "";
          }
          img.dataset.qxOwnAvatar = "1";
          if (img.src !== photo) {
            img.removeAttribute("srcset");
            img.src = photo;
            img.style.setProperty("object-fit", "cover", "important");
            img.style.setProperty("width", "100%", "important");
            img.style.setProperty("height", "100%", "important");
            img.style.setProperty("display", "block", "important");
          }
          var box = el.tagName === "IMG" ? el.parentElement : el;
          if (box) {
            box.style.setProperty("background-image", 'url("' + photo + '")', "important");
            box.style.setProperty("background-size", "cover", "important");
            box.style.setProperty("background-position", "center", "important");
          }
        } else {
          if (img.dataset.qxOrigSrc !== undefined) {
            img.removeAttribute("srcset");
            img.src = img.dataset.qxOrigSrc;
            delete img.dataset.qxOrigSrc;
          }
          delete img.dataset.qxOwnAvatar;
          img.style.removeProperty("object-fit");
          img.style.removeProperty("width");
          img.style.removeProperty("height");
          img.style.removeProperty("display");
          var box2 = el.tagName === "IMG" ? el.parentElement : el;
          if (box2) {
            box2.style.removeProperty("background-image");
            box2.style.removeProperty("background-size");
            box2.style.removeProperty("background-position");
          }
        }
      }
    });
  }
  function rowAmount(row) { var value = row.querySelector(".aAQtE") || moneyLeaf(row); return value ? num(value.dataset.qxLbOriginalProfit || shownOrOriginal(value)) : null; }
  function rowName(row) {
    return leaves(row).filter(function (el) {
      if (el.closest(".aAQtE") || el.closest("svg")) return false;
      var t = shownOrOriginal(el).trim(); return !!t && !/^\d{1,4}$/.test(t) && t.indexOf("$") < 0;
    })[0] || null;
  }
  function claimRow(row, ownName, profit) {
    row.dataset.qxMine = "1";
    ownAvatar(row);
    if (ownName) putText(rowName(row), ownName);

    var value = row.querySelector(".aAQtE") || moneyLeaf(row);
    if (value) {
      var isTop3 = true;
      try {
        var posText = row.querySelector(".c_7BP, .cyopB, .QQBcT")?.textContent?.trim() || "";
        var posNum = parseInt(posText, 10);
        if (isFinite(posNum)) isTop3 = posNum <= 3;
      } catch (_) {}

      var absProfit = Math.abs(profit);
      var amtText;
      if (isTop3 && absProfit >= 30000) {
        amtText = "$" + (30000).toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        }) + "+";
      } else {
        amtText = "$" + absProfit.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        });
      }
      putText(value, amtText);
    }

    if (selectedFlag()) countryFlag(row);
  }
  function releaseRow(row) {
    delete row.dataset.qxMine;
    row.querySelectorAll("[data-qx-own-avatar]").forEach(function (el) {
      if (el.dataset.qxOrigSrc !== undefined) {
        el.src = el.dataset.qxOrigSrc;
        delete el.dataset.qxOrigSrc;
      }
      el.setAttribute("style", el.dataset.qxAvatarStyle || "");
      delete el.dataset.qxAvatarStyle;
      delete el.dataset.qxOwnAvatar;
    });
    row.querySelectorAll("[data-qx-orig]").forEach(takeBack);
  }
  function lineOf(card, profitEl) {
    var nativeLine = card.querySelector(".BgUOu,.TWLzR");
    if (nativeLine) return { el: nativeLine, fill: nativeLine.firstElementChild };
    var box = card.getBoundingClientRect ? card.getBoundingClientRect() : null;
    var laidOut = !!box && box.width > 0;
    var all = card.querySelectorAll("*");
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.closest("svg") || /^(img|svg|input|button|a|i)$/.test(el.localName) || (el.textContent || "").trim()) continue;
      if (el.querySelector("svg,img")) continue;
      if (laidOut) {
        var r = el.getBoundingClientRect();
        if (r.height > 0 && r.height <= 8 && r.width >= box.width * 0.5) return { el: el, fill: el.firstElementChild };
      } else if (el.dataset.qxLine === "1" || el.localName === "hr" || /line|progress|divider|separator/i.test(el.className || "")) return { el: el, fill: el.firstElementChild };
    }
    var holder = profitEl && profitEl.parentElement && profitEl.parentElement !== card ? profitEl.parentElement : null;
    if (holder && laidOut && parseFloat(getComputedStyle(holder).borderBottomWidth) > 0) return { el: holder, border: true };
    return null;
  }
  function getGreenLineWidth() {
    if (CONFIG.greenMode === "manual") {
      var w = parseFloat(CONFIG.greenWidth);
      if (isFinite(w)) return Math.max(0, Math.min(100, w));
      return 0;
    }

    var myBalRaw = getMyCardBalance();
    var myBal = Math.abs(myBalRaw);
    var isLoss = myBalRaw < 0;
    if (myBal <= 0) return 0;

    if (isLoss) {
      if (myBal <= 100) return Math.round((10 - (myBal / 100) * 2) * 10) / 10;
      if (myBal <= 1000) return Math.round((8 - ((myBal - 100) / 900) * 1.5) * 10) / 10;
      if (myBal <= 5000) return Math.round((6.5 - ((myBal - 1000) / 4000) * 1) * 10) / 10;
      if (myBal <= 10000) return Math.round((5.5 - ((myBal - 5000) / 5000) * 0.5) * 10) / 10;
      return 5;
    }

    var safeBase = (baseAmount && baseAmount() > 0) ? baseAmount() : 10000;
    var pct = (myBal / safeBase) * 100;
    return Math.min(100, Math.max(2, Math.round(pct * 10) / 10));
  }

  function profitLine(card, profitEl, profit, base) {
    var line = lineOf(card, profitEl);
    if (!line) return;

    var pct;
    if (CONFIG.greenMode === "manual") {
      pct = getGreenLineWidth();
    } else {
      if (profit < 0) {
        pct = getGreenLineWidth();
      } else if (profit === 0) {
        pct = 0;
      } else {
        var safeBase = (base > 0) ? base : 10000;
        pct = (profit / safeBase) * 100;
        pct = Math.min(100, Math.max(2, Math.round(pct * 10) / 10));
      }
    }

    var colour = "#0faf59";
    var barThickness = "2.6px";

    var key = pct + colour + barThickness;
    var target = line.fill || line.el;
    if (target.dataset.qxLine2 === key) return;
    target.dataset.qxLine2 = key;

    if (line.border) {
      var grey = target.dataset.qxLineGrey || getComputedStyle(target).borderBottomColor || "transparent";
      target.dataset.qxLineGrey = grey;
      target.style.setProperty(
        "border-image",
        "linear-gradient(to right," + colour + " 0," + colour + " " + pct + "%, " + grey + " " + pct + "%," + grey + " 100%) 1",
        "important"
      );
      target.style.setProperty("border-bottom-width", barThickness, "important");
    } else if (line.fill) {
      if (target.parentElement) {
        target.parentElement.style.setProperty("height", barThickness, "important");
        target.parentElement.style.setProperty("min-height", barThickness, "important");
        target.parentElement.style.setProperty("border-radius", "99px", "important");
        target.parentElement.style.setProperty("overflow", "hidden", "important");
        target.parentElement.style.setProperty("background-color", "rgba(255,255,255,0.12)", "important");
      }
      target.style.setProperty("display", "block", "important");
      target.style.setProperty("height", barThickness, "important");
      target.style.setProperty("width", pct + "%", "important");
      target.style.setProperty("background-color", colour, "important");
      target.style.setProperty("border-radius", "99px", "important");
    } else {
      target.style.setProperty("height", barThickness, "important");
      target.style.setProperty("border-radius", "99px", "important");
      target.style.setProperty(
        "background-image",
        "linear-gradient(to right," + colour + " 0," + colour + " " + pct + "%, rgba(255,255,255,0.12) " + pct + "%, rgba(255,255,255,0.12) 100%)",
        "important"
      );
      target.style.setProperty("background-size", "100% " + barThickness, "important");
      target.style.setProperty("background-repeat", "no-repeat", "important");
      target.style.setProperty("background-position", "0 center", "important");
    }
  }
  function positionAfterLabel(card, position) {
    if (typeof document.createTreeWalker !== "function") return;
    var walker = document.createTreeWalker(card, 4), node, labelled = false;
    while ((node = walker.nextNode())) {
      var text = (node.data || "").trim(); if (!text) continue;
      if (labelled) { if (/^(?:[-\u2013\u2014]|#?\d{1,5}\+?)$/.test(text) && text !== position) node.data = position; return; }
      var m = /^(your position:?)\s*(.*)$/i.exec(text); if (!m) continue;
      if (m[2]) { if (/^(?:[-\u2013\u2014]|#?\d{1,5}\+?)$/.test(m[2]) && m[2] !== position) node.data = m[1] + " " + position; return; }
      labelled = true;
    }
  }

  var globalPopup = null, globalPopupTimer = null;
  function buildMyPopupHTML(rowNameStr, profit, isLoss) {
    var flag = CONFIG.flagCode || "flag-pk", name = rowNameStr || CONFIG.lname || "You";
    var avatar = CONFIG.leaderboardAvatar || "";
    if (!/^data:image\/(?:png|jpeg|webp|gif);base64,[a-z0-9+/=]+$/i.test(avatar) && !/^https?:\/\//i.test(avatar)) {
      avatar = "";
    }
    var level = __qxComputeLevel(PAGE.__qxBalance || 0);
    var countryMap = { "flag-pk": "Pakistan", "flag-in": "India", "flag-bd": "Bangladesh", "flag-ae": "UAE", "flag-sa": "Saudi Arabia", "flag-us": "USA", "flag-gb": "United Kingdom" };
    var countryName = CONFIG.leaderboardCountry || countryMap[flag] || "Pakistan";
    var myBal = Math.abs(profit);
    var autoTradesCount = Math.max(5, Math.min(999, Math.floor(myBal / 100) + 5));
    var autoProfitableTrades = isLoss ? Math.max(1, Math.floor(autoTradesCount * 0.4)) : Math.max(3, autoTradesCount - Math.floor(Math.random() * 3));
    var autoTotalProfit = isLoss ? -myBal : myBal;
    var autoAvgProfit = autoTotalProfit / Math.max(1, autoProfitableTrades);
    var autoMinTrade = Math.max(1, Math.abs(autoAvgProfit) * 0.4);
    var autoMaxTrade = Math.max(autoMinTrade, Math.abs(autoAvgProfit) * 3.0);
    var hasCustom = function (v) { return v !== "" && v !== undefined && v !== null && !isNaN(parseFloat(v)); };
    var tradesCount = hasCustom(CONFIG.customTradesCount) ? parseFloat(CONFIG.customTradesCount) : autoTradesCount;
    var profitableTrades = hasCustom(CONFIG.customProfitableTrades) ? parseFloat(CONFIG.customProfitableTrades) : autoProfitableTrades;
    var totalProfitNum = hasCustom(CONFIG.customTradesProfit) ? parseFloat(CONFIG.customTradesProfit) : autoTotalProfit;
    var avgProfitNum = hasCustom(CONFIG.customAverageProfit) ? parseFloat(CONFIG.customAverageProfit) : (totalProfitNum / Math.max(1, profitableTrades));
    var minTradeNum = hasCustom(CONFIG.customMinTrade) ? parseFloat(CONFIG.customMinTrade) : autoMinTrade;
    var maxTradeNum = hasCustom(CONFIG.customMaxTrade) ? parseFloat(CONFIG.customMaxTrade) : autoMaxTrade;
    var fmt$ = function (n) { if (!isFinite(n)) return "$0.00"; var abs = Math.abs(n); var str = "$" + abs.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); return n < 0 ? "-" + str : str; };
    var avatarHTML = avatar ? '<img src="' + avatar + '" alt="avatar">' : '<svg class="icon-avatar-default"><use xlink:href="/profile/images/spritemap.svg#icon-avatar-default"></use></svg>';
    var statsHTML = "";
    if (CONFIG.analyticsEnabled !== false && CONFIG.tradesStatsEnabled !== false) {
      statsHTML += '<div class="w1Sp_"><div class="YL5hN"><div class="hN0NY">' + tradesCount + '</div><div class="ROY0t">Trades count</div></div>' +
        '<div class="YL5hN"><div class="hN0NY">' + profitableTrades + '</div><div class="ROY0t">Profitable trades</div></div></div>';
    }
    if (CONFIG.analyticsEnabled !== false && CONFIG.profitStatsEnabled !== false) {
      statsHTML += '<div class="w1Sp_ TMjO9"><div class="YL5hN"><div class="hN0NY">' + fmt$(totalProfitNum) + '</div><div class="ROY0t">Trades profit</div></div>' +
        '<div class="YL5hN"><div class="hN0NY">' + fmt$(avgProfitNum) + '</div><div class="ROY0t">Average profit</div></div></div>' +
        '<div class="w1Sp_ TMjO9"><div class="YL5hN"><div class="hN0NY">' + fmt$(minTradeNum) + '</div><div class="ROY0t">Min trade amount</div></div>' +
        '<div class="YL5hN"><div class="hN0NY">' + fmt$(maxTradeNum) + '</div><div class="ROY0t">Max trade amount</div></div></div>';
    }
    return '<div class="XTOy8"><div class="WIZBd">' + avatarHTML + '</div><div><div class="B5Vqs">' + countryName + '</div>' +
      '<div class="CbMCx"><p>' + name + '</p><div class="R5THp"><svg class="' + level + '"><use xlink:href="/profile/images/spritemap.svg#' + level + '"></use></svg></div></div></div></div>' + statsHTML;
  }
  function updateMyPopup(myRow, profit, isLoss) {
    if (window.innerWidth <= 768 || CONFIG.leaderboardPopupEnabled === false) return;
    if (!globalPopup || !document.body.contains(globalPopup)) {
      globalPopup = document.createElement("div");
      globalPopup.className = "lH01n";
      globalPopup.setAttribute("data-qx-mine", "true");
      globalPopup.style.position = "fixed";
      globalPopup.style.zIndex = "99999999";
      globalPopup.style.pointerEvents = "none";
      globalPopup.style.display = "none";
      document.body.appendChild(globalPopup);
    }
    globalPopup.innerHTML = buildMyPopupHTML(CONFIG.lname, profit, isLoss);
    globalPopup.style.display = "block";
    globalPopup.style.visibility = "hidden";
    requestAnimationFrame(function () {
      var rect = myRow.getBoundingClientRect();
      var pw = globalPopup.offsetWidth || 340, ph = globalPopup.offsetHeight || 220;
      var left = rect.right + 10;
      if (left + pw > window.innerWidth - 8) left = rect.left - pw - 10;
      if (left < 8) left = window.innerWidth - pw - 8;
      if (left < 8) left = 8;
      var top = rect.top;
      if (top + ph > window.innerHeight - 8) top = window.innerHeight - ph - 8;
      if (top < 8) top = 8;
      globalPopup.style.left = left + "px";
      globalPopup.style.top = top + "px";
      globalPopup.style.visibility = "visible";
    });
  }
  function hideMyPopup() { if (globalPopupTimer) clearTimeout(globalPopupTimer); if (globalPopup) globalPopup.style.display = "none"; }

  function bridgeLeaderboard() {
    var card = leaderboardCard(); if (!card) return;
    ownAvatar(card);
    var name = CONFIG.lname || "QuotexCoder";
    try { name = (localStorage.getItem("mohid_leaderboard_name") || name).trim() || name; } catch (_) {}
    countryFlag(card);
    var all = leaves(card);

    var idEl = all.filter(function (el) {
      var t = (el.dataset.qxOrig || el.textContent || "").trim();
      if (!t || t.indexOf("$") >= 0) return false;
      if (/^your position/i.test(t)) return false;
      if (/^\d{1,4}$/.test(t) && el.closest(".sdg7O, .BgUOu, .TWLzR")) return false;
      return /^#?\d+$/.test(t) || /^[A-Za-z0-9_.\- ]{2,}$/.test(t);
    }).filter(function (el) {
      if (el.closest('[class*="position" i]')) return false;
      return true;
    })[0];

    if (idEl && name) {
      keepOriginal(idEl);
      if (idEl.textContent !== name) idEl.textContent = name;
    }
    var profit;
    if (CONFIG.amountMode === "manual") {
      profit = getMyCardBalance();
    } else {
      var real = settingsDemo(); var base = baseAmount(); if (real == null) return;
      profit = Math.round((real - base) * 100) / 100;
    }
    var isLoss = profit < 0;
    var profitEl = card.querySelector(".sdg7O") || moneyLeaf(card);
    if (profitEl) {
      keepOriginal(profitEl);
      setText(profitEl, "$" + Math.abs(profit).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
      profitEl.style.color = profit > 0 ? "#0faf59" : (profit < 0 ? "#eb4034" : "");
    }
    var name2 = name || (idEl ? (idEl.textContent || "").trim() : "") || "";
    var list = leaderboardRows(card).filter(function (row) { return !row.contains(card) && !card.contains(row); })
      .map(function (row) { return { row: row, amount: rowAmount(row) }; }).filter(function (item) { return item.amount != null; });
    profitLine(card, profitEl, profit, baseAmount());
    var at = -1;
    if (profit > 0) for (var i = 0; i < list.length; i++) if (profit >= list[i].amount) { at = i; break; }
    list.forEach(function (item, i) { if (i !== at && item.row.dataset.qxMine === "1") releaseRow(item.row); });
    var position = CONFIG.positionOverride ? String(CONFIG.positionOverride) : (profit < 0 ? "100+" : (list.length + "+"));
    if (!CONFIG.positionOverride && at >= 0) {
      var shown = leaves(list[at].row).map(function (el) { return (el.textContent || "").trim(); }).filter(function (t) { return /^\d{1,4}$/.test(t); })[0];
      position = shown || String(at + 1);
      claimRow(list[at].row, name2, profit);
      list[at].row.onmouseenter = function () { if (globalPopupTimer) clearTimeout(globalPopupTimer); globalPopupTimer = setTimeout(function () { updateMyPopup(list[at].row, profit, isLoss); }, 30); };
      list[at].row.onmouseleave = hideMyPopup;
    }
    Array.from(document.querySelectorAll(".c_7BP,.BQxBK .cyopB,.BQxBK .QQBcT")).forEach(function (el) {
      if (el.children.length) Array.prototype.forEach.call(el.childNodes, function (node) {
        if (node.nodeType === 3 && node.textContent.trim() && node.textContent.trim() !== position) node.textContent = position;
      });
      else setText(el, position);
    });
    positionAfterLabel(card, position);
    patchEaUMSCards(name2);
  }

  var HISTORY_ROWS = '.OVhCZ,[class*="deals-list__item"],[class*="trades-list__item"],[class*="history__item"]';
  function bridgeHistory() {
    function apply(root) { root.querySelectorAll(HISTORY_ROWS).forEach(function (row) { leaves(row).forEach(function (el) { swapLabel(el, false); }); }); }
    apply(document);
    draw.getMenus && draw.getMenus().forEach(function (entry) { apply(entry.root); });
  }

  // ============================================================
  // 7. BACKEND BANNERS + UID CHECK
  // ============================================================
  function renderFloatingWhatsAppBanner() {
    var WRAPPER_ID = "qx-floating-wrapper";
    var oldWrapper = document.getElementById(WRAPPER_ID); if (oldWrapper) oldWrapper.remove();
    var hasCustomText = PAGE.__qxFloatingTextActive === true && PAGE.__qxFloatingText && PAGE.__qxFloatingText.trim() !== "";
    var isWaInactive = PAGE.__qxWhatsappActive === false;
    var waDismissed = sessionStorage.getItem("qx_wa_banner_dismissed") === "true";
    var textDismissed = sessionStorage.getItem("qx_text_banner_dismissed") === "true";
    var shouldShowWa = isWaInactive && !waDismissed, shouldShowText = hasCustomText && !textDismissed;
    if (!shouldShowWa && !shouldShowText) return;
    if (!document.body) { setTimeout(renderFloatingWhatsAppBanner, 200); return; }
    var wrapper = document.createElement("div"); wrapper.id = WRAPPER_ID;
    wrapper.style.cssText = "position:fixed;bottom:20px;left:20px;z-index:2147483640;max-width:300px;font-family:system-ui,sans-serif;display:flex;flex-direction:column;gap:8px;pointer-events:auto;";
    var html = "";
    if (shouldShowText) {
      var textContent = String(PAGE.__qxFloatingText).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>");
      html += '<div style="padding:10px 14px;border-radius:12px;background:linear-gradient(135deg,#a855f7,#6366f1);color:#fff;font-size:12px;font-weight:800;">' + textContent + '</div>';
    }
    if (shouldShowWa) {
      html += '<div style="padding:10px 14px;border-radius:12px;background:linear-gradient(135deg,#ff3e3e,#c62828);color:#fff;font-size:11px;font-weight:800;">⚠️ WhatsApp NOT Active — Telegram: ' + TG_CHANNEL + '</div>';
    }
    wrapper.innerHTML = html;
    document.body.appendChild(wrapper);
  }

  async function fetchWhatsappStatus() {
    try {
      var res = await fetch(CONTROL_URL + "?t=" + Date.now(), { cache: "no-store" });
      var data = await res.json();
      PAGE.__qxWhatsappActive = data.whatsapp_active === true;
      PAGE.__qxFloatingText = data.floating_text || "";
      PAGE.__qxFloatingTextActive = data.floating_text_active === true;
      renderFloatingWhatsAppBanner();
    } catch (e) {}
  }
  setInterval(fetchWhatsappStatus, 60000);

  function ensureShadowRoot() {
    if (window.__qcShadowRoot) return window.__qcShadowRoot;
    if (!document.body) return null;
    var host = document.createElement("div"); host.id = "qx-shadow-host";
    host.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483645;";
    var root = host.attachShadow({ mode: "open" });
    var baseStyle = document.createElement("style");
    baseStyle.textContent = ":host{all:initial;font-family:Inter,Segoe UI,Roboto,Arial,sans-serif}*{box-sizing:border-box}";
    root.appendChild(baseStyle);
    document.body.appendChild(host);
    window.__qcShadowRoot = root;
    return root;
  }

  function showBlockedOverlay(uid) {
    if (document.querySelector("#qx-blocked-overlay")) return;
    var root = ensureShadowRoot(); if (!root) return;
    var el = document.createElement("div"); el.id = "qx-blocked-overlay";
    el.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(8,10,18,.94);backdrop-filter:blur(12px);font-family:Segoe UI,Arial,sans-serif;pointer-events:auto;";
    el.innerHTML = '<div style="width:100%;max-width:440px;border-radius:24px;background:linear-gradient(145deg,#171a2b,#0d0f19);color:#fff;text-align:center;padding:26px"><div style="padding:24px;border-radius:18px;background:linear-gradient(135deg,#7c3aed,#db2777);margin-bottom:16px"><div style="font-size:34px">🔒</div><h1 style="margin:0;font-size:24px">ACCESS RESTRICTED</h1></div><p style="color:#b9bed0">Access restricted. Contact Owner.</p><div style="margin:16px 0;padding:12px;border-radius:12px;background:#090b12;border:1px solid rgba(255,255,255,.08)"><div style="font-size:11px;color:#777f99">USER ID</div><div style="font-family:monospace;font-size:15px;font-weight:800;word-break:break-all">' + uid + '</div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><a style="padding:12px;border-radius:12px;color:#fff;text-decoration:none;font-weight:800;background:linear-gradient(135deg,#16a34a,#22c55e)" href="' + WA + '" target="_blank">WhatsApp</a><a style="padding:12px;border-radius:12px;color:#fff;text-decoration:none;font-weight:800;background:linear-gradient(135deg,#0284c7,#38bdf8)" href="' + TG + '" target="_blank">Telegram</a></div><div style="margin-top:14px;font-size:11px;color:#00ffaa;font-weight:800;letter-spacing:.1em">⭐ ONLY BUY FROM QUOTEXCODER ⭐</div></div>';
    root.appendChild(el);
  }

  function showUIDPopup(uid) {
    return new Promise(function (resolve) {
      var root = ensureShadowRoot(); if (!root) { resolve(); return; }
      if (root.querySelector("#qx-uid-popup")) { resolve(); return; }
      var el = document.createElement("div"); el.id = "qx-uid-popup";
      el.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(7,9,15,.94);backdrop-filter:blur(14px);font-family:Segoe UI,Arial,sans-serif;pointer-events:auto;";
      el.innerHTML = '<div style="width:100%;max-width:460px;border-radius:26px;color:#fff;background:linear-gradient(145deg,#151827,#090b12);border:1px solid rgba(255,255,255,.09);padding:24px"><div style="padding:20px;border-radius:18px;background:linear-gradient(135deg,#0891b2,#2563eb,#7c3aed)"><div style="font-size:11px;font-weight:800;letter-spacing:1px">● OWNER ACTIVATION SYSTEM</div><h2 style="margin:10px 0 6px;font-size:24px">Your Private UID</h2><p style="margin:0;color:rgba(255,255,255,.75);font-size:13px">Use this UID to request access.</p></div><div style="margin-top:18px"><div style="font-size:11px;color:#7f879d;font-weight:800">YOUR UNIQUE USER ID</div><div style="display:flex;gap:10px;margin-top:8px"><div style="flex:1;padding:14px;border-radius:14px;background:#06070c;border:1px solid rgba(255,255,255,.08);font-family:monospace;font-size:15px;font-weight:800;word-break:break-all">' + uid + '</div><button id="qx-copy-uid" style="min-width:92px;border:0;border-radius:14px;cursor:pointer;background:linear-gradient(135deg,#06b6d4,#2563eb);color:#fff;font-weight:900">COPY</button></div></div><div style="margin:18px 0;padding:14px;border-radius:14px;background:rgba(59,130,246,.08);border:1px solid rgba(96,165,250,.12);color:#b9c4d9;font-size:13px">Send this UID to the <b style="color:#fff">OWNER</b>. Only buy from QuotexCoder.</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><a style="padding:13px;border-radius:13px;text-align:center;text-decoration:none;color:#fff;font-weight:800;background:linear-gradient(135deg,#15803d,#22c55e)" href="' + WA + '" target="_blank">WhatsApp</a><a style="padding:13px;border-radius:13px;text-align:center;text-decoration:none;color:#fff;font-weight:800;background:linear-gradient(135deg,#0369a1,#0ea5e9)" href="' + TG + '" target="_blank">Telegram</a></div><button id="qx-popup-close" style="width:100%;margin-top:14px;padding:13px;border:1px solid rgba(255,255,255,.09);border-radius:13px;background:#1b1f2d;color:#d7dbea;font-weight:800;cursor:pointer">CLOSE</button></div>';
      root.appendChild(el);
      el.querySelector("#qx-copy-uid").addEventListener("click", async function () {
        try { await navigator.clipboard.writeText(uid); el.querySelector("#qx-copy-uid").textContent = "✓"; setTimeout(function () { if (el.isConnected) el.querySelector("#qx-copy-uid").textContent = "COPY"; }, 1200); } catch (e) {}
      });
      el.querySelector("#qx-popup-close").addEventListener("click", function () { el.remove(); resolve(); });
    });
  }

  function showPasswordPopup(uid, entry) {
    return new Promise(function (resolve) {
      var root = ensureShadowRoot(); if (!root) { resolve({ ok: false, uid: uid }); return; }
      if (root.querySelector("#qx-password-popup")) { resolve({ ok: false, uid: uid }); return; }
      var el = document.createElement("div"); el.id = "qx-password-popup";
      el.style.cssText = "position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.7);backdrop-filter:blur(4px);z-index:2147483647;pointer-events:auto;";
      el.innerHTML = '<div style="width:420px;max-width:92vw;border-radius:18px;background:linear-gradient(160deg,#020617,#0f172a);padding:30px;text-align:center;color:#fff;font-family:Segoe UI,Arial;box-shadow:0 0 40px rgba(34,197,94,.5)"><h2 style="color:#22c55e;font-size:24px;margin:0 0 12px">🔒 VIP ACCESS</h2><p>User: <b>' + (entry.name || "User") + '</b></p><input type="password" id="qx-pass-input" placeholder="Enter VIP Password" style="width:85%;padding:12px;border-radius:10px;border:1px solid #22c55e;background:#020617;color:#fff;font-size:15px;outline:none"/><div style="display:flex;gap:10px;justify-content:center;margin-top:14px"><button id="qx-pass-submit" style="padding:12px 22px;border-radius:12px;font-weight:900;border:none;cursor:pointer;background:#22c55e;color:#000">UNLOCK</button><button id="qx-pass-cancel" style="padding:12px 22px;border-radius:12px;font-weight:900;border:none;cursor:pointer;background:#444;color:#fff">CANCEL</button></div><div id="qx-pass-feedback" style="margin-top:12px;font-weight:800"></div></div>';
      root.appendChild(el);
      var input = el.querySelector("#qx-pass-input"), fb = el.querySelector("#qx-pass-feedback");
      function check() {
        var val = input.value.trim();
        if (!val) { fb.textContent = "Password required!"; return; }
        if (val === entry.password) { saveAccess(uid); fb.style.color = "#0faf59"; fb.textContent = "✅ Access granted for 10 days!"; setTimeout(function () { el.remove(); resolve({ ok: true, uid: uid, user: entry.name || "VIP User" }); }, 600); }
        else { fb.style.color = "#ff3e3e"; fb.textContent = "❌ Wrong Password."; }
      }
      el.querySelector("#qx-pass-cancel").addEventListener("click", function () { el.remove(); resolve({ ok: false, uid: uid }); });
      el.querySelector("#qx-pass-submit").addEventListener("click", check);
      input.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
      input.focus();
    });
  }

  async function checkUID() {
    try {
      var res = await fetch(CONTROL_URL + "?t=" + Date.now());
      var CONTROL = await res.json();
      var users = CONTROL.users || {};
      PAGE.__qxWhatsappActive = CONTROL.whatsapp_active === true;
      PAGE.__qxFloatingText = CONTROL.floating_text || "";
      PAGE.__qxFloatingTextActive = CONTROL.floating_text_active === true;
      renderFloatingWhatsAppBanner();
      if (!CONTROL.active) { showBlockedOverlay(UID); return { ok: false }; }
      if (CONTROL.blocked && CONTROL.blocked.includes(UID)) { showBlockedOverlay(UID); return { ok: false }; }
      var entry = users[UID], uidAlreadyShown = hasShownUIDOnDevice();
      if (entry) {
        if (CONTROL.password_required === true && !hasAccess(UID)) return await showPasswordPopup(UID, entry);
        return { ok: true, user: entry.name || "VIP User" };
      }
      if (uidAlreadyShown) { showBlockedOverlay(UID); return { ok: false }; }
      await showUIDPopup(UID); markUIDShownOnDevice(); showBlockedOverlay(UID);
      return { ok: false };
    } catch (error) { return { ok: true }; }
  }

  // ============================================================
  // 8. FANCY DEMO BALANCE EDITOR
  // ============================================================
  function createDemoBalancePopup() {
    if (document.querySelector('.qx-demo-popup-wrap')) return;
    const savedDemoText = getDemoText() || getDemoBalanceFormatted().replace('$', '');
    const demoWrap = document.createElement('div');
    demoWrap.className = 'qx-demo-popup-wrap';
    demoWrap.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(2,4,10,.92);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);z-index:9999999999;padding:16px;box-sizing:border-box;overflow-y:auto;';
    demoWrap.innerHTML = `<style>
      @keyframes qxDemoSlide{from{opacity:0;transform:translateY(60px) scale(.9)}to{opacity:1;transform:translateY(0) scale(1)}}
      @keyframes qxDemoBoxGlow{0%,100%{box-shadow:0 30px 80px rgba(0,0,0,.9),0 0 100px rgba(0,255,170,.15)}50%{box-shadow:0 30px 80px rgba(0,0,0,.9),0 0 140px rgba(0,255,170,.3)}}
      @keyframes qxshimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
      .qx-demo-popup-box{width:min(420px,100%);border-radius:28px;background:linear-gradient(165deg,#0a1420 0%,#0d1a2e 35%,#0a1220 100%);border:1.5px solid rgba(0,255,170,.3);animation:qxDemoSlide .5s cubic-bezier(.34,1.56,.64,1),qxDemoBoxGlow 3s ease-in-out infinite;overflow:hidden;position:relative;font-family:'Inter','Segoe UI',Roboto,Arial,sans-serif;color:#fff}
      .qx-demo-header{padding:24px 22px 20px;text-align:center;background:radial-gradient(ellipse at top,rgba(0,255,170,.2) 0%,rgba(0,212,255,.1) 40%,transparent 70%);border-bottom:1px solid rgba(255,255,255,.06);border-radius:28px 28px 0 0}
      .qx-demo-icon{width:70px;height:70px;margin:0 auto 12px;border-radius:22px;background:linear-gradient(135deg,#00ffaa,#00d4ff,#0077ff);display:flex;align-items:center;justify-content:center;font-size:34px;box-shadow:0 12px 40px rgba(0,255,170,.5)}
      .qx-demo-title{font-size:20px;font-weight:900;background:linear-gradient(90deg,#00ffaa,#00d4ff,#0077ff);background-size:200% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:qxshimmer 3s linear infinite;margin:0}
      .qx-demo-subtitle{display:inline-block;margin-top:6px;padding:3px 12px;border-radius:99px;background:rgba(0,255,170,.1);border:1px solid rgba(0,255,170,.3);color:#00ffaa;font-size:9.5px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase}
      .qx-demo-body{padding:20px 22px 24px}
      .qx-demo-label{display:flex;align-items:center;justify-content:space-between;color:#c9d8ec;font-size:11px;font-weight:800;margin-bottom:8px}
      .qx-demo-label-badge{font-size:9px;padding:2px 8px;border-radius:6px;background:rgba(0,255,170,.15);color:#00ffaa;border:1px solid rgba(0,255,170,.3);font-weight:800}
      .qx-demo-input-wrap{position:relative}
      .qx-demo-dollar{position:absolute;left:16px;top:50%;transform:translateY(-50%);font-size:18px;font-weight:900;color:#00ffaa;pointer-events:none}
      .qx-demo-input{width:100%;padding:16px 18px 16px 38px;border-radius:16px;border:2px solid rgba(0,255,170,.3);background:rgba(0,255,170,.05);color:#00ffaa;font-size:20px;font-weight:900;font-family:inherit;outline:none;box-sizing:border-box}
      .qx-demo-input:focus{border-color:#00ffaa;box-shadow:0 0 25px rgba(0,255,170,.3)}
      .qx-demo-presets{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px}
      .qx-demo-preset{padding:10px 4px;border-radius:12px;font-size:11px;font-weight:800;cursor:pointer;font-family:inherit;border:1.5px solid;transition:.2s}
      .qx-demo-preset.p1{border-color:rgba(0,255,170,.3);background:rgba(0,255,170,.08);color:#00ffaa}
      .qx-demo-preset.p2{border-color:rgba(0,212,255,.3);background:rgba(0,212,255,.08);color:#00d4ff}
      .qx-demo-preset.p3{border-color:rgba(139,92,246,.3);background:rgba(139,92,246,.08);color:#c084fc}
      .qx-demo-preset.p4{border-color:rgba(255,62,62,.3);background:rgba(255,62,62,.08);color:#ff6b6b}
      .qx-demo-preview{margin-top:14px;padding:14px 16px;border-radius:14px;background:rgba(0,255,170,.08);border:1.5px solid rgba(0,255,170,.25);display:flex;align-items:center;justify-content:space-between}
      .qx-demo-preview-label{font-size:10px;color:#8fa5c4;font-weight:800;letter-spacing:1px;text-transform:uppercase}
      .qx-demo-preview-value{font-size:18px;font-weight:900;color:#00ffaa}
      .qx-demo-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
      .qx-demo-btn{padding:15px;border-radius:16px;border:none;font-size:14px;font-weight:900;cursor:pointer;font-family:inherit}
      .qx-demo-btn.save{background:linear-gradient(135deg,#00ffaa,#00c853);color:#0a1420;box-shadow:0 8px 25px rgba(0,255,170,.4)}
      .qx-demo-btn.cancel{background:rgba(255,255,255,.05);color:#c9d8ec;border:1.5px solid rgba(255,255,255,.1)}
      .qx-demo-footer{padding:12px 22px 16px;text-align:center;border-top:1px solid rgba(255,255,255,.04);background:rgba(0,0,0,.2)}
      .qx-demo-footer-label{font-size:9px;color:#5a6b85;letter-spacing:2px;text-transform:uppercase;font-weight:700}
      .qx-demo-footer-name{font-size:13px;font-weight:900;background:linear-gradient(90deg,#00ffaa,#00d4ff);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;margin-top:3px}
    </style>
    <div class="qx-demo-popup-box">
      <div class="qx-demo-header">
        <div class="qx-demo-icon">💰</div>
        <h2 class="qx-demo-title">Demo Balance Editor</h2>
        <div class="qx-demo-subtitle">✨ Premium Control</div>
      </div>
      <div class="qx-demo-body">
        <label class="qx-demo-label"><span>Set Custom Balance</span><span class="qx-demo-label-badge">LIVE</span></label>
        <div class="qx-demo-input-wrap"><div class="qx-demo-dollar">$</div><input type="text" id="qx-demo-input-field" class="qx-demo-input" placeholder="10,000.00" value="${savedDemoText}" /></div>
        <div class="qx-demo-presets">
          <button type="button" class="qx-demo-preset p1" data-val="10000">10K</button>
          <button type="button" class="qx-demo-preset p2" data-val="50000">50K</button>
          <button type="button" class="qx-demo-preset p3" data-val="100000">100K</button>
          <button type="button" class="qx-demo-preset p4" data-val="1000000">1M</button>
        </div>
        <div class="qx-demo-preview"><div class="qx-demo-preview-label">Preview</div><div class="qx-demo-preview-value" id="qx-demo-popup-preview">$10,000.00</div></div>
        <div class="qx-demo-actions">
          <button type="button" id="qx-demo-cancel" class="qx-demo-btn cancel">✕ Cancel</button>
          <button type="button" id="qx-demo-save" class="qx-demo-btn save">💾 Save</button>
        </div>
      </div>
      <div class="qx-demo-footer"><div class="qx-demo-footer-label">Developed By</div><div class="qx-demo-footer-name">@QuotexCoder1</div></div>
    </div>`;
    document.body.appendChild(demoWrap);
    const inputField = demoWrap.querySelector('#qx-demo-input-field');
    const previewEl = demoWrap.querySelector('#qx-demo-popup-preview');
    function updatePreview() {
      const val = inputField.value.trim(); let display = '$10,000.00';
      if (val) { const n = parseFloat(val.replace(/[^\d.-]/g, '')); display = isFinite(n) && /^\$?\s*\d/.test(val) ? money(n) : val; }
      previewEl.textContent = display;
      previewEl.style.color = display.includes('-') ? '#ff6b6b' : '#00ffaa';
    }
    updatePreview();
    inputField.addEventListener('input', updatePreview);
    inputField.addEventListener('change', updatePreview);
    demoWrap.querySelectorAll('.qx-demo-preset').forEach(btn => {
      btn.addEventListener('click', () => { inputField.value = btn.getAttribute('data-val'); updatePreview(); });
    });
    demoWrap.querySelector('#qx-demo-save').addEventListener('click', () => {
      const val = inputField.value.trim();
      if (val) localStorage.setItem(KEY_DEMO_TEXT, val); else localStorage.removeItem(KEY_DEMO_TEXT);
      const formatted = val ? money(val) : "$10,000.00";
      CONFIG.customDemoDisplay = formatted;
      CONFIG.customDemoBalance = num(val) || 10000;
      try { localStorage.setItem("qx_suite_balance", JSON.stringify({ demo: CONFIG.customDemoBalance, display: formatted })); } catch (e) {}
      saveConfig(); runAll();
      demoWrap.remove();
      showToast('✅ Demo balance updated!', true);
    });
    demoWrap.querySelector('#qx-demo-cancel').addEventListener('click', () => demoWrap.remove());
    demoWrap.addEventListener('click', (e) => { if (e.target === demoWrap) demoWrap.remove(); });
  }

  // ============================================================
  // 9. FANCY POSITION SETTINGS
  // ============================================================
  function createPositionSettingsPopup() {
    if (document.querySelector('.qx-pos-popup-wrap')) return;
    const savedPos = cardData.positionOverride || '';
    const wrap = document.createElement('div');
    wrap.className = 'qx-pos-popup-wrap';
    wrap.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(2,4,10,.92);backdrop-filter:blur(24px);z-index:9999999999;padding:16px;box-sizing:border-box;overflow-y:auto;';
    wrap.innerHTML = `<style>
      @keyframes qxPosSlide{from{opacity:0;transform:translateY(60px) scale(.9)}to{opacity:1;transform:translateY(0) scale(1)}}
      @keyframes qxPosBoxGlow{0%,100%{box-shadow:0 30px 80px rgba(0,0,0,.9),0 0 100px rgba(168,85,247,.15)}50%{box-shadow:0 30px 80px rgba(0,0,0,.9),0 0 140px rgba(168,85,247,.3)}}
      @keyframes qxshimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
      .qx-pos-popup-box{width:min(420px,100%);border-radius:28px;background:linear-gradient(165deg,#10061e 0%,#1a0d35 35%,#0f0a1e 100%);border:1.5px solid rgba(168,85,247,.35);animation:qxPosSlide .5s cubic-bezier(.34,1.56,.64,1),qxPosBoxGlow 3s ease-in-out infinite;overflow:hidden;position:relative;font-family:'Inter','Segoe UI',Roboto,Arial,sans-serif;color:#fff}
      .qx-pos-header{padding:24px 22px 20px;text-align:center;background:radial-gradient(ellipse at top,rgba(168,85,247,.25) 0%,rgba(124,58,237,.12) 40%,transparent 70%);border-bottom:1px solid rgba(255,255,255,.06);border-radius:28px 28px 0 0}
      .qx-pos-icon{width:70px;height:70px;margin:0 auto 12px;border-radius:22px;background:linear-gradient(135deg,#c084fc,#a855f7,#7c3aed);display:flex;align-items:center;justify-content:center;font-size:34px;box-shadow:0 12px 40px rgba(168,85,247,.5)}
      .qx-pos-title{font-size:20px;font-weight:900;background:linear-gradient(90deg,#e9d5ff,#c084fc,#a855f7,#7c3aed);background-size:200% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:qxshimmer 3s linear infinite;margin:0}
      .qx-pos-subtitle{display:inline-block;margin-top:6px;padding:3px 12px;border-radius:99px;background:rgba(168,85,247,.15);border:1px solid rgba(168,85,247,.35);color:#c084fc;font-size:9.5px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase}
      .qx-pos-body{padding:20px 22px 24px}
      .qx-pos-label{display:flex;align-items:center;justify-content:space-between;color:#e9d5ff;font-size:11px;font-weight:800;margin-bottom:8px}
      .qx-pos-input{width:100%;padding:16px 18px;border-radius:16px;border:2px solid rgba(168,85,247,.35);background:rgba(168,85,247,.08);color:#e9d5ff;font-size:18px;font-weight:900;font-family:inherit;outline:none;box-sizing:border-box}
      .qx-pos-input:focus{border-color:#c084fc;box-shadow:0 0 25px rgba(168,85,247,.4)}
      .qx-pos-presets{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px}
      .qx-pos-preset{padding:10px 4px;border-radius:12px;font-size:11px;font-weight:800;cursor:pointer;font-family:inherit;border:1.5px solid rgba(168,85,247,.3);background:rgba(168,85,247,.08);color:#c084fc}
      .qx-pos-preview{margin-top:14px;padding:14px 16px;border-radius:14px;background:rgba(168,85,247,.1);border:1.5px solid rgba(168,85,247,.3);display:flex;align-items:center;justify-content:space-between}
      .qx-pos-preview-label{font-size:10px;color:#c9b8e0;font-weight:800;letter-spacing:1px;text-transform:uppercase}
      .qx-pos-preview-value{font-size:18px;font-weight:900;color:#c084fc}
      .qx-pos-info{padding:10px 14px;border-radius:12px;background:rgba(168,85,247,.1);border:1px solid rgba(168,85,247,.25);font-size:11px;color:#e9d5ff;font-weight:600;line-height:1.5;margin-top:12px}
      .qx-pos-info b{color:#c084fc}
      .qx-pos-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
      .qx-pos-btn{padding:15px;border-radius:16px;border:none;font-size:14px;font-weight:900;cursor:pointer;font-family:inherit}
      .qx-pos-btn.save{background:linear-gradient(135deg,#c084fc,#7c3aed);color:#fff;box-shadow:0 8px 25px rgba(168,85,247,.5)}
      .qx-pos-btn.cancel{background:rgba(255,255,255,.05);color:#c9b8e0;border:1.5px solid rgba(168,85,247,.2)}
      .qx-pos-footer{padding:12px 22px 16px;text-align:center;border-top:1px solid rgba(168,85,247,.08);background:rgba(0,0,0,.25)}
      .qx-pos-footer-label{font-size:9px;color:#6b5b85;letter-spacing:2px;text-transform:uppercase;font-weight:700}
      .qx-pos-footer-name{font-size:13px;font-weight:900;background:linear-gradient(90deg,#c084fc,#7c3aed);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;margin-top:3px}
    </style>
    <div class="qx-pos-popup-box">
      <div class="qx-pos-header"><div class="qx-pos-icon">📍</div><h2 class="qx-pos-title">Position Settings</h2><div class="qx-pos-subtitle">✨ Premium Control</div></div>
      <div class="qx-pos-body">
        <label class="qx-pos-label"><span>Leaderboard Position</span></label>
        <input type="text" id="qx-pos-input-field" class="qx-pos-input" placeholder="Auto or 7 or 100+" value="${savedPos}" />
        <div class="qx-pos-presets">
          <button type="button" class="qx-pos-preset" data-val="">AUTO</button>
          <button type="button" class="qx-pos-preset" data-val="1">1</button>
          <button type="button" class="qx-pos-preset" data-val="5">5</button>
          <button type="button" class="qx-pos-preset" data-val="100+">100+</button>
        </div>
        <div class="qx-pos-preview"><div class="qx-pos-preview-label">Preview</div><div class="qx-pos-preview-value" id="qx-pos-preview-value">Auto</div></div>
        <div class="qx-pos-info">💡 <b>Empty / Auto</b> = Automatic position • <b>7</b> = Fixed rank 7 • <b>100+</b> = Rank 100+</div>
        <div class="qx-pos-actions">
          <button type="button" id="qx-pos-cancel" class="qx-pos-btn cancel">✕ Cancel</button>
          <button type="button" id="qx-pos-save" class="qx-pos-btn save">💾 Save</button>
        </div>
      </div>
      <div class="qx-pos-footer"><div class="qx-pos-footer-label">Developed By</div><div class="qx-pos-footer-name">@QuotexCoder1</div></div>
    </div>`;
    document.body.appendChild(wrap);
    const inputField = wrap.querySelector('#qx-pos-input-field');
    const previewEl = wrap.querySelector('#qx-pos-preview-value');
    function updatePreview() { const val = inputField.value.trim(); previewEl.textContent = val ? val : 'Auto'; }
    updatePreview();
    inputField.addEventListener('input', updatePreview);
    wrap.querySelectorAll('.qx-pos-preset').forEach(btn => {
      btn.addEventListener('click', () => { inputField.value = btn.getAttribute('data-val'); updatePreview(); });
    });
    wrap.querySelector('#qx-pos-save').addEventListener('click', () => {
      cardData.positionOverride = inputField.value.trim(); saveCard(); lastSig = ''; runAll();
      wrap.remove(); showToast('✅ Position updated!', true);
    });
    wrap.querySelector('#qx-pos-cancel').addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
  }

  // ============================================================
  // 10. FANCY GREEN LINE SETTINGS
  // ============================================================
  function createGreenLineSettingsPopup() {
    if (document.querySelector('.qx-green-popup-wrap')) return;
    const savedGreenMode = cardData.greenMode || 'auto';
    const savedGreenWidth = cardData.greenWidth !== undefined ? cardData.greenWidth : 50;
    const wrap = document.createElement('div');
    wrap.className = 'qx-green-popup-wrap';
    wrap.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(2,4,10,.92);backdrop-filter:blur(24px);z-index:9999999999;padding:16px;box-sizing:border-box;overflow-y:auto;';
    wrap.innerHTML = `<style>
      @keyframes qxGreenSlide{from{opacity:0;transform:translateY(60px) scale(.9)}to{opacity:1;transform:translateY(0) scale(1)}}
      @keyframes qxGreenBoxGlow{0%,100%{box-shadow:0 30px 80px rgba(0,0,0,.9),0 0 100px rgba(0,212,255,.15)}50%{box-shadow:0 30px 80px rgba(0,0,0,.9),0 0 140px rgba(0,212,255,.3)}}
      @keyframes qxshimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
      .qx-green-popup-box{width:min(420px,100%);border-radius:28px;background:linear-gradient(165deg,#0a1a1f 0%,#0d2e35 35%,#0a1a20 100%);border:1.5px solid rgba(0,212,255,.35);animation:qxGreenSlide .5s cubic-bezier(.34,1.56,.64,1),qxGreenBoxGlow 3s ease-in-out infinite;overflow:hidden;position:relative;font-family:'Inter','Segoe UI',Roboto,Arial,sans-serif;color:#fff}
      .qx-green-header{padding:24px 22px 20px;text-align:center;background:radial-gradient(ellipse at top,rgba(0,212,255,.25) 0%,rgba(0,255,170,.12) 40%,transparent 70%);border-radius:28px 28px 0 0}
      .qx-green-icon{width:70px;height:70px;margin:0 auto 12px;border-radius:22px;background:linear-gradient(135deg,#00d4ff,#00ffaa,#00c853);display:flex;align-items:center;justify-content:center;font-size:34px;box-shadow:0 12px 40px rgba(0,212,255,.5)}
      .qx-green-title{font-size:20px;font-weight:900;background:linear-gradient(90deg,#00d4ff,#00ffaa,#00c853);background-size:200% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:qxshimmer 3s linear infinite;margin:0}
      .qx-green-subtitle{display:inline-block;margin-top:6px;padding:3px 12px;border-radius:99px;background:rgba(0,212,255,.15);border:1px solid rgba(0,212,255,.35);color:#00d4ff;font-size:9.5px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase}
      .qx-green-body{padding:20px 22px 24px}
      .qx-green-toggles{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px}
      .qx-green-tbtn{padding:13px 10px;border-radius:14px;border:1.5px solid rgba(0,212,255,.2);background:rgba(0,212,255,.05);color:#8fa5c4;font-size:13px;font-weight:800;cursor:pointer;font-family:inherit}
      .qx-green-tbtn.active{background:linear-gradient(135deg,#00d4ff,#00ffaa);color:#0a1a20;border-color:#00d4ff;box-shadow:0 6px 25px rgba(0,212,255,.5)}
      .qx-green-slider-wrap{padding:16px;border-radius:16px;background:rgba(0,212,255,.06);border:1.5px solid rgba(0,212,255,.25)}
      .qx-green-slider-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
      .qx-green-slider-head span:first-child{color:#c9e8ec;font-size:11px;font-weight:800}
      .qx-green-slider-val{font-size:20px;font-weight:900;color:#00ffaa}
      .qx-green-slider{width:100%;height:8px;-webkit-appearance:none;appearance:none;background:linear-gradient(90deg,#00d4ff,#00ffaa,#00c853);border-radius:99px;outline:none;cursor:pointer}
      .qx-green-preview{margin-top:14px;padding:14px 16px;border-radius:14px;background:rgba(0,212,255,.08);border:1.5px solid rgba(0,212,255,.3);display:flex;align-items:center;justify-content:space-between}
      .qx-green-preview-label{font-size:10px;color:#8fbcc4;font-weight:800;letter-spacing:1px;text-transform:uppercase}
      .qx-green-preview-value{font-size:18px;font-weight:900;color:#00ffaa}
      .qx-green-info{padding:10px 14px;border-radius:12px;background:rgba(0,212,255,.08);border:1px solid rgba(0,212,255,.25);font-size:11px;color:#c9e8ec;font-weight:600;line-height:1.5;margin-top:12px}
      .qx-green-info b{color:#00ffaa}
      .qx-green-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
      .qx-green-btn{padding:15px;border-radius:16px;border:none;font-size:14px;font-weight:900;cursor:pointer;font-family:inherit}
      .qx-green-btn.save{background:linear-gradient(135deg,#00d4ff,#00ffaa);color:#0a1a20;box-shadow:0 8px 25px rgba(0,212,255,.5)}
      .qx-green-btn.cancel{background:rgba(255,255,255,.05);color:#c9e8ec;border:1.5px solid rgba(0,212,255,.2)}
      .qx-green-footer{padding:12px 22px 16px;text-align:center;border-top:1px solid rgba(0,212,255,.08);background:rgba(0,0,0,.25)}
      .qx-green-footer-label{font-size:9px;color:#5b8590;letter-spacing:2px;text-transform:uppercase;font-weight:700}
      .qx-green-footer-name{font-size:13px;font-weight:900;background:linear-gradient(90deg,#00d4ff,#00ffaa);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;margin-top:3px}
    </style>
    <div class="qx-green-popup-box">
      <div class="qx-green-header"><div class="qx-green-icon">🟢</div><h2 class="qx-green-title">Green Line Settings</h2><div class="qx-green-subtitle">✨ Premium Control</div></div>
      <div class="qx-green-body">
        <div class="qx-green-toggles">
          <button type="button" id="qx-green-popup-auto" class="qx-green-tbtn ${savedGreenMode === 'auto' ? 'active' : ''}">🟢 Auto</button>
          <button type="button" id="qx-green-popup-manual" class="qx-green-tbtn ${savedGreenMode === 'manual' ? 'active' : ''}">✏️ Manual</button>
        </div>
        <div id="qx-green-popup-slider-wrap" class="qx-green-slider-wrap" style="${savedGreenMode === 'manual' ? '' : 'display:none;'}">
          <div class="qx-green-slider-head"><span>Green Line Width</span><span class="qx-green-slider-val" id="qx-green-popup-val">${savedGreenWidth}%</span></div>
          <input type="range" id="qx-green-popup-slider" class="qx-green-slider" min="0" max="100" value="${savedGreenWidth}">
        </div>
        <div class="qx-green-preview"><div class="qx-green-preview-label">Preview</div><div class="qx-green-popup-value" id="qx-green-popup-preview">${savedGreenMode === 'auto' ? 'Auto' : savedGreenWidth + '%'}</div></div>
        <div class="qx-green-info">💡 <b>Auto</b> = Based on leaderboard position • <b>Manual</b> = Custom slider value</div>
        <div class="qx-green-actions">
          <button type="button" id="qx-green-popup-cancel" class="qx-green-btn cancel">✕ Cancel</button>
          <button type="button" id="qx-green-popup-save" class="qx-green-btn save">💾 Save</button>
        </div>
      </div>
      <div class="qx-green-footer"><div class="qx-green-footer-label">Developed By</div><div class="qx-green-footer-name">@QuotexCoder1</div></div>
    </div>`;
    document.body.appendChild(wrap);
    let localGreenMode = savedGreenMode;
    const slider = wrap.querySelector('#qx-green-popup-slider');
    const sliderVal = wrap.querySelector('#qx-green-popup-val');
    const previewEl = wrap.querySelector('#qx-green-popup-preview');
    const sliderWrap = wrap.querySelector('#qx-green-popup-slider-wrap');
    function updatePreview() { previewEl.textContent = localGreenMode === 'auto' ? 'Auto' : slider.value + '%'; }
    updatePreview();
    wrap.querySelector('#qx-green-popup-auto').addEventListener('click', () => { localGreenMode = 'auto'; wrap.querySelector('#qx-green-popup-auto').classList.add('active'); wrap.querySelector('#qx-green-popup-manual').classList.remove('active'); sliderWrap.style.display = 'none'; updatePreview(); });
    wrap.querySelector('#qx-green-popup-manual').addEventListener('click', () => { localGreenMode = 'manual'; wrap.querySelector('#qx-green-popup-manual').classList.add('active'); wrap.querySelector('#qx-green-popup-auto').classList.remove('active'); sliderWrap.style.display = ''; updatePreview(); });
    slider.addEventListener('input', () => { sliderVal.textContent = slider.value + '%'; updatePreview(); });
    wrap.querySelector('#qx-green-popup-save').addEventListener('click', () => {
      cardData.greenMode = localGreenMode; cardData.greenWidth = parseInt(slider.value, 10) || 0;
      saveCard(); lastSig = ''; runAll();
      wrap.remove(); showToast('✅ Green line updated!', true);
    });
    wrap.querySelector('#qx-green-popup-cancel').addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
  }

  // ============================================================
  // 11. FANCY MAIN CONFIG POPUP
  // ============================================================
  function createStyledPopup() {
    if (document.querySelector('.qx-popup-wrap')) return;
    const savedName = cardData.name || '';
    const savedFlag = (cardData.flag || 'flag-pk').replace('flag-', '');
    const savedAvatar = cardData.avatar || '';
    const savedBalance = String(cardData.balance || '').replace(/[^\d.]/g, '');
    const savedLoss = cardData.loss === true || String(cardData.balance || '').startsWith('-');
    const savedAmountMode = cardData.amountMode || 'auto';
    const savedInitialBalance = cardData.initialBalance || '';
    const isWaActive = PAGE.__qxWhatsappActive === true;

    const popupWrap = document.createElement('div');
    popupWrap.className = 'qx-popup-wrap';
    popupWrap.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(2,4,10,.88);backdrop-filter:blur(20px);z-index:999999999;padding:0;box-sizing:border-box;overflow:hidden;';

    const FLAG_LIST = [['','Select Country'],['pk','🇵🇰 Pakistan'],['in','🇮🇳 India'],['bd','🇧🇩 Bangladesh'],['np','🇳🇵 Nepal'],['br','🇧🇷 Brazil'],['id','🇮🇩 Indonesia'],['tr','🇹🇷 Turkey'],['pe','🇵🇪 Peru'],['gb','🇬🇧 UK'],['ru','🇷🇺 Russia'],['tn','🇹🇳 Tunisia'],['eg','🇪🇬 Egypt'],['ao','🇦🇴 Angola'],['lk','🇱🇰 Sri Lanka'],['ae','🇦🇪 UAE'],['us','🇺🇸 USA'],['sa','🇸🇦 Saudi Arabia'],['my','🇲🇾 Malaysia'],['ph','🇵🇭 Philippines'],['ng','🇳🇬 Nigeria'],['za','🇿🇦 South Africa'],['de','🇩🇪 Germany'],['fr','🇫🇷 France'],['it','🇮🇹 Italy'],['es','🇪🇸 Spain'],['ca','🇨🇦 Canada'],['au','🇦🇺 Australia'],['jp','🇯🇵 Japan'],['kr','🇰🇷 South Korea'],['cn','🇨🇳 China'],['th','🇹🇭 Thailand'],['vn','🇻🇳 Vietnam'],['ir','🇮🇷 Iran'],['mx','🇲🇽 Mexico'],['co','🇨🇴 Colombia'],['ar','🇦🇷 Argentina']];

    popupWrap.innerHTML = `<style>
      @keyframes qxslide{from{opacity:0;transform:translateY(60px) scale(.92)}to{opacity:1;transform:translateY(0) scale(1)}}
      @keyframes qxglow{0%,100%{box-shadow:0 0 20px rgba(0,255,170,.3)}50%{box-shadow:0 0 30px rgba(0,255,170,.5)}}
      @keyframes qxshimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
      @keyframes qxNoticeSlide{0%{left:-100%}50%,100%{left:100%}}
      @keyframes qxNoticePulse{0%,100%{transform:scale(1)}50%{transform:scale(1.2)}}
      @keyframes qxNoticeGlow{0%,100%{transform:scale(.8);opacity:.5}50%{transform:scale(1.4);opacity:1}}
      .qx27-popup{width:min(460px,100%);max-height:94vh;overflow-y:auto;border-radius:32px;background:linear-gradient(165deg,#0a1420 0%,#0d1a2e 35%,#0a1220 100%);border:1px solid rgba(0,255,170,.2);animation:qxslide .5s cubic-bezier(.34,1.56,.64,1);font-family:'Inter','Segoe UI',Roboto,Arial,sans-serif;color:#fff}
      .qx27-popup::-webkit-scrollbar{width:6px}
      .qx27-popup::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#00ffaa,#0077ff);border-radius:99px}
      .qx27-notice{position:relative;padding:14px 18px;background:linear-gradient(90deg,#ff3e3e,#c62828);display:flex;align-items:center;gap:12px;border-radius:32px 32px 0 0;overflow:hidden}
      .qx27-notice.active{background:linear-gradient(90deg,#16a34a,#0faf59)}
      .qx27-notice::before{content:'';position:absolute;top:0;left:-100%;width:100%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);animation:qxNoticeSlide 2.5s ease-in-out infinite;pointer-events:none}
      .qx27-notice-icon{font-size:22px;flex-shrink:0;animation:qxNoticePulse 1.2s ease-in-out infinite;z-index:2}
      .qx27-notice-text{flex:1;display:flex;flex-direction:column;gap:3px;z-index:2}
      .qx27-notice-text strong{font-size:13px;font-weight:900;text-transform:uppercase}
      .qx27-notice-text span{font-size:10.5px;font-weight:600;line-height:1.4}
      .qx27-notice-pulse{position:absolute;top:-20px;right:-20px;width:80px;height:80px;background:radial-gradient(circle,rgba(255,255,255,.35),transparent 70%);border-radius:50%;animation:qxNoticeGlow 2s ease-in-out infinite;pointer-events:none}
      .qx27-hero{padding:28px 24px 24px;text-align:center;background:radial-gradient(ellipse at top,rgba(0,255,170,.15) 0%,rgba(0,119,255,.1) 40%,transparent 70%);border-bottom:1px solid rgba(255,255,255,.05)}
      .qx27-logo{width:82px;height:82px;margin:0 auto 14px;border-radius:26px;background:linear-gradient(135deg,#00ffaa,#00d4ff,#0077ff);display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:900;color:#0a1420;box-shadow:0 12px 40px rgba(0,255,170,.5);animation:qxglow 3s ease-in-out infinite}
      .qx27-title{font-size:22px;font-weight:900;background:linear-gradient(90deg,#00ffaa,#00d4ff,#0077ff);background-size:200% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:qxshimmer 3s linear infinite;margin:0}
      .qx27-subtitle{display:inline-block;margin-top:8px;padding:4px 14px;border-radius:99px;background:rgba(0,255,170,.1);border:1px solid rgba(0,255,170,.25);color:#00ffaa;font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase}
      .qx27-body{padding:20px 20px 100px}
      .qx27-card{margin-bottom:14px;padding:16px;border-radius:20px;background:linear-gradient(135deg,rgba(255,255,255,.04),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.06)}
      .qx27-card-title{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:800;color:#00ffaa;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:14px}
      .qx27-card-title::before{content:'';width:3px;height:14px;background:linear-gradient(180deg,#00ffaa,#0077ff);border-radius:2px}
      .qx27-quick-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
      .qx27-quick-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:14px 8px;border-radius:16px;border:1.5px solid;cursor:pointer;font-family:inherit;font-size:10px;font-weight:800;transition:.25s;text-align:center}
      .qx27-quick-btn .qx-qb-icon{font-size:22px;line-height:1}
      .qx27-quick-btn.green{border-color:rgba(0,255,170,.35);background:rgba(0,255,170,.1);color:#00ffaa}
      .qx27-quick-btn.purple{border-color:rgba(168,85,247,.35);background:rgba(168,85,247,.1);color:#c084fc}
      .qx27-quick-btn.cyan{border-color:rgba(0,212,255,.35);background:rgba(0,212,255,.1);color:#00d4ff}
      .qx27-contacts{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .qx27-cbtn{display:flex;align-items:center;justify-content:center;gap:6px;padding:12px 8px;border-radius:14px;text-decoration:none;font-size:12px;font-weight:800;color:#fff}
      .qx27-cbtn.wa{background:linear-gradient(135deg,#25D366,#128C7E)}
      .qx27-cbtn.tg{background:linear-gradient(135deg,#229ED9,#0077b5)}
      .qx27-cbtn.wach{background:linear-gradient(135deg,#128C7E,#075E54)}
      .qx27-cbtn.tgch{background:linear-gradient(135deg,#0088cc,#005f8f)}
      .qx27-warn{margin-top:12px;padding:10px 14px;border-radius:12px;background:rgba(255,200,0,.08);border:1px solid rgba(255,200,0,.25);display:flex;align-items:center;gap:10px;font-size:11px;color:#ffc800;font-weight:700}
      .qx27-field{margin-bottom:14px}
      .qx27-label{display:flex;align-items:center;gap:6px;color:#c9d8ec;font-size:11px;font-weight:700;margin-bottom:6px}
      .qx27-input{width:100%;padding:13px 16px;border-radius:14px;border:1.5px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04);color:#fff;outline:none;font-size:14px;font-family:inherit;box-sizing:border-box}
      .qx27-input:focus{border-color:#00ffaa;background:rgba(0,255,170,.05)}
      .qx27-input option{background:#0a1220;color:#fff}
      .qx27-toggles{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .qx27-tbtn{padding:11px 8px;border-radius:12px;border:1.5px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03);color:#8fa5c4;font-size:12px;font-weight:800;cursor:pointer;font-family:inherit}
      .qx27-tbtn.active{background:linear-gradient(135deg,#00ffaa,#00c853);color:#0a1420;border-color:#00ffaa}
      .qx27-signs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px}
      .qx27-sign{padding:12px;border-radius:14px;border:1.5px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03);color:#8fa5c4;font-size:13px;font-weight:800;cursor:pointer;text-align:center}
      .qx27-sign.profit{border-color:#00ffaa;color:#00ffaa;background:rgba(0,255,170,.12)}
      .qx27-sign.loss{border-color:#ff3e3e;color:#ff6b6b;background:rgba(255,62,62,.12)}
      .qx27-preview{margin:14px 0;padding:16px 18px;border-radius:16px;background:rgba(0,255,170,.06);border:1.5px solid rgba(0,255,170,.2)}
      .qx27-preview-label{font-size:10px;color:#00ffaa;font-weight:800;letter-spacing:1.5px;text-transform:uppercase}
      .qx27-preview-amount{font-size:26px;font-weight:900;margin-top:8px}
      .qx27-info{padding:10px 14px;border-radius:12px;background:rgba(0,212,255,.08);border:1px solid rgba(0,212,255,.2);font-size:11px;color:#00d4ff;font-weight:700;line-height:1.5;margin-top:10px}
      .qx27-info b{color:#00ffaa}
      .qx27-action{width:100%;padding:14px;border-radius:16px;border:none;background:linear-gradient(135deg,#0077ff,#00d4ff);color:#fff;font-size:14px;font-weight:800;cursor:pointer;font-family:inherit;margin-bottom:10px}
      .qx27-action.purple{background:linear-gradient(135deg,#a855f7,#7c3aed)}
      .qx27-footer{position:sticky;bottom:0;padding:16px 20px 20px;background:linear-gradient(180deg,transparent 0%,#0a1220 30%,#0a1220 100%);border-top:1px solid rgba(255,255,255,.05);border-radius:0 0 32px 32px;display:grid;grid-template-columns:1fr 1fr;gap:10px;z-index:10}
      .qx27-fbtn{padding:15px;border-radius:16px;border:none;font-size:14px;font-weight:900;cursor:pointer;font-family:inherit}
      .qx27-fbtn.save{background:linear-gradient(135deg,#00ffaa,#00c853);color:#0a1420}
      .qx27-fbtn.cancel{background:rgba(255,255,255,.05);color:#c9d8ec;border:1.5px solid rgba(255,255,255,.1)}
      .qx27-dev{padding:12px 20px 18px;text-align:center;border-top:1px solid rgba(255,255,255,.04);background:rgba(0,0,0,.2)}
      .qx27-dev-label{font-size:9px;color:#5a6b85;letter-spacing:2px;text-transform:uppercase;font-weight:700}
      .qx27-dev-name{font-size:14px;font-weight:900;background:linear-gradient(90deg,#00ffaa,#00d4ff);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;margin-top:4px}
    </style>
    <div class="qx27-popup">
      <div class="qx27-notice ${isWaActive ? 'active' : ''}">
        <div class="qx27-notice-icon">${isWaActive ? '✅' : '⚠️'}</div>
        <div class="qx27-notice-text">
          <strong>${isWaActive ? 'WhatsApp is Active Online' : 'WhatsApp is NOT Active Online'}</strong>
          <span>${isWaActive ? 'Contact us on WhatsApp for instant support' : 'Join WhatsApp Channel & contact on Telegram for support'}</span>
        </div>
        <div class="qx27-notice-pulse"></div>
      </div>
      <div class="qx27-hero">
        <div class="qx27-logo">Q</div>
        <h1 class="qx27-title">QuotexCoder</h1>
        <div class="qx27-subtitle">✨ Premium Edition</div>
      </div>
      <div class="qx27-body">
        <div class="qx27-card">
          <div class="qx27-card-title">⚡ Quick Actions</div>
          <div class="qx27-quick-grid">
            <button type="button" id="qx-qa-demo" class="qx27-quick-btn green"><span class="qx-qb-icon">💰</span><span class="qx-qb-label">DEMO<br>BALANCE</span></button>
            <button type="button" id="qx-qa-position" class="qx27-quick-btn purple"><span class="qx-qb-icon">📍</span><span class="qx-qb-label">POSITION<br>SETTINGS</span></button>
            <button type="button" id="qx-qa-greenline" class="qx27-quick-btn cyan"><span class="qx-qb-icon">🟢</span><span class="qx-qb-label">GREEN<br>LINE</span></button>
          </div>
        </div>
        <div class="qx27-card">
          <div class="qx27-card-title">📞 Contact & Support</div>
          <div class="qx27-contacts">
            <a class="qx27-cbtn wa" href="${WA}" target="_blank">💬 WhatsApp</a>
            <a class="qx27-cbtn tg" href="${TG}" target="_blank">✈️ Telegram</a>
            <a class="qx27-cbtn wach" href="${WA_CHANNEL}" target="_blank">📢 WA Ch</a>
            <a class="qx27-cbtn tgch" href="${TG_CHANNEL}" target="_blank">📣 TG Ch</a>
          </div>
          <div class="qx27-warn"><span style="font-size:16px;">⚠️</span><span>Only buy from <b style="color:#00ffaa;">@QuotexCoder1</b> — Beware of fakes!</span></div>
        </div>
        <div class="qx27-card">
          <div class="qx27-card-title">👤 Profile</div>
          <div class="qx27-field"><label class="qx27-label">👤 Display Name</label><input id="qx-name" class="qx27-input" placeholder="Enter your name" value="${savedName}"></div>
          <div class="qx27-field"><label class="qx27-label">🚩 Country Flag</label><select id="qx-flag" class="qx27-input">${FLAG_LIST.map(([v,l]) => `<option value="${v}" ${v === savedFlag ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
          <div class="qx27-field"><label class="qx27-label">🖼️ Avatar URL</label><input id="qx-avatar" class="qx27-input" placeholder="https://..." value="${savedAvatar}"></div>
        </div>
        <div class="qx27-card">
          <div class="qx27-card-title">💰 Profit Calculation</div>
          <div class="qx27-toggles">
            <button id="qx-mode-auto" type="button" class="qx27-tbtn ${savedAmountMode === 'auto' ? 'active' : ''}">🟢 Auto</button>
            <button id="qx-mode-manual" type="button" class="qx27-tbtn ${savedAmountMode !== 'auto' ? 'active' : ''}">✏️ Manual</button>
          </div>
          <div id="qx-manual-amount-field" style="${savedAmountMode === 'auto' ? 'display:none;' : ''};margin-top:14px;">
            <label class="qx27-label">💰 Profit Amount ($)</label>
            <input id="qx-balance" class="qx27-input" type="number" placeholder="e.g. 500" value="${savedBalance}">
          </div>
          <div id="qx-auto-amount-info" style="${savedAmountMode !== 'auto' ? 'display:none;' : ''};margin-top:14px;">
            <label class="qx27-label">📌 Initial Balance (base)</label>
            <input id="qx-initial-balance" class="qx27-input" type="number" placeholder="e.g. 100" value="${savedInitialBalance}">
            <div class="qx27-info">🏆 <b>Auto Mode:</b> Profit = Live Balance − Initial Balance</div>
          </div>
          <div style="margin-top:14px;">
            <label class="qx27-label">📈 Sign</label>
            <div class="qx27-signs">
              <div id="qx-sign-profit" class="qx27-sign ${!savedLoss ? 'profit' : ''}">💰 Profit</div>
              <div id="qx-sign-loss" class="qx27-sign ${savedLoss ? 'loss' : ''}">📉 Loss</div>
            </div>
          </div>
          <div class="qx27-preview">
            <div class="qx27-preview-label">Live Preview</div>
            <div class="qx27-preview-amount" id="qx-preview" style="color:${savedLoss ? '#ff6b6b' : '#00ffaa'}">$0.00</div>
          </div>
        </div>
        <div class="qx27-card">
          <div class="qx27-card-title">⚡ More Actions</div>
          <button id="qx-app-mode" class="qx27-action" type="button">📱 APP MODE — Fullscreen</button>
          <button id="qx-leaderboard-settings" class="qx27-action purple" type="button" style="margin-bottom:0;">⚙️ Leaderboard Profile Settings</button>
        </div>
      </div>
      <div class="qx27-footer">
        <button id="qx-cancel" class="qx27-fbtn cancel" type="button">✕ Cancel</button>
        <button id="qx-save" class="qx27-fbtn save" type="button">💾 Save & Apply</button>
      </div>
      <div class="qx27-dev"><div class="qx27-dev-label">Developed By</div><div class="qx27-dev-name">@QuotexCoder1</div></div>
    </div>`;
    document.body.appendChild(popupWrap);

    setTimeout(() => {
      const qaDemo = popupWrap.querySelector('#qx-qa-demo');
      if (qaDemo) qaDemo.addEventListener('click', () => createDemoBalancePopup());
      const qaPosition = popupWrap.querySelector('#qx-qa-position');
      if (qaPosition) qaPosition.addEventListener('click', () => createPositionSettingsPopup());
      const qaGreenLine = popupWrap.querySelector('#qx-qa-greenline');
      if (qaGreenLine) qaGreenLine.addEventListener('click', () => createGreenLineSettingsPopup());
    }, 50);

    let selectedLoss = savedLoss;
    let selectedAmountMode = savedAmountMode;
    const preview = popupWrap.querySelector('#qx-preview');
    const balInput = popupWrap.querySelector('#qx-balance');
    const initialBalInput = popupWrap.querySelector('#qx-initial-balance');

    function updatePreview() {
      if (selectedAmountMode === 'auto') {
        const liveBal = PAGE.__qxBalance || 0;
        const initialBal = parseFloat(initialBalInput?.value) || 0;
        if (initialBal <= 0) { preview.textContent = '$' + liveBal.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}) + ' (set initial)'; preview.style.color = '#00d4ff'; return; }
        const diff = liveBal - initialBal;
        if (diff > 0) { preview.textContent = '$' + Math.abs(diff).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}) + ' (Profit)'; preview.style.color = '#00ffaa'; selectedLoss = false; popupWrap.querySelector('#qx-sign-profit').className = 'qx27-sign profit'; popupWrap.querySelector('#qx-sign-loss').className = 'qx27-sign'; }
        else if (diff < 0) { preview.textContent = Math.abs(diff).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}) + ' $ (Loss)'; preview.style.color = '#ff6b6b'; selectedLoss = true; popupWrap.querySelector('#qx-sign-loss').className = 'qx27-sign loss'; popupWrap.querySelector('#qx-sign-profit').className = 'qx27-sign'; }
        else { preview.textContent = '$0.00'; preview.style.color = '#9fb4d6'; }
        return;
      }
      const amt = Number(balInput.value) || 0;
      const txt = selectedLoss ? amt.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}) + ' $' : '$' + amt.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
      preview.textContent = txt; preview.style.color = selectedLoss ? '#ff6b6b' : '#00ffaa';
    }
    updatePreview();
    balInput.addEventListener('input', updatePreview);
    initialBalInput?.addEventListener('input', updatePreview);

    popupWrap.querySelector('#qx-sign-profit').addEventListener('click', () => { selectedLoss = false; popupWrap.querySelector('#qx-sign-profit').className = 'qx27-sign profit'; popupWrap.querySelector('#qx-sign-loss').className = 'qx27-sign'; updatePreview(); });
    popupWrap.querySelector('#qx-sign-loss').addEventListener('click', () => { selectedLoss = true; popupWrap.querySelector('#qx-sign-loss').className = 'qx27-sign loss'; popupWrap.querySelector('#qx-sign-profit').className = 'qx27-sign'; updatePreview(); });

    const modeAutoBtn = popupWrap.querySelector('#qx-mode-auto');
    const modeManualBtn = popupWrap.querySelector('#qx-mode-manual');
    const manualAmountField = popupWrap.querySelector('#qx-manual-amount-field');
    const autoAmountInfo = popupWrap.querySelector('#qx-auto-amount-info');
    modeAutoBtn.addEventListener('click', () => { selectedAmountMode = 'auto'; modeAutoBtn.classList.add('active'); modeManualBtn.classList.remove('active'); manualAmountField.style.display = 'none'; autoAmountInfo.style.display = ''; updatePreview(); });
    modeManualBtn.addEventListener('click', () => { selectedAmountMode = 'manual'; modeManualBtn.classList.add('active'); modeAutoBtn.classList.remove('active'); manualAmountField.style.display = ''; autoAmountInfo.style.display = 'none'; updatePreview(); });

    const lbSettingsBtn = popupWrap.querySelector('#qx-leaderboard-settings');
    if (lbSettingsBtn) lbSettingsBtn.addEventListener('click', () => createLeaderboardSettingsPopup());

    const appModeBtn = popupWrap.querySelector('#qx-app-mode');
    function updateAppModeBtn() {
      if (!appModeBtn) return;
      if (qxIsFullscreen()) appModeBtn.innerHTML = '✕ EXIT APP MODE';
      else appModeBtn.innerHTML = '📱 APP MODE — Fullscreen';
    }
    appModeBtn.addEventListener('click', () => { if (qxIsFullscreen()) qxExitFullscreen(); else qxEnterFullscreen(); setTimeout(updateAppModeBtn, 100); });
    document.addEventListener('fullscreenchange', updateAppModeBtn);
    function closePopup(keepFullscreen) { popupWrap.remove(); document.removeEventListener('fullscreenchange', updateAppModeBtn); if (!keepFullscreen) qxExitFullscreen(); }
    popupWrap.querySelector('#qx-cancel').addEventListener('click', closePopup);
    popupWrap.addEventListener('click', (e) => { if (e.target === popupWrap) closePopup(); });

    popupWrap.querySelector('#qx-save').addEventListener('click', () => {
      const name = popupWrap.querySelector('#qx-name').value.trim();
      const flagCode = popupWrap.querySelector('#qx-flag').value;
      const balanceRaw = popupWrap.querySelector('#qx-balance').value.trim().replace(/[^\d.]/g,'');
      const avatar = popupWrap.querySelector('#qx-avatar').value.trim();
      const initialBalanceRaw = popupWrap.querySelector('#qx-initial-balance')?.value.trim().replace(/[^\d.]/g,'') || '';
      if (!name) { showToast('Name required!', false); return; }
      if (!flagCode) { showToast('Select flag!', false); return; }
      if (selectedAmountMode === 'auto' && !initialBalanceRaw) { showToast('Initial balance required!', false); return; }
      if (selectedAmountMode === 'manual' && !balanceRaw) { showToast('Amount required!', false); return; }

      cardData.name = name; cardData.flag = 'flag-' + flagCode;
      cardData.balance = balanceRaw ? (selectedLoss ? '-' + balanceRaw : balanceRaw) : '';
      cardData.loss = selectedLoss; cardData.amountMode = selectedAmountMode;
      cardData.initialBalance = initialBalanceRaw ? parseFloat(initialBalanceRaw) : 0;
      cardData.avatar = avatar;

      try {
        localStorage.setItem("mohid_leaderboard_name", CONFIG.lname);
        localStorage.setItem("qx_suite_flag", CONFIG.flagCode);
        localStorage.setItem("qx_suite_base", String(CONFIG.baseBalance));
        localStorage.setItem("qx_suite_balance", JSON.stringify({ demo: CONFIG.customDemoBalance, display: CONFIG.customDemoDisplay }));
      } catch (e) {}
      saveCard(); lastSig = ''; runAll();
      if (globalPopup && globalPopup.style.display === 'block') setTimeout(() => updateMyPopup(), 200);
      closePopup(true);
      showToast('Saved & Applied ✅', true);
    });
  }

  // ============================================================
  // 12. LEADERBOARD SETTINGS POPUP
  // ============================================================
  function buildPreviewPopupHTML(previewData) {
    const flag = previewData.flag || 'flag-pk', name = previewData.name || 'You', avatar = previewData.avatar || '';
    const countryMap = {'flag-pk':'Pakistan','flag-in':'India','flag-bd':'Bangladesh','flag-ae':'UAE','flag-sa':'Saudi Arabia','flag-us':'USA','flag-gb':'UK'};
    const countryName = countryMap[flag] || 'Pakistan';
    const myBalRaw = getMyCardBalance(); const myBal = Math.abs(myBalRaw); const isLoss = myBalRaw < 0;
    const autoTradesCount = Math.max(5, Math.min(999, Math.floor(myBal / 100) + 5));
    const autoProfitableTrades = isLoss ? Math.max(1, Math.floor(autoTradesCount * 0.4)) : Math.max(3, autoTradesCount - Math.floor(Math.random() * 3));
    const autoTotalProfit = isLoss ? -myBal : myBal;
    const autoAvgProfit = autoTotalProfit / Math.max(1, autoProfitableTrades);
    const autoMinTrade = Math.max(1, Math.abs(autoAvgProfit) * 0.4);
    const autoMaxTrade = Math.max(autoMinTrade, Math.abs(autoAvgProfit) * 3.0);
    const hasCustom = (v) => v !== '' && v !== undefined && v !== null && !isNaN(parseFloat(v));
    const tradesCount = hasCustom(previewData.tradesCount) ? parseFloat(previewData.tradesCount) : autoTradesCount;
    const profitableTrades = hasCustom(previewData.profitableTrades) ? parseFloat(previewData.profitableTrades) : autoProfitableTrades;
    const totalProfitNum = hasCustom(previewData.tradesProfit) ? parseFloat(previewData.tradesProfit) : autoTotalProfit;
    const avgProfitNum = hasCustom(previewData.averageProfit) ? parseFloat(previewData.averageProfit) : (totalProfitNum / Math.max(1, profitableTrades));
    const minTradeNum = hasCustom(previewData.minTrade) ? parseFloat(previewData.minTrade) : autoMinTrade;
    const maxTradeNum = hasCustom(previewData.maxTrade) ? parseFloat(previewData.maxTrade) : autoMaxTrade;
    const fmt$ = (n) => { if (!isFinite(n)) return '$0.00'; const abs = Math.abs(n); const str = '$' + abs.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}); return n < 0 ? '-' + str : str; };
    const avatarHTML = avatar ? `<img src="${avatar}" alt="avatar" style="width:42px;height:42px;border-radius:50%;object-fit:cover;">` : `<div style="width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#0faf59,#0077ff);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px;color:#fff;">${(name[0]||'?').toUpperCase()}</div>`;
    let statsHTML = '';
    if (previewData.tradesOn) statsHTML += `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;"><div style="padding:8px;border-radius:8px;background:rgba(255,255,255,.04);text-align:center;"><div style="font-size:15px;font-weight:900;color:#fff;">${tradesCount}</div><div style="font-size:9px;color:#8fa5c4;font-weight:700;margin-top:2px;">TRADES</div></div><div style="padding:8px;border-radius:8px;background:rgba(255,255,255,.04);text-align:center;"><div style="font-size:15px;font-weight:900;color:#fff;">${profitableTrades}</div><div style="font-size:9px;color:#8fa5c4;font-weight:700;margin-top:2px;">PROFITABLE</div></div></div>`;
    if (previewData.profitOn) statsHTML += `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;"><div style="padding:8px;border-radius:8px;background:rgba(255,255,255,.04);text-align:center;"><div style="font-size:13px;font-weight:900;color:${totalProfitNum<0?'#ff3e3e':'#0faf59'};">${fmt$(totalProfitNum)}</div><div style="font-size:9px;color:#8fa5c4;font-weight:700;">PROFIT</div></div><div style="padding:8px;border-radius:8px;background:rgba(255,255,255,.04);text-align:center;"><div style="font-size:13px;font-weight:900;color:${avgProfitNum<0?'#ff3e3e':'#0faf59'};">${fmt$(avgProfitNum)}</div><div style="font-size:9px;color:#8fa5c4;font-weight:700;">AVERAGE</div></div><div style="padding:8px;border-radius:8px;background:rgba(255,255,255,.04);text-align:center;"><div style="font-size:13px;font-weight:900;color:#fff;">${fmt$(minTradeNum)}</div><div style="font-size:9px;color:#8fa5c4;font-weight:700;">MIN</div></div><div style="padding:8px;border-radius:8px;background:rgba(255,255,255,.04);text-align:center;"><div style="font-size:13px;font-weight:900;color:#fff;">${fmt$(maxTradeNum)}</div><div style="font-size:9px;color:#8fa5c4;font-weight:700;">MAX</div></div></div>`;
    return `<div style="padding:12px;border-radius:12px;background:rgba(15,175,89,.06);border:1px solid rgba(15,175,89,.15);"><div style="display:flex;align-items:center;gap:10px;">${avatarHTML}<div style="flex:1;min-width:0;"><div style="font-size:10px;color:#8fa5c4;font-weight:700;">${countryName}</div><div style="font-size:13px;font-weight:900;color:#fff;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${name}</div></div></div>${statsHTML}</div>`;
  }

  function createLeaderboardSettingsPopup() {
    if (document.querySelector('.qx-lb-settings-wrap')) return;
    const savedName = cardData.name || '', savedFlag = (cardData.flag || 'flag-pk').replace('flag-', ''), savedAvatar = cardData.avatar || '', savedPos = cardData.positionOverride || '';
    const settings = { leaderboardPopupEnabled: cardData.leaderboardPopupEnabled !== false, analyticsEnabled: cardData.analyticsEnabled !== false, profitStatsEnabled: cardData.profitStatsEnabled !== false, tradesStatsEnabled: cardData.tradesStatsEnabled !== false };
    const custom = { tradesCount: cardData.customTradesCount || '', profitableTrades: cardData.customProfitableTrades || '', tradesProfit: cardData.customTradesProfit || '', averageProfit: cardData.customAverageProfit || '', minTrade: cardData.customMinTrade || '', maxTrade: cardData.customMaxTrade || '' };
    const wrap = document.createElement('div');
    wrap.className = 'qx-lb-settings-wrap';
    wrap.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(2,4,10,.88);backdrop-filter:blur(20px);z-index:9999999999;padding:0;box-sizing:border-box;overflow:hidden;';
    const FLAG_LIST = [['','Select Country'],['pk','🇵🇰 Pakistan'],['in','🇮🇳 India'],['bd','🇧🇩 Bangladesh'],['ae','🇦🇪 UAE'],['sa','🇸🇦 Saudi Arabia'],['us','🇺🇸 USA'],['gb','🇬🇧 UK']];
    wrap.innerHTML = `<style>
      @keyframes qxlbSlide{from{opacity:0;transform:translateY(60px) scale(.92)}to{opacity:1;transform:translateY(0) scale(1)}}
      .qxlb-popup{width:min(500px,100%);max-height:94vh;overflow-y:auto;border-radius:32px;background:linear-gradient(165deg,#10061e 0%,#1a0d35 35%,#0f0a1e 100%);border:1px solid rgba(168,85,247,.35);animation:qxlbSlide .5s cubic-bezier(.34,1.56,.64,1);font-family:'Inter','Segoe UI',Roboto,Arial,sans-serif;color:#fff}
      .qxlb-hero{padding:24px;text-align:center;border-radius:32px 32px 0 0;background:rgba(168,85,247,.15);border-bottom:1px solid rgba(255,255,255,.06)}
      .qxlb-logo{width:68px;height:68px;margin:0 auto 12px;border-radius:22px;background:linear-gradient(135deg,#c084fc,#7c3aed);display:flex;align-items:center;justify-content:center;font-size:32px}
      .qxlb-title{font-size:20px;font-weight:900;margin:0;color:#e9d5ff}
      .qxlb-body{padding:20px 20px 100px}
      .qxlb-card{margin-bottom:14px;padding:16px;border-radius:20px;background:rgba(168,85,247,.06);border:1px solid rgba(168,85,247,.15)}
      .qxlb-card-title{font-size:11px;font-weight:800;color:#c084fc;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:14px}
      .qxlb-toggle-row{display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid rgba(168,85,247,.08)}
      .qxlb-toggle-row:last-child{border-bottom:none}
      .qxlb-toggle-label{font-size:13px;color:#e9d5ff;font-weight:700}
      .qxlb-toggle{position:relative;width:48px;height:26px;background:rgba(168,85,247,.15);border-radius:99px;cursor:pointer;flex-shrink:0;border:1px solid rgba(168,85,247,.25)}
      .qxlb-toggle.active{background:linear-gradient(135deg,#c084fc,#7c3aed);border-color:#c084fc}
      .qxlb-toggle::after{content:'';position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:.3s}
      .qxlb-toggle.active::after{left:25px}
      .qxlb-field{margin-bottom:12px}
      .qxlb-label{display:block;color:#e9d5ff;font-size:11px;font-weight:700;margin-bottom:6px}
      .qxlb-input{width:100%;padding:12px 14px;border-radius:12px;border:1.5px solid rgba(168,85,247,.2);background:rgba(168,85,247,.05);color:#fff;outline:none;font-size:14px;font-family:inherit;box-sizing:border-box}
      .qxlb-input:focus{border-color:#c084fc}
      .qxlb-input option{background:#1a0d35;color:#fff}
      .qxlb-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .qxlb-info{padding:11px 14px;border-radius:12px;background:rgba(192,132,252,.1);border:1px solid rgba(192,132,252,.25);font-size:11px;color:#e9d5ff;line-height:1.6;margin-top:12px}
      .qxlb-action-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
      .qxlb-action{padding:12px;border-radius:12px;border:none;font-size:12px;font-weight:800;cursor:pointer;font-family:inherit}
      .qxlb-action.random{background:linear-gradient(135deg,#f59e0b,#f97316);color:#fff}
      .qxlb-action.reset{background:rgba(255,62,62,.1);color:#ff6b6b;border:1.5px solid rgba(255,62,62,.3)}
      .qxlb-footer{position:sticky;bottom:0;padding:16px 20px;background:#0f0a1e;border-top:1px solid rgba(168,85,247,.12);display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .qxlb-fbtn{padding:15px;border-radius:16px;border:none;font-size:14px;font-weight:900;cursor:pointer;font-family:inherit}
      .qxlb-fbtn.save{background:linear-gradient(135deg,#c084fc,#7c3aed);color:#fff}
      .qxlb-fbtn.cancel{background:rgba(255,255,255,.05);color:#c9b8e0;border:1.5px solid rgba(168,85,247,.2)}
    </style>
    <div class="qxlb-popup">
      <div class="qxlb-hero"><div class="qxlb-logo">⚙️</div><h1 class="qxlb-title">Leaderboard Settings</h1></div>
      <div class="qxlb-body">
        <div class="qxlb-card">
          <div class="qxlb-card-title">📊 Popup Controls</div>
          <div class="qxlb-toggle-row"><div class="qxlb-toggle-label">Popup Enabled</div><div class="qxlb-toggle ${settings.leaderboardPopupEnabled ? 'active' : ''}" data-key="leaderboardPopupEnabled"></div></div>
          <div class="qxlb-toggle-row"><div class="qxlb-toggle-label">Analytics Master</div><div class="qxlb-toggle ${settings.analyticsEnabled ? 'active' : ''}" data-key="analyticsEnabled"></div></div>
          <div class="qxlb-toggle-row"><div class="qxlb-toggle-label">Profit Stats</div><div class="qxlb-toggle ${settings.profitStatsEnabled ? 'active' : ''}" data-key="profitStatsEnabled"></div></div>
          <div class="qxlb-toggle-row"><div class="qxlb-toggle-label">Trades Stats</div><div class="qxlb-toggle ${settings.tradesStatsEnabled ? 'active' : ''}" data-key="tradesStatsEnabled"></div></div>
        </div>
        <div class="qxlb-card">
          <div class="qxlb-card-title">👤 Profile Info</div>
          <div class="qxlb-field"><label class="qxlb-label">👤 Name</label><input id="qx-lb-name" class="qxlb-input" placeholder="Your display name" value="${savedName}"></div>
          <div class="qxlb-field"><label class="qxlb-label">🚩 Country Flag</label><select id="qx-lb-flag" class="qxlb-input">${FLAG_LIST.map(([v,l]) => `<option value="${v}" ${v === savedFlag ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
          <div class="qxlb-field"><label class="qxlb-label">🖼️ Avatar URL</label><input id="qx-lb-avatar" class="qxlb-input" placeholder="https://..." value="${savedAvatar}"></div>
          <div class="qxlb-field"><label class="qxlb-label">📍 Position Override</label><input id="qx-lb-position" class="qxlb-input" placeholder="Auto or 7 or 100+" value="${savedPos}"></div>
        </div>
        <div class="qxlb-card">
          <div class="qxlb-card-title">📈 Analytics Stats</div>
          <div class="qxlb-grid">
            <div><label class="qxlb-label">Trades Count</label><input id="qx-lb-trades" class="qxlb-input" type="number" placeholder="Auto" value="${custom.tradesCount}"></div>
            <div><label class="qxlb-label">Profitable Trades</label><input id="qx-lb-profitable" class="qxlb-input" type="number" placeholder="Auto" value="${custom.profitableTrades}"></div>
          </div>
          <div class="qxlb-grid" style="margin-top:12px;">
            <div><label class="qxlb-label">Trades Profit</label><input id="qx-lb-profit" class="qxlb-input" type="number" step="0.01" placeholder="Auto" value="${custom.tradesProfit}"></div>
            <div><label class="qxlb-label">Average Profit</label><input id="qx-lb-avg" class="qxlb-input" type="number" step="0.01" placeholder="Auto" value="${custom.averageProfit}"></div>
          </div>
          <div class="qxlb-grid" style="margin-top:12px;">
            <div><label class="qxlb-label">Min Trade</label><input id="qx-lb-min" class="qxlb-input" type="number" step="0.01" placeholder="Auto" value="${custom.minTrade}"></div>
            <div><label class="qxlb-label">Max Trade</label><input id="qx-lb-max" class="qxlb-input" type="number" step="0.01" placeholder="Auto" value="${custom.maxTrade}"></div>
          </div>
          <div class="qxlb-info">💡 <b>Average</b> = Profit ÷ Profitable Trades. Khaali chhod dein toh auto-calculate hoga.</div>
          <div class="qxlb-action-row">
            <button id="qx-lb-random" class="qxlb-action random" type="button">🎲 Random Fill</button>
            <button id="qx-lb-reset" class="qxlb-action reset" type="button">🔄 Reset to Auto</button>
          </div>
        </div>
        <div class="qxlb-card">
          <div class="qxlb-card-title">👁️ Live Preview</div>
          <div id="qx-lb-preview-container"></div>
        </div>
      </div>
      <div class="qxlb-footer">
        <button id="qx-lb-cancel" class="qxlb-fbtn cancel" type="button">✕ Cancel</button>
        <button id="qx-lb-save" class="qxlb-fbtn save" type="button">💾 Save & Update</button>
      </div>
    </div>`;
    document.body.appendChild(wrap);

    const localSettings = Object.assign({}, settings);
    wrap.querySelectorAll('.qxlb-toggle').forEach(toggle => {
      toggle.addEventListener('click', () => { const key = toggle.getAttribute('data-key'); localSettings[key] = !localSettings[key]; toggle.classList.toggle('active', localSettings[key]); updatePreview(); });
    });

    const nameInput = wrap.querySelector('#qx-lb-name'), flagSelect = wrap.querySelector('#qx-lb-flag'), avatarInput = wrap.querySelector('#qx-lb-avatar'), posInput = wrap.querySelector('#qx-lb-position');
    const tradesInput = wrap.querySelector('#qx-lb-trades'), profitableInput = wrap.querySelector('#qx-lb-profitable'), profitInput = wrap.querySelector('#qx-lb-profit'), avgInput = wrap.querySelector('#qx-lb-avg'), minInput = wrap.querySelector('#qx-lb-min'), maxInput = wrap.querySelector('#qx-lb-max');
    const previewContainer = wrap.querySelector('#qx-lb-preview-container');

    function updatePreview() {
      previewContainer.innerHTML = buildPreviewPopupHTML({
        flag: 'flag-' + flagSelect.value, name: nameInput.value || 'You', avatar: avatarInput.value,
        tradesOn: localSettings.tradesStatsEnabled && localSettings.analyticsEnabled,
        profitOn: localSettings.profitStatsEnabled && localSettings.analyticsEnabled,
        tradesCount: tradesInput.value, profitableTrades: profitableInput.value, tradesProfit: profitInput.value,
        averageProfit: avgInput.value, minTrade: minInput.value, maxTrade: maxInput.value
      });
    }
    [nameInput, flagSelect, avatarInput, tradesInput, profitableInput, profitInput, avgInput, minInput, maxInput].forEach(el => { el.addEventListener('input', updatePreview); el.addEventListener('change', updatePreview); });

    wrap.querySelector('#qx-lb-random').addEventListener('click', () => {
      const profit = getMyCardBalance() || 500;
      const absProfit = Math.abs(profit);
      const tradesCount = Math.max(5, Math.floor(Math.random() * 50) + 10);
      const profitableTrades = Math.max(1, Math.floor(tradesCount * (0.5 + Math.random() * 0.4)));
      const tradesProfit = profit || absProfit;
      const avgProfit = tradesProfit / Math.max(1, profitableTrades);
      tradesInput.value = tradesCount; profitableInput.value = profitableTrades;
      profitInput.value = tradesProfit.toFixed(2); avgInput.value = avgProfit.toFixed(2);
      minInput.value = Math.max(1, Math.abs(avgProfit) * 0.4).toFixed(2);
      maxInput.value = Math.max(1, Math.abs(avgProfit) * 3).toFixed(2);
      updatePreview();
    });
    wrap.querySelector('#qx-lb-reset').addEventListener('click', () => { [tradesInput, profitableInput, profitInput, avgInput, minInput, maxInput].forEach(i => i.value = ''); updatePreview(); });
    updatePreview();

    wrap.querySelector('#qx-lb-save').addEventListener('click', () => {
      cardData.name = nameInput.value.trim() || cardData.name;
      cardData.flag = 'flag-' + flagSelect.value;
      cardData.avatar = avatarInput.value.trim();
      cardData.positionOverride = posInput.value.trim();
      cardData.leaderboardPopupEnabled = localSettings.leaderboardPopupEnabled;
      cardData.analyticsEnabled = localSettings.analyticsEnabled;
      cardData.profitStatsEnabled = localSettings.profitStatsEnabled;
      cardData.tradesStatsEnabled = localSettings.tradesStatsEnabled;
      cardData.customTradesCount = tradesInput.value.trim();
      cardData.customProfitableTrades = profitableInput.value.trim();
      cardData.customTradesProfit = profitInput.value.trim();
      cardData.customAverageProfit = avgInput.value.trim();
      cardData.customMinTrade = minInput.value.trim();
      cardData.customMaxTrade = maxInput.value.trim();
      try { localStorage.setItem("mohid_leaderboard_name", CONFIG.lname); localStorage.setItem("qx_suite_flag", CONFIG.flagCode); } catch (e) {}
      saveCard(); lastSig = ''; runAll();
      wrap.remove(); showToast('✅ Leaderboard settings saved!', true);
    });
    wrap.querySelector('#qx-lb-cancel').addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
  }

  // ============================================================
  // 13. DEPOSIT BUTTON TRIGGER (STRICT — exact button only)
  // ============================================================
  var DEPOSIT_SEL = "button.Krv09.XSERQ.KQyU0.OpRHV";

  function isDepositButton(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.localName !== "button") return false;
    if (!el.classList.contains("Krv09")) return false;
    if (!el.classList.contains("XSERQ")) return false;
    if (!el.classList.contains("KQyU0")) return false;
    if (!el.classList.contains("OpRHV")) return false;
    var span = el.querySelector(".Vvvpi");
    if (!span) return false;
    return /^\s*Deposit\s*$/i.test(span.textContent || "");
  }

  function qxFindDepositBtn(path) {
    for (var i = 0; i < path.length; i++) {
      var el = path[i];
      if (!el || el.nodeType !== 1) continue;
      if (el.matches && el.matches(DEPOSIT_SEL)) {
        if (isDepositButton(el)) return el;
      }
    }
    return null;
  }

  function installDepositTrigger() {
    ['__qc_fab__', '__qc_quick_actions__'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.remove();
    });

    function handleClick(e, root) {
      var t = e.target;
      if (t && t.closest && t.closest('.qx-popup-wrap, .qx-demo-popup-wrap, .qx-pos-popup-wrap, .qx-green-popup-wrap, .qx-lb-settings-wrap')) return;

      var path = (typeof e.composedPath === "function") ? e.composedPath() : [];
      if (!path.length) {
        var n = e.target;
        while (n && n !== document && n !== root) { path.push(n); n = n.parentNode; }
      }

      var btn = qxFindDepositBtn(path);
      if (!btn) {
        var direct = e.target && e.target.closest ? e.target.closest(DEPOSIT_SEL) : null;
        if (direct && isDepositButton(direct)) btn = direct;
      }
      if (!btn) return;

      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      createStyledPopup();
    }

    document.addEventListener("click", function (e) { handleClick(e, document); }, true);

    var boundRoots = new WeakSet();
    function bindShadowRoots() {
      var list = [];
      try { list = window.__qxShadowRef() || []; } catch (_) { list = []; }
      list.forEach(function (entry) {
        if (!entry || !entry.root || boundRoots.has(entry.root)) return;
        boundRoots.add(entry.root);
        entry.root.addEventListener("click", function (e) { handleClick(e, entry.root); }, true);
      });
    }
    bindShadowRoots();
    setInterval(bindShadowRoots, 400);
  }

  // ============================================================
  // 14. MAIN LOOP & BOOT
  // ============================================================
  var bridgeTimer = null;
  function bridgeTick() {
    bridgeTimer = null;
    try { draw.sync(); } catch (_) {}
    try { patchLightDemoBalance(); } catch (_) {}
    try { bridgeAnalytics(); } catch (_) {}
    try { bridgeLeaderboard(); } catch (_) {}
    try { bridgeHistory(); } catch (_) {}
  }
  function scheduleBridge() { if (bridgeTimer === null) bridgeTimer = setTimeout(bridgeTick, 150); }
  function runAll() { try { maskUrl(); scheduleBridge(); } catch (_) {} }

  function boot() {
    ['__qc_fab__', '__qc_quick_actions__'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.remove();
    });

    installDepositTrigger();
    runAll();
    setInterval(function () {
      ['__qc_fab__', '__qc_quick_actions__'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.remove();
      });
      patchLightDemoBalance();
      runAll();
    }, 500);

    document.addEventListener("click", function () { setTimeout(runAll, 40); setTimeout(runAll, 250); }, true);
    try { new MutationObserver(scheduleBridge).observe(document.documentElement, { childList: true, subtree: true, characterData: true }); } catch (_) {}
    window.addEventListener("popstate", runAll);
    window.addEventListener("pageshow", runAll);
    document.addEventListener("visibilitychange", function () { if (document.visibilityState !== "hidden") scheduleBridge(); });

    fetchWhatsappStatus();
    checkUID();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

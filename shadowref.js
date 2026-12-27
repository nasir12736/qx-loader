// ==UserScript==
// @name         QuotexCoder FAB Button (iOS)
// @namespace    quotexcoder.fab
// @version      1.0
// @description  Floating ⚙ button for iOS — opens Demo Balance, Position, Green Line, Settings, Fullscreen
// @match        *://*.quotex.io/*
// @match        *://quotex.io/*
// @match        *://*.quotex.com/*
// @match        *://*.market-qx.info/*
// @match        *://*.market-qx.pro/*
// @match        *://*.market-qtx.trade/*
// @match        *://*.market-qx.trade/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

// QX  passive menu reference. Runs in the page before Quotex builds its menus.
// It only remembers the closed menus Quotex creates (qx-* elements) so the verified script can
// update their text in place. It never fires events, never clones or replaces a menu, keeps closed
// menus closed, and holds no license data or protected code.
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

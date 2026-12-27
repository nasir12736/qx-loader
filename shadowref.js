(function () {
  try {
    var proto = Element.prototype;
    var desc = Object.getOwnPropertyDescriptor(proto, "attachShadow");
    var nativeAttach = desc && desc.value;
    var roots = new WeakMap();
    var hosts = [];
    var canRef = typeof WeakRef === "function";

    function prune() {
      hosts = hosts.filter(function (ref) {
        var h = canRef ? ref.deref() : ref;
        return !!h && roots.has(h);
      });
    }

    function record(host, root) {
      if (!host || !root) return;
      if ((host.localName || "").indexOf("qx-") !== 0) return;
      roots.set(host, root);
      prune();
      var exists = hosts.some(function (ref) {
        var h = canRef ? ref.deref() : ref;
        return h === host;
      });
      if (!exists) {
        if (hosts.length >= 300) hosts.shift();
        hosts.push(canRef ? new WeakRef(host) : host);
      }
    }

    function scanExisting() {
      try {
        var all = document.querySelectorAll("*");
        for (var i = 0; i < all.length; i++) {
          var el = all[i];
          if ((el.localName || "").indexOf("qx-") === 0 && el.shadowRoot) {
            record(el, el.shadowRoot);
          }
        }
      } catch (e) {}
    }

    if (typeof window.__qxShadowRef !== "function") {
      if (typeof nativeAttach === "function" && desc && desc.configurable) {
        var wrapped = {
          attachShadow: function (init) {
            var root = nativeAttach.apply(this, arguments);
            try {
              record(this, root);
            } catch (e) {}
            return root;
          }
        }.attachShadow;

        try {
          var nativeText = Function.prototype.toString.call(nativeAttach);
          Object.defineProperty(wrapped, "toString", {
            value: function () { return nativeText; },
            configurable: true
          });
        } catch (e) {}

        Object.defineProperty(proto, "attachShadow", {
          value: wrapped,
          writable: desc.writable,
          enumerable: desc.enumerable,
          configurable: desc.configurable
        });
      }

      Object.defineProperty(window, "__qxShadowRef", {
        configurable: true,
        enumerable: false,
        writable: false,
        value: function (host) {
          if (host) return roots.get(host) || (host.shadowRoot || null);
          scanExisting();
          prune();
          var out = [];
          for (var i = 0; i < hosts.length; i++) {
            var h = canRef ? hosts[i].deref() : hosts[i];
            if (h && h.isConnected) {
              var r = roots.get(h) || h.shadowRoot;
              if (r) out.push({ host: h, root: r });
            }
          }
          return out;
        }
      });
    }

    scanExisting();
  } catch (e) {}
})();

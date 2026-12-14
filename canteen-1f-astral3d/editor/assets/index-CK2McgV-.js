const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-C9BtDCBf.js","./vue-Dj91Y2v6.js","./render-6RuOYgWe.js","./ui-Cxr8F1gX.js","./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js","./astral3d-C-LuXrgB.js","./utils-mpEMeiSP.js","./EsPopTreeSelect-BAj0eJF7.css","./i18n-D5HoJgRe.js","./index-CM3WhB2w.css","./index-NLpXcrNB.js","./EsCubeLoading-B4PtOyrm.js","./EsCubeLoading-Ddo2sScM.css","./index-BWgg2vun.css","./index-DDpocJY1.js","./index-DDHsBvB_.css"])))=>i.map(i=>d[i]);
import { d as It, v as Xe, _ as Le, __tla as __tla_0 } from "./astral3d-C-LuXrgB.js";
import { t as Lt, a as ut, R as Ft, r as ve, N as Bt, w as Ce, S as Ht, Q as Nt, O as jt, o as ct, n as dt, U as $, x as Pe, g as ft, c as K, V as ht, W as Ut, X as Wt, k as pt, Y as zt, Z as mt, _ as gt, $ as pe, P as me, a0 as Vt, a1 as qt, a2 as Gt } from "./vue-Dj91Y2v6.js";
import { u as $t, d as Ye, a as Jt, b as Kt, c as Xt, e as Yt, f as Qt, _ as Zt, g as en, h as tn, i as nn, z as rn, j as on, N as an, k as sn, l as ln, m as un } from "./ui-Cxr8F1gX.js";
import { c as cn } from "./i18n-D5HoJgRe.js";
let qn, Be, pr, gr, vr, hr, nr, fr, wt, mr, _t;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch {
    }
  })()
]).then(async () => {
  (function() {
    const e = document.createElement("link").relList;
    if (e && e.supports && e.supports("modulepreload")) return;
    for (const s of document.querySelectorAll('link[rel="modulepreload"]')) r(s);
    new MutationObserver((s) => {
      for (const h of s) if (h.type === "childList") for (const y of h.addedNodes) y.tagName === "LINK" && y.rel === "modulepreload" && r(y);
    }).observe(document, {
      childList: true,
      subtree: true
    });
    function n(s) {
      const h = {};
      return s.integrity && (h.integrity = s.integrity), s.referrerPolicy && (h.referrerPolicy = s.referrerPolicy), s.crossOrigin === "use-credentials" ? h.credentials = "include" : s.crossOrigin === "anonymous" ? h.credentials = "omit" : h.credentials = "same-origin", h;
    }
    function r(s) {
      if (s.ep) return;
      s.ep = true;
      const h = n(s);
      fetch(s.href, h);
    }
  })();
  const dn = [
    "editScript",
    "sceneTreeChange"
  ];
  It.SignalsRegisterFn([
    ...dn
  ]);
  window.URL = window.URL || window.webkitURL;
  window.BlobBuilder = window.BlobBuilder || window.WebKitBlobBuilder || window.MozBlobBuilder;
  Number.prototype.format = function() {
    return this.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1,");
  };
  (function() {
    t();
    function t() {
      const e = document.documentElement.clientWidth > 1280 ? document.documentElement.clientWidth : 1280;
      document.documentElement.style.fontSize = e * 20 / 1920 + "px";
    }
    window.addEventListener("resize", t, false);
  })();
  document.onselectstart = function(t) {
    window.event && (t = window.event);
    try {
      const e = t.srcElement;
      return e.tagName === "INPUT" && e.type.toLowerCase() === "text" || e.tagName === "TEXTAREA";
    } catch {
      return false;
    }
  };
  document.addEventListener("contextmenu", (t) => {
    t.preventDefault();
  });
  const fn = JSON.stringify, hn = JSON.parse;
  JSON.stringify = function(t, ...e) {
    return fn(t, function(n, r) {
      return e[0] && (r = e[0](n, r)), r === 1 / 0 ? "Infinity" : r === -1 / 0 ? "-Infinity" : r;
    }, e[1]);
  };
  JSON.parse = function(t, e) {
    return hn(t, function(n, r) {
      return r === "Infinity" ? 1 / 0 : r === "-Infinity" ? -1 / 0 : e ? e(n, r) : r;
    });
  };
  function Te(t) {
    return Nt() ? (jt(t), true) : false;
  }
  const ie = typeof window < "u" && typeof document < "u", Qe = typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope, pn = Object.prototype.toString, mn = (t) => pn.call(t) === "[object Object]", le = () => {
  }, gn = vn();
  function vn() {
    var t, e;
    return ie && ((t = window == null ? void 0 : window.navigator) == null ? void 0 : t.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((e = window == null ? void 0 : window.navigator) == null ? void 0 : e.maxTouchPoints) > 2 && /iPad|Macintosh/.test(window == null ? void 0 : window.navigator.userAgent));
  }
  function vt(...t) {
    if (t.length !== 1) return Lt(...t);
    const e = t[0];
    return typeof e == "function" ? ut(Ft(() => ({
      get: e,
      set: le
    }))) : ve(e);
  }
  function bn(t, e) {
    function n(...r) {
      return new Promise((s, h) => {
        Promise.resolve(t(() => e.apply(this, r), {
          fn: e,
          thisArg: this,
          args: r
        })).then(s).catch(h);
      });
    }
    return n;
  }
  const bt = (t) => t();
  function yn(t = bt, e = {}) {
    const { initialState: n = "active" } = e, r = vt(n === "active");
    function s() {
      r.value = false;
    }
    function h() {
      r.value = true;
    }
    const y = (...g) => {
      r.value && t(...g);
    };
    return {
      isActive: ut(r),
      pause: s,
      resume: h,
      eventFilter: y
    };
  }
  function Fe(t) {
    return Array.isArray(t) ? t : [
      t
    ];
  }
  function wn(t) {
    return ft();
  }
  function Sn(t, e, n = {}) {
    const { eventFilter: r = bt, ...s } = n;
    return Ce(t, bn(r, e), s);
  }
  function Tn(t, e, n = {}) {
    const { eventFilter: r, initialState: s = "active", ...h } = n, { eventFilter: y, pause: g, resume: v, isActive: w } = yn(r, {
      initialState: s
    });
    return {
      stop: Sn(t, e, {
        ...h,
        eventFilter: y
      }),
      pause: g,
      resume: v,
      isActive: w
    };
  }
  function yt(t, e = true, n) {
    wn() ? ct(t, n) : e ? t() : dt(t);
  }
  function _n(t, e = 1e3, n = {}) {
    const { immediate: r = true, immediateCallback: s = false } = n;
    let h = null;
    const y = Pe(false);
    function g() {
      h && (clearInterval(h), h = null);
    }
    function v() {
      y.value = false, g();
    }
    function w() {
      const _ = $(e);
      _ <= 0 || (y.value = true, s && t(), g(), y.value && (h = setInterval(t, _)));
    }
    if (r && ie && w(), Bt(e) || typeof e == "function") {
      const _ = Ce(e, () => {
        y.value && ie && w();
      });
      Te(_);
    }
    return Te(v), {
      isActive: Ht(y),
      pause: v,
      resume: w
    };
  }
  function Cn(t, e, n) {
    return Ce(t, e, {
      ...n,
      immediate: true
    });
  }
  const Re = ie ? window : void 0, Pn = ie ? window.document : void 0;
  function ue(t) {
    var e;
    const n = $(t);
    return (e = n == null ? void 0 : n.$el) != null ? e : n;
  }
  function ae(...t) {
    const e = [], n = () => {
      e.forEach((g) => g()), e.length = 0;
    }, r = (g, v, w, _) => (g.addEventListener(v, w, _), () => g.removeEventListener(v, w, _)), s = K(() => {
      const g = Fe($(t[0])).filter((v) => v != null);
      return g.every((v) => typeof v != "string") ? g : void 0;
    }), h = Cn(() => {
      var g, v;
      return [
        (v = (g = s.value) == null ? void 0 : g.map((w) => ue(w))) != null ? v : [
          Re
        ].filter((w) => w != null),
        Fe($(s.value ? t[1] : t[0])),
        Fe(ht(s.value ? t[2] : t[1])),
        $(s.value ? t[3] : t[2])
      ];
    }, ([g, v, w, _]) => {
      if (n(), !(g == null ? void 0 : g.length) || !(v == null ? void 0 : v.length) || !(w == null ? void 0 : w.length)) return;
      const x = mn(_) ? {
        ..._
      } : _;
      e.push(...g.flatMap((k) => v.flatMap((I) => w.map((B) => r(k, I, B, x)))));
    }, {
      flush: "post"
    }), y = () => {
      h(), n();
    };
    return Te(n), y;
  }
  let Ze = false;
  fr = function(t, e, n = {}) {
    const { window: r = Re, ignore: s = [], capture: h = true, detectIframe: y = false, controls: g = false } = n;
    if (!r) return g ? {
      stop: le,
      cancel: le,
      trigger: le
    } : le;
    if (gn && !Ze) {
      Ze = true;
      const T = {
        passive: true
      };
      Array.from(r.document.body.children).forEach((E) => E.addEventListener("click", le, T)), r.document.documentElement.addEventListener("click", le, T);
    }
    let v = true;
    const w = (T) => $(s).some((E) => {
      if (typeof E == "string") return Array.from(r.document.querySelectorAll(E)).some((S) => S === T.target || T.composedPath().includes(S));
      {
        const S = ue(E);
        return S && (T.target === S || T.composedPath().includes(S));
      }
    });
    function _(T) {
      const E = $(T);
      return E && E.$.subTree.shapeFlag === 16;
    }
    function x(T, E) {
      const S = $(T), j = S.$.subTree && S.$.subTree.children;
      return j == null || !Array.isArray(j) ? false : j.some((J) => J.el === E.target || E.composedPath().includes(J.el));
    }
    const k = (T) => {
      const E = ue(t);
      if (T.target != null && !(!(E instanceof Element) && _(t) && x(t, T)) && !(!E || E === T.target || T.composedPath().includes(E))) {
        if ("detail" in T && T.detail === 0 && (v = !w(T)), !v) {
          v = true;
          return;
        }
        e(T);
      }
    };
    let I = false;
    const B = [
      ae(r, "click", (T) => {
        I || (I = true, setTimeout(() => {
          I = false;
        }, 0), k(T));
      }, {
        passive: true,
        capture: h
      }),
      ae(r, "pointerdown", (T) => {
        const E = ue(t);
        v = !w(T) && !!(E && !T.composedPath().includes(E));
      }, {
        passive: true
      }),
      y && ae(r, "blur", (T) => {
        setTimeout(() => {
          var E;
          const S = ue(t);
          ((E = r.document.activeElement) == null ? void 0 : E.tagName) === "IFRAME" && !(S == null ? void 0 : S.contains(r.document.activeElement)) && e(T);
        }, 0);
      }, {
        passive: true
      })
    ].filter(Boolean), C = () => B.forEach((T) => T());
    return g ? {
      stop: C,
      cancel: () => {
        v = false;
      },
      trigger: (T) => {
        v = true, k(T), v = false;
      }
    } : C;
  };
  function Dn() {
    const t = Pe(false), e = ft();
    return e && ct(() => {
      t.value = true;
    }, e), t;
  }
  function xn(t) {
    const e = Dn();
    return K(() => (e.value, !!t()));
  }
  const ke = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, Me = "__vueuse_ssr_handlers__", En = kn();
  function kn() {
    return Me in ke || (ke[Me] = ke[Me] || {}), ke[Me];
  }
  function Mn(t, e) {
    return En[t] || e;
  }
  function An(t) {
    return t == null ? "any" : t instanceof Set ? "set" : t instanceof Map ? "map" : t instanceof Date ? "date" : typeof t == "boolean" ? "boolean" : typeof t == "string" ? "string" : typeof t == "object" ? "object" : Number.isNaN(t) ? "any" : "number";
  }
  const On = {
    boolean: {
      read: (t) => t === "true",
      write: (t) => String(t)
    },
    object: {
      read: (t) => JSON.parse(t),
      write: (t) => JSON.stringify(t)
    },
    number: {
      read: (t) => Number.parseFloat(t),
      write: (t) => String(t)
    },
    any: {
      read: (t) => t,
      write: (t) => String(t)
    },
    string: {
      read: (t) => t,
      write: (t) => String(t)
    },
    map: {
      read: (t) => new Map(JSON.parse(t)),
      write: (t) => JSON.stringify(Array.from(t.entries()))
    },
    set: {
      read: (t) => new Set(JSON.parse(t)),
      write: (t) => JSON.stringify(Array.from(t))
    },
    date: {
      read: (t) => new Date(t),
      write: (t) => t.toISOString()
    }
  }, et = "vueuse-storage";
  Be = function(t, e, n, r = {}) {
    var s;
    const { flush: h = "pre", deep: y = true, listenToStorageChanges: g = true, writeDefaults: v = true, mergeDefaults: w = false, shallow: _, window: x = Re, eventFilter: k, onError: I = (P) => {
      console.error(P);
    }, initOnMounted: B } = r, C = (_ ? Pe : ve)(typeof e == "function" ? e() : e), T = K(() => $(t));
    if (!n) try {
      n = Mn("getDefaultStorage", () => {
        var P;
        return (P = Re) == null ? void 0 : P.localStorage;
      })();
    } catch (P) {
      I(P);
    }
    if (!n) return C;
    const E = $(e), S = An(E), j = (s = r.serializer) != null ? s : On[S], { pause: J, resume: q } = Tn(C, (P) => ce(P), {
      flush: h,
      deep: y,
      eventFilter: k
    });
    Ce(T, () => A(), {
      flush: h
    });
    let Y = false;
    const Z = (P) => {
      B && !Y || A(P);
    }, M = (P) => {
      B && !Y || H(P);
    };
    x && g && (n instanceof Storage ? ae(x, "storage", Z, {
      passive: true
    }) : ae(x, et, M)), B ? yt(() => {
      Y = true, A();
    }) : A();
    function se(P, O) {
      if (x) {
        const L = {
          key: T.value,
          oldValue: P,
          newValue: O,
          storageArea: n
        };
        x.dispatchEvent(n instanceof Storage ? new StorageEvent("storage", L) : new CustomEvent(et, {
          detail: L
        }));
      }
    }
    function ce(P) {
      try {
        const O = n.getItem(T.value);
        if (P == null) se(O, null), n.removeItem(T.value);
        else {
          const L = j.write(P);
          O !== L && (n.setItem(T.value, L), se(O, L));
        }
      } catch (O) {
        I(O);
      }
    }
    function X(P) {
      const O = P ? P.newValue : n.getItem(T.value);
      if (O == null) return v && E != null && n.setItem(T.value, j.write(E)), E;
      if (!P && w) {
        const L = j.read(O);
        return typeof w == "function" ? w(L, E) : S === "object" && !Array.isArray(L) ? {
          ...E,
          ...L
        } : L;
      } else return typeof O != "string" ? O : j.read(O);
    }
    function A(P) {
      if (!(P && P.storageArea !== n)) {
        if (P && P.key == null) {
          C.value = E;
          return;
        }
        if (!(P && P.key !== T.value)) {
          J();
          try {
            const O = j.write(C.value);
            (P === void 0 || (P == null ? void 0 : P.newValue) !== O) && (C.value = X(P));
          } catch (O) {
            I(O);
          } finally {
            P ? dt(q) : q();
          }
        }
      }
    }
    function H(P) {
      A(P.detail);
    }
    return C;
  };
  const tt = [
    "fullscreenchange",
    "webkitfullscreenchange",
    "webkitendfullscreen",
    "mozfullscreenchange",
    "MSFullscreenChange"
  ];
  hr = function(t, e = {}) {
    const { document: n = Pn, autoExit: r = false } = e, s = K(() => {
      var S;
      return (S = ue(t)) != null ? S : n == null ? void 0 : n.documentElement;
    }), h = Pe(false), y = K(() => [
      "requestFullscreen",
      "webkitRequestFullscreen",
      "webkitEnterFullscreen",
      "webkitEnterFullScreen",
      "webkitRequestFullScreen",
      "mozRequestFullScreen",
      "msRequestFullscreen"
    ].find((S) => n && S in n || s.value && S in s.value)), g = K(() => [
      "exitFullscreen",
      "webkitExitFullscreen",
      "webkitExitFullScreen",
      "webkitCancelFullScreen",
      "mozCancelFullScreen",
      "msExitFullscreen"
    ].find((S) => n && S in n || s.value && S in s.value)), v = K(() => [
      "fullScreen",
      "webkitIsFullScreen",
      "webkitDisplayingFullscreen",
      "mozFullScreen",
      "msFullscreenElement"
    ].find((S) => n && S in n || s.value && S in s.value)), w = [
      "fullscreenElement",
      "webkitFullscreenElement",
      "mozFullScreenElement",
      "msFullscreenElement"
    ].find((S) => n && S in n), _ = xn(() => s.value && n && y.value !== void 0 && g.value !== void 0 && v.value !== void 0), x = () => w ? (n == null ? void 0 : n[w]) === s.value : false, k = () => {
      if (v.value) {
        if (n && n[v.value] != null) return n[v.value];
        {
          const S = s.value;
          if ((S == null ? void 0 : S[v.value]) != null) return !!S[v.value];
        }
      }
      return false;
    };
    async function I() {
      if (!(!_.value || !h.value)) {
        if (g.value) if ((n == null ? void 0 : n[g.value]) != null) await n[g.value]();
        else {
          const S = s.value;
          (S == null ? void 0 : S[g.value]) != null && await S[g.value]();
        }
        h.value = false;
      }
    }
    async function B() {
      if (!_.value || h.value) return;
      k() && await I();
      const S = s.value;
      y.value && (S == null ? void 0 : S[y.value]) != null && (await S[y.value](), h.value = true);
    }
    async function C() {
      await (h.value ? I() : B());
    }
    const T = () => {
      const S = k();
      (!S || S && x()) && (h.value = S);
    }, E = {
      capture: false,
      passive: true
    };
    return ae(n, tt, T, E), ae(() => ue(s), tt, T, E), yt(T, false), r && Te(I), {
      isSupported: _,
      isFullscreen: h,
      enter: B,
      exit: I,
      toggle: C
    };
  };
  const nt = "ping";
  function He(t) {
    return t === true ? {} : t;
  }
  pr = function(t, e = {}) {
    const { onConnected: n, onDisconnected: r, onError: s, onMessage: h, immediate: y = true, autoConnect: g = true, autoClose: v = true, protocols: w = [] } = e, _ = ve(null), x = Pe("CLOSED"), k = ve(), I = vt(t);
    let B, C, T = false, E = 0, S = [], j, J;
    const q = () => {
      if (S.length && k.value && x.value === "OPEN") {
        for (const A of S) k.value.send(A);
        S = [];
      }
    }, Y = () => {
      j != null && (clearTimeout(j), j = void 0);
    }, Z = () => {
      clearTimeout(J), J = void 0;
    }, M = (A = 1e3, H) => {
      Y(), !(!ie && !Qe || !k.value) && (T = true, Z(), B == null ? void 0 : B(), k.value.close(A, H), k.value = void 0);
    }, se = (A, H = true) => !k.value || x.value !== "OPEN" ? (H && S.push(A), false) : (q(), k.value.send(A), true), ce = () => {
      if (T || typeof I.value > "u") return;
      const A = new WebSocket(I.value, w);
      k.value = A, x.value = "CONNECTING", A.onopen = () => {
        x.value = "OPEN", E = 0, n == null ? void 0 : n(A), C == null ? void 0 : C(), q();
      }, A.onclose = (H) => {
        if (x.value = "CLOSED", Z(), B == null ? void 0 : B(), r == null ? void 0 : r(A, H), !T && e.autoReconnect && (k.value == null || A === k.value)) {
          const { retries: P = -1, delay: O = 1e3, onFailed: L } = He(e.autoReconnect);
          (typeof P == "function" ? P : () => typeof P == "number" && (P < 0 || E < P))(E) ? (E += 1, j = setTimeout(ce, O)) : L == null ? void 0 : L();
        }
      }, A.onerror = (H) => {
        s == null ? void 0 : s(A, H);
      }, A.onmessage = (H) => {
        if (e.heartbeat) {
          Z();
          const { message: P = nt, responseMessage: O = P } = He(e.heartbeat);
          if (H.data === $(O)) return;
        }
        _.value = H.data, h == null ? void 0 : h(A, H);
      };
    };
    if (e.heartbeat) {
      const { message: A = nt, interval: H = 1e3, pongTimeout: P = 1e3 } = He(e.heartbeat), { pause: O, resume: L } = _n(() => {
        se($(A), false), J == null && (J = setTimeout(() => {
          M(), T = false;
        }, P));
      }, H, {
        immediate: false
      });
      B = O, C = L;
    }
    v && (ie && ae("beforeunload", () => M(), {
      passive: true
    }), Te(M));
    const X = () => {
      !ie && !Qe || (M(), T = false, E = 0, ce());
    };
    return y && X(), g && Ce(I, X), {
      data: _,
      status: x,
      close: M,
      send: se,
      open: X,
      ws: k
    };
  };
  wt = Ut();
  function Rn(t) {
    t.use(wt);
  }
  function _e(t) {
    "@babel/helpers - typeof";
    return _e = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
      return typeof e;
    } : function(e) {
      return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
    }, _e(t);
  }
  function In(t, e) {
    if (_e(t) != "object" || !t) return t;
    var n = t[Symbol.toPrimitive];
    if (n !== void 0) {
      var r = n.call(t, e);
      if (_e(r) != "object") return r;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (e === "string" ? String : Number)(t);
  }
  function Ln(t) {
    var e = In(t, "string");
    return _e(e) == "symbol" ? e : e + "";
  }
  function G(t, e, n) {
    return (e = Ln(e)) in t ? Object.defineProperty(t, e, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    }) : t[e] = n, t;
  }
  const N = Math.round;
  function Ne(t, e) {
    const n = t.replace(/^[^(]*\((.*)/, "$1").replace(/\).*/, "").match(/\d*\.?\d+%?/g) || [], r = n.map((s) => parseFloat(s));
    for (let s = 0; s < 3; s += 1) r[s] = e(r[s] || 0, n[s] || "", s);
    return n[3] ? r[3] = n[3].includes("%") ? r[3] / 100 : r[3] : r[3] = 1, r;
  }
  const rt = (t, e, n) => n === 0 ? t : t / 100;
  function Se(t, e) {
    const n = e || 255;
    return t > n ? n : t < 0 ? 0 : t;
  }
  class ge {
    constructor(e) {
      G(this, "isValid", true), G(this, "r", 0), G(this, "g", 0), G(this, "b", 0), G(this, "a", 1), G(this, "_h", void 0), G(this, "_s", void 0), G(this, "_l", void 0), G(this, "_v", void 0), G(this, "_max", void 0), G(this, "_min", void 0), G(this, "_brightness", void 0);
      function n(r) {
        return r[0] in e && r[1] in e && r[2] in e;
      }
      if (e) if (typeof e == "string") {
        let s = function(h) {
          return r.startsWith(h);
        };
        const r = e.trim();
        /^#?[A-F\d]{3,8}$/i.test(r) ? this.fromHexString(r) : s("rgb") ? this.fromRgbString(r) : s("hsl") ? this.fromHslString(r) : (s("hsv") || s("hsb")) && this.fromHsvString(r);
      } else if (e instanceof ge) this.r = e.r, this.g = e.g, this.b = e.b, this.a = e.a, this._h = e._h, this._s = e._s, this._l = e._l, this._v = e._v;
      else if (n("rgb")) this.r = Se(e.r), this.g = Se(e.g), this.b = Se(e.b), this.a = typeof e.a == "number" ? Se(e.a, 1) : 1;
      else if (n("hsl")) this.fromHsl(e);
      else if (n("hsv")) this.fromHsv(e);
      else throw new Error("@ant-design/fast-color: unsupported input " + JSON.stringify(e));
    }
    setR(e) {
      return this._sc("r", e);
    }
    setG(e) {
      return this._sc("g", e);
    }
    setB(e) {
      return this._sc("b", e);
    }
    setA(e) {
      return this._sc("a", e, 1);
    }
    setHue(e) {
      const n = this.toHsv();
      return n.h = e, this._c(n);
    }
    getLuminance() {
      function e(h) {
        const y = h / 255;
        return y <= 0.03928 ? y / 12.92 : Math.pow((y + 0.055) / 1.055, 2.4);
      }
      const n = e(this.r), r = e(this.g), s = e(this.b);
      return 0.2126 * n + 0.7152 * r + 0.0722 * s;
    }
    getHue() {
      if (typeof this._h > "u") {
        const e = this.getMax() - this.getMin();
        e === 0 ? this._h = 0 : this._h = N(60 * (this.r === this.getMax() ? (this.g - this.b) / e + (this.g < this.b ? 6 : 0) : this.g === this.getMax() ? (this.b - this.r) / e + 2 : (this.r - this.g) / e + 4));
      }
      return this._h;
    }
    getSaturation() {
      if (typeof this._s > "u") {
        const e = this.getMax() - this.getMin();
        e === 0 ? this._s = 0 : this._s = e / this.getMax();
      }
      return this._s;
    }
    getLightness() {
      return typeof this._l > "u" && (this._l = (this.getMax() + this.getMin()) / 510), this._l;
    }
    getValue() {
      return typeof this._v > "u" && (this._v = this.getMax() / 255), this._v;
    }
    getBrightness() {
      return typeof this._brightness > "u" && (this._brightness = (this.r * 299 + this.g * 587 + this.b * 114) / 1e3), this._brightness;
    }
    darken(e = 10) {
      const n = this.getHue(), r = this.getSaturation();
      let s = this.getLightness() - e / 100;
      return s < 0 && (s = 0), this._c({
        h: n,
        s: r,
        l: s,
        a: this.a
      });
    }
    lighten(e = 10) {
      const n = this.getHue(), r = this.getSaturation();
      let s = this.getLightness() + e / 100;
      return s > 1 && (s = 1), this._c({
        h: n,
        s: r,
        l: s,
        a: this.a
      });
    }
    mix(e, n = 50) {
      const r = this._c(e), s = n / 100, h = (g) => (r[g] - this[g]) * s + this[g], y = {
        r: N(h("r")),
        g: N(h("g")),
        b: N(h("b")),
        a: N(h("a") * 100) / 100
      };
      return this._c(y);
    }
    tint(e = 10) {
      return this.mix({
        r: 255,
        g: 255,
        b: 255,
        a: 1
      }, e);
    }
    shade(e = 10) {
      return this.mix({
        r: 0,
        g: 0,
        b: 0,
        a: 1
      }, e);
    }
    onBackground(e) {
      const n = this._c(e), r = this.a + n.a * (1 - this.a), s = (h) => N((this[h] * this.a + n[h] * n.a * (1 - this.a)) / r);
      return this._c({
        r: s("r"),
        g: s("g"),
        b: s("b"),
        a: r
      });
    }
    isDark() {
      return this.getBrightness() < 128;
    }
    isLight() {
      return this.getBrightness() >= 128;
    }
    equals(e) {
      return this.r === e.r && this.g === e.g && this.b === e.b && this.a === e.a;
    }
    clone() {
      return this._c(this);
    }
    toHexString() {
      let e = "#";
      const n = (this.r || 0).toString(16);
      e += n.length === 2 ? n : "0" + n;
      const r = (this.g || 0).toString(16);
      e += r.length === 2 ? r : "0" + r;
      const s = (this.b || 0).toString(16);
      if (e += s.length === 2 ? s : "0" + s, typeof this.a == "number" && this.a >= 0 && this.a < 1) {
        const h = N(this.a * 255).toString(16);
        e += h.length === 2 ? h : "0" + h;
      }
      return e;
    }
    toHsl() {
      return {
        h: this.getHue(),
        s: this.getSaturation(),
        l: this.getLightness(),
        a: this.a
      };
    }
    toHslString() {
      const e = this.getHue(), n = N(this.getSaturation() * 100), r = N(this.getLightness() * 100);
      return this.a !== 1 ? `hsla(${e},${n}%,${r}%,${this.a})` : `hsl(${e},${n}%,${r}%)`;
    }
    toHsv() {
      return {
        h: this.getHue(),
        s: this.getSaturation(),
        v: this.getValue(),
        a: this.a
      };
    }
    toRgb() {
      return {
        r: this.r,
        g: this.g,
        b: this.b,
        a: this.a
      };
    }
    toRgbString() {
      return this.a !== 1 ? `rgba(${this.r},${this.g},${this.b},${this.a})` : `rgb(${this.r},${this.g},${this.b})`;
    }
    toString() {
      return this.toRgbString();
    }
    _sc(e, n, r) {
      const s = this.clone();
      return s[e] = Se(n, r), s;
    }
    _c(e) {
      return new this.constructor(e);
    }
    getMax() {
      return typeof this._max > "u" && (this._max = Math.max(this.r, this.g, this.b)), this._max;
    }
    getMin() {
      return typeof this._min > "u" && (this._min = Math.min(this.r, this.g, this.b)), this._min;
    }
    fromHexString(e) {
      const n = e.replace("#", "");
      function r(s, h) {
        return parseInt(n[s] + n[h || s], 16);
      }
      n.length < 6 ? (this.r = r(0), this.g = r(1), this.b = r(2), this.a = n[3] ? r(3) / 255 : 1) : (this.r = r(0, 1), this.g = r(2, 3), this.b = r(4, 5), this.a = n[6] ? r(6, 7) / 255 : 1);
    }
    fromHsl({ h: e, s: n, l: r, a: s }) {
      if (this._h = e % 360, this._s = n, this._l = r, this.a = typeof s == "number" ? s : 1, n <= 0) {
        const k = N(r * 255);
        this.r = k, this.g = k, this.b = k;
      }
      let h = 0, y = 0, g = 0;
      const v = e / 60, w = (1 - Math.abs(2 * r - 1)) * n, _ = w * (1 - Math.abs(v % 2 - 1));
      v >= 0 && v < 1 ? (h = w, y = _) : v >= 1 && v < 2 ? (h = _, y = w) : v >= 2 && v < 3 ? (y = w, g = _) : v >= 3 && v < 4 ? (y = _, g = w) : v >= 4 && v < 5 ? (h = _, g = w) : v >= 5 && v < 6 && (h = w, g = _);
      const x = r - w / 2;
      this.r = N((h + x) * 255), this.g = N((y + x) * 255), this.b = N((g + x) * 255);
    }
    fromHsv({ h: e, s: n, v: r, a: s }) {
      this._h = e % 360, this._s = n, this._v = r, this.a = typeof s == "number" ? s : 1;
      const h = N(r * 255);
      if (this.r = h, this.g = h, this.b = h, n <= 0) return;
      const y = e / 60, g = Math.floor(y), v = y - g, w = N(r * (1 - n) * 255), _ = N(r * (1 - n * v) * 255), x = N(r * (1 - n * (1 - v)) * 255);
      switch (g) {
        case 0:
          this.g = x, this.b = w;
          break;
        case 1:
          this.r = _, this.b = w;
          break;
        case 2:
          this.r = w, this.b = x;
          break;
        case 3:
          this.r = w, this.g = _;
          break;
        case 4:
          this.r = x, this.g = w;
          break;
        case 5:
        default:
          this.g = w, this.b = _;
          break;
      }
    }
    fromHsvString(e) {
      const n = Ne(e, rt);
      this.fromHsv({
        h: n[0],
        s: n[1],
        v: n[2],
        a: n[3]
      });
    }
    fromHslString(e) {
      const n = Ne(e, rt);
      this.fromHsl({
        h: n[0],
        s: n[1],
        l: n[2],
        a: n[3]
      });
    }
    fromRgbString(e) {
      const n = Ne(e, (r, s) => s.includes("%") ? N(r / 100 * 255) : r);
      this.r = n[0], this.g = n[1], this.b = n[2], this.a = n[3];
    }
  }
  var Ae = 2, ot = 0.16, Fn = 0.05, Bn = 0.05, Hn = 0.15, St = 5, Tt = 4, Nn = [
    {
      index: 7,
      amount: 15
    },
    {
      index: 6,
      amount: 25
    },
    {
      index: 5,
      amount: 30
    },
    {
      index: 5,
      amount: 45
    },
    {
      index: 5,
      amount: 65
    },
    {
      index: 5,
      amount: 85
    },
    {
      index: 4,
      amount: 90
    },
    {
      index: 3,
      amount: 95
    },
    {
      index: 2,
      amount: 97
    },
    {
      index: 1,
      amount: 98
    }
  ];
  function it(t, e, n) {
    var r;
    return Math.round(t.h) >= 60 && Math.round(t.h) <= 240 ? r = n ? Math.round(t.h) - Ae * e : Math.round(t.h) + Ae * e : r = n ? Math.round(t.h) + Ae * e : Math.round(t.h) - Ae * e, r < 0 ? r += 360 : r >= 360 && (r -= 360), r;
  }
  function at(t, e, n) {
    if (t.h === 0 && t.s === 0) return t.s;
    var r;
    return n ? r = t.s - ot * e : e === Tt ? r = t.s + ot : r = t.s + Fn * e, r > 1 && (r = 1), n && e === St && r > 0.1 && (r = 0.1), r < 0.06 && (r = 0.06), Math.round(r * 100) / 100;
  }
  function st(t, e, n) {
    var r;
    return n ? r = t.v + Bn * e : r = t.v - Hn * e, r = Math.max(0, Math.min(1, r)), Math.round(r * 100) / 100;
  }
  function jn(t) {
    for (var e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = [], r = new ge(t), s = r.toHsv(), h = St; h > 0; h -= 1) {
      var y = new ge({
        h: it(s, h, true),
        s: at(s, h, true),
        v: st(s, h, true)
      });
      n.push(y);
    }
    n.push(r);
    for (var g = 1; g <= Tt; g += 1) {
      var v = new ge({
        h: it(s, g),
        s: at(s, g),
        v: st(s, g)
      });
      n.push(v);
    }
    return e.theme === "dark" ? Nn.map(function(w) {
      var _ = w.index, x = w.amount;
      return new ge(e.backgroundColor || "#141414").mix(n[_], x).toHexString();
    }) : n.map(function(w) {
      return w.toHexString();
    });
  }
  let Un;
  Un = $t();
  _t = Wt("global-config", () => {
    const t = Be("astral-theme", "darkTheme"), e = () => t.value === "osTheme" ? Un.value === "dark" ? Ye : null : t.value === "lightTheme" ? null : Ye, n = {
      osTheme: {
        next: "lightTheme",
        prev: "darkTheme"
      },
      lightTheme: {
        next: "darkTheme",
        prev: "osTheme"
      },
      darkTheme: {
        next: "osTheme",
        prev: "lightTheme"
      }
    }, r = () => {
      const _ = t.value || "darkTheme", x = n[_].next;
      t.value = x, Xe.config.setKey("theme", x.replace("Theme", "")), window.viewer && window.viewer.modules.viewHelper.setConfig();
    }, s = Be("astral-locale", "zh-CN"), h = (_) => {
      s.value = _;
    }, y = Be("astral-main-color", {
      CMYK: [
        56,
        0,
        19,
        11
      ],
      RGB: [
        99,
        226,
        183
      ],
      hex: "#63E2B7",
      hexHover: "#7FE7C4",
      hexPressed: "#5ACEA7",
      hexSuppl: "#2A947D",
      name: "\u9E23\u7FE0\u67F3",
      pinyin: "mingcuiliu"
    }), g = (_) => {
      const x = jn(_.hex);
      _.hexHover = x[4], _.hexSuppl = x[6], _.hexPressed = x[7], y.value = _, Xe.config.setKey("mainColor", _.hexHover), window.viewer && (window.viewer.initGrid(), window.viewer.modules.viewHelper.setConfig());
    }, v = ve(false), w = ve("");
    return {
      theme: t,
      locale: s,
      mainColor: y,
      loading: v,
      loadingText: w,
      getProviderTheme: e,
      setTheme: r,
      setLocale: h,
      setPrimaryColor: g
    };
  });
  function Wn() {
    return _t(wt);
  }
  let zn, Vn, Gn, $n, Jn, Ct, Kn, Xn, Yn, Pt, be;
  zn = pt({
    __name: "index",
    setup(t) {
      return window.$message = Jt(), window.$dialog = Kt(), window.$modal = Xt(), window.$loadingBar = Yt(), window.$notification = Qt(), (e, n) => {
        const r = zt("router-view");
        return mt(), gt(r);
      };
    }
  });
  Vn = pt({
    __name: "App",
    setup(t) {
      const e = _t(), n = K(() => {
        switch (e.locale) {
          case "zh-CN":
            return {
              locale: rn,
              dateLocale: nn
            };
          case "en-US":
            return {
              locale: tn,
              dateLocale: en
            };
        }
      }), r = K(() => {
        const s = e.mainColor;
        return {
          common: {
            primaryColor: s.hex,
            primaryColorHover: s.hexHover,
            primaryColorPressed: s.hexPressed,
            primaryColorSuppl: s.hexSuppl,
            successColor: s.hex,
            successColorHover: s.hexHover,
            successColorPressed: s.hexPressed,
            successColorSuppl: s.hexSuppl,
            fontWeightStrong: "600"
          }
        };
      });
      return (s, h) => {
        const y = un, g = ln, v = sn, w = an, _ = on, x = Zt;
        return mt(), gt(x, {
          locale: n.value.locale,
          "date-locale": n.value.dateLocale,
          theme: ht(e).getProviderTheme(),
          "theme-overrides": r.value
        }, {
          default: pe(() => [
            me(_, null, {
              default: pe(() => [
                me(w, null, {
                  default: pe(() => [
                    me(v, null, {
                      default: pe(() => [
                        me(g, {
                          placement: "bottom"
                        }, {
                          default: pe(() => [
                            me(y, null, {
                              default: pe(() => [
                                me(zn)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, [
          "locale",
          "date-locale",
          "theme",
          "theme-overrides"
        ]);
      };
    }
  });
  qn = (t, e) => {
    const n = t.__vccOpts || t;
    for (const [r, s] of e) n[r] = s;
    return n;
  };
  Gn = qn(Vn, [
    [
      "__scopeId",
      "data-v-51d3f609"
    ]
  ]);
  $n = {
    ErSan: "\u4E8C\u4E09",
    home: {
      Project: "\u9879\u76EE",
      "Data Center": "\u6570\u636E\u4E2D\u5FC3",
      "Resource Center": "\u8D44\u6E90\u4E2D\u5FC3",
      "Setting Center": "\u8BBE\u7F6E\u4E2D\u5FC3",
      "Usage Document": "\u4F7F\u7528\u6587\u6863",
      Details: "\u8BE6\u60C5",
      Rename: "\u91CD\u547D\u540D",
      Delete: "\u5220\u9664",
      Release: "\u53D1\u5E03",
      Preview: "\u9884\u89C8",
      Loading: "\u52A0\u8F7D\u4E2D",
      "Scroll to load more": "\u6EDA\u52A8\u52A0\u8F7D\u66F4\u591A",
      "No more": "\u6CA1\u6709\u66F4\u591A\u4E86",
      "My Project": "\u6211\u7684\u9879\u76EE",
      "Shared Project": "\u5171\u4EAB\u9879\u76EE",
      "New project": "\u65B0\u5EFA\u9879\u76EE",
      Template: "\u6A21\u677F",
      "Empty project": "\u7A7A\u9879\u76EE",
      "A blank project without any scene elements": "\u4E0D\u542B\u4EFB\u4F55\u573A\u666F\u5143\u7D20\u7684\u7A7A\u767D\u9879\u76EE",
      "Project default settings": "\u9879\u76EE\u9ED8\u8BA4\u8BBE\u7F6E",
      "Data sources": "\u6570\u636E\u6E90",
      "Data sets": "\u6570\u636E\u96C6",
      "Add data source": "\u6DFB\u52A0\u6570\u636E\u6E90",
      "Add data set": "\u6DFB\u52A0\u6570\u636E\u96C6",
      "Data source config": "\u6570\u636E\u6E90\u914D\u7F6E",
      "Data set config": "\u6570\u636E\u96C6\u914D\u7F6E",
      "Data source name": "\u6570\u636E\u6E90\u540D\u79F0",
      "Data source type": "\u6570\u636E\u6E90\u7C7B\u578B",
      "Connection string": "\u8FDE\u63A5\u5B57\u7B26\u4E32",
      Username: "\u7528\u6237\u540D",
      Password: "\u5BC6\u7801",
      "Test the connection": "\u6D4B\u8BD5\u8FDE\u63A5",
      "Data set name": "\u6570\u636E\u96C6\u540D\u79F0",
      "Data set group": "\u6570\u636E\u96C6\u5206\u7EC4",
      "Data set type": "\u6570\u636E\u96C6\u7C7B\u578B",
      Method: "\u8BF7\u6C42\u65B9\u5F0F",
      "API interface": "API\u63A5\u53E3",
      "Query only": "\u4EC5\u67E5\u8BE2",
      "Parameter is passed as ": "\u53C2\u6570\u4F20\u9012\u5F62\u5F0F\uFF1A",
      "For example:": "\u4F8B\u5982\uFF1A",
      "Data set group config": "\u6570\u636E\u96C6\u5206\u7EC4\u914D\u7F6E",
      "Parent group": "\u7236\u7EC4",
      "Group name": "\u7EC4\u540D\u79F0",
      assets: {
        Model: "\u6A21\u578B",
        Material: "\u6750\u8D28",
        Texture: "\u7EB9\u7406",
        Billboard: "\u5E7F\u544A\u724C",
        HDR: "HDR",
        "Upload asset": "\u4E0A\u4F20\u8D44\u6E90",
        "Edit asset": "\u7F16\u8F91\u8D44\u6E90",
        "By previewing the screenshots": "\u901A\u8FC7\u9884\u89C8\u622A\u56FE",
        "Search for assets": "\u641C\u7D22\u8D44\u6E90",
        Name: "\u540D\u79F0",
        Type: "\u7C7B\u578B",
        Category: "\u5206\u7C7B",
        Size: "\u5927\u5C0F",
        Tags: "\u6807\u7B7E"
      }
    },
    layout: {
      header: {
        File: "\u6587\u4EF6",
        "Clear Out": "\u6E05\u7A7A",
        Import: "\u5BFC\u5165",
        Export: "\u5BFC\u51FA",
        "Export Object": "\u5BFC\u51FA\u7269\u4F53",
        "Export Scene": "\u5BFC\u51FA\u573A\u666F",
        "PLY (Binary)": "PLY(\u4E8C\u8FDB\u5236)",
        "STL (Binary)": "STL(\u4E8C\u8FDB\u5236)",
        Clone: "\u62F7\u8D1D",
        "Delete(Del)": "\u5220\u9664(Del)",
        AmbientLight: "\u73AF\u5883\u5149",
        DirectionalLight: "\u5E73\u884C\u5149",
        HemisphereLight: "\u534A\u7403\u5149",
        PointLight: "\u70B9\u5149\u6E90",
        SpotLight: "\u805A\u5149\u706F",
        OrthographicCamera: "\u6B63\u4EA4\u76F8\u673A",
        PerspectiveCamera: "\u900F\u89C6\u76F8\u673A",
        Fullscreen: "\u5168\u5C4F",
        "Exit fullscreen": "\u9000\u51FA\u5168\u5C4F",
        Save: "\u4FDD\u5B58",
        "Save locally": "\u672C\u5730\u4FDD\u5B58",
        "Use system theme": "\u8DDF\u968F\u7CFB\u7EDF",
        Undertint: "\u6D45\u8272",
        Dark: "\u6DF1\u8272",
        "Main color": "\u4E3B\u8272\u8C03"
      },
      scene: {
        toolbar: {
          "Six views": "\u516D\u89C6\u56FE",
          Top: "\u9876\u89C6\u56FE",
          Bottom: "\u5E95\u89C6\u56FE",
          Left: "\u5DE6\u89C6\u56FE",
          Right: "\u53F3\u89C6\u56FE",
          Front: "\u524D\u89C6\u56FE",
          Back: "\u540E\u89C6\u56FE",
          "Scene camera": "\u573A\u666F\u76F8\u673A",
          Realistic: "\u771F\u5B9E",
          Solid: "\u539F\u8272",
          Normals: "\u6CD5\u5411",
          Wireframe: "\u7EBF\u6846",
          local: "\u672C\u5730\u5750\u6807",
          world: "\u4E16\u754C\u5750\u6807",
          "Status monitoring": "\u72B6\u6001\u76D1\u63A7"
        },
        viewportInfo: {
          Objects: "\u7269\u4F53",
          Vertices: "\u9876\u70B9",
          Triangles: "\u4E09\u89D2\u9762",
          "Frame time": "\u5E27\u65F6"
        }
      },
      sider: {
        Scene: "\u573A\u666F",
        Project: "\u9879\u76EE",
        scene: {
          Search: "\u641C\u7D22",
          "Click Upload": "\u70B9\u51FB\u4E0A\u4F20",
          Center: "\u5C45\u4E2D",
          Width: "\u5BBD\u5EA6",
          Height: "\u9AD8\u5EA6",
          Depth: "\u6DF1\u5EA6",
          "Width segments": "\u5BBD\u5EA6\u5206\u6BB5",
          "Height segments": "\u9AD8\u5EA6\u5206\u6BB5",
          "Depth segments": "\u6DF1\u5EA6\u5206\u6BB5",
          Radius: "\u534A\u5F84",
          Length: "\u957F\u5EA6",
          "Cap segments": "\u80F6\u56CA\u5206\u6BB5",
          "Radial segments": "\u5F84\u5411\u5206\u6BB5",
          Segments: "\u5206\u6BB5",
          "Theta start": "\u5F27\u5EA6\u8D77\u70B9",
          "Theta length": "\u5F27\u5EA6\u957F\u5EA6",
          "Radius top": "\u9876\u90E8\u534A\u5F84",
          "Radius bottom": "\u5E95\u90E8\u534A\u5F84",
          "Open ended": "\u5F00\u7AEF",
          "Facet segments": "\u9762\u7247\u5206\u6BB5",
          "Curve Segments": "\u66F2\u7EBF\u6BB5",
          Steps: "\u7EC6\u5206\u70B9\u6570",
          "Enabled bevel": "\u542F\u7528\u659C\u89D2",
          "Bevel thickness": "\u659C\u89D2\u539A\u5EA6",
          "Bevel size": "\u659C\u89D2\u5927\u5C0F",
          "Bevel offset": "\u659C\u89D2\u504F\u79FB\u91CF",
          "Bevel segments": "\u659C\u89D2\u5206\u6BB5",
          "Convert to Shape": "\u8F6C\u6362\u56FE\u5F62",
          Path: "\u8DEF\u5F84",
          "Tubular segments": "\u7BA1\u539A\u5206\u6BB5",
          Closed: "\u95ED\u5408",
          "Curve type": "\u66F2\u7EBF\u7C7B\u578B",
          Tension: "\u5F20\u529B",
          "Phi start": "\u7ECF\u5EA6\u8D77\u70B9",
          "Phi length": "\u7ECF\u5EA6\u957F\u5EA6",
          Points: "\u70B9",
          "Inner radius": "\u5185\u534A\u5F84",
          "Outer radius": "\u5916\u534A\u5F84",
          "Theta segments": "\u5F27\u5EA6\u5206\u6BB5",
          "Phi segments": "\u7ECF\u5EA6\u5206\u6BB5",
          Extrude: "\u62C9\u4F38",
          Tube: "\u7BA1\u539A",
          Arc: "\u5F27\u5EA6",
          P: "\u7BA1\u957F\u5F27\u5EA6",
          Q: "\u626D\u66F2\u5F27\u5EA6"
        },
        project: {
          "please enter the scene name": "\u8BF7\u8F93\u5165\u573A\u666F\u540D\u79F0",
          "please enter the scene introduction": "\u8BF7\u8F93\u5165\u573A\u666F\u63CF\u8FF0",
          VR: "\u865A\u62DF\u73B0\u5B9E",
          materials: "\u6750\u8D28",
          "select material": "\u9009\u62E9\u6750\u8D28",
          assign: "\u5E94\u7528"
        },
        "Scene config": "\u573A\u666F\u914D\u7F6E",
        sceneConfig: {
          "Project information": "\u9879\u76EE\u4FE1\u606F",
          Background: "\u80CC\u666F",
          Environment: "\u73AF\u5883",
          Grid: "\u7F51\u683C",
          Helpers: "\u8F85\u52A9"
        },
        "Renderer config": "\u6E32\u67D3\u5668\u914D\u7F6E",
        rendererConfig: {
          Antialias: "\u6297\u952F\u9F7F",
          "Tone mapping": "\u8272\u8C03\u6620\u5C04",
          "Frame rate limit": "\u5E27\u7387\u9650\u5236",
          "Low FPS": "\u4F4E\u5E27\u7387",
          "Medium FPS": "\u4E2D\u7B49\u5E27\u7387",
          "High FPS": "\u9AD8\u5E27\u7387",
          "Ultra high FPS": "\u8D85\u9AD8\u5E27\u7387",
          Unlimited: "\u4E0D\u8BBE\u9650",
          shadows: "\u9634\u5F71",
          Type: "\u7C7B\u578B",
          "Global illumination": "\u5168\u5C40\u5149\u5F71",
          Fade: "\u6DE1\u51FA",
          "Shadow far": "\u9634\u5F71\u8FDC\u8DDD",
          "Frustum split mode": "\u89C6\u9525\u4F53\u5206\u5272",
          "Shadow map": "\u9634\u5F71\u8D34\u56FE",
          "Light intensity": "\u5149\u5F3A\u5EA6",
          "Light color": "\u5149\u989C\u8272",
          "Light direction x": "\u5149\u65B9\u5411X",
          "Light direction y": "\u5149\u65B9\u5411Y",
          "Light direction z": "\u5149\u65B9\u5411Z"
        },
        "Post processing": "\u540E\u671F\u5904\u7406",
        postProcessing: {
          "Anti-aliasing": "\u6297\u952F\u9F7F",
          Outline: "\u63CF\u8FB9\u7EBF",
          "Edge Strength": "\u8FB9\u7F18\u5F3A\u5EA6",
          "Edge Glow": "\u8FB9\u7F18\u53D1\u5149",
          "Edge Thickness": "\u8FB9\u7F18\u539A\u5EA6",
          "Pulse Period": "\u95EA\u70C1\u9891\u7387",
          "Visible Edge": "\u53EF\u89C1\u8FB9\u7F18",
          "Hidden Edge": "\u4E0D\u53EF\u89C1\u8FB9\u7F18",
          Glow: "\u8F89\u5149",
          Radius: "\u534A\u5F84",
          Threshold: "\u9608\u503C",
          Strength: "\u5F3A\u5EA6",
          "LUT Color filter": "LUT \u989C\u8272\u6EE4\u955C",
          Intensity: "\u5F3A\u5EA6",
          Afterimage: "\u8FD0\u52A8\u6B8B\u5F71",
          Damp: "\u8870\u51CF",
          Bokeh: "\u53D8\u7126",
          Focus: "\u7126\u8DDD",
          Aperture: "\u5B54\u5F84",
          MaxBlur: "\u6700\u5927\u6A21\u7CCA",
          Pixelate: "\u50CF\u7D20\u98CE",
          PixelSize: "\u50CF\u7D20\u5927\u5C0F",
          NormalEdgeStrength: "\u6CD5\u5411\u8FB9\u7F18\u5F3A\u5EA6",
          DepthEdgeStrength: "\u6DF1\u5EA6\u8FB9\u7F18\u5F3A\u5EA6",
          "Use a solid color background to achieve the best rendering effect": "\u4F7F\u7528\u7EAF\u8272\u80CC\u666F\u4EE5\u83B7\u53D6\u6700\u4F73\u6E32\u67D3\u6548\u679C",
          Halftoning: "\u534A\u8272\u8C03",
          Shape: "\u5F62\u72B6",
          Dot: "\u70B9",
          Ellipse: "\u692D\u5706",
          Line: "\u7EBF",
          Square: "\u6B63\u65B9\u5F62",
          RotateR: "R\u8272\u65CB\u8F6C",
          RotateG: "G\u8272\u65CB\u8F6C",
          RotateB: "B\u8272\u65CB\u8F6C",
          Scatter: "\u6563\u5C04",
          Blending: "\u6DF7\u5408\u5EA6",
          BlendingMode: "\u6DF7\u5408\u6A21\u5F0F",
          Linear: "\u7EBF\u6027",
          Multiply: "\u76F8\u4E58",
          Add: "\u76F8\u52A0",
          Lighter: "\u660E\u4EAE",
          Darker: "\u660F\u6697",
          Greyscale: "\u7070\u5EA6"
        },
        Weather: "\u5929\u6C14",
        weather: {
          Fog: "\u96FE",
          Type: "\u7C7B\u578B",
          Color: "\u989C\u8272",
          Far: "\u8FDC\u70B9",
          Near: "\u8FD1\u70B9",
          Density: "\u5BC6\u5EA6",
          Rain: "\u96E8",
          Speed: "\u901F\u5EA6",
          Size: "\u5927\u5C0F",
          Radian: "\u5F27\u5EA6",
          Alpha: "\u900F\u660E\u5EA6",
          Snow: "\u96EA",
          Accumulation: "\u5806\u79EF"
        },
        History: "\u5386\u53F2\u8BB0\u5F55",
        history: {
          persistent: "\u672C\u5730\u5B58\u50A8",
          "Clear History": "\u6E05\u7A7A\u5386\u53F2\u8BB0\u5F55"
        },
        Object: "\u5BF9\u8C61",
        object: {
          type: "\u7C7B\u578B",
          uuid: "\u8BC6\u522B\u7801",
          name: "\u540D\u79F0",
          position: "\u4F4D\u7F6E",
          rotation: "\u65CB\u8F6C",
          scale: "\u7F29\u653E",
          fov: "\u89C6\u89D2",
          left: "\u5DE6",
          right: "\u53F3",
          top: "\u4E0A",
          bottom: "\u4E0B",
          near: "\u8FD1\u70B9",
          far: "\u8FDC\u70B9",
          intensity: "\u5F3A\u5EA6",
          color: "\u989C\u8272",
          groundcolor: "\u57FA\u8272",
          distance: "\u8DDD\u79BB",
          angle: "\u89D2\u5EA6",
          penumbra: "\u8FB9\u7F18",
          decay: "\u8870\u51CF",
          shadow: "\u9634\u5F71",
          shadowBias: "\u9634\u5F71\u504F\u79FB",
          shadowNormalBias: "\u9634\u5F71\u6CD5\u7EBF\u504F\u79FB",
          shadowRadius: "\u9634\u5F71\u8FB9\u7F18\u534A\u5F84",
          shadowIntensity: "\u9634\u5F71\u5F3A\u5EA6",
          cast: "\u4EA7\u751F",
          receive: "\u63A5\u53D7",
          visible: "\u53EF\u89C1\u6027",
          frustumcull: "\u89C6\u9525\u4F53\u88C1\u526A",
          renderorder: "\u6E32\u67D3\u6B21\u5E8F",
          userdata: "\u81EA\u5B9A\u4E49\u6570\u636E"
        },
        Geometry: "\u51E0\u4F55",
        geometry: {
          "Compute Vertex Normals": "\u8BA1\u7B97\u9876\u70B9\u6CD5\u7EBF",
          "Afficher normales": "\u663E\u793A\u9876\u70B9\u6CD5\u7EBF",
          bounds: "\u754C\u9650",
          attributes: "\u5C5E\u6027",
          index: "\u7D22\u5F15"
        },
        Material: "\u6750\u8D28",
        material: {
          slot: "\u63D2\u69FD",
          Programme: "\u7A0B\u5E8F",
          Info: "\u4FE1\u606F",
          Vert: "\u9876\u70B9",
          Frag: "\u7247\u5143",
          Color: "\u989C\u8272",
          Specular: "\u9AD8\u5149",
          Shininess: "\u9AD8\u5149\u5927\u5C0F",
          Emissive: "\u81EA\u53D1\u5149",
          Reflectivity: "\u53CD\u5C04\u7387",
          Roughness: "\u7C97\u7CD9\u5EA6",
          Metalness: "\u91D1\u5C5E\u5EA6",
          Clearcoat: "\u6E05\u6F06",
          "Clearcoat Roughness": "\u6E05\u6F06\u7C97\u7CD9\u5EA6",
          Iridescence: "\u5F69\u8679\u8272",
          "Thin-Film IOR": "\u5F69\u8679\u8272\u6298\u5C04\u7387",
          "Thin-Film Thickness": "\u5F69\u8679\u8272\u539A\u5EA6",
          Sheen: "Sheen",
          "Sheen Roughness": "Sheen Roughness",
          "Sheen Color": "Sheen Color",
          Transmission: "\u900F\u5149",
          "Attenuation Distance": "\u8870\u51CF\u8DDD\u79BB",
          "Attenuation Color": "\u8870\u51CF\u8272",
          Thickness: "\u539A\u5EA6",
          "Vertex Colors": "\u9876\u70B9\u989C\u8272",
          "Depth Packing": "\u6DF1\u5EA6\u5305\u88C5",
          Map: "\u8D34\u56FE",
          "Specular Map": "\u9AD8\u5149\u8D34\u56FE",
          "Emissive Map": "\u81EA\u53D1\u5149\u8D34\u56FE",
          Matcap: "\u6750\u8D28\u6355\u83B7",
          "Alpha Map": "\u900F\u660E\u8D34\u56FE",
          "Bump Map": "\u51F9\u51F8\u8D34\u56FE",
          "Normal Map": "\u6CD5\u7EBF\u8D34\u56FE",
          "Clearcoat Normal Map": "\u6E05\u6F06\u6CD5\u7EBF\u8D34\u56FE",
          "Displace Map": "\u7F6E\u6362\u8D34\u56FE",
          "Rough Map": "\u7C97\u7CD9\u8D34\u56FE",
          "Metal Map": "\u91D1\u5C5E\u8D34\u56FE",
          "Irid Map": "\u5F69\u8679\u8272\u8D34\u56FE",
          "Sheen Color Map": "Sheen Color Map",
          "Sheen Rough. Map": "Sheen Rough. Map",
          "Thin-Film Thickness Map": "\u5F69\u8679\u8272\u539A\u5EA6\u8D34\u56FE",
          "Env Map": "\u73AF\u5883\u8D34\u56FE",
          "Light Map": "\u5149\u7167\u8D34\u56FE",
          "AO Map": "\u73AF\u5883\u906E\u6321\u8D34\u56FE",
          "Gradient Map": "\u6E10\u53D8\u8D34\u56FE",
          "Transmission Map": "\u900F\u5149\u8D34\u56FE",
          "Thickness Map": "\u539A\u5EA6\u8D34\u56FE",
          repeat: "\u91CD\u590D",
          "repetitive mode": "\u91CD\u590D\u6A21\u5F0F",
          "Repeat wrapping": "\u7B80\u5355\u91CD\u590D",
          "Edge stretching": "\u8FB9\u7F18\u62C9\u4F38",
          "Mirror duplication": "\u955C\u50CF\u91CD\u590D",
          Side: "\u9762",
          Size: "\u5927\u5C0F",
          "Size Attenuation": "\u5927\u5C0F\u8870\u51CF",
          "Flat Shading": "\u5E73\u9762\u7740\u8272",
          Blending: "\u6DF7\u5408",
          Opacity: "\u900F\u660E\u5EA6",
          Transparent: "\u900F\u660E\u6027",
          "Alpha Test": "\u03B1\u6D4B\u8BD5",
          "Depth Test": "\u6DF1\u5EA6\u6D4B\u8BD5",
          "Depth Write": "\u6DF1\u5EA6\u7F13\u51B2",
          Wireframe: "\u7EBF\u6846"
        },
        Animations: "\u52A8\u753B",
        animation: {
          Play: "\u64AD\u653E",
          Pause: "\u6682\u505C",
          Continue: "\u7EE7\u7EED",
          Stop: "\u505C\u6B62",
          "Time scale": "\u65F6\u95F4\u7F29\u653E"
        },
        Script: "\u811A\u672C",
        script: {
          Edit: "\u7F16\u8F91",
          Remove: "\u79FB\u9664",
          New: "\u65B0\u5EFA",
          "Please enter the script name": "\u8BF7\u8F93\u5165\u811A\u672C\u540D\u79F0",
          "The script name already exists": "\u811A\u672C\u540D\u79F0\u5DF2\u5B58\u5728"
        },
        "Scene drawing": "\u573A\u666F\u56FE\u7EB8",
        drawing: {
          "Click to select or drag the drawing to this area": "\u70B9\u51FB\u9009\u62E9\u6216\u62D6\u62FD\u56FE\u7EB8\u5230\u6B64\u533A\u57DF"
        },
        Particle: "\u7C92\u5B50",
        particle: {
          Attributes: "\u5C5E\u6027",
          Initializers: "\u521D\u59CB\u8BBE\u5B9A",
          Behaviours: "\u884C\u4E3A",
          "Total Emit Times": "\u603B\u53D1\u5C04\u6B21\u6570",
          "Emitter Damping": "\u53D1\u5C04\u963B\u5C3C",
          Duration: "\u6301\u7EED\u65F6\u95F4",
          "Quantitative range": "\u6570\u91CF\u8303\u56F4",
          "The number range of emitted particles": "\u53D1\u5C04\u7C92\u5B50\u7684\u6570\u91CF\u8303\u56F4",
          "Time interval": "\u65F6\u95F4\u95F4\u9694",
          "The time interval between each particle emission": "\u6BCF\u6B21\u7C92\u5B50\u53D1\u5C04\u4E4B\u95F4\u7684\u65F6\u95F4\u95F4\u9694",
          Mass: "\u8D28\u91CF",
          Average: "\u5E73\u5747",
          "Determines whether to average the mass value": "\u786E\u5B9A\u662F\u5426\u5BF9\u8D28\u91CF\u503C\u8FDB\u884C\u5E73\u5747",
          Life: "\u751F\u547D\u5468\u671F",
          "Determines whether to average the life value": "\u786E\u5B9A\u662F\u5426\u5BF9\u5BFF\u547D\u503C\u8FDB\u884C\u5E73\u5747",
          Radius: "\u534A\u5F84",
          "Determines whether to average the radius value": "\u786E\u5B9A\u662F\u5426\u5BF9\u534A\u5F84\u503C\u8FDB\u884C\u5E73\u5747",
          Rotation: "\u65CB\u8F6C",
          "Follow parent": "\u8DDF\u968F\u7236\u7EA7",
          "Determines if we should use the emitter's rotation as the starting rotation": "\u786E\u5B9A\u662F\u5426\u4F7F\u7528\u53D1\u5C04\u5668\u7684\u65CB\u8F6C\u4F5C\u4E3A\u8D77\u59CB\u65CB\u8F6C",
          "Generation region": "\u751F\u6210\u533A\u57DF",
          Type: "\u7C7B\u578B",
          Box: "\u76D2",
          Line: "\u7EBF",
          Mesh: "\u6A21\u578B",
          Point: "\u70B9",
          Sphere: "\u7403",
          "Start point": "\u8D77\u70B9",
          "End point": "\u7EC8\u70B9",
          Velocity: "\u901F\u5EA6",
          "Velocity radius": "\u901F\u5EA6\u534A\u5F84",
          Direction: "\u65B9\u5411",
          Radial: "\u5F84\u5411",
          Polar: "\u6781\u5750\u6807",
          Theta: "\u4FEF\u4EF0\u89D2",
          Phi: "\u65B9\u4F4D\u89D2",
          Vector: "\u77E2\u91CF",
          Body: "\u4E3B\u4F53",
          Picture: "\u56FE\u7247",
          "Mesh source": "\u6A21\u578B\u6765\u6E90",
          "Built-in": "\u5185\u7F6E",
          "A behaviour which mutates the color of a particle over time": "\u968F\u65F6\u95F4\u6539\u53D8\u7C92\u5B50\u989C\u8272\u7684\u884C\u4E3A",
          "Start color": "\u8D77\u59CB\u989C\u8272",
          "End color": "\u7ED3\u675F\u989C\u8272",
          Easing: "\u7F13\u52A8",
          "Ease linear": "\u7EBF\u6027\u7F13\u52A8",
          "Ease in quad": "\u4E8C\u6B21\u65B9\u7F13\u5165",
          "Ease out quad": "\u4E8C\u6B21\u65B9\u7F13\u51FA",
          "Ease in out quad": "\u4E8C\u6B21\u65B9\u7F13\u5165\u7F13\u51FA",
          "Ease in cubic": "\u4E09\u6B21\u65B9\u7F13\u5165",
          "Ease out cubic": "\u4E09\u6B21\u65B9\u7F13\u51FA",
          "Ease in out cubic": "\u4E09\u6B21\u65B9\u7F13\u5165\u7F13\u51FA",
          "Ease in quart": "\u56DB\u6B21\u65B9\u7F13\u5165",
          "Ease out quart": "\u56DB\u6B21\u65B9\u7F13\u51FA",
          "Ease in out quart": "\u56DB\u6B21\u65B9\u7F13\u5165\u7F13\u51FA",
          "Ease in sine": "\u6B63\u5F26\u7F13\u5165",
          "Ease out sine": "\u6B63\u5F26\u7F13\u51FA",
          "Ease in out sine": "\u6B63\u5F26\u7F13\u5165\u7F13\u51FA",
          "Ease in expo": "\u6307\u6570\u7F13\u5165",
          "Ease out expo": "\u6307\u6570\u7F13\u51FA",
          "Ease in out expo": "\u6307\u6570\u7F13\u5165\u7F13\u51FA",
          "Ease in circ": "\u5706\u5F62\u7F13\u5165",
          "Ease out circ": "\u5706\u5F62\u7F13\u51FA",
          "Ease in out circ": "\u5706\u5F62\u7F13\u5165\u7F13\u51FA",
          "Ease in back": "\u56DE\u5F39\u7F13\u5165",
          "Ease out back": "\u56DE\u5F39\u7F13\u51FA",
          "Ease in out back": "\u56DE\u5F39\u7F13\u5165\u7F13\u51FA",
          Scale: "\u7F29\u653E",
          "Start scale": "\u8D77\u59CB\u7F29\u653E",
          "End scale": "\u7ED3\u675F\u7F29\u653E",
          "Behaviour that applies an alpha transition effect to particles": "\u5BF9\u7C92\u5B50\u5E94\u7528alpha\u8FC7\u5EA6\u6548\u679C",
          "Start alpha": "\u8D77\u59CBAlpha",
          "End alpha": "\u7ED3\u675FAlpha",
          Force: "\u529B",
          "Behaviour that forces particles along a specific axis": "\u8FEB\u4F7F\u7C92\u5B50\u6CBF\u7279\u5B9A\u8F74\u7EBF\u8FD0\u52A8\u7684\u884C\u4E3A",
          Rotate: "\u65CB\u8F6C",
          "Random drift": "\u968F\u673A\u6F02\u79FB",
          "Random force": "\u968F\u673A\u529B",
          Delay: "\u5EF6\u8FDF",
          "Behaviour that causes particles to drift to random coordinates in 3D space": "\u4F7F\u7C92\u5B50\u5728\u4E09\u7EF4\u7A7A\u95F4\u4E2D\u968F\u673A\u5750\u6807\u6F02\u79FB\u7684\u884C\u4E3A",
          Spring: "\u5F39\u8DF3",
          "Behaviour that causes particles to spring": "\u4F7F\u7C92\u5B50\u5F39\u8DF3\u7684\u884C\u4E3A",
          Factor: "\u7CFB\u6570",
          Friction: "\u6469\u64E6",
          Attraction: "\u5438\u5F15\u529B",
          "Behaviour that causes particles to be attracted to a target position": "\u4F7F\u7C92\u5B50\u88AB\u5438\u5F15\u5230\u76EE\u6807\u4F4D\u7F6E\u7684\u884C\u4E3A",
          "Target position": "\u76EE\u6807\u4F4D\u7F6E",
          Collision: "\u78B0\u649E",
          "Behaviour that causes particles to move away from other particles they collide with": "\u4F7F\u7C92\u5B50\u8FDC\u79BB\u4E0E\u5176\u78B0\u649E\u7684\u5176\u4ED6\u7C92\u5B50\u7684\u884C\u4E3A",
          "Mass related": "\u8D28\u91CF\u76F8\u5173",
          "Consider mass when calculating collision displacement": "\u5728\u8BA1\u7B97\u78B0\u649E\u4F4D\u79FB\u65F6\u8003\u8651\u8D28\u91CF"
        },
        Billboard: "\u5E7F\u544A\u724C",
        billboard: {
          Image: "\u56FE\u7247",
          "Set top": "\u7F6E\u9876",
          Margin: "\u95F4\u8DDD",
          Position: "\u4F4D\u7F6E",
          Left: "\u5DE6",
          Right: "\u53F3",
          Top: "\u4E0A",
          Bottom: "\u4E0B",
          Center: "\u5C45\u4E2D",
          Text: "\u6587\u672C",
          Content: "\u5185\u5BB9",
          Size: "\u5927\u5C0F",
          Color: "\u989C\u8272",
          Weight: "\u7C97\u7EC6",
          Italic: "\u659C\u4F53",
          "Line gap": "\u884C\u8DDD",
          Padding: "\u5185\u8FB9\u8DDD",
          Align: "\u6C34\u5E73\u5BF9\u9F50",
          "Vertical align": "\u5782\u76F4\u5BF9\u9F50",
          "Stroke width": "\u63CF\u8FB9\u5BBD\u5EA6",
          "Stroke color": "\u63CF\u8FB9\u989C\u8272",
          Fill: "\u80CC\u666F\u586B\u5145",
          "Fill color": "\u586B\u5145\u989C\u8272"
        },
        "Html panel": "Html\u9762\u677F",
        htmlPanel: {
          Content: "\u5185\u5BB9"
        }
      },
      assets: {
        "Drawing library": "\u56FE\u7EB8\u5E93",
        "Scene library": "\u573A\u666F\u5E93"
      }
    },
    setting: {
      Setting: "\u8BBE\u7F6E",
      Shortcuts: "\u5FEB\u6377\u952E",
      shortcuts: {
        "Please press a key": "\u8BF7\u6309\u4E0B\u4E00\u4E2A\u952E\u4F4D",
        Translate: "\u79FB\u52A8",
        Rotate: "\u65CB\u8F6C",
        Scale: "\u7F29\u653E",
        Undo: "\u64A4\u9500",
        Redo: "\u91CD\u505A",
        Focus: "\u805A\u7126"
      },
      "System Setting": "\u7CFB\u7EDF\u8BBE\u7F6E",
      system: {
        "No system Settings are available": "\u6682\u65E0\u7CFB\u7EDF\u8BBE\u7F6E\u9879"
      },
      "Preview Setting": "\u9884\u89C8\u8BBE\u7F6E",
      preview: {
        "Roaming character": "\u6F2B\u6E38\u89D2\u8272"
      }
    },
    core: {
      "Any unsaved data will be lost. Are you sure?": "\u4EFB\u4F55\u672A\u4FDD\u5B58\u7684\u6570\u636E\u90FD\u5C06\u4E22\u5931\u3002\u4F60\u786E\u5B9A\u5417?",
      "Any unsaved data in this scenario will be lost. Do you want to continue?": "\u4EFB\u4F55\u672A\u4FDD\u5B58\u7684\u6570\u636E\u90FD\u5C06\u4E22\u5931\u3002\u4F60\u60F3\u7EE7\u7EED\u5417?",
      editor: {
        "Default Camera": "\u9ED8\u8BA4\u76F8\u673A",
        "Default Scene": "\u9ED8\u8BA4\u573A\u666F"
      }
    },
    other: {
      warning: "\u8B66\u544A",
      Tips: "\u63D0\u793A",
      Ok: "\u786E\u5B9A",
      Cancel: "\u53D6\u6D88",
      undo: "\u64A4\u9500",
      redo: "\u91CD\u505A",
      delete: "\u5220\u9664",
      Action: "\u64CD\u4F5C",
      Version: "\u7248\u672C",
      Loading: "\u8BF7\u7A0D\u540E",
      Load: "\u52A0\u8F7D",
      Open: "\u5F00\u542F",
      Close: "\u5173\u95ED",
      Enable: "\u542F\u7528",
      Minimum: "\u6700\u5C0F\u503C",
      Maximum: "\u6700\u5927\u503C",
      Width: "\u5BBD\u5EA6",
      Height: "\u9AD8\u5EA6",
      Depth: "\u6DF1\u5EA6",
      Coordinate: "\u5750\u6807",
      Apply: "\u5E94\u7528",
      "Query failed": "\u67E5\u8BE2\u5931\u8D25",
      "Related document": "\u76F8\u5173\u6587\u6863",
      Copy: "\u590D\u5236",
      Focus: "\u805A\u7126",
      Support: "\u652F\u6301",
      Upload: "\u4E0A\u4F20",
      Debug: "\u8C03\u8BD5"
    },
    prompt: {
      "Disable this function in the demonstration environment!": "\u6F14\u793A\u73AF\u5883\u4E0B\u7981\u7528\u8BE5\u529F\u80FD\uFF01",
      "The project is created successfully. Do you want to enter?": "\u9879\u76EE\u521B\u5EFA\u6210\u529F\uFF0C\u662F\u5426\u8FDB\u5165\uFF1F",
      "Failed to save the cover image": "\u5C01\u9762\u56FE\u4FDD\u5B58\u5931\u8D25",
      "Drag or double click to add to scene": "\u62D6\u62FD\u6216\u53CC\u51FB\u6DFB\u52A0\u81F3\u573A\u666F\u4E2D",
      "Right-click on the preview": "\u53F3\u952E\u70B9\u51FB\u9884\u89C8",
      "No object selected.": "\u672A\u9009\u62E9\u4EFB\u4F55\u5BF9\u8C61\u3002",
      "No geometric data for the time being": "\u6682\u65E0\u51E0\u4F55\u6570\u636E",
      "No material data for the time being": "\u6682\u65E0\u6750\u8D28\u6570\u636E",
      "No animation data for the time being": "\u6682\u65E0\u52A8\u753B\u6570\u636E",
      "The selected object doesn't have geometry.": "\u6240\u9009\u5BF9\u8C61\u6CA1\u6709\u51E0\u4F55\u4F53\u3002",
      "No mesh selected": "\u672A\u9009\u62E9Mesh",
      "The Undo/Redo History will be cleared. Are you sure?": "\u64A4\u6D88/\u91CD\u505A \u5386\u53F2\u8BB0\u5F55\u5C06\u88AB\u6E05\u9664\u3002\u4F60\u786E\u5B9A\u5417?",
      "The history will be preserved across sessions. This can have an impact on performance when working with textures.": "\u5386\u53F2\u8BB0\u5F55\u5C06\u5728\u591A\u4E2A\u4F1A\u8BDD\u4E4B\u95F4\u4FDD\u7559\u3002\u8FD9\u53EF\u80FD\u4F1A\u5F71\u54CD\u5904\u7406\u7EB9\u7406\u65F6\u7684\u6027\u80FD\u3002",
      "Import of glTF asset not possible. Only versions >= 2.0 are supported. Please try to upgrade the file to glTF 2.0 using glTF-Pipeline": "\u65E0\u6CD5\u5BFC\u5165gltf\u8D44\u4EA7\u3002\u4EC5\u652F\u6301\u5927\u4E8E\u7B49\u4E8E2.0\u7684\u7248\u672C\u3002\u8BF7\u5C1D\u8BD5\u4F7F\u7528gltf-Pipeline\u5C06\u6587\u4EF6\u5347\u7EA7\u5230gltf 2.0",
      "Are you sure to delete the scene?": "\u60A8\u786E\u5B9A\u8981\u5220\u9664\u8BE5\u573A\u666F\u5417\uFF1F",
      "Are you sure to update the scene?": "\u786E\u5B9A\u66F4\u65B0\u8BE5\u573A\u666F\u5417\uFF1F",
      Uploading: "\u6B63\u5728\u4E0A\u4F20\u4E2D",
      "Please try again later!": "\u8BF7\u7A0D\u540E\u91CD\u8BD5\uFF01",
      "Load fail,Please try again later!": "\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",
      "There are grammatical errors!": "\u5B58\u5728\u8BED\u6CD5\u9519\u8BEF\uFF01",
      "Saved successfully!": "\u4FDD\u5B58\u6210\u529F\uFF01",
      "Parameter error!": "\u53C2\u6570\u9519\u8BEF\uFF01",
      "Parse failed": "\u89E3\u6790\u5931\u8D25",
      "Related modules are under development, unstable versions.": "\u76F8\u5173\u6A21\u5757\u6B63\u5728\u5F00\u53D1\u4E2D\uFF0C\u975E\u7A33\u5B9A\u7248\u672C\u3002",
      "Left click to confirm the drawing point, and right click to complete the drawing.": "\u5355\u51FB\u5DE6\u952E\u786E\u8BA4\u7ED8\u5236\u70B9,\u5355\u51FB\u53F3\u952E\u5B8C\u6210\u6B64\u6B21\u7ED8\u5236",
      "Your browser does not support the Clipboard API, please use another browser": "\u60A8\u7684\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Clipboard API\uFF0C\u8BF7\u4F7F\u7528\u5176\u4ED6\u6D4F\u89C8\u5668",
      "Successfully copied to clipboard": "\u5DF2\u6210\u529F\u590D\u5236\u5230\u526A\u8D34\u677F",
      "Failed to copy to clipboard": "\u590D\u5236\u5230\u526A\u8D34\u677F\u5931\u8D25\u3002",
      "Please enter the animation name": "\u8BF7\u8F93\u5165\u52A8\u753B\u540D\u79F0",
      "The name already exists": "\u8BE5\u540D\u79F0\u5DF2\u5B58\u5728",
      "Failed to create animation": "\u521B\u5EFA\u52A8\u753B\u5931\u8D25",
      "Please select an animation": "\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u52A8\u753B",
      "The animation is running, please stop the animation before performing operations": "\u5F53\u524D\u52A8\u753B\u6B63\u5728\u8FD0\u884C\u4E2D\uFF0C\u8BF7\u5148\u505C\u6B62\u52A8\u753B\u518D\u8FDB\u884C\u64CD\u4F5C",
      "Can not be applied to the current object": "\u65E0\u6CD5\u5E94\u7528\u81F3\u5F53\u524D\u7269\u4F53",
      "Please enter the text": "\u8BF7\u8F93\u5165\u6587\u672C",
      "Click to select or drag the file to this area": "\u70B9\u51FB\u9009\u62E9\u6216\u62D6\u62FD\u6587\u4EF6\u5230\u6B64\u533A\u57DF",
      "Uploading a new file will completely overwrite the original content, do you want to continue?": "\u4E0A\u4F20\u65B0\u6587\u4EF6\u5C06\u5B8C\u5168\u8986\u76D6\u539F\u6765\u7684\u5185\u5BB9\uFF0C\u662F\u5426\u7EE7\u7EED\uFF1F",
      "Are you sure you want to delete this resource?": "\u60A8\u786E\u5B9A\u8981\u5220\u9664\u8BE5\u8D44\u6E90\u5417\uFF1F",
      "Are you sure you want to delete it?": "\u60A8\u786E\u5B9A\u8981\u5220\u9664\u5417\uFF1F",
      "Please enter a data source name": "\u8BF7\u8F93\u5165\u6570\u636E\u6E90\u540D\u79F0",
      "Please enter a name for the dataset": "\u8BF7\u8F93\u5165\u6570\u636E\u96C6\u540D\u79F0",
      "Please enter a grouping name for the dataset": "\u8BF7\u8F93\u5165\u6570\u636E\u96C6\u5206\u7EC4\u540D\u79F0",
      "This format is not supported, please upload again! Supported formats are:": "\u4E0D\u652F\u6301\u8BE5\u683C\u5F0F\uFF0C\u8BF7\u91CD\u65B0\u4E0A\u4F20\uFF01\u652F\u6301\u683C\u5F0F\u4E3A\uFF1A",
      "The entry can not be null": "\u8BE5\u9879\u4E0D\u80FD\u4E3A\u7A7A",
      "Only Chinese characters, Chinese and English case, numbers, and underscores can be included": "\u53EA\u80FD\u5305\u542B\u6C49\u5B57\u3001\u4E2D\u82F1\u6587\u5927\u5C0F\u5199\u3001\u6570\u5B57\u548C\u4E0B\u5212\u7EBF",
      "Failed to upload": "\u4E0A\u4F20\u5931\u8D25",
      "Success to upload": "\u4E0A\u4F20\u6210\u529F",
      "Success to update": "\u66F4\u65B0\u6210\u529F",
      "Success to delete": "\u5220\u9664\u6210\u529F",
      "Screenshots fail": "\u622A\u56FE\u5931\u8D25"
    },
    scene: {
      "All Projects": "\u5168\u90E8\u5DE5\u7A0B",
      Type: "\u573A\u666F\u7C7B\u578B",
      Name: "\u573A\u666F\u540D\u79F0",
      Introduction: "\u573A\u666F\u8BF4\u660E",
      Classification: "\u573A\u666F\u5206\u7C7B",
      "Project type": "\u9879\u76EE\u7C7B\u578B",
      "Cover Picture": "\u5C01\u9762",
      Screenshot: "\u622A\u56FE",
      "Include drawings": "\u5305\u542B\u56FE\u7EB8",
      "Scene data volume": "\u573A\u666F\u6570\u636E\u91CF",
      "Create time": "\u521B\u5EFA\u65F6\u95F4",
      "Update time": "\u66F4\u65B0\u65F6\u95F4",
      "Get the scene data": "\u83B7\u53D6\u573A\u666F\u6570\u636E\u4E2D",
      "Failed to get scene data": "\u83B7\u53D6\u573A\u666F\u6570\u636E\u5931\u8D25",
      "Generate scene data, please wait": "\u751F\u6210\u573A\u666F\u6570\u636E\uFF0C\u8BF7\u7A0D\u540E",
      "Scene data is being regenerated, please wait": "\u573A\u666F\u6570\u636E\u6B63\u5728\u91CD\u65B0\u751F\u6210\uFF0C\u8BF7\u7A0D\u540E",
      "Scene information is being saved": "\u573A\u666F\u4FE1\u606F\u4FDD\u5B58\u4E2D",
      "Getting texture": "\u6B63\u5728\u83B7\u53D6\u8D34\u56FE",
      "Getting geometries": "\u6B63\u5728\u83B7\u53D6\u51E0\u4F55\u4F53\u6570\u636E",
      "Getting models": "\u6B63\u5728\u83B7\u53D6\u6A21\u578B",
      "Parsing to editor": "\u6B63\u5728\u89E3\u6790\u81F3\u7F16\u8F91\u5668\u4E2D",
      "Loading completed!": "\u52A0\u8F7D\u5B8C\u6210\uFF01",
      "Failed to save project!": "\u4FDD\u5B58\u5DE5\u7A0B\u5931\u8D25\uFF01",
      "Scene is packing...": "\u573A\u666F\u6B63\u5728\u6253\u5305...",
      "Scene is unpacking...": "\u573A\u666F\u6B63\u5728\u89E3\u5305...",
      "Scene is being compressed...": "\u573A\u666F\u6B63\u5728\u538B\u7F29...",
      "The project does not exist!": "\u8BE5\u5DE5\u7A0B\u4E0D\u5B58\u5728!"
    },
    drawing: {
      Drawing: "\u56FE\u7EB8",
      "Get the drawing data": "\u83B7\u53D6\u56FE\u7EB8\u6570\u636E\u4E2D",
      "This operation will overwrite the current drawing, and any unsaved data will be lost. Do you want to continue?": "\u6B64\u64CD\u4F5C\u4F1A\u8986\u76D6\u5F53\u524D\u56FE\u7EB8\uFF0C\u4EFB\u4F55\u672A\u4FDD\u5B58\u7684\u6570\u636E\u90FD\u5C06\u4E22\u5931\uFF0C\u662F\u5426\u7EE7\u7EED\uFF1F",
      "adds the current model tag": "\u65B0\u589E\u5F53\u524D\u6A21\u578B\u6807\u8BB0",
      "Please select the model you want to tag": "\u8BF7\u9009\u62E9\u60A8\u60F3\u8981\u6807\u8BB0\u7684\u6A21\u578B",
      "The current model has been tagged": "\u5F53\u524D\u6A21\u578B\u5DF2\u88AB\u6807\u8BB0",
      "Left-drag to add a mark": "\u6309\u4F4F\u5DE6\u952E\u62D6\u52A8\u4EE5\u6DFB\u52A0\u6807\u8BB0",
      "drawing reset": "\u56FE\u7EB8\u590D\u4F4D",
      "Are you sure you want to delete the drawing?": "\u786E\u5B9A\u8981\u5220\u9664\u56FE\u7EB8\u5417\uFF1F",
      "Select the mark whose color you want to change!": "\u8BF7\u9009\u62E9\u8981\u4FEE\u6539\u989C\u8272\u7684\u6807\u8BB0\uFF01",
      "Please upload the drawing file": "\u8BF7\u4E0A\u4F20\u56FE\u7EB8\u6587\u4EF6",
      "This format is not supported, please upload again! Supported formats are:": "\u4E0D\u652F\u6301\u8BE5\u683C\u5F0F\uFF0C\u8BF7\u91CD\u65B0\u4E0A\u4F20\uFF01\u652F\u6301\u683C\u5F0F\u4E3A\uFF1A",
      toolbar: {
        "Mark color": "\u6807\u8BB0\u989C\u8272",
        Reset: "\u590D\u4F4D",
        Layer: "\u56FE\u5C42",
        "Add mark": "\u65B0\u589E\u6807\u8BB0",
        Delete: "\u5220\u9664",
        Setting: "\u8BBE\u7F6E"
      }
    },
    bim: {
      "BIM lightweight": "BIM\u8F7B\u91CF\u5316",
      "BIM lightweight is in progress": "BIM\u8F7B\u91CF\u5316\u6B63\u5728\u8FDB\u884C\u4E2D",
      "BIM lightweight completed": "BIM\u8F7B\u91CF\u5316\u5B8C\u6210",
      "BIM lightweight failed": "BIM\u8F7B\u91CF\u5316\u5931\u8D25",
      Thumbnail: "\u7F29\u7565\u56FE",
      "BIM file": "BIM\u6587\u4EF6",
      "Click or drag the file to this area.Supported formats are:": "\u70B9\u51FB\u6216\u8005\u62D6\u52A8\u6587\u4EF6\u5230\u8BE5\u533A\u57DF\uFF0C\u652F\u6301\u683C\u5F0F\u4E3A\uFF1A",
      "File name": "\u6587\u4EF6\u540D",
      "Please enter the BIM file name": "\u8BF7\u8F93\u5165BIM\u6587\u4EF6\u540D\u79F0",
      "Please upload the BIM file": "\u8BF7\u4E0A\u4F20BIM\u6587\u4EF6",
      "Upload and lightweight": "\u4E0A\u4F20\u5E76\u8F7B\u91CF\u5316",
      "Failed to upload thumbnail": "\u7F29\u7565\u56FE\u4E0A\u4F20\u5931\u8D25",
      "Failed to upload BIM file": "BIM\u6587\u4EF6\u4E0A\u4F20\u5931\u8D25",
      In: "\u7528\u65F6",
      seconds: "\u79D2",
      "Whether to load the BIM model into the scene?": "\u662F\u5426\u52A0\u8F7D\u8BE5BIM\u6A21\u578B\u81F3\u573A\u666F\u4E2D\uFF1F",
      "New lightweight BIM model received, do you want to view it?": "\u63A5\u6536\u5230\u65B0\u7684\u8F7B\u91CF\u5316BIM\u6A21\u578B\uFF0C\u662F\u5426\u67E5\u770B\uFF1F",
      "Conversion configuration": "\u8F6C\u6362\u914D\u7F6E",
      "Extreme lightweight": "\u6781\u81F4\u8F7B\u91CF\u5316",
      "Export Property": "\u5BFC\u51FA\u5C5E\u6027",
      "Conversion view": "\u8F6C\u6362\u89C6\u56FE",
      "View name": "\u89C6\u56FE\u540D\u79F0",
      "Please enter the conversion view name": "\u8BF7\u8F93\u5165\u8F6C\u6362\u89C6\u56FE\u540D\u79F0",
      "Display style": "\u89C6\u89C9\u6837\u5F0F",
      Colour: "\u7740\u8272",
      Realistic: "\u771F\u5B9E",
      "View default": "\u89C6\u56FE\u9ED8\u8BA4",
      "Coordinate reference": "\u5750\u6807\u53C2\u8003",
      Origin: "\u539F\u70B9",
      "Project base point": "\u9879\u76EE\u57FA\u70B9",
      "Measuring point": "\u6D4B\u91CF\u70B9"
    },
    cad: {
      "CAD parse": "CAD\u89E3\u6790",
      "CAD upload and parse": "CAD\u4E0A\u4F20\u89E3\u6790",
      "CAD file": "CAD \u6587\u4EF6",
      "Upload and parse": "\u4E0A\u4F20\u5E76\u89E3\u6790",
      "CAD parse is in progress": "CAD\u6B63\u5728\u89E3\u6790\u4E2D",
      "Failed to upload CAD file": "\u4E0A\u4F20CAD\u6587\u4EF6\u5931\u8D25",
      "CAD parse completed": "CAD\u89E3\u6790\u5B8C\u6210",
      "Do you want to load the preview?": "\u662F\u5426\u52A0\u8F7D\u9884\u89C8\uFF1F",
      "CAD parse failed": "CAD\u89E3\u6790\u5931\u8D25"
    },
    preview: {
      "Scene Tree": "\u573A\u666F\u6811",
      "Main view": "\u4E3B\u89C6\u89D2",
      "Auto rotation": "\u81EA\u52A8\u65CB\u8F6C",
      Cutting: "\u5256\u5207",
      Measure: "\u6D4B\u91CF",
      Distance: "\u8DDD\u79BB",
      Area: "\u9762\u79EF",
      Angle: "\u89D2\u5EA6",
      "Clear measuring result": "\u6E05\u7A7A\u6D4B\u91CF\u7ED3\u679C",
      Explode: "\u7206\u70B8",
      Roaming: "\u6F2B\u6E38",
      "Mini map": "\u5C0F\u5730\u56FE",
      Settings: "\u8BBE\u7F6E",
      "Rotational speed": "\u65CB\u8F6C\u901F\u5EA6",
      "Explode scalar": "\u7206\u70B8\u56E0\u5B50",
      "Please select initial position": "\u8BF7\u9009\u62E9\u521D\u59CB\u4F4D\u7F6E"
    },
    plugin: {
      "Optional plug-in": "\u53EF\u9009\u63D2\u4EF6",
      gltfHandler: {
        "The model is being optimized...": "\u6A21\u578B\u6B63\u5728\u4F18\u5316\u4E2D...",
        "Select the.glb/.gltf file": "\u9009\u62E9.glb/.gltf\u6587\u4EF6",
        "Batch processing is supported (up to 10)": "\u652F\u6301\u6279\u91CF\u5904\u7406(\u6700\u591A10\u4E2A)",
        "You can upload a maximum of 10 files": "\u6700\u591A\u53EA\u80FD\u4E0A\u4F2010\u4E2A\u6587\u4EF6",
        Compress: "\u538B\u7F29\u65B9\u5F0F",
        "Floating point compression method.": "\u6D6E\u70B9\u538B\u7F29\u65B9\u6CD5\u3002",
        compresses: "\u538B\u7F29",
        "Meshopt compression level": "Meshopt\u538B\u7F29\u7EA7\u522B",
        Instance: "\u5B9E\u4F8B\u5316\u7F51\u683C",
        "Use GPU instancing with shared mesh references.": "\u4F7F\u7528GPU\u5B9E\u4F8B\u5316\u6280\u672F\u5171\u4EAB\u7F51\u683C\u5F15\u7528",
        "Instance min": "\u5B9E\u4F8B\u5316\u7F51\u683C\u754C\u9650",
        "Number of instances required for instancing.": "\u5B9E\u4F8B\u5316\u7F51\u683C\u6240\u9700\u7684\u5B9E\u4F8B\u6570,\u5B9E\u4F8B\u6570\u4F4E\u4E8E\u8BE5\u503C\u7684\u7F51\u683C\u5C06\u4E0D\u4F1A\u5B9E\u4F8B\u5316",
        Flatten: "\u5C55\u5E73\u573A\u666F\u6811",
        "Flatten scene graph.": "\u5C06\u573A\u666F\u5185\u5B50\u6A21\u578B\u5BF9\u8C61\u5168\u90E8\u5C55\u5E73\u5230\u573A\u666F\u6839\u8282\u70B9\u3002",
        "This item cannot be closed when opening Join": "\u5F00\u542F\u5408\u5E76\u7F51\u683C\u65F6\u6B64\u9879\u65E0\u6CD5\u5173\u95ED",
        Join: "\u5408\u5E76\u7F51\u683C",
        "Join meshes and reduce draw calls.": "\u5408\u5E76\u7F51\u683C\u4EE5\u51CF\u5C11\u6E32\u67D3\u8C03\u7528\uFF0C\u5408\u5E76\u540E\u7684\u7F51\u683C\u65E0\u6CD5\u5355\u72EC\u9009\u4E2D\u3002",
        "Prerequisites: Flatten is enabled": "\u524D\u7F6E\u6761\u4EF6\uFF1A\u5F00\u542F\u5C55\u5E73\u573A\u666F\u6811",
        Palette: "\u5408\u5E76\u7EB9\u7406",
        "Creates palette textures and merges materials.": "\u521B\u5EFA\u8C03\u8272\u677F\u7EB9\u7406\u5E76\u5408\u5E76\u6750\u8D28\u3002",
        "Palette min": "\u5408\u5E76\u7EB9\u7406\u754C\u9650",
        "Minimum number of blocks in the palette texture. If fewer unique material values are found, no palettes will be generated.": "\u5408\u5E76\u7EB9\u7406\u6240\u9700\u7684\u7EB9\u7406\u6570,\u7EB9\u7406\u6570\u4F4E\u4E8E\u8BE5\u503C\u5C06\u4E0D\u4F1A\u5408\u5E76",
        Prune: "\u4FEE\u526A",
        "Removes properties from the file if they are not referenced by a Scene.": "\u4ECE\u6587\u4EF6\u4E2D\u5220\u9664\u672A\u88AB\u573A\u666F\u5F15\u7528\u7684\u5C5E\u6027\u3002",
        "Prune attributes": "\u4FEE\u526A\u9876\u70B9",
        "Whether to prune unused vertex attributes.": "\u662F\u5426\u4FEE\u526A\u672A\u4F7F\u7528\u7684\u9876\u70B9\u5C5E\u6027",
        "Prune leaves": "\u4FEE\u526A\u5B50\u8282\u70B9",
        "Whether to prune empty leaf nodes.": "\u662F\u5426\u4FEE\u526A\u7A7A\u7684\u53F6\u5B50\u8282\u70B9",
        "Prune solid textures": "\u4FEE\u526A\u7EB9\u7406",
        "Whether to prune solid (single-color) textures,converting them to material factors.": "\u662F\u5426\u4FEE\u526A\u5B9E\u4F53(\u5355\u8272)\u7EB9\u7406\uFF0C\u5C06\u5176\u8F6C\u6362\u4E3A\u6750\u8D28\u5143\u7D20",
        Weld: "\u5408\u5E76\u540C\u4F4D\u9876\u70B9",
        "Merge equivalent vertices.": "\u5408\u5E76\u6309\u4F4D\u76F8\u540C\u7684\u9876\u70B9\u3002\u5408\u5E76\u548C\u7D22\u5F15\u540E\uFF0C\u9876\u70B9\u4E4B\u95F4\u7684\u6570\u636E\u5171\u4EAB\u6548\u7387\u66F4\u9AD8\u3002\u6587\u4EF6\u5927\u5C0F\u53EF\u4EE5\u51CF\u5C0F\uFF0CGPU \u53EF\u4EE5\u66F4\u9AD8\u6548\u5730\u4F7F\u7528\u9876\u70B9\u7F13\u5B58\u3002",
        "This item cannot be closed when opening Simplify": "\u5F00\u542F\u7B80\u5316\u7F51\u683C\u65F6\u6B64\u9879\u65E0\u6CD5\u5173\u95ED",
        Simplify: "\u7B80\u5316\u7F51\u683C",
        "Simplify mesh geometry with meshoptimizer.": "\u57FA\u4E8E meshoptimizer \u7684\u7B80\u5316\u7B97\u6CD5\uFF0C\u751F\u6210\u5177\u6709\u8F83\u5C11\u4E09\u89D2\u5F62\u548C\u9876\u70B9\u7684\u7F51\u683C\u3002\u7B80\u5316\u662F\u6709\u635F\u7684\uFF0C\u4F46\u8BE5\u7B97\u6CD5\u65E8\u5728\u9488\u5BF9\u7ED9\u5B9A\u7684\u53C2\u6570\u5C3D\u53EF\u80FD\u5730\u4FDD\u6301\u89C6\u89C9\u8D28\u91CF\u3002",
        "Prerequisites: Weld is enabled": "\u524D\u7F6E\u6761\u4EF6\uFF1A\u5F00\u542F\u5408\u5E76\u540C\u4F4D\u9876\u70B9",
        "Simplify error": "\u7B80\u5316\u8BEF\u5DEE\u754C\u9650",
        "Simplification error tolerance, as a fraction of mesh extent.": "\u7B80\u5316\u7F51\u683C\u8BEF\u5DEE\u5BB9\u5FCD\u5EA6\uFF0C\u4EE5\u7F51\u683C\u5C3A\u5BF8\u7684\u767E\u5206\u6BD4\u8868\u793A",
        "Simplify lock border": "\u7B80\u5316\u9501\u5B9A\u8FB9\u754C",
        "Whether to lock topological borders of the mesh.": "\u662F\u5426\u9501\u5B9A\u7F51\u683C\u7684\u62D3\u6251\u8FB9\u754C\uFF0C\u62D3\u6251\u7ED3\u6784\uFF08\u5C24\u5176\u662F\u5206\u5272\u9876\u70B9\uFF09\u4F1A\u9650\u5236\u7B80\u5316\u5668",
        "Simplify ratio": "\u7B80\u5316\u6BD4\u7387",
        "Target ratio (0-1) of vertices to keep.": "\u8981\u4FDD\u7559\u7684\u9876\u70B9\u7684\u6BD4\u7387\uFF080-1\uFF09",
        "Texture compress": "\u7EB9\u7406\u538B\u7F29",
        "AVIF and WebP optimize transfer size;": "AVIF\u548CWebP\u4F18\u5316\u4F20\u8F93\u5927\u5C0F;",
        "Auto Compresses in the original format;": "Auto\u6309\u539F\u59CB\u683C\u5F0F\u8FDB\u884C\u538B\u7F29;",
        "none Does not compress.": "none\u8868\u793A\u4E0D\u538B\u7F29\u7EB9\u7406\u3002",
        "Texture size": "\u7EB9\u7406\u6700\u5927\u5C3A\u5BF8",
        "Maximum texture dimensions, in pixels.": "\u8D85\u8FC7\u8BE5\u5C3A\u5BF8\u7684\u7EB9\u7406\u5C06\u88AB\u538B\u7F29",
        Optimize: "\u4F18\u5316",
        "Draco encoder load fail,Refresh the page and try again.": "Draco encoder\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u91CD\u8BD5",
        "Draco decoder load fail,Refresh the page and try again.": "Draco decoder\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u91CD\u8BD5",
        "Re-selecting the file will clear the previous optimization result. Do you want to continue?": "\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\u5C06\u4F1A\u6E05\u7A7A\u4E0A\u4E00\u4E2A\u4F18\u5316\u7ED3\u679C\uFF0C\u662F\u5426\u7EE7\u7EED\uFF1F",
        "This operation will clear the relevant optimization results. Do you want to continue?": "\u8BE5\u64CD\u4F5C\u4F1A\u6E05\u7A7A\u76F8\u5173\u4F18\u5316\u7ED3\u679C\uFF0C\u662F\u5426\u7EE7\u7EED\uFF1F",
        "Import scene": "\u5BFC\u5165\u573A\u666F",
        Download: "\u4E0B\u8F7D",
        "Import success!": "\u5BFC\u5165\u6210\u529F\uFF01"
      },
      pointCloudReconstructor: {
        "The point cloud is being reconstructed...": "\u70B9\u4E91\u6B63\u5728\u91CD\u5EFA\u4E2D...",
        "Select the Point Cloud model file": "\u9009\u62E9\u70B9\u4E91\u6A21\u578B\u6587\u4EF6",
        "Please semantically segment the point cloud first": "\u8BF7\u5148\u5BF9\u70B9\u4E91\u8FDB\u884C\u8BED\u4E49\u5316\u5206\u5272",
        "The model is not a point cloud": "\u8BE5\u6A21\u578B\u4E0D\u662F\u70B9\u4E91\u96C6\u5408",
        "This operation will empty the associated reconstructions. Do you want to continue?": "\u8BE5\u64CD\u4F5C\u4F1A\u6E05\u7A7A\u76F8\u5173\u91CD\u5EFA\u7ED3\u679C\uFF0C\u662F\u5426\u7EE7\u7EED\uFF1F",
        "Re-selecting the file will empty the previous reconstruction. Do you want to continue?": "\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\u5C06\u4F1A\u6E05\u7A7A\u4E0A\u4E00\u4E2A\u91CD\u5EFA\u7ED3\u679C\uFF0C\u662F\u5426\u7EE7\u7EED\uFF1F",
        "Color tolerance": "\u989C\u8272\u5BB9\u5DEE",
        "Color similarity processing, the larger the value, the wider the range of cluster color values.": "\u989C\u8272\u76F8\u8FD1\u5EA6\u5904\u7406\uFF0C\u503C\u8D8A\u5927\uFF0C\u805A\u7C7B\u989C\u8272\u503C\u8303\u56F4\u8D8A\u5E7F\u3002",
        "Distance threshold": "\u8DDD\u79BB\u9608\u503C",
        "Control the sensitivity of object separation, that is, spatial clustering distance threshold.": "\u63A7\u5236\u7269\u4F53\u5206\u79BB\u7684\u654F\u611F\u5EA6,\u5373\u7A7A\u95F4\u805A\u7C7B\u8DDD\u79BB\u9608\u503C\u3002",
        "Min cluster size": "\u6700\u5C0F\u7C07\u5927\u5C0F",
        "Minimum number of cluster points, filtering noise points and small clusters.": "\u6700\u5C0F\u805A\u7C7B\u70B9\u6570\uFF0C\u8FC7\u6EE4\u566A\u58F0\u70B9\u548C\u5C0F\u7C07\u3002",
        "Downsample resolution": "\u70B9\u4E91\u62BD\u7A00",
        "The grid space division method is used to reduce the number of points, so as to reduce the amount of calculation in the subsequent processing.": "\u4F7F\u7528\u7F51\u683C\u7A7A\u95F4\u5212\u5206\u65B9\u6CD5\u51CF\u5C11\u70B9\u6570,\u4EE5\u51CF\u5C11\u540E\u7EED\u5904\u7406\u7684\u8BA1\u7B97\u91CF\u3002",
        Reconstruction: "\u91CD\u5EFA"
      }
    },
    extra: {
      "New animation": "\u65B0\u589E\u52A8\u753B",
      "Add keyframe": "\u6DFB\u52A0\u5173\u952E\u5E27",
      Locked: "\u5DF2\u9501\u5B9A",
      Unlocked: "\u5DF2\u89E3\u9501",
      "Delete selected keyframes": "\u5220\u9664\u9009\u4E2D\u5173\u952E\u5E27",
      "Jump to first frame": "\u8DF3\u8F6C\u81F3\u7B2C\u4E00\u5E27",
      "Jump to last frame": "\u8DF3\u8F6C\u81F3\u6700\u540E\u4E00\u5E27",
      resource: {
        model: {
          Shape: "\u5F62\u72B6",
          Building: "\u5EFA\u7B51",
          Person: "\u4EBA\u7269",
          Plant: "\u690D\u7269",
          Animal: "\u52A8\u7269",
          Vehicle: "\u4EA4\u901A\u5DE5\u5177",
          Machine: "\u673A\u68B0\u8BBE\u5907",
          Furniture: "\u5BA4\u5185\u7528\u54C1",
          Outdoor: "\u5BA4\u5916\u7528\u54C1",
          Other: "\u5176\u4ED6",
          Group: "\u7EC4",
          Sprite: "\u7CBE\u7075",
          General: "\u901A\u7528",
          Box: "\u6B63\u65B9\u4F53",
          Circle: "\u5706",
          Torus: "\u5706\u73AF\u4F53",
          Cylinder: "\u5706\u67F1\u4F53",
          Sphere: "\u7403\u4F53",
          Plane: "\u5E73\u9762",
          Ring: "\u73AF",
          Tetrahedron: "\u56DB\u9762\u4F53",
          Octahedron: "\u516B\u9762\u4F53",
          Dodecahedron: "\u5341\u4E8C\u9762\u4F53",
          Icosahedron: "\u4E8C\u5341\u9762\u4F53",
          Capsule: "\u80F6\u56CA",
          "Double cone": "\u53CC\u9525",
          TorusKnot: "\u73AF\u9762\u626D\u7ED3\u4F53",
          Tube: "\u7BA1",
          Teapot: "\u8336\u58F6",
          Stall: "\u8D27\u644A",
          Grass: "\u8349",
          "Maple tree": "\u67AB\u6811",
          "Dragon spruce": "\u4E91\u6749",
          "Small tree": "\u5C0F\u6811",
          "Small flower": "\u5C0F\u82B1",
          Lemon: "\u67E0\u6AAC",
          Rat: "\u8001\u9F20",
          "Covered car": "\u906E\u76D6\u8F66",
          Drill: "\u94BB\u5B54\u673A",
          Sofa: "\u6C99\u53D1",
          "Wooden stool": "\u6728\u51F3",
          "Wooden dining table": "\u6728\u9910\u684C",
          Baseball: "\u68D2\u7403"
        },
        material: {
          "Wall brick": "\u5899\u7816",
          Metal: "\u91D1\u5C5E",
          "Red brick": "\u7EA2\u7816",
          "Red sandstone": "\u7EA2\u7802\u5CA9",
          "Rustic stone wall": "\u4E61\u6751\u77F3\u5899",
          Rusty: "\u9508\u8680",
          Gold: "\u91D1",
          "Diffused color line": "\u6269\u6563\u5F69\u7EBF",
          "Dynamic checkerboard": "\u52A8\u6001\u683C\u5B50",
          "Slow smoke": "\u7F13\u52A8\u70DF\u96FE",
          "Flow line": "\u6D41\u52A8\u7EBF",
          Flicker: "\u95EA\u70C1"
        },
        billboard: {
          Icon: "\u56FE\u6807",
          Text: "\u6587\u672C",
          Location: "\u4F4D\u7F6E",
          Heart: "\u5FC3",
          Flag: "\u65D7\u5E1C",
          Bookmark: "\u4E66\u7B7E",
          Error: "\u9519\u8BEF",
          Correct: "\u6B63\u786E",
          Warn: "\u8B66\u544A",
          Notification: "\u901A\u544A",
          "Notification message": "\u901A\u544A\u6D88\u606F",
          Home: "\u5BB6",
          Lightbulb: "\u706F\u6CE1",
          Comment: "\u8BC4\u8BBA",
          Add: "\u6DFB\u52A0",
          Read: "\u9605\u8BFB",
          Book: "\u4E66",
          Clock: "\u949F",
          "Animal paw print": "\u52A8\u7269\u811A\u5370",
          Edit: "\u7F16\u8F91",
          Drafts: "\u8349\u7A3F",
          Refresh: "\u5237\u65B0",
          Document: "\u6587\u6863",
          Building: "\u5EFA\u7B51",
          "Building-multiple": "\u591A\u5EFA\u7B51",
          Store: "\u5546\u5E97",
          Question: "\u95EE\u53F7",
          Download: "\u4E0B\u8F7D",
          Share: "\u5206\u4EAB",
          Image: "\u56FE\u50CF",
          Globe: "\u5168\u7403",
          Link: "\u94FE\u63A5",
          Chat: "\u804A\u5929",
          Send: "\u53D1\u9001",
          "Send clock": "\u5B9A\u65F6\u53D1\u9001",
          Mail: "\u90AE\u4EF6",
          Cloud: "\u4E91",
          Database: "\u6570\u636E\u5E93",
          Diamond: "\u94BB\u77F3",
          "Area chart": "\u9762\u79EF\u56FE",
          "Bar chart": "\u67F1\u72B6\u56FE",
          "Line chart": "\u6298\u7EBF\u56FE",
          "Pie chart": "\u997C\u56FE",
          "Scatter chart": "\u6563\u70B9\u56FE",
          "Trending chart": "\u8D8B\u52BF\u56FE",
          Camera: "\u76F8\u673A",
          Bot: "\u673A\u5668\u4EBA",
          Person: "\u4EBA\u5458",
          People: "\u4EBA\u7FA4",
          Team: "\u56E2\u961F",
          Beach: "\u6D77\u6EE9",
          Setting: "\u8BBE\u7F6E",
          Webcam: "\u7F51\u7EDC\u6444\u50CF\u5934",
          Speaker: "\u626C\u58F0\u5668",
          Mic: "\u9EA6\u514B\u98CE",
          Printer: "\u6253\u5370\u673A",
          Elevator: "\u7535\u68AF",
          "Room for mother and infant": "\u6BCD\u5A74\u5BA4",
          Restroom: "\u536B\u751F\u95F4",
          "Water closet": "\u6C34\u5395",
          "Parking lot": "\u505C\u8F66\u573A",
          "Right arrow": "\u5411\u53F3",
          "Down arrow": "\u5411\u4E0B",
          "Right arrow curving down": "\u5411\u4E0B",
          "Right arrow curving left": "\u8C03\u5934\u5411\u5DE6",
          "Left arrow": "\u5411\u5DE6",
          "Down left arrow": "\u5DE6\u4E0B\u65B9",
          "Down right arrow": "\u53F3\u4E0B\u65B9",
          "Up left arrow": "\u5DE6\u4E0A\u65B9",
          "Up right arrow": "\u53F3\u4E0A\u65B9",
          "Up arrow": "\u5411\u4E0A",
          "Right arrow curving up": "\u5411\u4E0A",
          "Bus stop": "\u516C\u4EA4\u7AD9\u53F0",
          Bus: "\u516C\u4EA4\u8F66",
          "Delivery truck": "\u8D27\u8F66",
          Taxi: "\u51FA\u79DF\u8F66",
          "Private car": "\u79C1\u5BB6\u8F66",
          Automobile: "\u5C0F\u6C7D\u8F66",
          Ambulance: "\u6551\u62A4\u8F66",
          Tram: "\u6709\u8F68\u7535\u8F66",
          Train: "\u706B\u8F66",
          Airplane: "\u98DE\u673A",
          ATM: "\u81EA\u52A9\u53D6\u6B3E\u673A",
          Factory: "\u5DE5\u5382",
          "Fire extinguisher": "\u706D\u706B\u5668",
          "No smoking": "\u7981\u6B62\u5438\u70DF",
          "No entry": "\u7981\u6B62\u901A\u884C",
          Background: "\u4FE1\u606F\u80CC\u666F",
          Background2: "\u4FE1\u606F\u80CC\u666F2",
          Background3: "\u4FE1\u606F\u80CC\u666F3"
        },
        "Html panel": "Html\u9762\u677F",
        htmlPanel: {
          Technology: "\u79D1\u6280\u98CE",
          "Factory equipment": "\u5DE5\u5382\u8BBE\u5907"
        },
        particle: {
          Smoke: "\u70DF\u96FE",
          Fire: "\u706B\u7130",
          "Fire line": "\u706B\u7EBF",
          "Fire fly": "\u8424\u706B\u866B",
          Fireworks: "\u70DF\u82B1"
        },
        Light: "\u706F\u5149",
        Camera: "\u76F8\u673A"
      }
    }
  };
  Jn = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: $n
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  Ct = Wn();
  Kn = Object.assign({
    "./zh-CN-en-US.ts": Jn
  });
  Xn = () => {
    let t = {};
    return Yn(Kn, t), t;
  };
  Yn = (t, e) => {
    for (let n in t) if (t[n].default) if (/zh-CN-en-US/.test(n)) {
      let r = {
        "zh-CN": t[n].default,
        "en-US": {}
      }, s = JSON.parse(JSON.stringify(t[n].default));
      Pt(s), r["en-US"] = s;
      for (let h in r) e[h] = e[h] ? {
        ...e[h],
        ...r[h]
      } : r[h];
    } else {
      const r = n.substr(n.lastIndexOf("/") + 1, 5);
      e[r] = e[r] ? {
        ...t[r],
        ...t[n].default
      } : t[n].default;
    }
  };
  Pt = (t) => {
    for (let e in t) typeof t[e] == "string" ? t[e] = e : Pt(t[e]);
  };
  be = cn({
    legacy: false,
    locale: Ct.locale,
    messages: Xn(),
    sync: true
  });
  window.$t = be.global.t;
  window.$cpt = (t) => K(() => be.global.t(t));
  function Qn(t) {
    t.use(be);
  }
  mr = function(t) {
    return be.global.t(t);
  };
  gr = function(t) {
    return K(() => be.global.t(t));
  };
  vr = function(t) {
    be.global.locale.value = t, Ct.setLocale(t);
  };
  const Zn = [
    {
      path: "/",
      name: "Home",
      component: () => Le(() => import("./index-C9BtDCBf.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9]), import.meta.url)
    },
    {
      path: "/editor/:id",
      name: "Editor",
      component: () => Le(() => import("./index-NLpXcrNB.js").then(async (m) => {
        await m.__tla;
        return m;
      }).then((t) => t.i), __vite__mapDeps([10,5,1,3,6,4,7,11,12,13]), import.meta.url)
    },
    {
      path: "/preview/:id",
      name: "Preview",
      component: () => Le(() => import("./index-DDpocJY1.js"), __vite__mapDeps([14,1,6,5,11,3,12,2,8,15]), import.meta.url)
    }
  ], er = Vt({
    history: qt(),
    routes: Zn,
    strict: true,
    scrollBehavior: () => ({
      left: 0,
      top: 0
    })
  });
  function tr(t) {
    t.use(er);
  }
  nr = function(t) {
    return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
  };
  var Oe = {
    exports: {}
  }, rr = Oe.exports, lt;
  function or() {
    return lt || (lt = 1, (function(t, e) {
      (function(n, r) {
        t.exports = r();
      })(rr, function() {
        function n(i) {
          return (n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(o) {
            return typeof o;
          } : function(o) {
            return o && typeof Symbol == "function" && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
          })(i);
        }
        function r(i, o) {
          if (!(i instanceof o)) throw new TypeError("Cannot call a class as a function");
        }
        function s(i, o) {
          for (var a = 0; a < o.length; a++) {
            var p = o[a];
            p.enumerable = p.enumerable || false, p.configurable = true, "value" in p && (p.writable = true), Object.defineProperty(i, p.key, p);
          }
        }
        function h(i, o, a) {
          o && s(i.prototype, o), a && s(i, a), Object.defineProperty(i, "prototype", {
            writable: false
          });
        }
        function y(i, o, a) {
          o in i ? Object.defineProperty(i, o, {
            value: a,
            enumerable: true,
            configurable: true,
            writable: true
          }) : i[o] = a;
        }
        function g(i, o) {
          if (typeof o != "function" && o !== null) throw new TypeError("Super expression must either be null or a function");
          i.prototype = Object.create(o && o.prototype, {
            constructor: {
              value: i,
              writable: true,
              configurable: true
            }
          }), Object.defineProperty(i, "prototype", {
            writable: false
          }), o && w(i, o);
        }
        function v(i) {
          return (v = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(o) {
            return o.__proto__ || Object.getPrototypeOf(o);
          })(i);
        }
        function w(i, o) {
          return (w = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, p) {
            return a.__proto__ = p, a;
          })(i, o);
        }
        function _(i, o) {
          if (o && (typeof o == "object" || typeof o == "function")) return o;
          if (o !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
          if (o = i, o === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          return o;
        }
        function x(i) {
          var o = (function() {
            if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham) return false;
            if (typeof Proxy == "function") return true;
            try {
              return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
              })), true;
            } catch {
              return false;
            }
          })();
          return function() {
            var a, p = v(i);
            return _(this, o ? (a = v(this).constructor, Reflect.construct(p, arguments, a)) : p.apply(this, arguments));
          };
        }
        function k(i, o) {
          (o == null || o > i.length) && (o = i.length);
          for (var a = 0, p = new Array(o); a < o; a++) p[a] = i[a];
          return p;
        }
        function I(i, o) {
          var a, p = typeof Symbol < "u" && i[Symbol.iterator] || i["@@iterator"];
          if (!p) {
            if (Array.isArray(i) || (p = (function(l, c) {
              if (l) {
                if (typeof l == "string") return k(l, c);
                var f = Object.prototype.toString.call(l).slice(8, -1);
                return (f = f === "Object" && l.constructor ? l.constructor.name : f) === "Map" || f === "Set" ? Array.from(l) : f === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(f) ? k(l, c) : void 0;
              }
            })(i)) || o && i && typeof i.length == "number") return p && (i = p), a = 0, {
              s: o = function() {
              },
              n: function() {
                return a >= i.length ? {
                  done: true
                } : {
                  done: false,
                  value: i[a++]
                };
              },
              e: function(l) {
                throw l;
              },
              f: o
            };
            throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
          }
          var b, u = true, D = false;
          return {
            s: function() {
              p = p.call(i);
            },
            n: function() {
              var l = p.next();
              return u = l.done, l;
            },
            e: function(l) {
              D = true, b = l;
            },
            f: function() {
              try {
                u || p.return == null || p.return();
              } finally {
                if (D) throw b;
              }
            }
          };
        }
        function B() {
          if (C.url) window.location.href = C.url;
          else if (C.rewriteHTML) try {
            document.documentElement.innerHTML = C.rewriteHTML;
          } catch {
            document.documentElement.innerText = C.rewriteHTML;
          }
          else {
            try {
              window.opener = null, window.open("", "_self"), window.close(), window.history.back();
            } catch (i) {
              console.log(i);
            }
            setTimeout(function() {
              window.location.href = C.timeOutUrl || "https://theajack.github.io/disable-devtool/404.html?h=".concat(encodeURIComponent(location.host));
            }, 500);
          }
        }
        var C = {
          md5: "",
          ondevtoolopen: B,
          ondevtoolclose: null,
          url: "",
          timeOutUrl: "",
          tkName: "ddtk",
          interval: 500,
          disableMenu: true,
          stopIntervalTime: 5e3,
          clearIntervalWhenDevOpenTrigger: false,
          detectors: [
            1,
            3,
            4,
            5,
            6,
            7
          ],
          clearLog: true,
          disableSelect: false,
          disableInputSelect: false,
          disableCopy: false,
          disableCut: false,
          disablePaste: false,
          ignore: null,
          disableIframeParents: true,
          seo: true,
          rewriteHTML: ""
        }, T = [
          "detectors",
          "ondevtoolclose",
          "ignore"
        ];
        function E(i) {
          var o, a = 0 < arguments.length && i !== void 0 ? i : {};
          for (o in a.onDevtoolOpen && (a.ondevtoolopen = a.onDevtoolOpen), a.onDevtoolClose && (a.ondevtoolclose = a.onDevtoolClose), C) {
            var p = o;
            a[p] === void 0 || n(C[p]) !== n(a[p]) && T.indexOf(p) === -1 || (C[p] = a[p]);
          }
          typeof C.ondevtoolclose == "function" && C.clearIntervalWhenDevOpenTrigger === true && (C.clearIntervalWhenDevOpenTrigger = false, console.warn("\u3010DISABLE-DEVTOOL\u3011clearIntervalWhenDevOpenTrigger \u5728\u4F7F\u7528 ondevtoolclose \u65F6\u65E0\u6548"));
        }
        function S() {
          return (/* @__PURE__ */ new Date()).getTime();
        }
        function j(i) {
          var o = S();
          return i(), S() - o;
        }
        function J(i, o) {
          function a(D) {
            return function() {
              i && i();
              var l = D.apply(void 0, arguments);
              return o && o(), l;
            };
          }
          var p = window.alert, b = window.confirm, u = window.prompt;
          try {
            window.alert = a(p), window.confirm = a(b), window.prompt = a(u);
          } catch {
          }
        }
        var q, Y, Z, M = {
          iframe: false,
          pc: false,
          qqBrowser: false,
          firefox: false,
          macos: false,
          edge: false,
          oldEdge: false,
          ie: false,
          iosChrome: false,
          iosEdge: false,
          chrome: false,
          seoBot: false,
          mobile: false
        };
        function se() {
          function i(re) {
            return o.indexOf(re) !== -1;
          }
          var o = navigator.userAgent.toLowerCase(), a = (function() {
            var oe = navigator, re = oe.platform, oe = oe.maxTouchPoints;
            if (typeof oe == "number") return 1 < oe;
            if (typeof re == "string") {
              if (oe = re.toLowerCase(), /(mac|win)/i.test(oe)) return false;
              if (/(android|iphone|ipad|ipod|arch)/i.test(oe)) return true;
            }
            return /(iphone|ipad|ipod|ios|android)/i.test(navigator.userAgent.toLowerCase());
          })(), p = !!window.top && window !== window.top, b = !a, u = i("qqbrowser"), D = i("firefox"), l = i("macintosh"), c = i("edge"), f = c && !i("chrome"), d = f || i("trident") || i("msie"), m = i("crios"), fe = i("edgios"), ne = i("chrome") || m, he = !a && /(googlebot|baiduspider|bingbot|applebot|petalbot|yandexbot|bytespider|chrome\-lighthouse|moto g power)/i.test(o);
          Object.assign(M, {
            iframe: p,
            pc: b,
            qqBrowser: u,
            firefox: D,
            macos: l,
            edge: c,
            oldEdge: f,
            ie: d,
            iosChrome: m,
            iosEdge: fe,
            chrome: ne,
            seoBot: he,
            mobile: a
          });
        }
        function ce() {
          for (var i = (function() {
            for (var p = {}, b = 0; b < 500; b++) p["".concat(b)] = "".concat(b);
            return p;
          })(), o = [], a = 0; a < 50; a++) o.push(i);
          return o;
        }
        function X() {
          C.clearLog && Z();
        }
        var A = "", H = false;
        function P() {
          var i = C.ignore;
          if (i) {
            if (typeof i == "function") return i();
            if (i.length !== 0) {
              var o = location.href;
              if (A === o) return H;
              A = o;
              var a, p = false, b = I(i);
              try {
                for (b.s(); !(a = b.n()).done; ) {
                  var u = a.value;
                  if (typeof u == "string") {
                    if (o.indexOf(u) !== -1) {
                      p = true;
                      break;
                    }
                  } else if (u.test(o)) {
                    p = true;
                    break;
                  }
                }
              } catch (D) {
                b.e(D);
              } finally {
                b.f();
              }
              return H = p;
            }
          }
        }
        var O = function() {
          return false;
        };
        function L(i) {
          var o, a, p = 74, b = 73, u = 85, D = 83, l = 123, c = M.macos ? function(d, m) {
            return d.metaKey && d.altKey && (m === b || m === p);
          } : function(d, m) {
            return d.ctrlKey && d.shiftKey && (m === b || m === p);
          }, f = M.macos ? function(d, m) {
            return d.metaKey && d.altKey && m === u || d.metaKey && m === D;
          } : function(d, m) {
            return d.ctrlKey && (m === D || m === u);
          };
          i.addEventListener("keydown", function(d) {
            var m = (d = d || i.event).keyCode || d.which;
            if (m === l || c(d, m) || f(d, m)) return De(i, d);
          }, true), o = i, C.disableMenu && o.addEventListener("contextmenu", function(d) {
            if (d.pointerType !== "touch") return De(o, d);
          }), a = i, (C.disableSelect || C.disableInputSelect) && ye(a, "selectstart"), a = i, C.disableCopy && ye(a, "copy"), a = i, C.disableCut && ye(a, "cut"), a = i, C.disablePaste && ye(a, "paste");
        }
        function ye(i, o) {
          i.addEventListener(o, function(a) {
            if (!(p = a.target) || p.tagName !== "INPUT" && p.tagName !== "TEXTAREA" && ((b = p.getAttribute) == null ? void 0 : b.call(p, "contenteditable")) !== "true") {
              if (C.disableSelect) return De(i, a);
            } else if (C.disableInputSelect) return De(i, a);
            var p, b;
          });
        }
        function De(i, o) {
          if (!P() && !O()) return (o = o || i.event).returnValue = false, o.preventDefault(), false;
        }
        var F, Ie = false, xe = {};
        function je(i) {
          xe[i] = false;
        }
        function Ue() {
          for (var i in xe) if (xe[i]) return Ie = true;
          return Ie = false;
        }
        (R = F = F || {})[R.Unknown = -1] = "Unknown", R[R.RegToString = 0] = "RegToString", R[R.DefineId = 1] = "DefineId", R[R.Size = 2] = "Size", R[R.DateToString = 3] = "DateToString", R[R.FuncToString = 4] = "FuncToString", R[R.Debugger = 5] = "Debugger", R[R.Performance = 6] = "Performance", R[R.DebugLib = 7] = "DebugLib";
        var ee = (function() {
          function i(p) {
            var a = p.type, p = p.enabled, p = p === void 0 || p;
            r(this, i), this.type = F.Unknown, this.enabled = true, this.type = a, this.enabled = p, this.enabled && (a = this, qe.push(a), this.init());
          }
          return h(i, [
            {
              key: "onDevToolOpen",
              value: function() {
                var o;
                console.warn("You don't have permission to use DEVTOOL!\u3010type = ".concat(this.type, "\u3011")), C.clearIntervalWhenDevOpenTrigger && Ge(), window.clearTimeout(Ve), C.ondevtoolopen(this.type, B), o = this.type, xe[o] = true;
              }
            },
            {
              key: "init",
              value: function() {
              }
            }
          ]), i;
        })(), We = (function() {
          g(o, ee);
          var i = x(o);
          function o() {
            return r(this, o), i.call(this, {
              type: F.DebugLib
            });
          }
          return h(o, [
            {
              key: "init",
              value: function() {
              }
            },
            {
              key: "detect",
              value: function() {
                var a;
                (((a = (a = window.eruda) == null ? void 0 : a._devTools) == null ? void 0 : a._isShow) === true || window._vcOrigConsole && window.document.querySelector("#__vconsole.vc-toggle")) && this.onDevToolOpen();
              }
            }
          ], [
            {
              key: "isUsing",
              value: function() {
                return !!window.eruda || !!window._vcOrigConsole;
              }
            }
          ]), o;
        })(), ze = 0, Ve = 0, qe = [], Dt = 0;
        function xt(i) {
          function o() {
            f = true;
          }
          function a() {
            f = false;
          }
          var p, b, u, D, l, c, f = false;
          function d() {
            (c[D] === u ? b : p)();
          }
          J(o, a), p = a, b = o, (c = document).hidden !== void 0 ? (u = "hidden", l = "visibilitychange", D = "visibilityState") : c.mozHidden !== void 0 ? (u = "mozHidden", l = "mozvisibilitychange", D = "mozVisibilityState") : c.msHidden !== void 0 ? (u = "msHidden", l = "msvisibilitychange", D = "msVisibilityState") : c.webkitHidden !== void 0 && (u = "webkitHidden", l = "webkitvisibilitychange", D = "webkitVisibilityState"), c.removeEventListener(l, d, false), c.addEventListener(l, d, false), ze = window.setInterval(function() {
            if (!(i.isSuspend || f || P())) {
              var m, fe, ne = I(qe);
              try {
                for (ne.s(); !(m = ne.n()).done; ) {
                  var he = m.value;
                  je(he.type), he.detect(Dt++);
                }
              } catch (re) {
                ne.e(re);
              } finally {
                ne.f();
              }
              X(), typeof C.ondevtoolclose == "function" && (fe = Ie, !Ue() && fe && C.ondevtoolclose());
            }
          }, C.interval), Ve = setTimeout(function() {
            M.pc || We.isUsing() || Ge();
          }, C.stopIntervalTime);
        }
        function Ge() {
          window.clearInterval(ze);
        }
        var we = 8;
        function $e(i) {
          for (var o = (function(u, D) {
            u[D >> 5] |= 128 << D % 32, u[14 + (D + 64 >>> 9 << 4)] = D;
            for (var l = 1732584193, c = -271733879, f = -1732584194, d = 271733878, m = 0; m < u.length; m += 16) {
              var fe = l, ne = c, he = f, re = d;
              l = U(l, c, f, d, u[m + 0], 7, -680876936), d = U(d, l, c, f, u[m + 1], 12, -389564586), f = U(f, d, l, c, u[m + 2], 17, 606105819), c = U(c, f, d, l, u[m + 3], 22, -1044525330), l = U(l, c, f, d, u[m + 4], 7, -176418897), d = U(d, l, c, f, u[m + 5], 12, 1200080426), f = U(f, d, l, c, u[m + 6], 17, -1473231341), c = U(c, f, d, l, u[m + 7], 22, -45705983), l = U(l, c, f, d, u[m + 8], 7, 1770035416), d = U(d, l, c, f, u[m + 9], 12, -1958414417), f = U(f, d, l, c, u[m + 10], 17, -42063), c = U(c, f, d, l, u[m + 11], 22, -1990404162), l = U(l, c, f, d, u[m + 12], 7, 1804603682), d = U(d, l, c, f, u[m + 13], 12, -40341101), f = U(f, d, l, c, u[m + 14], 17, -1502002290), c = U(c, f, d, l, u[m + 15], 22, 1236535329), l = W(l, c, f, d, u[m + 1], 5, -165796510), d = W(d, l, c, f, u[m + 6], 9, -1069501632), f = W(f, d, l, c, u[m + 11], 14, 643717713), c = W(c, f, d, l, u[m + 0], 20, -373897302), l = W(l, c, f, d, u[m + 5], 5, -701558691), d = W(d, l, c, f, u[m + 10], 9, 38016083), f = W(f, d, l, c, u[m + 15], 14, -660478335), c = W(c, f, d, l, u[m + 4], 20, -405537848), l = W(l, c, f, d, u[m + 9], 5, 568446438), d = W(d, l, c, f, u[m + 14], 9, -1019803690), f = W(f, d, l, c, u[m + 3], 14, -187363961), c = W(c, f, d, l, u[m + 8], 20, 1163531501), l = W(l, c, f, d, u[m + 13], 5, -1444681467), d = W(d, l, c, f, u[m + 2], 9, -51403784), f = W(f, d, l, c, u[m + 7], 14, 1735328473), c = W(c, f, d, l, u[m + 12], 20, -1926607734), l = z(l, c, f, d, u[m + 5], 4, -378558), d = z(d, l, c, f, u[m + 8], 11, -2022574463), f = z(f, d, l, c, u[m + 11], 16, 1839030562), c = z(c, f, d, l, u[m + 14], 23, -35309556), l = z(l, c, f, d, u[m + 1], 4, -1530992060), d = z(d, l, c, f, u[m + 4], 11, 1272893353), f = z(f, d, l, c, u[m + 7], 16, -155497632), c = z(c, f, d, l, u[m + 10], 23, -1094730640), l = z(l, c, f, d, u[m + 13], 4, 681279174), d = z(d, l, c, f, u[m + 0], 11, -358537222), f = z(f, d, l, c, u[m + 3], 16, -722521979), c = z(c, f, d, l, u[m + 6], 23, 76029189), l = z(l, c, f, d, u[m + 9], 4, -640364487), d = z(d, l, c, f, u[m + 12], 11, -421815835), f = z(f, d, l, c, u[m + 15], 16, 530742520), c = z(c, f, d, l, u[m + 2], 23, -995338651), l = V(l, c, f, d, u[m + 0], 6, -198630844), d = V(d, l, c, f, u[m + 7], 10, 1126891415), f = V(f, d, l, c, u[m + 14], 15, -1416354905), c = V(c, f, d, l, u[m + 5], 21, -57434055), l = V(l, c, f, d, u[m + 12], 6, 1700485571), d = V(d, l, c, f, u[m + 3], 10, -1894986606), f = V(f, d, l, c, u[m + 10], 15, -1051523), c = V(c, f, d, l, u[m + 1], 21, -2054922799), l = V(l, c, f, d, u[m + 8], 6, 1873313359), d = V(d, l, c, f, u[m + 15], 10, -30611744), f = V(f, d, l, c, u[m + 6], 15, -1560198380), c = V(c, f, d, l, u[m + 13], 21, 1309151649), l = V(l, c, f, d, u[m + 4], 6, -145523070), d = V(d, l, c, f, u[m + 11], 10, -1120210379), f = V(f, d, l, c, u[m + 2], 15, 718787259), c = V(c, f, d, l, u[m + 9], 21, -343485551), l = te(l, fe), c = te(c, ne), f = te(f, he), d = te(d, re);
            }
            return Array(l, c, f, d);
          })((function(u) {
            for (var D = Array(), l = (1 << we) - 1, c = 0; c < u.length * we; c += we) D[c >> 5] |= (u.charCodeAt(c / we) & l) << c % 32;
            return D;
          })(i), i.length * we), a = "0123456789abcdef", p = "", b = 0; b < 4 * o.length; b++) p += a.charAt(o[b >> 2] >> b % 4 * 8 + 4 & 15) + a.charAt(o[b >> 2] >> b % 4 * 8 & 15);
          return p;
        }
        function Ee(i, o, a, p, b, u) {
          return te((o = te(te(o, i), te(p, u))) << b | o >>> 32 - b, a);
        }
        function U(i, o, a, p, b, u, D) {
          return Ee(o & a | ~o & p, i, o, b, u, D);
        }
        function W(i, o, a, p, b, u, D) {
          return Ee(o & p | a & ~p, i, o, b, u, D);
        }
        function z(i, o, a, p, b, u, D) {
          return Ee(o ^ a ^ p, i, o, b, u, D);
        }
        function V(i, o, a, p, b, u, D) {
          return Ee(a ^ (o | ~p), i, o, b, u, D);
        }
        function te(i, o) {
          var a = (65535 & i) + (65535 & o);
          return (i >> 16) + (o >> 16) + (a >> 16) << 16 | 65535 & a;
        }
        var R = (function() {
          g(o, ee);
          var i = x(o);
          function o() {
            return r(this, o), i.call(this, {
              type: F.RegToString,
              enabled: M.qqBrowser || M.firefox
            });
          }
          return h(o, [
            {
              key: "init",
              value: function() {
                var a = this;
                this.lastTime = 0, this.reg = /./, q(this.reg), this.reg.toString = function() {
                  var p;
                  return M.qqBrowser ? (p = (/* @__PURE__ */ new Date()).getTime(), a.lastTime && p - a.lastTime < 100 ? a.onDevToolOpen() : a.lastTime = p) : M.firefox && a.onDevToolOpen(), "";
                };
              }
            },
            {
              key: "detect",
              value: function() {
                q(this.reg);
              }
            }
          ]), o;
        })(), Et = (function() {
          g(o, ee);
          var i = x(o);
          function o() {
            return r(this, o), i.call(this, {
              type: F.DefineId
            });
          }
          return h(o, [
            {
              key: "init",
              value: function() {
                var a = this;
                this.div = document.createElement("div"), this.div.__defineGetter__("id", function() {
                  a.onDevToolOpen();
                }), Object.defineProperty(this.div, "id", {
                  get: function() {
                    a.onDevToolOpen();
                  }
                });
              }
            },
            {
              key: "detect",
              value: function() {
                q(this.div);
              }
            }
          ]), o;
        })(), kt = (function() {
          g(o, ee);
          var i = x(o);
          function o() {
            return r(this, o), i.call(this, {
              type: F.Size,
              enabled: !M.iframe && !M.edge
            });
          }
          return h(o, [
            {
              key: "init",
              value: function() {
                var a = this;
                this.checkWindowSizeUneven(), window.addEventListener("resize", function() {
                  setTimeout(function() {
                    a.checkWindowSizeUneven();
                  }, 100);
                }, true);
              }
            },
            {
              key: "detect",
              value: function() {
              }
            },
            {
              key: "checkWindowSizeUneven",
              value: function() {
                var a = (function() {
                  if (Je(window.devicePixelRatio)) return window.devicePixelRatio;
                  var b = window.screen;
                  return !!(Je(b) && b.deviceXDPI && b.logicalXDPI) && b.deviceXDPI / b.logicalXDPI;
                })();
                if (a !== false) {
                  var p = 200 < window.outerWidth - window.innerWidth * a, a = 300 < window.outerHeight - window.innerHeight * a;
                  if (p || a) return this.onDevToolOpen(), false;
                  je(this.type);
                }
                return true;
              }
            }
          ]), o;
        })();
        function Je(i) {
          return i != null;
        }
        var Q, Mt = (function() {
          g(o, ee);
          var i = x(o);
          function o() {
            return r(this, o), i.call(this, {
              type: F.DateToString,
              enabled: !M.iosChrome && !M.iosEdge
            });
          }
          return h(o, [
            {
              key: "init",
              value: function() {
                var a = this;
                this.count = 0, this.date = /* @__PURE__ */ new Date(), this.date.toString = function() {
                  return a.count++, "";
                };
              }
            },
            {
              key: "detect",
              value: function() {
                this.count = 0, q(this.date), X(), 2 <= this.count && this.onDevToolOpen();
              }
            }
          ]), o;
        })(), At = (function() {
          g(o, ee);
          var i = x(o);
          function o() {
            return r(this, o), i.call(this, {
              type: F.FuncToString,
              enabled: !M.iosChrome && !M.iosEdge
            });
          }
          return h(o, [
            {
              key: "init",
              value: function() {
                var a = this;
                this.count = 0, this.func = function() {
                }, this.func.toString = function() {
                  return a.count++, "";
                };
              }
            },
            {
              key: "detect",
              value: function() {
                this.count = 0, q(this.func), X(), 2 <= this.count && this.onDevToolOpen();
              }
            }
          ]), o;
        })(), Ot = (function() {
          g(o, ee);
          var i = x(o);
          function o() {
            return r(this, o), i.call(this, {
              type: F.Debugger,
              enabled: M.iosChrome || M.iosEdge
            });
          }
          return h(o, [
            {
              key: "detect",
              value: function() {
                var a = S();
                100 < S() - a && this.onDevToolOpen();
              }
            }
          ]), o;
        })(), Rt = (function() {
          g(o, ee);
          var i = x(o);
          function o() {
            var a;
            return r(this, o), (a = i.call(this, {
              type: F.Performance,
              enabled: M.chrome || !M.mobile
            })).count = 0, a;
          }
          return h(o, [
            {
              key: "init",
              value: function() {
                this.maxPrintTime = 0, this.largeObjectArray = ce();
              }
            },
            {
              key: "detect",
              value: function() {
                var a = this, p = j(function() {
                  Y(a.largeObjectArray);
                }), b = j(function() {
                  q(a.largeObjectArray);
                });
                if (this.maxPrintTime = Math.max(this.maxPrintTime, b), X(), p === 0 || this.maxPrintTime === 0) return false;
                p > 10 * this.maxPrintTime && (2 <= this.count ? this.onDevToolOpen() : (this.count++, this.detect()));
              }
            }
          ]), o;
        })(), Ke = (y(Q = {}, F.RegToString, R), y(Q, F.DefineId, Et), y(Q, F.Size, kt), y(Q, F.DateToString, Mt), y(Q, F.FuncToString, At), y(Q, F.Debugger, Ot), y(Q, F.Performance, Rt), y(Q, F.DebugLib, We), Q), de = Object.assign(function(i) {
          function o() {
            var D = 0 < arguments.length && arguments[0] !== void 0 ? arguments[0] : "";
            return {
              success: !D,
              reason: D
            };
          }
          var a;
          if (de.isRunning) return o("already running");
          if (se(), a = window.console || {
            log: function() {
            },
            table: function() {
            },
            clear: function() {
            }
          }, Z = M.ie ? (q = function() {
            return a.log.apply(a, arguments);
          }, Y = function() {
            return a.table.apply(a, arguments);
          }, function() {
            return a.clear();
          }) : (q = a.log, Y = a.table, a.clear), E(i), C.md5 && $e((function(D) {
            var l = window.location.search, c = window.location.hash;
            return (l = l === "" && c !== "" ? "?".concat(c.split("?")[1]) : l) !== "" && l !== void 0 && (c = new RegExp("(^|&)" + D + "=([^&]*)(&|$)", "i"), D = l.substr(1).match(c), D != null) ? unescape(D[2]) : "";
          })(C.tkName)) === C.md5) return o("token passed");
          if (C.seo && M.seoBot) return o("seobot");
          de.isRunning = true, xt(de);
          var p = de, b = (O = function() {
            return p.isSuspend;
          }, window.top), u = window.parent;
          if (L(window), C.disableIframeParents && b && u && b !== window) {
            for (; u !== b; ) L(u), u = u.parent;
            L(b);
          }
          return (C.detectors === "all" ? Object.keys(Ke) : C.detectors).forEach(function(D) {
            new Ke[D]();
          }), o();
        }, {
          isRunning: false,
          isSuspend: false,
          md5: $e,
          version: "0.3.9",
          DetectorType: F,
          isDevToolOpened: Ue
        });
        return R = (function() {
          if (typeof window > "u" || !window.document) return null;
          var i = document.querySelector("[disable-devtool-auto]");
          if (!i) return null;
          var o = [
            "disable-menu",
            "disable-select",
            "disable-copy",
            "disable-cut",
            "disable-paste",
            "clear-log"
          ], a = [
            "interval"
          ], p = {};
          return [
            "md5",
            "url",
            "tk-name",
            "detectors"
          ].concat(o, a).forEach(function(b) {
            var u = i.getAttribute(b);
            u !== null && (a.indexOf(b) !== -1 ? u = parseInt(u) : o.indexOf(b) !== -1 ? u = u !== "false" : b === "detector" && u !== "all" && (u = u.split(" ")), p[(function(D) {
              if (D.indexOf("-") === -1) return D;
              var l = false;
              return D.split("").map(function(c) {
                return c === "-" ? (l = true, "") : l ? (l = false, c.toUpperCase()) : c;
              }).join("");
            })(b)] = u);
          }), p;
        })(), R && de(R), de;
      });
    })(Oe)), Oe.exports;
  }
  var ir = or();
  const ar = nr(ir);
  async function sr() {
    const t = Gt(Gn);
    tr(t), Rn(t), Qn(t), t.mount("#app"), location.hash.startsWith("#/editor/dongyuan-1f") || ar({
      clearLog: true
    });
  }
  sr();
});
export {
  qn as _,
  __tla,
  Be as a,
  pr as b,
  gr as c,
  vr as d,
  hr as e,
  nr as g,
  fr as o,
  wt as s,
  mr as t,
  _t as u
};

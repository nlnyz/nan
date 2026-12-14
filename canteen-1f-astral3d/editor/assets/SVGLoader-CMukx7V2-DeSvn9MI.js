import { a1 as Nt, a2 as Gt, aV as rt, aW as q, aD as yt, b8 as Mt, a8 as wt, a6 as It, aC as Lt, a3 as Ot, aA as At, aX as Vt, bn as ut, bo as Tt, ao as Rt, aH as qt, ae as Bt, af as Dt, bp as Wt } from "./astral3d-C-LuXrgB.js";
const xt = Lt;
class Pt extends Nt {
  constructor(b) {
    super(b), this.defaultDPI = 90, this.defaultUnit = "px";
  }
  load(b, k, T, w) {
    const p = this, O = new Gt(p.manager);
    O.setPriority(p.priority), O.setCache(p.cache), O.setPath(p.path), O.setRequestHeader(p.requestHeader), O.setWithCredentials(p.withCredentials), O.load(b, function(D) {
      try {
        k(p.parse(D));
      } catch (X) {
        w ? w(X) : console.error(X), p.manager.itemError(b);
      }
    }, T, w);
  }
  parse(b) {
    const k = this;
    function T(t, r) {
      if (t.nodeType !== 1) return;
      t.hasAttribute("filter") && console.warn("THREE.SVGLoader: Filters are not supported.");
      const e = U(t);
      let o = false, y = null;
      switch (t.nodeName) {
        case "svg":
          r = C(t, r);
          break;
        case "style":
          p(t);
          break;
        case "g":
          r = C(t, r);
          break;
        case "path":
          r = C(t, r), t.hasAttribute("d") && (y = w(t));
          break;
        case "rect":
          r = C(t, r), y = X(t);
          break;
        case "polygon":
          r = C(t, r), y = V(t);
          break;
        case "polyline":
          r = C(t, r), y = E(t);
          break;
        case "circle":
          r = C(t, r), y = M(t);
          break;
        case "ellipse":
          r = C(t, r), y = S(t);
          break;
        case "line":
          r = C(t, r), y = R(t);
          break;
        case "defs":
          o = true;
          break;
        case "use":
          r = C(t, r);
          const c = (t.getAttributeNS("http://www.w3.org/1999/xlink", "href") || t.getAttribute("href") || "").substring(1), a = t.viewportElement.getElementById(c);
          a ? T(a, r) : console.warn("SVGLoader: 'use node' references non-existent node id: " + c);
          break;
      }
      if (y) {
        r.fill !== void 0 && r.fill !== "none" && !r.fill.startsWith("url") && y.color.setStyle(r.fill, xt), G(y, et), ot.push(y);
        const c = Object.assign({}, r);
        c.strokeWidth = r.strokeWidth * ht(et), y.userData = { node: t, style: c, transform: et.clone(), gradients: P };
      }
      const f = t.childNodes;
      for (let c = 0; c < f.length; c++) {
        const a = f[c];
        o && a.nodeName !== "style" && a.nodeName !== "defs" || T(a, r);
      }
      e && (d.pop(), d.length > 0 ? et.copy(d[d.length - 1]) : et.identity());
    }
    function w(t) {
      const r = new ut(), e = new q(), o = new q(), y = new q();
      let f = false;
      const c = t.getAttribute("d");
      if (c === "" || c === "none") return null;
      const a = c.match(/[a-df-z][^a-df-z]*/ig);
      for (let l = 0, i = a.length; l < i; l++) {
        const u = a[l], x = u.charAt(0), m = u.slice(1).trim();
        f === true && (x !== "M" && x !== "m" && x !== "Z" && x !== "z" && r.moveTo(y.x, y.y), f = false);
        let s;
        switch (x) {
          case "M":
            s = A(m);
            for (let n = 0, h = s.length; n < h; n += 2) e.x = s[n + 0], e.y = s[n + 1], o.x = e.x, o.y = e.y, n === 0 ? r.moveTo(e.x, e.y) : r.lineTo(e.x, e.y), n === 0 && y.copy(e);
            break;
          case "H":
            s = A(m);
            for (let n = 0, h = s.length; n < h; n++) e.x = s[n], o.x = e.x, o.y = e.y, r.lineTo(e.x, e.y);
            break;
          case "V":
            s = A(m);
            for (let n = 0, h = s.length; n < h; n++) e.y = s[n], o.x = e.x, o.y = e.y, r.lineTo(e.x, e.y);
            break;
          case "L":
            s = A(m);
            for (let n = 0, h = s.length; n < h; n += 2) e.x = s[n + 0], e.y = s[n + 1], o.x = e.x, o.y = e.y, r.lineTo(e.x, e.y);
            break;
          case "C":
            s = A(m);
            for (let n = 0, h = s.length; n < h; n += 6) r.bezierCurveTo(s[n + 0], s[n + 1], s[n + 2], s[n + 3], s[n + 4], s[n + 5]), o.x = s[n + 2], o.y = s[n + 3], e.x = s[n + 4], e.y = s[n + 5];
            break;
          case "S":
            s = A(m);
            for (let n = 0, h = s.length; n < h; n += 4) r.bezierCurveTo(I(e.x, o.x), I(e.y, o.y), s[n + 0], s[n + 1], s[n + 2], s[n + 3]), o.x = s[n + 0], o.y = s[n + 1], e.x = s[n + 2], e.y = s[n + 3];
            break;
          case "Q":
            s = A(m);
            for (let n = 0, h = s.length; n < h; n += 4) r.quadraticCurveTo(s[n + 0], s[n + 1], s[n + 2], s[n + 3]), o.x = s[n + 0], o.y = s[n + 1], e.x = s[n + 2], e.y = s[n + 3];
            break;
          case "T":
            s = A(m);
            for (let n = 0, h = s.length; n < h; n += 2) {
              const F = I(e.x, o.x), B = I(e.y, o.y);
              r.quadraticCurveTo(F, B, s[n + 0], s[n + 1]), o.x = F, o.y = B, e.x = s[n + 0], e.y = s[n + 1];
            }
            break;
          case "A":
            s = A(m, [3, 4], 7);
            for (let n = 0, h = s.length; n < h; n += 7) {
              if (s[n + 5] == e.x && s[n + 6] == e.y) continue;
              const F = e.clone();
              e.x = s[n + 5], e.y = s[n + 6], o.x = e.x, o.y = e.y, O(r, s[n], s[n + 1], s[n + 2], s[n + 3], s[n + 4], F, e);
            }
            break;
          case "m":
            s = A(m);
            for (let n = 0, h = s.length; n < h; n += 2) e.x += s[n + 0], e.y += s[n + 1], o.x = e.x, o.y = e.y, n === 0 ? r.moveTo(e.x, e.y) : r.lineTo(e.x, e.y), n === 0 && y.copy(e);
            break;
          case "h":
            s = A(m);
            for (let n = 0, h = s.length; n < h; n++) e.x += s[n], o.x = e.x, o.y = e.y, r.lineTo(e.x, e.y);
            break;
          case "v":
            s = A(m);
            for (let n = 0, h = s.length; n < h; n++) e.y += s[n], o.x = e.x, o.y = e.y, r.lineTo(e.x, e.y);
            break;
          case "l":
            s = A(m);
            for (let n = 0, h = s.length; n < h; n += 2) e.x += s[n + 0], e.y += s[n + 1], o.x = e.x, o.y = e.y, r.lineTo(e.x, e.y);
            break;
          case "c":
            s = A(m);
            for (let n = 0, h = s.length; n < h; n += 6) r.bezierCurveTo(e.x + s[n + 0], e.y + s[n + 1], e.x + s[n + 2], e.y + s[n + 3], e.x + s[n + 4], e.y + s[n + 5]), o.x = e.x + s[n + 2], o.y = e.y + s[n + 3], e.x += s[n + 4], e.y += s[n + 5];
            break;
          case "s":
            s = A(m);
            for (let n = 0, h = s.length; n < h; n += 4) r.bezierCurveTo(I(e.x, o.x), I(e.y, o.y), e.x + s[n + 0], e.y + s[n + 1], e.x + s[n + 2], e.y + s[n + 3]), o.x = e.x + s[n + 0], o.y = e.y + s[n + 1], e.x += s[n + 2], e.y += s[n + 3];
            break;
          case "q":
            s = A(m);
            for (let n = 0, h = s.length; n < h; n += 4) r.quadraticCurveTo(e.x + s[n + 0], e.y + s[n + 1], e.x + s[n + 2], e.y + s[n + 3]), o.x = e.x + s[n + 0], o.y = e.y + s[n + 1], e.x += s[n + 2], e.y += s[n + 3];
            break;
          case "t":
            s = A(m);
            for (let n = 0, h = s.length; n < h; n += 2) {
              const F = I(e.x, o.x), B = I(e.y, o.y);
              r.quadraticCurveTo(F, B, e.x + s[n + 0], e.y + s[n + 1]), o.x = F, o.y = B, e.x = e.x + s[n + 0], e.y = e.y + s[n + 1];
            }
            break;
          case "a":
            s = A(m, [3, 4], 7);
            for (let n = 0, h = s.length; n < h; n += 7) {
              if (s[n + 5] == 0 && s[n + 6] == 0) continue;
              const F = e.clone();
              e.x += s[n + 5], e.y += s[n + 6], o.x = e.x, o.y = e.y, O(r, s[n], s[n + 1], s[n + 2], s[n + 3], s[n + 4], F, e);
            }
            break;
          case "Z":
          case "z":
            r.currentPath.autoClose = true, r.currentPath.curves.length > 0 && (e.copy(y), r.currentPath.currentPoint.copy(e), f = true);
            break;
          default:
            console.warn(u);
        }
      }
      return r;
    }
    function p(t) {
      if (!(!t.sheet || !t.sheet.cssRules || !t.sheet.cssRules.length)) for (let r = 0; r < t.sheet.cssRules.length; r++) {
        const e = t.sheet.cssRules[r];
        if (e.type !== 1) continue;
        const o = e.selectorText.split(/,/gm).filter(Boolean).map((f) => f.trim()), y = {};
        for (let f = 0; f < e.style.length; f++) {
          const c = e.style[f];
          y[c] = e.style.getPropertyValue(c);
        }
        for (let f = 0; f < o.length; f++) pt[o[f]] = Object.assign(pt[o[f]] || {}, y);
      }
    }
    function O(t, r, e, o, y, f, c, a) {
      if (r == 0 || e == 0) {
        t.lineTo(a.x, a.y);
        return;
      }
      o = o * Math.PI / 180, r = Math.abs(r), e = Math.abs(e);
      const l = (c.x - a.x) / 2, i = (c.y - a.y) / 2, u = Math.cos(o) * l + Math.sin(o) * i, x = -Math.sin(o) * l + Math.cos(o) * i;
      let m = r * r, s = e * e;
      const n = u * u, h = x * x, F = n / m + h / s;
      if (F > 1) {
        const gt = Math.sqrt(F);
        r = gt * r, e = gt * e, m = r * r, s = e * e;
      }
      const B = m * h + s * n, K = (m * s - B) / B;
      let nt = Math.sqrt(Math.max(0, K));
      y === f && (nt = -nt);
      const _ = nt * r * x / e, lt = -nt * e * u / r, bt = Math.cos(o) * _ - Math.sin(o) * lt + (c.x + a.x) / 2, kt = Math.sin(o) * _ + Math.cos(o) * lt + (c.y + a.y) / 2, dt = D(1, 0, (u - _) / r, (x - lt) / e), mt = D((u - _) / r, (x - lt) / e, (-u - _) / r, (-x - lt) / e) % (Math.PI * 2);
      t.currentPath.absellipse(bt, kt, r, e, dt, dt + mt, f === 0, o);
    }
    function D(t, r, e, o) {
      const y = t * e + r * o, f = Math.sqrt(t * t + r * r) * Math.sqrt(e * e + o * o);
      let c = Math.acos(Math.max(-1, Math.min(1, y / f)));
      return t * o - r * e < 0 && (c = -c), c;
    }
    function X(t) {
      const r = g(t.getAttribute("x") || 0), e = g(t.getAttribute("y") || 0), o = g(t.getAttribute("rx") || t.getAttribute("ry") || 0), y = g(t.getAttribute("ry") || t.getAttribute("rx") || 0), f = g(t.getAttribute("width")), c = g(t.getAttribute("height")), a = 1 - 0.551915024494, l = new ut();
      return l.moveTo(r + o, e), l.lineTo(r + f - o, e), (o !== 0 || y !== 0) && l.bezierCurveTo(r + f - o * a, e, r + f, e + y * a, r + f, e + y), l.lineTo(r + f, e + c - y), (o !== 0 || y !== 0) && l.bezierCurveTo(r + f, e + c - y * a, r + f - o * a, e + c, r + f - o, e + c), l.lineTo(r + o, e + c), (o !== 0 || y !== 0) && l.bezierCurveTo(r + o * a, e + c, r, e + c - y * a, r, e + c - y), l.lineTo(r, e + y), (o !== 0 || y !== 0) && l.bezierCurveTo(r, e + y * a, r + o * a, e, r + o, e), l;
    }
    function V(t) {
      function r(f, c, a) {
        const l = g(c), i = g(a);
        y === 0 ? o.moveTo(l, i) : o.lineTo(l, i), y++;
      }
      const e = /([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:,|\s)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g, o = new ut();
      let y = 0;
      return t.getAttribute("points").replace(e, r), o.currentPath.autoClose = true, o;
    }
    function E(t) {
      function r(f, c, a) {
        const l = g(c), i = g(a);
        y === 0 ? o.moveTo(l, i) : o.lineTo(l, i), y++;
      }
      const e = /([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:,|\s)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g, o = new ut();
      let y = 0;
      return t.getAttribute("points").replace(e, r), o.currentPath.autoClose = false, o;
    }
    function M(t) {
      const r = g(t.getAttribute("cx") || 0), e = g(t.getAttribute("cy") || 0), o = g(t.getAttribute("r") || 0), y = new Tt();
      y.absarc(r, e, o, 0, Math.PI * 2);
      const f = new ut();
      return f.subPaths.push(y), f;
    }
    function S(t) {
      const r = g(t.getAttribute("cx") || 0), e = g(t.getAttribute("cy") || 0), o = g(t.getAttribute("rx") || 0), y = g(t.getAttribute("ry") || 0), f = new Tt();
      f.absellipse(r, e, o, y, 0, Math.PI * 2);
      const c = new ut();
      return c.subPaths.push(f), c;
    }
    function R(t) {
      const r = g(t.getAttribute("x1") || 0), e = g(t.getAttribute("y1") || 0), o = g(t.getAttribute("x2") || 0), y = g(t.getAttribute("y2") || 0), f = new ut();
      return f.moveTo(r, e), f.lineTo(o, y), f.currentPath.autoClose = false, f;
    }
    function W(t) {
      const r = "http://www.w3.org/1999/xlink", e = t.querySelectorAll("linearGradient, radialGradient"), o = ["x1", "y1", "x2", "y2", "cx", "cy", "r", "fx", "fy", "gradientUnits", "gradientTransform", "spreadMethod"], y = {};
      for (const c of e) {
        const a = c.getAttribute("id");
        if (!a) continue;
        const l = { type: c.nodeName === "radialGradient" ? "radialGradient" : "linearGradient", attrs: {}, stops: null, href: null }, i = c.getAttributeNS(r, "href") || c.getAttribute("href") || "";
        i.startsWith("#") && (l.href = i.substring(1));
        for (const x of o) c.hasAttribute(x) && (l.attrs[x] = c.getAttribute(x));
        const u = c.querySelectorAll("stop");
        if (u.length > 0) {
          l.stops = [];
          for (const x of u) {
            let m = x.getAttribute("stop-color");
            !m && x.style && (m = x.style["stop-color"]), m || (m = "#000");
            let s = x.getAttribute("stop-opacity");
            (s === null || s === "") && x.style && (s = x.style["stop-opacity"]), s = s === null || s === "" || s === void 0 ? 1 : Math.max(0, Math.min(1, parseFloat(s)));
            const n = Math.max(0, Math.min(1, parseFloat(x.getAttribute("offset") || "0")));
            l.stops.push({ offset: n, color: m, opacity: s });
          }
        }
        y[a] = l;
      }
      function f(c, a) {
        const l = y[c];
        if (!l || a.has(c)) return l;
        if (a.add(c), l.href && y[l.href]) {
          const i = f(l.href, a);
          if (i) {
            l.stops || (l.stops = i.stops);
            for (const u in i.attrs) u in l.attrs || (l.attrs[u] = i.attrs[u]);
          }
        }
        return l;
      }
      for (const c in y) f(c, /* @__PURE__ */ new Set());
      for (const c in y) {
        let a = function(m) {
          return typeof m != "string" ? 0 : m.endsWith("%") ? parseFloat(m) / 100 : g(m);
        };
        const l = y[c], i = l.attrs, u = i.gradientUnits === "userSpaceOnUse" ? "userSpaceOnUse" : "objectBoundingBox", x = { type: l.type, gradientUnits: u, spreadMethod: i.spreadMethod === "reflect" || i.spreadMethod === "repeat" ? i.spreadMethod : "pad", gradientTransform: null, stops: (l.stops || []).slice().sort((m, s) => m.offset - s.offset) };
        if (i.gradientTransform && (x.gradientTransform = new rt(), z(i.gradientTransform, x.gradientTransform)), l.type === "linearGradient") x.x1 = i.x1 !== void 0 ? a(i.x1) : 0, x.y1 = i.y1 !== void 0 ? a(i.y1) : 0, x.x2 = i.x2 !== void 0 ? a(i.x2) : u === "objectBoundingBox" ? 1 : 0, x.y2 = i.y2 !== void 0 ? a(i.y2) : 0;
        else {
          const m = u === "objectBoundingBox" ? 0.5 : 0, s = u === "objectBoundingBox" ? 0.5 : 0;
          x.cx = i.cx !== void 0 ? a(i.cx) : m, x.cy = i.cy !== void 0 ? a(i.cy) : m, x.r = i.r !== void 0 ? a(i.r) : s, x.fx = i.fx !== void 0 ? a(i.fx) : x.cx, x.fy = i.fy !== void 0 ? a(i.fy) : x.cy;
        }
        P[c] = x;
      }
    }
    function C(t, r) {
      r = Object.assign({}, r);
      let e = {};
      if (t.hasAttribute("class")) {
        const c = t.getAttribute("class").split(/\s/).filter(Boolean).map((a) => a.trim());
        for (let a = 0; a < c.length; a++) e = Object.assign(e, pt["." + c[a]]);
      }
      t.hasAttribute("id") && (e = Object.assign(e, pt["#" + t.getAttribute("id")]));
      function o(c, a, l) {
        l === void 0 && (l = function(i) {
          return i;
        }), t.hasAttribute(c) && (r[a] = l(t.getAttribute(c))), e[c] && (r[a] = l(e[c])), t.style && t.style[c] !== "" && (r[a] = l(t.style[c]));
      }
      function y(c) {
        return Math.max(0, Math.min(1, g(c)));
      }
      function f(c) {
        return Math.max(0, g(c));
      }
      return o("fill", "fill"), o("fill-opacity", "fillOpacity", y), o("fill-rule", "fillRule"), o("opacity", "opacity", y), o("stroke", "stroke"), o("stroke-opacity", "strokeOpacity", y), o("stroke-width", "strokeWidth", f), o("stroke-linejoin", "strokeLineJoin"), o("stroke-linecap", "strokeLineCap"), o("stroke-miterlimit", "strokeMiterLimit", f), o("visibility", "visibility"), r;
    }
    function I(t, r) {
      return t - (r - t);
    }
    function A(t, r, e) {
      if (typeof t != "string") throw new TypeError("Invalid input: " + typeof t);
      const o = { WHITESPACE: /[ \t\r\n]/, DIGIT: /[\d]/, SIGN: /[-+]/, POINT: /\./, COMMA: /,/, EXP: /e/i, FLAGS: /[01]/ }, y = 0, f = 1, c = 2, a = 3;
      let l = y, i = true, u = "", x = "";
      const m = [];
      function s(B, K, nt) {
        const _ = new SyntaxError('Unexpected character "' + B + '" at index ' + K + ".");
        throw _.partial = nt, _;
      }
      function n() {
        u !== "" && (x === "" ? m.push(Number(u)) : m.push(Number(u) * Math.pow(10, Number(x)))), u = "", x = "";
      }
      let h;
      const F = t.length;
      for (let B = 0; B < F; B++) {
        if (h = t[B], Array.isArray(r) && r.includes(m.length % e) && o.FLAGS.test(h)) {
          l = f, u = h, n();
          continue;
        }
        if (l === y) {
          if (o.WHITESPACE.test(h)) continue;
          if (o.DIGIT.test(h) || o.SIGN.test(h)) {
            l = f, u = h;
            continue;
          }
          if (o.POINT.test(h)) {
            l = c, u = h;
            continue;
          }
          o.COMMA.test(h) && (i && s(h, B, m), i = true);
        }
        if (l === f) {
          if (o.DIGIT.test(h)) {
            u += h;
            continue;
          }
          if (o.POINT.test(h)) {
            u += h, l = c;
            continue;
          }
          if (o.EXP.test(h)) {
            l = a;
            continue;
          }
          o.SIGN.test(h) && u.length === 1 && o.SIGN.test(u[0]) && s(h, B, m);
        }
        if (l === c) {
          if (o.DIGIT.test(h)) {
            u += h;
            continue;
          }
          if (o.EXP.test(h)) {
            l = a;
            continue;
          }
          o.POINT.test(h) && u[u.length - 1] === "." && s(h, B, m);
        }
        if (l === a) {
          if (o.DIGIT.test(h)) {
            x += h;
            continue;
          }
          if (o.SIGN.test(h)) {
            if (x === "") {
              x += h;
              continue;
            }
            x.length === 1 && o.SIGN.test(x) && s(h, B, m);
          }
        }
        o.WHITESPACE.test(h) ? (n(), l = y, i = false) : o.COMMA.test(h) ? (n(), l = y, i = true) : o.SIGN.test(h) ? (n(), l = f, u = h) : o.POINT.test(h) ? (n(), l = c, u = h) : s(h, B, m);
      }
      return n(), m;
    }
    const $ = ["mm", "cm", "in", "pt", "pc", "px"], j = { mm: { mm: 1, cm: 0.1, in: 1 / 25.4, pt: 72 / 25.4, pc: 6 / 25.4, px: -1 }, cm: { mm: 10, cm: 1, in: 1 / 2.54, pt: 72 / 2.54, pc: 6 / 2.54, px: -1 }, in: { mm: 25.4, cm: 2.54, in: 1, pt: 72, pc: 6, px: -1 }, pt: { mm: 25.4 / 72, cm: 2.54 / 72, in: 1 / 72, pt: 1, pc: 6 / 72, px: -1 }, pc: { mm: 25.4 / 6, cm: 2.54 / 6, in: 1 / 6, pt: 72 / 6, pc: 1, px: -1 }, px: { px: 1 } };
    function g(t) {
      let r = "px";
      if (typeof t == "string" || t instanceof String) for (let o = 0, y = $.length; o < y; o++) {
        const f = $[o];
        if (t.endsWith(f)) {
          r = f, t = t.substring(0, t.length - f.length);
          break;
        }
      }
      let e;
      return r === "px" && k.defaultUnit !== "px" ? e = j.in[k.defaultUnit] / k.defaultDPI : (e = j[r][k.defaultUnit], e < 0 && (e = j[r].in * k.defaultDPI)), e * parseFloat(t);
    }
    function U(t) {
      if (!(t.hasAttribute("transform") || t.nodeName === "use" && (t.hasAttribute("x") || t.hasAttribute("y")))) return null;
      const r = H(t);
      return d.length > 0 && r.premultiply(d[d.length - 1]), et.copy(r), d.push(r), r;
    }
    function H(t) {
      const r = new rt();
      if (t.nodeName === "use" && (t.hasAttribute("x") || t.hasAttribute("y"))) {
        const e = g(t.getAttribute("x") || 0), o = g(t.getAttribute("y") || 0);
        r.makeTranslation(e, o);
      }
      return t.hasAttribute("transform") && z(t.getAttribute("transform"), r), r;
    }
    function z(t, r) {
      const e = J, o = t.split(")");
      for (let y = o.length - 1; y >= 0; y--) {
        const f = o[y].trim();
        if (f === "") continue;
        const c = f.indexOf("("), a = f.length;
        if (c > 0 && c < a) {
          const l = f.slice(0, c), i = A(f.slice(c + 1));
          switch (e.identity(), l) {
            case "translate":
              if (i.length >= 1) {
                const u = i[0];
                let x = 0;
                i.length >= 2 && (x = i[1]), e.makeTranslation(u, x);
              }
              break;
            case "rotate":
              if (i.length >= 1) {
                let u = 0, x = 0, m = 0;
                u = i[0] * Math.PI / 180, i.length >= 3 && (x = i[1], m = i[2]), L.makeTranslation(-x, -m), Z.makeRotation(u), at.multiplyMatrices(Z, L), L.makeTranslation(x, m), e.multiplyMatrices(L, at);
              }
              break;
            case "scale":
              if (i.length >= 1) {
                const u = i[0];
                let x = u;
                i.length >= 2 && (x = i[1]), e.makeScale(u, x);
              }
              break;
            case "skewX":
              i.length === 1 && e.set(1, Math.tan(i[0] * Math.PI / 180), 0, 0, 1, 0, 0, 0, 1);
              break;
            case "skewY":
              i.length === 1 && e.set(1, 0, 0, Math.tan(i[0] * Math.PI / 180), 1, 0, 0, 0, 1);
              break;
            case "matrix":
              i.length === 6 && e.set(i[0], i[2], i[4], i[1], i[3], i[5], 0, 0, 1);
              break;
          }
          r.premultiply(e);
        }
      }
      return r;
    }
    function G(t, r) {
      function e(c) {
        Q.set(c.x, c.y, 1).applyMatrix3(r), c.set(Q.x, Q.y);
      }
      function o(c) {
        const a = c.xRadius, l = c.yRadius, i = Math.cos(c.aRotation), u = Math.sin(c.aRotation), x = new yt(a * i, a * u, 0), m = new yt(-l * u, l * i, 0), s = x.applyMatrix3(r), n = m.applyMatrix3(r), h = J.set(s.x, n.x, 0, s.y, n.y, 0, 0, 0, 1), F = L.copy(h).invert(), B = Z.copy(F).transpose().multiply(F).elements, K = tt(B[0], B[1], B[4]), nt = Math.sqrt(K.rt1), _ = Math.sqrt(K.rt2);
        if (c.xRadius = 1 / nt, c.yRadius = 1 / _, c.aRotation = Math.atan2(K.sn, K.cs), !((c.aEndAngle - c.aStartAngle) % (2 * Math.PI) < Number.EPSILON)) {
          const lt = L.set(nt, 0, 0, 0, _, 0, 0, 0, 1), bt = Z.set(K.cs, K.sn, 0, -K.sn, K.cs, 0, 0, 0, 1), kt = lt.multiply(bt).multiply(h), dt = (mt) => {
            const { x: gt, y: Ct } = new yt(Math.cos(mt), Math.sin(mt), 0).applyMatrix3(kt);
            return Math.atan2(Ct, gt);
          };
          c.aStartAngle = dt(c.aStartAngle), c.aEndAngle = dt(c.aEndAngle), Y(r) && (c.aClockwise = !c.aClockwise);
        }
      }
      function y(c) {
        const a = ft(r), l = v(r);
        c.xRadius *= a, c.yRadius *= l;
        const i = a > Number.EPSILON ? Math.atan2(r.elements[1], r.elements[0]) : Math.atan2(-r.elements[3], r.elements[4]);
        c.aRotation += i, Y(r) && (c.aStartAngle *= -1, c.aEndAngle *= -1, c.aClockwise = !c.aClockwise);
      }
      const f = t.subPaths;
      for (let c = 0, a = f.length; c < a; c++) {
        const l = f[c].curves;
        for (let i = 0; i < l.length; i++) {
          const u = l[i];
          u.isLineCurve ? (e(u.v1), e(u.v2)) : u.isCubicBezierCurve ? (e(u.v0), e(u.v1), e(u.v2), e(u.v3)) : u.isQuadraticBezierCurve ? (e(u.v0), e(u.v1), e(u.v2)) : u.isEllipseCurve && (it.set(u.aX, u.aY), e(it), u.aX = it.x, u.aY = it.y, st(r) ? o(u) : y(u));
        }
      }
    }
    function Y(t) {
      const r = t.elements;
      return r[0] * r[4] - r[1] * r[3] < 0;
    }
    function st(t) {
      const r = t.elements, e = r[0] * r[3] + r[1] * r[4];
      if (e === 0) return false;
      const o = ft(t), y = v(t);
      return Math.abs(e / (o * y)) > Number.EPSILON;
    }
    function ft(t) {
      const r = t.elements;
      return Math.sqrt(r[0] * r[0] + r[1] * r[1]);
    }
    function v(t) {
      const r = t.elements;
      return Math.sqrt(r[3] * r[3] + r[4] * r[4]);
    }
    function ht(t) {
      const r = t.elements, e = r[0] * r[4] - r[1] * r[3];
      return Math.sqrt(Math.abs(e));
    }
    function tt(t, r, e) {
      let o, y, f, c, a;
      const l = t + e, i = t - e, u = Math.sqrt(i * i + 4 * r * r);
      return l > 0 ? (o = 0.5 * (l + u), a = 1 / o, y = t * a * e - r * a * r) : l < 0 ? y = 0.5 * (l - u) : (o = 0.5 * u, y = -0.5 * u), i > 0 ? f = i + u : f = i - u, Math.abs(f) > 2 * Math.abs(r) ? (a = -2 * r / f, c = 1 / Math.sqrt(1 + a * a), f = a * c) : Math.abs(r) === 0 ? (f = 1, c = 0) : (a = -0.5 * f / r, f = 1 / Math.sqrt(1 + a * a), c = a * f), i > 0 && (a = f, f = -c, c = a), { rt1: o, rt2: y, cs: f, sn: c };
    }
    const ot = [], pt = {}, P = {}, d = [], J = new rt(), L = new rt(), Z = new rt(), at = new rt(), it = new q(), Q = new yt(), et = new rt(), ct = new DOMParser().parseFromString(b, "image/svg+xml");
    return W(ct), T(ct.documentElement, { fill: "#000", fillOpacity: 1, strokeOpacity: 1, strokeWidth: 1, strokeLineJoin: "miter", strokeLineCap: "butt", strokeMiterLimit: 4 }), { paths: ot, gradients: P, xml: ct.documentElement };
  }
  static createFillMaterial(b) {
    const k = b.userData.style;
    if (k.fill === void 0 || k.fill === "none") return null;
    const T = b.color;
    let w = null;
    const p = vt.exec(k.fill);
    if (p) {
      const D = b.userData.gradients && b.userData.gradients[p[1]];
      w = zt(D, b);
    }
    const O = new Mt({ opacity: k.fillOpacity * (k.opacity || 1), transparent: true, side: wt, depthWrite: false });
    return w !== null ? O.map = w : O.color = T, O;
  }
  static createStrokeMaterial(b) {
    const k = b.userData.style;
    return k.stroke === void 0 || k.stroke === "none" ? null : (vt.test(k.stroke) && console.warn("THREE.SVGLoader: Gradient strokes are not supported."), new Mt({ color: new It().setStyle(k.stroke, xt), opacity: k.strokeOpacity * (k.opacity || 1), transparent: true, side: wt, depthWrite: false }));
  }
  static createShapes(b) {
    return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."), b.toShapes();
  }
  static getStrokeStyle(b, k, T, w, p) {
    return b = b !== void 0 ? b : 1, k = k !== void 0 ? k : "#000", T = T !== void 0 ? T : "miter", w = w !== void 0 ? w : "butt", p = p !== void 0 ? p : 4, { strokeColor: k, strokeWidth: b, strokeLineJoin: T, strokeLineCap: w, strokeMiterLimit: p };
  }
  static pointsToStroke(b, k, T, w) {
    const p = [], O = [], D = [];
    if (Pt.pointsToStrokeWithBuffers(b, k, T, w, p, O, D) === 0) return null;
    const X = new Ot();
    return X.setAttribute("position", new At(p, 3)), X.setAttribute("normal", new At(O, 3)), X.setAttribute("uv", new At(D, 2)), X;
  }
  static pointsToStrokeWithBuffers(b, k, T, w, p, O, D, X) {
    const V = new q(), E = new q(), M = new q(), S = new q(), R = new q(), W = new q(), C = new q(), I = new q(), A = new q(), $ = new q(), j = new q(), g = new q(), U = new q(), H = new q(), z = new q(), G = new q(), Y = new q();
    T = T !== void 0 ? T : 12, w = w !== void 0 ? w : 1e-3, X = X !== void 0 ? X : 0, b = c(b);
    const st = b.length;
    if (st < 2) return 0;
    const ft = b[0].equals(b[st - 1]);
    let v, ht = b[0], tt;
    const ot = k.strokeWidth / 2, pt = 1 / (st - 1);
    let P = 0, d, J, L, Z, at = false, it = 0, Q = X * 3, et = X * 2;
    ct(b[0], b[1], V).multiplyScalar(ot), I.copy(b[0]).sub(V), A.copy(b[0]).add(V), $.copy(I), j.copy(A);
    for (let a = 1; a < st; a++) {
      v = b[a], a === st - 1 ? ft ? tt = b[1] : tt = void 0 : tt = b[a + 1];
      const l = V;
      if (ct(ht, v, l), M.copy(l).multiplyScalar(ot), g.copy(v).sub(M), U.copy(v).add(M), d = P + pt, J = false, tt !== void 0) {
        ct(v, tt, E), M.copy(E).multiplyScalar(ot), H.copy(v).sub(M), z.copy(v).add(M), L = true, M.subVectors(tt, ht), l.dot(M) < 0 && (L = false), a === 1 && (at = L), M.subVectors(tt, v), M.normalize();
        const i = Math.abs(l.dot(M));
        if (i > Number.EPSILON) {
          const u = ot / i;
          M.multiplyScalar(-u), S.subVectors(v, ht), R.copy(S).setLength(u).add(M), G.copy(R).negate();
          const x = R.length(), m = S.length();
          S.divideScalar(m), W.subVectors(tt, v);
          const s = W.length();
          if (W.divideScalar(s), S.dot(G) < m && W.dot(G) < s && (J = true), Y.copy(R).add(v), G.add(v), J) {
            const n = L ? A : I, h = (Y.x - n.x) * (G.y - n.y) - (Y.y - n.y) * (G.x - n.x);
            (L && h < 0 || !L && h > 0) && G.copy(n);
          }
          switch (Z = false, J ? L ? (z.copy(G), U.copy(G)) : (H.copy(G), g.copy(G)) : e(), k.strokeLineJoin) {
            case "bevel":
              o(L, J, d);
              break;
            case "round":
              y(L, J), L ? r(v, g, H, d, 0) : r(v, z, U, d, 1);
              break;
            case "miter":
            case "miter-clip":
            default:
              const n = ot * k.strokeMiterLimit / x;
              if (n < 1) if (k.strokeLineJoin !== "miter-clip") {
                o(L, J, d);
                break;
              } else y(L, J), L ? (W.subVectors(Y, g).multiplyScalar(n).add(g), C.subVectors(Y, H).multiplyScalar(n).add(H), t(g, d, 0), t(W, d, 0), t(v, d, 0.5), t(v, d, 0.5), t(W, d, 0), t(C, d, 0), t(v, d, 0.5), t(C, d, 0), t(H, d, 0)) : (W.subVectors(Y, U).multiplyScalar(n).add(U), C.subVectors(Y, z).multiplyScalar(n).add(z), t(U, d, 1), t(W, d, 1), t(v, d, 0.5), t(v, d, 0.5), t(W, d, 1), t(C, d, 1), t(v, d, 0.5), t(C, d, 1), t(z, d, 1));
              else J ? (L ? (t(A, P, 1), t(I, P, 0), t(Y, d, 0), t(A, P, 1), t(Y, d, 0), t(G, d, 1)) : (t(A, P, 1), t(I, P, 0), t(Y, d, 1), t(I, P, 0), t(G, d, 0), t(Y, d, 1)), L ? H.copy(Y) : z.copy(Y)) : L ? (t(g, d, 0), t(Y, d, 0), t(v, d, 0.5), t(v, d, 0.5), t(Y, d, 0), t(H, d, 0)) : (t(U, d, 1), t(Y, d, 1), t(v, d, 0.5), t(v, d, 0.5), t(Y, d, 1), t(z, d, 1)), Z = true;
              break;
          }
        } else e();
      } else e();
      !ft && a === st - 1 && f(b[0], $, j, L, true, P), P = d, ht = v, I.copy(H), A.copy(z);
    }
    if (!ft) f(v, g, U, L, false, d);
    else if (J && p) {
      let a = Y, l = G;
      at !== L && (a = G, l = Y), L ? (Z || at) && (l.toArray(p, 0), l.toArray(p, 9), Z && a.toArray(p, 3)) : (Z || !at) && (l.toArray(p, 3), l.toArray(p, 9), Z && a.toArray(p, 0));
    }
    if (p) {
      const a = [new q(), new q(), new q()], l = X * 3;
      for (let i = l; i < Q; i += 9) a[0].set(p[i], p[i + 1]), a[1].set(p[i + 3], p[i + 4]), a[2].set(p[i + 6], p[i + 7]), Vt.area(a) < 0 && (p[i + 3] = a[0].x, p[i + 4] = a[0].y);
    }
    return it;
    function ct(a, l, i) {
      return i.subVectors(l, a), i.set(-i.y, i.x).normalize();
    }
    function t(a, l, i) {
      p && (p[Q] = a.x, p[Q + 1] = a.y, p[Q + 2] = 0, O && (O[Q] = 0, O[Q + 1] = 0, O[Q + 2] = 1), Q += 3, D && (D[et] = l, D[et + 1] = i, et += 2)), it += 3;
    }
    function r(a, l, i, u, x) {
      V.copy(l).sub(a).normalize(), E.copy(i).sub(a).normalize();
      let m = Math.PI;
      const s = V.dot(E);
      Math.abs(s) < 1 && (m = Math.abs(Math.acos(s))), m /= T, M.copy(l);
      for (let n = 0, h = T - 1; n < h; n++) S.copy(M).rotateAround(a, m), t(M, u, x), t(S, u, x), t(a, u, 0.5), M.copy(S);
      t(M, u, x), t(i, u, x), t(a, u, 0.5);
    }
    function e() {
      t(A, P, 1), t(I, P, 0), t(g, d, 0), t(A, P, 1), t(g, d, 0), t(U, d, 1);
    }
    function o(a, l, i) {
      l ? a ? (t(A, P, 1), t(I, P, 0), t(g, d, 0), t(A, P, 1), t(g, d, 0), t(G, d, 1), t(g, i, 0), t(H, i, 0), t(G, i, 0.5)) : (t(A, P, 1), t(I, P, 0), t(U, d, 1), t(I, P, 0), t(G, d, 0), t(U, d, 1), t(U, i, 1), t(G, i, 0), t(z, i, 1)) : a ? (t(g, i, 0), t(H, i, 0), t(v, i, 0.5)) : (t(U, i, 1), t(z, i, 0), t(v, i, 0.5));
    }
    function y(a, l) {
      l && (a ? (t(A, P, 1), t(I, P, 0), t(g, d, 0), t(A, P, 1), t(g, d, 0), t(G, d, 1), t(g, P, 0), t(v, d, 0.5), t(G, d, 1), t(v, d, 0.5), t(H, P, 0), t(G, d, 1)) : (t(A, P, 1), t(I, P, 0), t(U, d, 1), t(I, P, 0), t(G, d, 0), t(U, d, 1), t(U, P, 1), t(G, d, 0), t(v, d, 0.5), t(v, d, 0.5), t(G, d, 0), t(z, P, 1)));
    }
    function f(a, l, i, u, x, m) {
      switch (k.strokeLineCap) {
        case "round":
          x ? r(a, i, l, m, 0.5) : r(a, l, i, m, 0.5);
          break;
        case "square":
          if (x) V.subVectors(l, a), E.set(V.y, -V.x), M.addVectors(V, E).add(a), S.subVectors(E, V).add(a), u ? (M.toArray(p, 3), S.toArray(p, 0), S.toArray(p, 9)) : (M.toArray(p, 3), D[7] === 1 ? S.toArray(p, 9) : M.toArray(p, 9), S.toArray(p, 0));
          else {
            V.subVectors(i, a), E.set(V.y, -V.x), M.addVectors(V, E).add(a), S.subVectors(E, V).add(a);
            const s = p.length;
            u ? (M.toArray(p, s - 3), S.toArray(p, s - 6), S.toArray(p, s - 12)) : (S.toArray(p, s - 6), M.toArray(p, s - 3), S.toArray(p, s - 12));
          }
          break;
      }
    }
    function c(a) {
      let l = false;
      for (let u = 1, x = a.length - 1; u < x; u++) if (a[u].distanceTo(a[u + 1]) < w) {
        l = true;
        break;
      }
      if (!l) return a;
      const i = [];
      i.push(a[0]);
      for (let u = 1, x = a.length - 1; u < x; u++) a[u].distanceTo(a[u + 1]) >= w && i.push(a[u]);
      return i.push(a[a.length - 1]), i;
    }
  }
}
const vt = /^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;
function zt(N, b, k = 256) {
  if (!N || !Array.isArray(N.stops) || N.stops.length === 0) return null;
  const T = b.userData.transform, w = N.gradientUnits === "objectBoundingBox";
  let p = null;
  if (w && (p = Yt(b, T), p === null)) return null;
  function O(M, S, R) {
    R.set(M, S, 1), N.gradientTransform && R.applyMatrix3(N.gradientTransform), w && R.set(p.minX + R.x * p.width, p.minY + R.y * p.height, 1), T && R.applyMatrix3(T);
  }
  const D = document.createElement("canvas");
  let X;
  if (N.type === "linearGradient") {
    D.width = k, D.height = 1;
    const M = D.getContext("2d"), S = M.createLinearGradient(0, 0, k, 0);
    St(S, N.stops), M.fillStyle = S, M.fillRect(0, 0, k, 1);
    const R = new yt(), W = new yt();
    O(N.x1, N.y1, R), O(N.x2, N.y2, W);
    const C = W.x - R.x, I = W.y - R.y, A = C * C + I * I || 1e-20, $ = C / A, j = I / A, g = -($ * R.x + j * R.y);
    X = new rt().set($, j, g, 0, 0, 0.5, 0, 0, 1);
  } else {
    let M = N.cx, S = N.cy, R = N.fx, W = N.fy, C = N.r;
    if (N.gradientTransform) {
      const z = new yt();
      z.set(M, S, 1).applyMatrix3(N.gradientTransform), M = z.x, S = z.y, z.set(R, W, 1).applyMatrix3(N.gradientTransform), R = z.x, W = z.y;
    }
    if (w && (M = p.minX + M * p.width, S = p.minY + S * p.height, R = p.minX + R * p.width, W = p.minY + W * p.height, C = C * Math.sqrt((p.width * p.width + p.height * p.height) / 2)), C <= 0) return null;
    D.width = k, D.height = k;
    const I = D.getContext("2d"), A = M - C, $ = S - C, j = 2 * C, g = k / j;
    I.setTransform(g, 0, 0, g, -A * g, -$ * g);
    const U = I.createRadialGradient(R, W, 0, M, S, C);
    St(U, N.stops), I.fillStyle = U, I.fillRect(A, $, j, j);
    const H = T ? T.clone().invert() : new rt();
    X = new rt().set(1 / j, 0, -A / j, 0, 1 / j, -$ / j, 0, 0, 1).multiply(H);
  }
  const V = new Rt(D);
  V.colorSpace = xt, V.flipY = false, V.matrixAutoUpdate = false, V.matrix = X;
  const E = N.spreadMethod === "reflect" ? qt : N.spreadMethod === "repeat" ? Bt : Dt;
  return V.wrapS = E, V.wrapT = E, V;
}
function Yt(N, b) {
  const k = b ? b.clone().invert() : null, T = new q(), w = new Wt();
  for (const p of N.subPaths) for (const O of p.getPoints()) T.copy(O), k && T.applyMatrix3(k), w.expandByPoint(T);
  return w.isEmpty() ? null : { minX: w.min.x, minY: w.min.y, width: w.max.x - w.min.x, height: w.max.y - w.min.y };
}
function St(N, b) {
  const k = new It();
  for (const T of b) {
    let w = T.color;
    if (T.opacity < 1) {
      k.setStyle(T.color, xt);
      const p = /rgb\(([^)]+)\)/.exec(k.getStyle(xt));
      p && (w = `rgba(${p[1]},${T.opacity})`);
    }
    N.addColorStop(Math.max(0, Math.min(1, T.offset)), w);
  }
}
export {
  Pt as SVGLoader
};

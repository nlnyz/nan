import { M as Wn, w as ot, N as $n, r as Vn, x as xn, c as Ne, k as pt, g as Hn, m as on, O as Yn, i as Gn, o as jn, J as Xn, P as Kn, D as Bn, Q as Jn, F as un } from "./vue-Dj91Y2v6.js";
/*!
* shared v11.4.0
* (c) 2026 kazuya kawaguchi
* Released under the MIT License.
*/
function Qn(e, t) {
  typeof console < "u" && (console.warn("[intlify] " + e), t && console.warn(t.stack));
}
const We = typeof window < "u", oe = (e, t = false) => t ? Symbol.for(e) : Symbol(e), qn = (e, t, n) => Zn({ l: e, k: t, s: n }), Zn = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), j = (e) => typeof e == "number" && isFinite(e), fn = (e) => ht(e) === "[object Date]", pe = (e) => ht(e) === "[object RegExp]", xe = (e) => v(e) && Object.keys(e).length === 0, X = Object.assign, zn = Object.create, U = (e = null) => zn(e);
let At;
const me = () => At || (At = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : U());
function Rt(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function vt(e) {
  return e.replace(/&(?![a-zA-Z0-9#]{2,6};)/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function er(e) {
  return e = e.replace(/(\w+)\s*=\s*"([^"]*)"/g, (r, a, s) => `${a}="${vt(s)}"`), e = e.replace(/(\w+)\s*=\s*'([^']*)'/g, (r, a, s) => `${a}='${vt(s)}'`), /\s*on\w+\s*=\s*["']?[^"'>]+["']?/gi.test(e) && (e = e.replace(/(\s+)(on)(\w+\s*=)/gi, "$1&#111;n$3")), [/(\s+(?:href|src|action|formaction)\s*=\s*["']?)\s*javascript:/gi, /(style\s*=\s*["'][^"']*url\s*\(\s*)javascript:/gi].forEach((r) => {
    e = e.replace(r, "$1javascript&#58;");
  }), e;
}
const tr = Object.prototype.hasOwnProperty;
function z(e, t) {
  return tr.call(e, t);
}
const Y = Array.isArray, x = (e) => typeof e == "function", N = (e) => typeof e == "string", F = (e) => typeof e == "boolean", M = (e) => e !== null && typeof e == "object", nr = (e) => M(e) && x(e.then) && x(e.catch), _n = Object.prototype.toString, ht = (e) => _n.call(e), v = (e) => ht(e) === "[object Object]", rr = (e) => e == null ? "" : Y(e) || v(e) && e.toString === _n ? JSON.stringify(e, null, 2) : String(e);
function It(e, t = "") {
  return e.reduce((n, r, a) => a === 0 ? n + r : n + t + r, "");
}
const De = (e) => !M(e) || Y(e);
function Ue(e, t) {
  if (De(e) || De(t)) throw new Error("Invalid value");
  const n = [{ src: e, des: t }];
  for (; n.length; ) {
    const { src: r, des: a } = n.pop();
    Object.keys(r).forEach((s) => {
      s !== "__proto__" && (M(r[s]) && !M(a[s]) && (a[s] = Array.isArray(r[s]) ? [] : U()), De(a[s]) || De(r[s]) ? a[s] = r[s] : n.push({ src: r[s], des: a[s] }));
    });
  }
}
/*!
* message-compiler v11.4.0
* (c) 2026 kazuya kawaguchi
* Released under the MIT License.
*/
function ar(e, t, n) {
  return { line: e, column: t, offset: n };
}
function it(e, t, n) {
  return { start: e, end: t };
}
const D = { EXPECTED_TOKEN: 1, INVALID_TOKEN_IN_PLACEHOLDER: 2, UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER: 3, UNKNOWN_ESCAPE_SEQUENCE: 4, INVALID_UNICODE_ESCAPE_SEQUENCE: 5, UNBALANCED_CLOSING_BRACE: 6, UNTERMINATED_CLOSING_BRACE: 7, EMPTY_PLACEHOLDER: 8, NOT_ALLOW_NEST_PLACEHOLDER: 9, INVALID_LINKED_FORMAT: 10, MUST_HAVE_MESSAGES_IN_PLURAL: 11, UNEXPECTED_EMPTY_LINKED_MODIFIER: 12, UNEXPECTED_EMPTY_LINKED_KEY: 13, UNEXPECTED_LEXICAL_ANALYSIS: 14 }, sr = 17;
function He(e, t, n = {}) {
  const { domain: r, messages: a, args: s } = n, o = e, u = new SyntaxError(String(o));
  return u.code = e, t && (u.location = t), u.domain = r, u;
}
function lr(e) {
  throw e;
}
const te = " ", cr = "\r", K = `
`, or = "\u2028", ir = "\u2029";
function ur(e) {
  const t = e;
  let n = 0, r = 1, a = 1, s = 0;
  const o = (b) => t[b] === cr && t[b + 1] === K, u = (b) => t[b] === K, f = (b) => t[b] === ir, g = (b) => t[b] === or, T = (b) => o(b) || u(b) || f(b) || g(b), p = () => n, h = () => r, S = () => a, A = () => s, y = (b) => o(b) || f(b) || g(b) ? K : t[b], P = () => y(n), i = () => y(n + s);
  function E() {
    return s = 0, T(n) && (r++, a = 0), o(n) && n++, n++, a++, t[n];
  }
  function I() {
    return o(n + s) && s++, s++, t[n + s];
  }
  function m() {
    n = 0, r = 1, a = 1, s = 0;
  }
  function O(b = 0) {
    s = b;
  }
  function k() {
    const b = n + s;
    for (; b !== n; ) E();
    s = 0;
  }
  return { index: p, line: h, column: S, peekOffset: A, charAt: y, currentChar: P, currentPeek: i, next: E, peek: I, reset: m, resetPeek: O, skipToPeek: k };
}
const se = void 0, fr = ".", Ft = "'", _r = "tokenizer";
function mr(e, t = {}) {
  const n = t.location !== false, r = ur(e), a = () => r.index(), s = () => ar(r.line(), r.column(), r.index()), o = s(), u = a(), f = { currentType: 13, offset: u, startLoc: o, endLoc: o, lastType: 13, lastOffset: u, lastStartLoc: o, lastEndLoc: o, braceNest: 0, inLinked: false, text: "" }, g = () => f, { onError: T } = t;
  function p(l, c, d, ...C) {
    const V = g();
    if (c.column += d, c.offset += d, T) {
      const R = n ? it(V.startLoc, c) : null, _ = He(l, R, { domain: _r, args: C });
      T(_);
    }
  }
  function h(l, c, d) {
    l.endLoc = s(), l.currentType = c;
    const C = { type: c };
    return n && (C.loc = it(l.startLoc, l.endLoc)), d != null && (C.value = d), C;
  }
  const S = (l) => h(l, 13);
  function A(l, c) {
    return l.currentChar() === c ? (l.next(), c) : (p(D.EXPECTED_TOKEN, s(), 0, c), "");
  }
  function y(l) {
    let c = "";
    for (; l.currentPeek() === te || l.currentPeek() === K; ) c += l.currentPeek(), l.peek();
    return c;
  }
  function P(l) {
    const c = y(l);
    return l.skipToPeek(), c;
  }
  function i(l) {
    if (l === se) return false;
    const c = l.charCodeAt(0);
    return c >= 97 && c <= 122 || c >= 65 && c <= 90 || c === 95;
  }
  function E(l) {
    if (l === se) return false;
    const c = l.charCodeAt(0);
    return c >= 48 && c <= 57;
  }
  function I(l, c) {
    const { currentType: d } = c;
    if (d !== 2) return false;
    y(l);
    const C = i(l.currentPeek());
    return l.resetPeek(), C;
  }
  function m(l, c) {
    const { currentType: d } = c;
    if (d !== 2) return false;
    y(l);
    const C = l.currentPeek() === "-" ? l.peek() : l.currentPeek(), V = E(C);
    return l.resetPeek(), V;
  }
  function O(l, c) {
    const { currentType: d } = c;
    if (d !== 2) return false;
    y(l);
    const C = l.currentPeek() === Ft;
    return l.resetPeek(), C;
  }
  function k(l, c) {
    const { currentType: d } = c;
    if (d !== 7) return false;
    y(l);
    const C = l.currentPeek() === ".";
    return l.resetPeek(), C;
  }
  function b(l, c) {
    const { currentType: d } = c;
    if (d !== 8) return false;
    y(l);
    const C = i(l.currentPeek());
    return l.resetPeek(), C;
  }
  function W(l, c) {
    const { currentType: d } = c;
    if (!(d === 7 || d === 11)) return false;
    y(l);
    const C = l.currentPeek() === ":";
    return l.resetPeek(), C;
  }
  function $(l, c) {
    const { currentType: d } = c;
    if (d !== 9) return false;
    const C = () => {
      const R = l.currentPeek();
      return R === "{" ? i(l.peek()) : R === "@" || R === "|" || R === ":" || R === "." || R === te || !R ? false : R === K ? (l.peek(), C()) : ee(l, false);
    }, V = C();
    return l.resetPeek(), V;
  }
  function Q(l) {
    y(l);
    const c = l.currentPeek() === "|";
    return l.resetPeek(), c;
  }
  function ee(l, c = true) {
    const d = (V = false, R = "") => {
      const _ = l.currentPeek();
      return _ === "{" || _ === "@" || !_ ? V : _ === "|" ? !(R === te || R === K) : _ === te ? (l.peek(), d(true, te)) : _ === K ? (l.peek(), d(true, K)) : true;
    }, C = d();
    return c && l.resetPeek(), C;
  }
  function G(l, c) {
    const d = l.currentChar();
    return d === se ? se : c(d) ? (l.next(), d) : null;
  }
  function de(l) {
    const c = l.charCodeAt(0);
    return c >= 97 && c <= 122 || c >= 65 && c <= 90 || c >= 48 && c <= 57 || c === 95 || c === 36;
  }
  function Ge(l) {
    return G(l, de);
  }
  function je(l) {
    const c = l.charCodeAt(0);
    return c >= 97 && c <= 122 || c >= 65 && c <= 90 || c >= 48 && c <= 57 || c === 95 || c === 36 || c === 45;
  }
  function Xe(l) {
    return G(l, je);
  }
  function Ke(l) {
    const c = l.charCodeAt(0);
    return c >= 48 && c <= 57;
  }
  function Be(l) {
    return G(l, Ke);
  }
  function ae(l) {
    const c = l.charCodeAt(0);
    return c >= 48 && c <= 57 || c >= 65 && c <= 70 || c >= 97 && c <= 102;
  }
  function Ae(l) {
    return G(l, ae);
  }
  function Re(l) {
    let c = "", d = "";
    for (; c = Be(l); ) d += c;
    return d;
  }
  function Je(l) {
    let c = "";
    for (; ; ) {
      const d = l.currentChar();
      if (d === "\\") {
        const C = l.peek();
        C === "{" || C === "}" || C === "@" || C === "|" || C === "\\" ? (c += d + C, l.next(), l.next()) : (l.resetPeek(), c += d, l.next());
      } else {
        if (d === "{" || d === "}" || d === "@" || d === "|" || !d) break;
        if (d === te || d === K) if (ee(l)) c += d, l.next();
        else {
          if (Q(l)) break;
          c += d, l.next();
        }
        else c += d, l.next();
      }
    }
    return c;
  }
  function Qe(l) {
    P(l);
    let c = "", d = "";
    for (; c = Xe(l); ) d += c;
    const C = l.currentChar();
    if (C && C !== "}" && C !== se && C !== te && C !== K && C !== "\u3000") {
      const V = Fe(l);
      return p(D.INVALID_TOKEN_IN_PLACEHOLDER, s(), 0, d + V), d + V;
    }
    return l.currentChar() === se && p(D.UNTERMINATED_CLOSING_BRACE, s(), 0), d;
  }
  function qe(l) {
    P(l);
    let c = "";
    return l.currentChar() === "-" ? (l.next(), c += `-${Re(l)}`) : c += Re(l), l.currentChar() === se && p(D.UNTERMINATED_CLOSING_BRACE, s(), 0), c;
  }
  function Pt(l) {
    return l !== Ft && l !== K;
  }
  function Ze(l) {
    P(l), A(l, "'");
    let c = "", d = "";
    for (; c = G(l, Pt); ) c === "\\" ? d += ze(l) : d += c;
    const C = l.currentChar();
    return C === K || C === se ? (p(D.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, s(), 0), C === K && (l.next(), A(l, "'")), d) : (A(l, "'"), d);
  }
  function ze(l) {
    const c = l.currentChar();
    switch (c) {
      case "\\":
      case "'":
        return l.next(), `\\${c}`;
      case "u":
        return ve(l, c, 4);
      case "U":
        return ve(l, c, 6);
      default:
        return p(D.UNKNOWN_ESCAPE_SEQUENCE, s(), 0, c), "";
    }
  }
  function ve(l, c, d) {
    A(l, c);
    let C = "";
    for (let V = 0; V < d; V++) {
      const R = Ae(l);
      if (!R) {
        p(D.INVALID_UNICODE_ESCAPE_SEQUENCE, s(), 0, `\\${c}${C}${l.currentChar()}`);
        break;
      }
      C += R;
    }
    return `\\${c}${C}`;
  }
  function et(l) {
    return l !== "{" && l !== "}" && l !== te && l !== K;
  }
  function Fe(l) {
    P(l);
    let c = "", d = "";
    for (; c = G(l, et); ) d += c;
    return d;
  }
  function tt(l) {
    let c = "", d = "";
    for (; c = Ge(l); ) d += c;
    return d;
  }
  function nt(l) {
    const c = (d) => {
      const C = l.currentChar();
      return C === "{" || C === "@" || C === "|" || C === "(" || C === ")" || !C || C === te ? d : (d += C, l.next(), c(d));
    };
    return c("");
  }
  function Ie(l) {
    P(l);
    const c = A(l, "|");
    return P(l), c;
  }
  function ge(l, c) {
    let d = null;
    switch (l.currentChar()) {
      case "{":
        return c.braceNest >= 1 && p(D.NOT_ALLOW_NEST_PLACEHOLDER, s(), 0), l.next(), d = h(c, 2, "{"), P(l), c.braceNest++, d;
      case "}":
        return c.braceNest > 0 && c.currentType === 2 && p(D.EMPTY_PLACEHOLDER, s(), 0), l.next(), d = h(c, 3, "}"), c.braceNest--, c.braceNest > 0 && P(l), c.inLinked && c.braceNest === 0 && (c.inLinked = false), d;
      case "@":
        return c.braceNest > 0 && p(D.UNTERMINATED_CLOSING_BRACE, s(), 0), d = Ee(l, c) || S(c), c.braceNest = 0, d;
      default: {
        let V = true, R = true, _ = true;
        if (Q(l)) return c.braceNest > 0 && p(D.UNTERMINATED_CLOSING_BRACE, s(), 0), d = h(c, 1, Ie(l)), c.braceNest = 0, c.inLinked = false, d;
        if (c.braceNest > 0 && (c.currentType === 4 || c.currentType === 5 || c.currentType === 6)) return p(D.UNTERMINATED_CLOSING_BRACE, s(), 0), c.braceNest = 0, Te(l, c);
        if (V = I(l, c)) return d = h(c, 4, Qe(l)), P(l), d;
        if (R = m(l, c)) return d = h(c, 5, qe(l)), P(l), d;
        if (_ = O(l, c)) return d = h(c, 6, Ze(l)), P(l), d;
        if (!V && !R && !_) return d = h(c, 12, Fe(l)), p(D.INVALID_TOKEN_IN_PLACEHOLDER, s(), 0, d.value), P(l), d;
        break;
      }
    }
    return d;
  }
  function Ee(l, c) {
    const { currentType: d } = c;
    let C = null;
    const V = l.currentChar();
    switch ((d === 7 || d === 8 || d === 11 || d === 9) && (V === K || V === te) && p(D.INVALID_LINKED_FORMAT, s(), 0), V) {
      case "@":
        return l.next(), C = h(c, 7, "@"), c.inLinked = true, C;
      case ".":
        return P(l), l.next(), h(c, 8, ".");
      case ":":
        return P(l), l.next(), h(c, 9, ":");
      default:
        return Q(l) ? (C = h(c, 1, Ie(l)), c.braceNest = 0, c.inLinked = false, C) : k(l, c) || W(l, c) ? (P(l), Ee(l, c)) : b(l, c) ? (P(l), h(c, 11, tt(l))) : $(l, c) ? (P(l), V === "{" ? ge(l, c) || C : h(c, 10, nt(l))) : (d === 7 && p(D.INVALID_LINKED_FORMAT, s(), 0), c.braceNest = 0, c.inLinked = false, Te(l, c));
    }
  }
  function Te(l, c) {
    let d = { type: 13 };
    if (c.braceNest > 0) return ge(l, c) || S(c);
    if (c.inLinked) return Ee(l, c) || S(c);
    switch (l.currentChar()) {
      case "{":
        return ge(l, c) || S(c);
      case "}":
        return p(D.UNBALANCED_CLOSING_BRACE, s(), 0), l.next(), h(c, 3, "}");
      case "@":
        return Ee(l, c) || S(c);
      default: {
        if (Q(l)) return d = h(c, 1, Ie(l)), c.braceNest = 0, c.inLinked = false, d;
        if (ee(l)) return h(c, 0, Je(l));
        break;
      }
    }
    return d;
  }
  function rt() {
    const { currentType: l, offset: c, startLoc: d, endLoc: C } = f;
    return f.lastType = l, f.lastOffset = c, f.lastStartLoc = d, f.lastEndLoc = C, f.offset = a(), f.startLoc = s(), r.currentChar() === se ? h(f, 13) : Te(r, f);
  }
  return { nextToken: rt, currentOffset: a, currentPosition: s, context: g };
}
const dr = "parser", gr = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, Er = /\\([\\@{}|])/g;
function Lr(e, t) {
  return t;
}
function br(e, t, n) {
  switch (e) {
    case "\\\\":
      return "\\";
    case "\\'":
      return "'";
    default: {
      const r = parseInt(t || n, 16);
      return r <= 55295 || r >= 57344 ? String.fromCodePoint(r) : "\uFFFD";
    }
  }
}
function pr(e = {}) {
  const t = e.location !== false, { onError: n } = e;
  function r(i, E, I, m, ...O) {
    const k = i.currentPosition();
    if (k.offset += m, k.column += m, n) {
      const b = t ? it(I, k) : null, W = He(E, b, { domain: dr, args: O });
      n(W);
    }
  }
  function a(i, E, I) {
    const m = { type: i };
    return t && (m.start = E, m.end = E, m.loc = { start: I, end: I }), m;
  }
  function s(i, E, I, m) {
    t && (i.end = E, i.loc && (i.loc.end = I));
  }
  function o(i, E) {
    const I = i.context(), m = a(3, I.offset, I.startLoc);
    return m.value = E.replace(Er, Lr), s(m, i.currentOffset(), i.currentPosition()), m;
  }
  function u(i, E) {
    const I = i.context(), { lastOffset: m, lastStartLoc: O } = I, k = a(5, m, O);
    return k.index = parseInt(E, 10), i.nextToken(), s(k, i.currentOffset(), i.currentPosition()), k;
  }
  function f(i, E) {
    const I = i.context(), { lastOffset: m, lastStartLoc: O } = I, k = a(4, m, O);
    return k.key = E, i.nextToken(), s(k, i.currentOffset(), i.currentPosition()), k;
  }
  function g(i, E) {
    const I = i.context(), { lastOffset: m, lastStartLoc: O } = I, k = a(9, m, O);
    return k.value = E.replace(gr, br), i.nextToken(), s(k, i.currentOffset(), i.currentPosition()), k;
  }
  function T(i) {
    const E = i.nextToken(), I = i.context(), { lastOffset: m, lastStartLoc: O } = I, k = a(8, m, O);
    return E.type !== 11 ? (r(i, D.UNEXPECTED_EMPTY_LINKED_MODIFIER, I.lastStartLoc, 0), k.value = "", s(k, m, O), { nextConsumeToken: E, node: k }) : (E.value == null && r(i, D.UNEXPECTED_LEXICAL_ANALYSIS, I.lastStartLoc, 0, ne(E)), k.value = E.value || "", s(k, i.currentOffset(), i.currentPosition()), { node: k });
  }
  function p(i, E) {
    const I = i.context(), m = a(7, I.offset, I.startLoc);
    return m.value = E, s(m, i.currentOffset(), i.currentPosition()), m;
  }
  function h(i) {
    const E = i.context(), I = a(6, E.offset, E.startLoc);
    let m = i.nextToken();
    if (m.type === 8) {
      const O = T(i);
      I.modifier = O.node, m = O.nextConsumeToken || i.nextToken();
    }
    switch (m.type !== 9 && r(i, D.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, ne(m)), m = i.nextToken(), m.type === 2 && (m = i.nextToken()), m.type) {
      case 10:
        m.value == null && r(i, D.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, ne(m)), I.key = p(i, m.value || "");
        break;
      case 4:
        m.value == null && r(i, D.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, ne(m)), I.key = f(i, m.value || "");
        break;
      case 5:
        m.value == null && r(i, D.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, ne(m)), I.key = u(i, m.value || "");
        break;
      case 6:
        m.value == null && r(i, D.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, ne(m)), I.key = g(i, m.value || "");
        break;
      default: {
        r(i, D.UNEXPECTED_EMPTY_LINKED_KEY, E.lastStartLoc, 0);
        const O = i.context(), k = a(7, O.offset, O.startLoc);
        return k.value = "", s(k, O.offset, O.startLoc), I.key = k, s(I, O.offset, O.startLoc), { nextConsumeToken: m, node: I };
      }
    }
    return s(I, i.currentOffset(), i.currentPosition()), { node: I };
  }
  function S(i) {
    const E = i.context(), I = E.currentType === 1 ? i.currentOffset() : E.offset, m = E.currentType === 1 ? E.endLoc : E.startLoc, O = a(2, I, m);
    O.items = [];
    let k = null;
    do {
      const $ = k || i.nextToken();
      switch (k = null, $.type) {
        case 0:
          $.value == null && r(i, D.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, ne($)), O.items.push(o(i, $.value || ""));
          break;
        case 5:
          $.value == null && r(i, D.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, ne($)), O.items.push(u(i, $.value || ""));
          break;
        case 4:
          $.value == null && r(i, D.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, ne($)), O.items.push(f(i, $.value || ""));
          break;
        case 6:
          $.value == null && r(i, D.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, ne($)), O.items.push(g(i, $.value || ""));
          break;
        case 7: {
          const Q = h(i);
          O.items.push(Q.node), k = Q.nextConsumeToken || null;
          break;
        }
      }
    } while (E.currentType !== 13 && E.currentType !== 1);
    const b = E.currentType === 1 ? E.lastOffset : i.currentOffset(), W = E.currentType === 1 ? E.lastEndLoc : i.currentPosition();
    return s(O, b, W), O;
  }
  function A(i, E, I, m) {
    const O = i.context();
    let k = m.items.length === 0;
    const b = a(1, E, I);
    b.cases = [], b.cases.push(m);
    do {
      const W = S(i);
      k || (k = W.items.length === 0), b.cases.push(W);
    } while (O.currentType !== 13);
    return k && r(i, D.MUST_HAVE_MESSAGES_IN_PLURAL, I, 0), s(b, i.currentOffset(), i.currentPosition()), b;
  }
  function y(i) {
    const E = i.context(), { offset: I, startLoc: m } = E, O = S(i);
    return E.currentType === 13 ? O : A(i, I, m, O);
  }
  function P(i) {
    const E = mr(i, X({}, e)), I = E.context(), m = a(0, I.offset, I.startLoc);
    return t && m.loc && (m.loc.source = i), m.body = y(E), e.onCacheKey && (m.cacheKey = e.onCacheKey(i)), I.currentType !== 13 && r(E, D.UNEXPECTED_LEXICAL_ANALYSIS, I.lastStartLoc, 0, i[I.offset] || ""), s(m, E.currentOffset(), E.currentPosition()), m;
  }
  return { parse: P };
}
function ne(e) {
  if (e.type === 13) return "EOF";
  const t = (e.value || "").replace(/\r?\n/gu, "\\n");
  return t.length > 10 ? t.slice(0, 9) + "\u2026" : t;
}
function hr(e, t = {}) {
  const n = { ast: e, helpers: /* @__PURE__ */ new Set() };
  return { context: () => n, helper: (s) => (n.helpers.add(s), s) };
}
function Dt(e, t) {
  for (let n = 0; n < e.length; n++) Tt(e[n], t);
}
function Tt(e, t) {
  switch (e.type) {
    case 1:
      Dt(e.cases, t), t.helper("plural");
      break;
    case 2:
      Dt(e.items, t);
      break;
    case 6: {
      Tt(e.key, t), t.helper("linked"), t.helper("type");
      break;
    }
    case 5:
      t.helper("interpolate"), t.helper("list");
      break;
    case 4:
      t.helper("interpolate"), t.helper("named");
      break;
  }
}
function Ir(e, t = {}) {
  const n = hr(e);
  n.helper("normalize"), e.body && Tt(e.body, n);
  const r = n.context();
  e.helpers = Array.from(r.helpers);
}
function Tr(e) {
  const t = e.body;
  return t.type === 2 ? Mt(t) : t.cases.forEach((n) => Mt(n)), e;
}
function Mt(e) {
  if (e.items.length === 1) {
    const t = e.items[0];
    (t.type === 3 || t.type === 9) && (e.static = t.value, delete t.value);
  } else {
    const t = [];
    for (let n = 0; n < e.items.length; n++) {
      const r = e.items[n];
      if (!(r.type === 3 || r.type === 9) || r.value == null) break;
      t.push(r.value);
    }
    if (t.length === e.items.length) {
      e.static = It(t);
      for (let n = 0; n < e.items.length; n++) {
        const r = e.items[n];
        (r.type === 3 || r.type === 9) && delete r.value;
      }
    }
  }
}
function Le(e) {
  switch (e.t = e.type, e.type) {
    case 0: {
      const t = e;
      Le(t.body), t.b = t.body, delete t.body;
      break;
    }
    case 1: {
      const t = e, n = t.cases;
      for (let r = 0; r < n.length; r++) Le(n[r]);
      t.c = n, delete t.cases;
      break;
    }
    case 2: {
      const t = e, n = t.items;
      for (let r = 0; r < n.length; r++) Le(n[r]);
      t.i = n, delete t.items, t.static && (t.s = t.static, delete t.static);
      break;
    }
    case 3:
    case 9:
    case 8:
    case 7: {
      const t = e;
      t.value && (t.v = t.value, delete t.value);
      break;
    }
    case 6: {
      const t = e;
      Le(t.key), t.k = t.key, delete t.key, t.modifier && (Le(t.modifier), t.m = t.modifier, delete t.modifier);
      break;
    }
    case 5: {
      const t = e;
      t.i = t.index, delete t.index;
      break;
    }
    case 4: {
      const t = e;
      t.k = t.key, delete t.key;
      break;
    }
  }
  delete e.type;
}
function Nr(e, t) {
  const { filename: n, breakLineCode: r, needIndent: a } = t, s = t.location !== false, o = { filename: n, code: "", column: 1, line: 1, offset: 0, map: void 0, breakLineCode: r, needIndent: a, indentLevel: 0 };
  s && e.loc && (o.source = e.loc.source);
  const u = () => o;
  function f(y, P) {
    o.code += y;
  }
  function g(y, P = true) {
    const i = P ? r : "";
    f(a ? i + "  ".repeat(y) : i);
  }
  function T(y = true) {
    const P = ++o.indentLevel;
    y && g(P);
  }
  function p(y = true) {
    const P = --o.indentLevel;
    y && g(P);
  }
  function h() {
    g(o.indentLevel);
  }
  return { context: u, push: f, indent: T, deindent: p, newline: h, helper: (y) => `_${y}`, needIndent: () => o.needIndent };
}
function Or(e, t) {
  const { helper: n } = e;
  e.push(`${n("linked")}(`), he(e, t.key), t.modifier ? (e.push(", "), he(e, t.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function Cr(e, t) {
  const { helper: n, needIndent: r } = e;
  e.push(`${n("normalize")}([`), e.indent(r());
  const a = t.items.length;
  for (let s = 0; s < a && (he(e, t.items[s]), s !== a - 1); s++) e.push(", ");
  e.deindent(r()), e.push("])");
}
function kr(e, t) {
  const { helper: n, needIndent: r } = e;
  if (t.cases.length > 1) {
    e.push(`${n("plural")}([`), e.indent(r());
    const a = t.cases.length;
    for (let s = 0; s < a && (he(e, t.cases[s]), s !== a - 1); s++) e.push(", ");
    e.deindent(r()), e.push("])");
  }
}
function yr(e, t) {
  t.body ? he(e, t.body) : e.push("null");
}
function he(e, t) {
  const { helper: n } = e;
  switch (t.type) {
    case 0:
      yr(e, t);
      break;
    case 1:
      kr(e, t);
      break;
    case 2:
      Cr(e, t);
      break;
    case 6:
      Or(e, t);
      break;
    case 8:
      e.push(JSON.stringify(t.value), t);
      break;
    case 7:
      e.push(JSON.stringify(t.value), t);
      break;
    case 5:
      e.push(`${n("interpolate")}(${n("list")}(${t.index}))`, t);
      break;
    case 4:
      e.push(`${n("interpolate")}(${n("named")}(${JSON.stringify(t.key)}))`, t);
      break;
    case 9:
      e.push(JSON.stringify(t.value), t);
      break;
    case 3:
      e.push(JSON.stringify(t.value), t);
      break;
  }
}
const Sr = (e, t = {}) => {
  const n = N(t.mode) ? t.mode : "normal", r = N(t.filename) ? t.filename : "message.intl";
  t.sourceMap;
  const a = t.breakLineCode != null ? t.breakLineCode : n === "arrow" ? ";" : `
`, s = t.needIndent ? t.needIndent : n !== "arrow", o = e.helpers || [], u = Nr(e, { filename: r, breakLineCode: a, needIndent: s });
  u.push(n === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), u.indent(s), o.length > 0 && (u.push(`const { ${It(o.map((T) => `${T}: _${T}`), ", ")} } = ctx`), u.newline()), u.push("return "), he(u, e), u.deindent(s), u.push("}"), delete e.helpers;
  const { code: f, map: g } = u.context();
  return { ast: e, code: f, map: g ? g.toJSON() : void 0 };
};
function Pr(e, t = {}) {
  const n = X({}, t), r = !!n.jit, a = !!n.minify, s = n.optimize == null ? true : n.optimize, u = pr(n).parse(e);
  return r ? (s && Tr(u), a && Le(u), { ast: u, code: "" }) : (Ir(u, n), Sr(u, n));
}
/*!
* core-base v11.4.0
* (c) 2026 kazuya kawaguchi
* Released under the MIT License.
*/
function Ar() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (me().__INTLIFY_PROD_DEVTOOLS__ = false), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (me().__INTLIFY_DROP_MESSAGE_COMPILER__ = false);
}
function re(e) {
  return M(e) && Nt(e) === 0 && (z(e, "b") || z(e, "body"));
}
const mn = ["b", "body"];
function Rr(e) {
  return ie(e, mn);
}
const dn = ["c", "cases"];
function vr(e) {
  return ie(e, dn, []);
}
const gn = ["s", "static"];
function Fr(e) {
  return ie(e, gn);
}
const En = ["i", "items"];
function Dr(e) {
  return ie(e, En, []);
}
const Ln = ["t", "type"];
function Nt(e) {
  return ie(e, Ln);
}
const bn = ["v", "value"];
function Me(e, t) {
  const n = ie(e, bn);
  if (n != null) return n;
  throw Ce(t);
}
const pn = ["m", "modifier"];
function Mr(e) {
  return ie(e, pn);
}
const hn = ["k", "key"];
function wr(e) {
  const t = ie(e, hn);
  if (t) return t;
  throw Ce(6);
}
function ie(e, t, n) {
  for (let r = 0; r < t.length; r++) {
    const a = t[r];
    if (z(e, a) && e[a] != null) return e[a];
  }
  return n;
}
const In = [...mn, ...dn, ...gn, ...En, ...hn, ...pn, ...bn, ...Ln];
function Ce(e) {
  return new Error(`unhandled node type: ${e}`);
}
function at(e) {
  return (n) => Ur(n, e);
}
function Ur(e, t) {
  const n = Rr(t);
  if (n == null) throw Ce(0);
  if (Nt(n) === 1) {
    const s = vr(n);
    return e.plural(s.reduce((o, u) => [...o, wt(e, u)], []));
  } else return wt(e, n);
}
function wt(e, t) {
  const n = Fr(t);
  if (n != null) return e.type === "text" ? n : e.normalize([n]);
  {
    const r = Dr(t).reduce((a, s) => [...a, ut(e, s)], []);
    return e.normalize(r);
  }
}
function ut(e, t) {
  const n = Nt(t);
  switch (n) {
    case 3:
      return Me(t, n);
    case 9:
      return Me(t, n);
    case 4: {
      const r = t;
      if (z(r, "k") && r.k) return e.interpolate(e.named(r.k));
      if (z(r, "key") && r.key) return e.interpolate(e.named(r.key));
      throw Ce(n);
    }
    case 5: {
      const r = t;
      if (z(r, "i") && j(r.i)) return e.interpolate(e.list(r.i));
      if (z(r, "index") && j(r.index)) return e.interpolate(e.list(r.index));
      throw Ce(n);
    }
    case 6: {
      const r = t, a = Mr(r), s = wr(r);
      return e.linked(ut(e, s), a ? ut(e, a) : void 0, e.type);
    }
    case 7:
      return Me(t, n);
    case 8:
      return Me(t, n);
    default:
      throw new Error(`unhandled node on format message part: ${n}`);
  }
}
const Wr = (e) => e;
let we = U();
function $r(e, t = {}) {
  let n = false;
  const r = t.onError || lr;
  return t.onError = (a) => {
    n = true, r(a);
  }, { ...Pr(e, t), detectError: n };
}
function Vr(e, t) {
  if (!__INTLIFY_DROP_MESSAGE_COMPILER__ && N(e)) {
    F(t.warnHtmlMessage) && t.warnHtmlMessage;
    const r = (t.onCacheKey || Wr)(e), a = we[r];
    if (a) return a;
    const { ast: s, detectError: o } = $r(e, { ...t, location: false, jit: true }), u = at(s);
    return o ? u : we[r] = u;
  } else {
    const n = e.cacheKey;
    if (n) {
      const r = we[n];
      return r || (we[n] = at(e));
    } else return at(e);
  }
}
let ke = null;
function xr(e) {
  ke = e;
}
function Hr(e, t, n) {
  ke && ke.emit("i18n:init", { timestamp: Date.now(), i18n: e, version: t, meta: n });
}
const Yr = Gr("function:translate");
function Gr(e) {
  return (t) => ke && ke.emit(e, t);
}
const le = { INVALID_ARGUMENT: sr, INVALID_DATE_ARGUMENT: 18, INVALID_ISO_DATE_ARGUMENT: 19, NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21, NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22, NOT_SUPPORT_LOCALE_TYPE: 23 }, jr = 24;
function ce(e) {
  return He(e, null, void 0);
}
function Ot(e, t) {
  return t.locale != null ? Ut(t.locale) : Ut(e.locale);
}
let st;
function Ut(e) {
  if (N(e)) return e;
  if (x(e)) {
    if (e.resolvedOnce && st != null) return st;
    if (e.constructor.name === "Function") {
      const t = e();
      if (nr(t)) throw ce(le.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return st = t;
    } else throw ce(le.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else throw ce(le.NOT_SUPPORT_LOCALE_TYPE);
}
function Xr(e, t, n) {
  return [.../* @__PURE__ */ new Set([n, ...Y(t) ? t : M(t) ? Object.keys(t) : N(t) ? [t] : [n]])];
}
function ft(e, t, n) {
  const r = N(n) ? n : ye, a = e;
  a.__localeChainCache || (a.__localeChainCache = /* @__PURE__ */ new Map());
  let s = a.__localeChainCache.get(r);
  if (!s) {
    s = [];
    let o = [n];
    for (; Y(o); ) o = Wt(s, o, t);
    const u = Y(t) || !v(t) ? t : t.default ? t.default : null;
    o = N(u) ? [u] : u, Y(o) && Wt(s, o, false), a.__localeChainCache.set(r, s);
  }
  return s;
}
function Wt(e, t, n) {
  let r = true;
  for (let a = 0; a < t.length && F(r); a++) {
    const s = t[a];
    N(s) && (r = Kr(e, t[a], n));
  }
  return r;
}
function Kr(e, t, n) {
  let r;
  const a = t.split("-");
  do {
    const s = a.join("-");
    r = Br(e, s, n), a.splice(-1, 1);
  } while (a.length && r === true);
  return r;
}
function Br(e, t, n) {
  let r = false;
  if (!e.includes(t) && (r = true, t)) {
    r = t[t.length - 1] !== "!";
    const a = t.replace(/!/g, "");
    e.push(a), (Y(n) || v(n)) && n[a] && (r = n[a]);
  }
  return r;
}
const ue = [];
ue[0] = { w: [0], i: [3, 0], "[": [4], o: [7] };
ue[1] = { w: [1], ".": [2], "[": [4], o: [7] };
ue[2] = { w: [2], i: [3, 0], 0: [3, 0] };
ue[3] = { i: [3, 0], 0: [3, 0], w: [1, 1], ".": [2, 1], "[": [4, 1], o: [7, 1] };
ue[4] = { "'": [5, 0], '"': [6, 0], "[": [4, 2], "]": [1, 3], o: 8, l: [4, 0] };
ue[5] = { "'": [4, 0], o: 8, l: [5, 0] };
ue[6] = { '"': [4, 0], o: 8, l: [6, 0] };
const Jr = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function Qr(e) {
  return Jr.test(e);
}
function qr(e) {
  const t = e.charCodeAt(0), n = e.charCodeAt(e.length - 1);
  return t === n && (t === 34 || t === 39) ? e.slice(1, -1) : e;
}
function Zr(e) {
  if (e == null) return "o";
  switch (e.charCodeAt(0)) {
    case 91:
    case 93:
    case 46:
    case 34:
    case 39:
      return e;
    case 95:
    case 36:
    case 45:
      return "i";
    case 9:
    case 10:
    case 13:
    case 160:
    case 65279:
    case 8232:
    case 8233:
      return "w";
  }
  return "i";
}
function zr(e) {
  const t = e.trim();
  return e.charAt(0) === "0" && isNaN(parseInt(e)) ? false : Qr(t) ? qr(t) : "*" + t;
}
function ea(e) {
  const t = [];
  let n = -1, r = 0, a = 0, s, o, u, f, g, T, p;
  const h = [];
  h[0] = () => {
    o === void 0 ? o = u : o += u;
  }, h[1] = () => {
    o !== void 0 && (t.push(o), o = void 0);
  }, h[2] = () => {
    h[0](), a++;
  }, h[3] = () => {
    if (a > 0) a--, r = 4, h[0]();
    else {
      if (a = 0, o === void 0 || (o = zr(o), o === false)) return false;
      h[1]();
    }
  };
  function S() {
    const A = e[n + 1];
    if (r === 5 && A === "'" || r === 6 && A === '"') return n++, u = "\\" + A, h[0](), true;
  }
  for (; r !== null; ) if (n++, s = e[n], !(s === "\\" && S())) {
    if (f = Zr(s), p = ue[r], g = p[f] || p.l || 8, g === 8 || (r = g[0], g[1] !== void 0 && (T = h[g[1]], T && (u = s, T() === false)))) return;
    if (r === 7) return t;
  }
}
const $t = /* @__PURE__ */ new Map();
function ta(e, t) {
  return M(e) ? e[t] : null;
}
function na(e, t) {
  if (!M(e)) return null;
  let n = $t.get(t);
  if (n || (n = ea(t), n && $t.set(t, n)), !n) return null;
  const r = n.length;
  let a = e, s = 0;
  for (; s < r; ) {
    const o = n[s];
    if (In.includes(o) && re(a) || !M(a) || !z(a, o)) return null;
    const u = a[o];
    if (u === void 0 || x(a)) return null;
    a = u, s++;
  }
  return a;
}
const ra = "11.4.0", Ye = -1, ye = "en-US", $e = "", Vt = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function aa() {
  return { upper: (e, t) => t === "text" && N(e) ? e.toUpperCase() : t === "vnode" && M(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e, lower: (e, t) => t === "text" && N(e) ? e.toLowerCase() : t === "vnode" && M(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e, capitalize: (e, t) => t === "text" && N(e) ? Vt(e) : t === "vnode" && M(e) && "__v_isVNode" in e ? Vt(e.children) : e };
}
let Tn;
function sa(e) {
  Tn = e;
}
let Nn;
function la(e) {
  Nn = e;
}
let On;
function ca(e) {
  On = e;
}
let Cn = null;
const oa = (e) => {
  Cn = e;
}, ia = () => Cn;
let kn = null;
const xt = (e) => {
  kn = e;
}, ua = () => kn;
let Ht = 0;
function fa(e = {}) {
  const t = x(e.onWarn) ? e.onWarn : Qn, n = N(e.version) ? e.version : ra, r = N(e.locale) || x(e.locale) ? e.locale : ye, a = x(r) ? ye : r, s = Y(e.fallbackLocale) || v(e.fallbackLocale) || N(e.fallbackLocale) || e.fallbackLocale === false ? e.fallbackLocale : a, o = v(e.messages) ? e.messages : lt(a), u = v(e.datetimeFormats) ? e.datetimeFormats : lt(a), f = v(e.numberFormats) ? e.numberFormats : lt(a), g = X(U(), e.modifiers, aa()), T = e.pluralRules || U(), p = x(e.missing) ? e.missing : null, h = F(e.missingWarn) || pe(e.missingWarn) ? e.missingWarn : true, S = F(e.fallbackWarn) || pe(e.fallbackWarn) ? e.fallbackWarn : true, A = !!e.fallbackFormat, y = !!e.unresolving, P = x(e.postTranslation) ? e.postTranslation : null, i = v(e.processor) ? e.processor : null, E = F(e.warnHtmlMessage) ? e.warnHtmlMessage : true, I = !!e.escapeParameter, m = x(e.messageCompiler) ? e.messageCompiler : Tn, O = x(e.messageResolver) ? e.messageResolver : Nn || ta, k = x(e.localeFallbacker) ? e.localeFallbacker : On || Xr, b = M(e.fallbackContext) ? e.fallbackContext : void 0, W = e, $ = M(W.__datetimeFormatters) ? W.__datetimeFormatters : /* @__PURE__ */ new Map(), Q = M(W.__numberFormatters) ? W.__numberFormatters : /* @__PURE__ */ new Map(), ee = M(W.__meta) ? W.__meta : {};
  Ht++;
  const G = { version: n, cid: Ht, locale: r, fallbackLocale: s, messages: o, modifiers: g, pluralRules: T, missing: p, missingWarn: h, fallbackWarn: S, fallbackFormat: A, unresolving: y, postTranslation: P, processor: i, warnHtmlMessage: E, escapeParameter: I, messageCompiler: m, messageResolver: O, localeFallbacker: k, fallbackContext: b, onWarn: t, __meta: ee };
  return G.datetimeFormats = u, G.numberFormats = f, G.__datetimeFormatters = $, G.__numberFormatters = Q, __INTLIFY_PROD_DEVTOOLS__ && Hr(G, n, ee), G;
}
const lt = (e) => ({ [e]: U() });
function Ct(e, t, n, r, a) {
  const { missing: s, onWarn: o } = e;
  if (s !== null) {
    const u = s(e, n, t, a);
    return N(u) ? u : t;
  } else return t;
}
function Oe(e, t, n) {
  const r = e;
  r.__localeChainCache = /* @__PURE__ */ new Map(), e.localeFallbacker(e, n, t);
}
function _a(e, t) {
  return e === t ? false : e.split("-")[0] === t.split("-")[0];
}
function ma(e, t) {
  const n = t.indexOf(e);
  if (n === -1) return false;
  for (let r = n + 1; r < t.length; r++) if (_a(e, t[r])) return true;
  return false;
}
function Yt(e, ...t) {
  const { datetimeFormats: n, unresolving: r, fallbackLocale: a, onWarn: s, localeFallbacker: o } = e, { __datetimeFormatters: u } = e;
  if (!N(t[0]) && !fn(t[0]) && !j(t[0])) return $e;
  const [f, g, T, p] = _t(...t), h = F(T.missingWarn) ? T.missingWarn : e.missingWarn;
  F(T.fallbackWarn) ? T.fallbackWarn : e.fallbackWarn;
  const S = !!T.part, A = Ot(e, T), y = o(e, a, A);
  if (!N(f) || f === "") return new Intl.DateTimeFormat(A.replace(/!/g, ""), p).format(g);
  let P = {}, i, E = null;
  const I = "datetime format";
  for (let k = 0; k < y.length && (i = y[k], P = n[i] || {}, E = P[f], !v(E)); k++) Ct(e, f, i, h, I);
  if (!v(E) || !N(i)) return r ? Ye : f;
  let m = `${i}__${f}`;
  xe(p) || (m = `${m}__${JSON.stringify(p)}`);
  let O = u.get(m);
  return O || (O = new Intl.DateTimeFormat(i, X({}, E, p)), u.set(m, O)), S ? O.formatToParts(g) : O.format(g);
}
const yn = ["localeMatcher", "weekday", "era", "year", "month", "day", "hour", "minute", "second", "timeZoneName", "formatMatcher", "hour12", "timeZone", "dateStyle", "timeStyle", "calendar", "dayPeriod", "numberingSystem", "hourCycle", "fractionalSecondDigits"];
function _t(...e) {
  const [t, n, r, a] = e, s = U();
  let o = U(), u;
  if (N(t)) {
    const f = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!f) throw ce(le.INVALID_ISO_DATE_ARGUMENT);
    const g = f[3] ? f[3].trim().startsWith("T") ? `${f[1].trim()}${f[3].trim()}` : `${f[1].trim()}T${f[3].trim()}` : f[1].trim();
    u = new Date(g);
    try {
      u.toISOString();
    } catch {
      throw ce(le.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (fn(t)) {
    if (isNaN(t.getTime())) throw ce(le.INVALID_DATE_ARGUMENT);
    u = t;
  } else if (j(t)) u = t;
  else throw ce(le.INVALID_ARGUMENT);
  return N(n) ? s.key = n : v(n) && Object.keys(n).forEach((f) => {
    yn.includes(f) ? o[f] = n[f] : s[f] = n[f];
  }), N(r) ? s.locale = r : v(r) && (o = r), v(a) && (o = a), [s.key || "", u, s, o];
}
function Gt(e, t, n) {
  const r = e;
  for (const a in n) {
    const s = `${t}__${a}`;
    r.__datetimeFormatters.has(s) && r.__datetimeFormatters.delete(s);
  }
}
function jt(e, ...t) {
  const { numberFormats: n, unresolving: r, fallbackLocale: a, onWarn: s, localeFallbacker: o } = e, { __numberFormatters: u } = e;
  if (!j(t[0])) return $e;
  const [f, g, T, p] = mt(...t), h = F(T.missingWarn) ? T.missingWarn : e.missingWarn;
  F(T.fallbackWarn) ? T.fallbackWarn : e.fallbackWarn;
  const S = !!T.part, A = Ot(e, T), y = o(e, a, A);
  if (!N(f) || f === "") return new Intl.NumberFormat(A.replace(/!/g, ""), p).format(g);
  let P = {}, i, E = null;
  const I = "number format";
  for (let k = 0; k < y.length && (i = y[k], P = n[i] || {}, E = P[f], !v(E)); k++) Ct(e, f, i, h, I);
  if (!v(E) || !N(i)) return r ? Ye : f;
  let m = `${i}__${f}`;
  xe(p) || (m = `${m}__${JSON.stringify(p)}`);
  let O = u.get(m);
  return O || (O = new Intl.NumberFormat(i, X({}, E, p)), u.set(m, O)), S ? O.formatToParts(g) : O.format(g);
}
const Sn = ["localeMatcher", "style", "currency", "currencyDisplay", "currencySign", "useGrouping", "minimumIntegerDigits", "minimumFractionDigits", "maximumFractionDigits", "minimumSignificantDigits", "maximumSignificantDigits", "compactDisplay", "notation", "signDisplay", "unit", "unitDisplay", "roundingMode", "roundingPriority", "roundingIncrement", "trailingZeroDisplay"];
function mt(...e) {
  const [t, n, r, a] = e, s = U();
  let o = U();
  if (!j(t)) throw ce(le.INVALID_ARGUMENT);
  const u = t;
  return N(n) ? s.key = n : v(n) && Object.keys(n).forEach((f) => {
    Sn.includes(f) ? o[f] = n[f] : s[f] = n[f];
  }), N(r) ? s.locale = r : v(r) && (o = r), v(a) && (o = a), [s.key || "", u, s, o];
}
function Xt(e, t, n) {
  const r = e;
  for (const a in n) {
    const s = `${t}__${a}`;
    r.__numberFormatters.has(s) && r.__numberFormatters.delete(s);
  }
}
const da = (e) => e, ga = (e) => "", Ea = "text", La = (e) => e.length === 0 ? "" : It(e), ba = rr;
function ct(e, t) {
  return e = Math.abs(e), t === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function pa(e) {
  var _a2, _b;
  const t = j(e.pluralIndex) ? e.pluralIndex : -1;
  return j((_a2 = e.named) == null ? void 0 : _a2.count) ? e.named.count : j((_b = e.named) == null ? void 0 : _b.n) ? e.named.n : t;
}
function ha(e = {}) {
  var _a2, _b, _c, _d;
  const t = e.locale, n = pa(e), r = N(t) && x((_a2 = e.pluralRules) == null ? void 0 : _a2[t]) ? e.pluralRules[t] : ct, a = r === ct ? void 0 : ct, s = (i) => i[r(n, i.length, a)], o = e.list || [], u = (i) => o[i], f = e.named || U();
  j(e.pluralIndex) && (f.count || (f.count = e.pluralIndex), f.n || (f.n = e.pluralIndex));
  const g = (i) => f[i];
  function T(i, E) {
    const I = x(e.messages) ? e.messages(i, !!E) : M(e.messages) ? e.messages[i] : false;
    return I || (e.parent ? e.parent.message(i) : ga);
  }
  const p = (i) => e.modifiers ? e.modifiers[i] : da, h = x((_b = e.processor) == null ? void 0 : _b.normalize) ? e.processor.normalize : La, S = x((_c = e.processor) == null ? void 0 : _c.interpolate) ? e.processor.interpolate : ba, A = N((_d = e.processor) == null ? void 0 : _d.type) ? e.processor.type : Ea, P = { list: u, named: g, plural: s, linked: (i, ...E) => {
    const [I, m] = E;
    let O = "text", k = "";
    E.length === 1 ? M(I) ? (k = I.modifier || k, O = I.type || O) : N(I) && (k = I || k) : E.length === 2 && (N(I) && (k = I || k), N(m) && (O = m || O));
    const b = T(i, true)(P), W = b === "" || b === void 0 ? i : b, $ = O === "vnode" && Y(W) && k ? W[0] : W;
    return k ? p(k)($, O) : $;
  }, message: T, type: A, interpolate: S, normalize: h, values: X(U(), o, f) };
  return P;
}
const Kt = () => "", Z = (e) => x(e);
function Bt(e, ...t) {
  const { fallbackFormat: n, postTranslation: r, unresolving: a, messageCompiler: s, fallbackLocale: o, messages: u } = e, [f, g] = dt(...t), T = F(g.missingWarn) ? g.missingWarn : e.missingWarn, p = F(g.fallbackWarn) ? g.fallbackWarn : e.fallbackWarn, h = F(g.escapeParameter) ? g.escapeParameter : e.escapeParameter, S = !!g.resolvedMessage, A = N(g.default) || F(g.default) ? F(g.default) ? s ? f : () => f : g.default : n ? s ? f : () => f : null, y = n || A != null && (N(A) || x(A)), P = Ot(e, g);
  h && Ia(g);
  let [i, E, I] = S ? [f, P, u[P] || U()] : Pn(e, f, P, o, p, T), m = i, O = f;
  if (!S && !(N(m) || re(m) || Z(m)) && y && (m = A, O = m), !S && (!(N(m) || re(m) || Z(m)) || !N(E))) return a ? Ye : f;
  let k = false;
  const b = () => {
    k = true;
  }, W = Z(m) ? m : An(e, f, E, m, O, b);
  if (k) return m;
  const $ = Oa(e, E, I, g), Q = ha($), ee = Ta(e, W, Q);
  let G = r ? r(ee, f) : ee;
  if (h && N(G) && (G = er(G)), __INTLIFY_PROD_DEVTOOLS__) {
    const de = { timestamp: Date.now(), key: N(f) ? f : Z(m) ? m.key : "", locale: E || (Z(m) ? m.locale : ""), format: N(m) ? m : Z(m) ? m.source : "", message: G };
    de.meta = X({}, e.__meta, ia() || {}), Yr(de);
  }
  return G;
}
function Ia(e) {
  Y(e.list) ? e.list = e.list.map((t) => N(t) ? Rt(t) : t) : M(e.named) && Object.keys(e.named).forEach((t) => {
    N(e.named[t]) && (e.named[t] = Rt(e.named[t]));
  });
}
function Pn(e, t, n, r, a, s) {
  const { messages: o, onWarn: u, messageResolver: f, localeFallbacker: g } = e, T = g(e, r, n);
  let p = U(), h, S = null;
  const A = "translate";
  for (let y = 0; y < T.length && (h = T[y], p = o[h] || U(), (S = f(p, t)) === null && (S = p[t]), !(N(S) || re(S) || Z(S))); y++) if (!ma(h, T)) {
    const P = Ct(e, t, h, s, A);
    P !== t && (S = P);
  }
  return [S, h, p];
}
function An(e, t, n, r, a, s) {
  const { messageCompiler: o, warnHtmlMessage: u } = e;
  if (Z(r)) {
    const g = r;
    return g.locale = g.locale || n, g.key = g.key || t, g;
  }
  if (o == null) {
    const g = (() => r);
    return g.locale = n, g.key = t, g;
  }
  const f = o(r, Na(e, n, a, r, u, s));
  return f.locale = n, f.key = t, f.source = r, f;
}
function Ta(e, t, n) {
  return t(n);
}
function dt(...e) {
  const [t, n, r] = e, a = U();
  if (!N(t) && !j(t) && !Z(t) && !re(t)) throw ce(le.INVALID_ARGUMENT);
  const s = j(t) ? String(t) : (Z(t), t);
  return j(n) ? a.plural = n : N(n) ? a.default = n : v(n) && !xe(n) ? a.named = n : Y(n) && (a.list = n), j(r) ? a.plural = r : N(r) ? a.default = r : v(r) && X(a, r), [s, a];
}
function Na(e, t, n, r, a, s) {
  return { locale: t, key: n, warnHtmlMessage: a, onError: (o) => {
    throw s && s(o), o;
  }, onCacheKey: (o) => qn(t, n, o) };
}
function Oa(e, t, n, r) {
  const { modifiers: a, pluralRules: s, messageResolver: o, fallbackLocale: u, fallbackWarn: f, missingWarn: g, fallbackContext: T } = e, h = { locale: t, modifiers: a, pluralRules: s, messages: (S, A) => {
    let y = o(n, S);
    if (y == null && (T || A)) {
      const [P, , i] = Pn(T || e, S, t, u, f, g);
      y = P ?? o(i, S);
    }
    if (N(y) || re(y)) {
      let P = false;
      const E = An(e, S, t, y, S, () => {
        P = true;
      });
      return P ? Kt : E;
    } else return Z(y) ? y : Kt;
  } };
  return e.processor && (h.processor = e.processor), r.list && (h.list = r.list), r.named && (h.named = r.named), j(r.plural) && (h.pluralIndex = r.plural), h;
}
Ar();
/*!
* vue-i18n v11.4.0
* (c) 2026 kazuya kawaguchi
* Released under the MIT License.
*/
const Ca = "11.4.0";
function ka() {
  typeof __VUE_I18N_FULL_INSTALL__ != "boolean" && (me().__VUE_I18N_FULL_INSTALL__ = true), typeof __VUE_I18N_LEGACY_API__ != "boolean" && (me().__VUE_I18N_LEGACY_API__ = true), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (me().__INTLIFY_DROP_MESSAGE_COMPILER__ = false), typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (me().__INTLIFY_PROD_DEVTOOLS__ = false);
}
const B = { UNEXPECTED_RETURN_TYPE: jr, INVALID_ARGUMENT: 25, MUST_BE_CALL_SETUP_TOP: 26, NOT_INSTALLED: 27, REQUIRED_VALUE: 28, INVALID_VALUE: 29, NOT_INSTALLED_WITH_PROVIDE: 31, UNEXPECTED_ERROR: 32, NOT_AVAILABLE_COMPOSITION_IN_LEGACY: 34 };
function J(e, ...t) {
  return He(e, null, void 0);
}
const gt = oe("__translateVNode"), Et = oe("__datetimeParts"), Lt = oe("__numberParts"), Rn = oe("__setPluralRules"), vn = oe("__injectWithOption"), be = oe("__dispose");
function Se(e) {
  if (!M(e) || re(e)) return e;
  for (const t in e) if (z(e, t)) if (!t.includes(".")) M(e[t]) && Se(e[t]);
  else {
    const n = t.split("."), r = n.length - 1;
    let a = e, s = false;
    for (let o = 0; o < r; o++) {
      if (n[o] === "__proto__") throw new Error(`unsafe key: ${n[o]}`);
      if (n[o] in a || (a[n[o]] = U()), !M(a[n[o]])) {
        s = true;
        break;
      }
      a = a[n[o]];
    }
    if (s || (re(a) ? In.includes(n[r]) || delete e[t] : (a[n[r]] = e[t], delete e[t])), !re(a)) {
      const o = a[n[r]];
      M(o) && Se(o);
    }
  }
  return e;
}
function kt(e, t) {
  const { messages: n, __i18n: r, messageResolver: a, flatJson: s } = t, o = v(n) ? n : Y(r) ? U() : { [e]: U() };
  if (Y(r) && r.forEach((u) => {
    if ("locale" in u && "resource" in u) {
      const { locale: f, resource: g } = u;
      f ? (o[f] = o[f] || U(), Ue(g, o[f])) : Ue(g, o);
    } else N(u) && Ue(JSON.parse(u), o);
  }), a == null && s) for (const u in o) z(o, u) && Se(o[u]);
  return o;
}
function Fn(e) {
  return e.type;
}
function Dn(e, t, n) {
  let r = M(t.messages) ? t.messages : U();
  "__i18nGlobal" in n && (r = kt(e.locale.value, { messages: r, __i18n: n.__i18nGlobal }));
  const a = Object.keys(r);
  a.length && a.forEach((s) => {
    e.mergeLocaleMessage(s, r[s]);
  });
  {
    if (M(t.datetimeFormats)) {
      const s = Object.keys(t.datetimeFormats);
      s.length && s.forEach((o) => {
        e.mergeDateTimeFormat(o, t.datetimeFormats[o]);
      });
    }
    if (M(t.numberFormats)) {
      const s = Object.keys(t.numberFormats);
      s.length && s.forEach((o) => {
        e.mergeNumberFormat(o, t.numberFormats[o]);
      });
    }
  }
}
function Jt(e) {
  return Kn(Bn, null, e, 0);
}
function Pe() {
  return Hn();
}
const Qt = "__INTLIFY_META__", qt = () => [], ya = () => false;
let Zt = 0;
function zt(e) {
  return ((t, n, r, a) => e(n, r, Pe() || void 0, a));
}
const Sa = () => {
  const e = Pe();
  let t = null;
  return e && (t = Fn(e)[Qt]) ? { [Qt]: t } : null;
};
function Ve(e = {}) {
  const { __root: t, __injectWithOption: n } = e, r = t === void 0, a = e.flatJson, s = We ? Vn : xn;
  let o = F(e.inheritLocale) ? e.inheritLocale : true;
  const u = s(t && o ? t.locale.value : N(e.locale) ? e.locale : ye), f = s(t && o ? t.fallbackLocale.value : N(e.fallbackLocale) || Y(e.fallbackLocale) || v(e.fallbackLocale) || e.fallbackLocale === false ? e.fallbackLocale : u.value), g = s(kt(u.value, e)), T = s(v(e.datetimeFormats) ? e.datetimeFormats : { [u.value]: {} }), p = s(v(e.numberFormats) ? e.numberFormats : { [u.value]: {} });
  let h = t ? t.missingWarn : F(e.missingWarn) || pe(e.missingWarn) ? e.missingWarn : true, S = t ? t.fallbackWarn : F(e.fallbackWarn) || pe(e.fallbackWarn) ? e.fallbackWarn : true, A = t ? t.fallbackRoot : F(e.fallbackRoot) ? e.fallbackRoot : true, y = !!e.fallbackFormat, P = x(e.missing) ? e.missing : null, i = x(e.missing) ? zt(e.missing) : null, E = x(e.postTranslation) ? e.postTranslation : null, I = t ? t.warnHtmlMessage : F(e.warnHtmlMessage) ? e.warnHtmlMessage : true, m = !!e.escapeParameter;
  const O = t ? t.modifiers : v(e.modifiers) ? e.modifiers : {};
  let k = e.pluralRules || t && t.pluralRules, b;
  b = (() => {
    r && xt(null);
    const _ = { version: Ca, locale: u.value, fallbackLocale: f.value, messages: g.value, modifiers: O, pluralRules: k, missing: i === null ? void 0 : i, missingWarn: h, fallbackWarn: S, fallbackFormat: y, unresolving: true, postTranslation: E === null ? void 0 : E, warnHtmlMessage: I, escapeParameter: m, messageResolver: e.messageResolver, messageCompiler: e.messageCompiler, __meta: { framework: "vue" } };
    _.datetimeFormats = T.value, _.numberFormats = p.value, _.__datetimeFormatters = v(b) ? b.__datetimeFormatters : void 0, _.__numberFormatters = v(b) ? b.__numberFormatters : void 0;
    const L = fa(_);
    return r && xt(L), L;
  })(), Oe(b, u.value, f.value);
  function $() {
    return [u.value, f.value, g.value, T.value, p.value];
  }
  const Q = Ne({ get: () => u.value, set: (_) => {
    b.locale = _, u.value = _;
  } }), ee = Ne({ get: () => f.value, set: (_) => {
    b.fallbackLocale = _, f.value = _, Oe(b, u.value, _);
  } }), G = Ne(() => g.value), de = Ne(() => T.value), Ge = Ne(() => p.value);
  function je() {
    return x(E) ? E : null;
  }
  function Xe(_) {
    E = _, b.postTranslation = _;
  }
  function Ke() {
    return P;
  }
  function Be(_) {
    _ !== null && (i = zt(_)), P = _, b.missing = i;
  }
  const ae = (_, L, w, H, fe, _e) => {
    $();
    let q;
    try {
      __INTLIFY_PROD_DEVTOOLS__, r || (b.fallbackContext = t ? ua() : void 0), q = _(b);
    } finally {
      __INTLIFY_PROD_DEVTOOLS__, r || (b.fallbackContext = void 0);
    }
    if (w !== "translate exists" && j(q) && q === Ye || w === "translate exists" && !q) {
      const [Un, Ba] = L();
      return t && A ? H(t) : fe(Un);
    } else {
      if (_e(q)) return q;
      throw J(B.UNEXPECTED_RETURN_TYPE);
    }
  };
  function Ae(..._) {
    return ae((L) => Reflect.apply(Bt, null, [L, ..._]), () => dt(..._), "translate", (L) => Reflect.apply(L.t, L, [..._]), (L) => L, (L) => N(L));
  }
  function Re(..._) {
    const [L, w, H] = _;
    if (H && !M(H)) throw J(B.INVALID_ARGUMENT);
    return Ae(L, w, X({ resolvedMessage: true }, H || {}));
  }
  function Je(..._) {
    return ae((L) => Reflect.apply(Yt, null, [L, ..._]), () => _t(..._), "datetime format", (L) => Reflect.apply(L.d, L, [..._]), () => $e, (L) => N(L) || Y(L));
  }
  function Qe(..._) {
    return ae((L) => Reflect.apply(jt, null, [L, ..._]), () => mt(..._), "number format", (L) => Reflect.apply(L.n, L, [..._]), () => $e, (L) => N(L) || Y(L));
  }
  function qe(_) {
    return _.map((L) => N(L) || j(L) || F(L) ? Jt(String(L)) : L);
  }
  const Ze = { normalize: qe, interpolate: (_) => _, type: "vnode" };
  function ze(..._) {
    return ae((L) => {
      let w;
      const H = L;
      try {
        H.processor = Ze, w = Reflect.apply(Bt, null, [H, ..._]);
      } finally {
        H.processor = null;
      }
      return w;
    }, () => dt(..._), "translate", (L) => L[gt](..._), (L) => [Jt(L)], (L) => Y(L));
  }
  function ve(..._) {
    return ae((L) => Reflect.apply(jt, null, [L, ..._]), () => mt(..._), "number format", (L) => L[Lt](..._), qt, (L) => N(L) || Y(L));
  }
  function et(..._) {
    return ae((L) => Reflect.apply(Yt, null, [L, ..._]), () => _t(..._), "datetime format", (L) => L[Et](..._), qt, (L) => N(L) || Y(L));
  }
  function Fe(_) {
    k = _, b.pluralRules = k;
  }
  function tt(_, L) {
    return ae(() => {
      if (!_) return false;
      const w = N(L) ? L : u.value, H = N(L) ? [w] : ft(b, f.value, w);
      for (let fe = 0; fe < H.length; fe++) {
        const _e = ge(H[fe]);
        let q = b.messageResolver(_e, _);
        if (q === null && (q = _e[_]), re(q) || Z(q) || N(q)) return true;
      }
      return false;
    }, () => [_], "translate exists", (w) => Reflect.apply(w.te, w, [_, L]), ya, (w) => F(w));
  }
  function nt(_) {
    let L = null;
    const w = ft(b, f.value, u.value);
    for (let H = 0; H < w.length; H++) {
      const fe = g.value[w[H]] || {}, _e = b.messageResolver(fe, _);
      if (_e != null) {
        L = _e;
        break;
      }
    }
    return L;
  }
  function Ie(_) {
    const L = nt(_);
    return L ?? (t ? t.tm(_) || {} : {});
  }
  function ge(_) {
    return g.value[_] || {};
  }
  function Ee(_, L) {
    if (a) {
      const w = { [_]: L };
      for (const H in w) z(w, H) && Se(w[H]);
      L = w[_];
    }
    g.value[_] = L, b.messages = g.value;
  }
  function Te(_, L) {
    g.value[_] = g.value[_] || {};
    const w = { [_]: L };
    if (a) for (const H in w) z(w, H) && Se(w[H]);
    L = w[_], Ue(L, g.value[_]), b.messages = g.value;
  }
  function rt(_) {
    return T.value[_] || {};
  }
  function l(_, L) {
    T.value[_] = L, b.datetimeFormats = T.value, Gt(b, _, L);
  }
  function c(_, L) {
    T.value[_] = X(T.value[_] || {}, L), b.datetimeFormats = T.value, Gt(b, _, L);
  }
  function d(_) {
    return p.value[_] || {};
  }
  function C(_, L) {
    p.value[_] = L, b.numberFormats = p.value, Xt(b, _, L);
  }
  function V(_, L) {
    p.value[_] = X(p.value[_] || {}, L), b.numberFormats = p.value, Xt(b, _, L);
  }
  Zt++, t && We && (ot(t.locale, (_) => {
    o && (u.value = _, b.locale = _, Oe(b, u.value, f.value));
  }), ot(t.fallbackLocale, (_) => {
    o && (f.value = _, b.fallbackLocale = _, Oe(b, u.value, f.value));
  }));
  const R = { id: Zt, locale: Q, fallbackLocale: ee, get inheritLocale() {
    return o;
  }, set inheritLocale(_) {
    o = _, _ && t && (u.value = t.locale.value, f.value = t.fallbackLocale.value, Oe(b, u.value, f.value));
  }, get availableLocales() {
    return Object.keys(g.value).sort();
  }, messages: G, get modifiers() {
    return O;
  }, get pluralRules() {
    return k || {};
  }, get isGlobal() {
    return r;
  }, get missingWarn() {
    return h;
  }, set missingWarn(_) {
    h = _, b.missingWarn = h;
  }, get fallbackWarn() {
    return S;
  }, set fallbackWarn(_) {
    S = _, b.fallbackWarn = S;
  }, get fallbackRoot() {
    return A;
  }, set fallbackRoot(_) {
    A = _;
  }, get fallbackFormat() {
    return y;
  }, set fallbackFormat(_) {
    y = _, b.fallbackFormat = y;
  }, get warnHtmlMessage() {
    return I;
  }, set warnHtmlMessage(_) {
    I = _, b.warnHtmlMessage = _;
  }, get escapeParameter() {
    return m;
  }, set escapeParameter(_) {
    m = _, b.escapeParameter = _;
  }, t: Ae, getLocaleMessage: ge, setLocaleMessage: Ee, mergeLocaleMessage: Te, getPostTranslationHandler: je, setPostTranslationHandler: Xe, getMissingHandler: Ke, setMissingHandler: Be, [Rn]: Fe };
  return R.datetimeFormats = de, R.numberFormats = Ge, R.rt = Re, R.te = tt, R.tm = Ie, R.d = Je, R.n = Qe, R.getDateTimeFormat = rt, R.setDateTimeFormat = l, R.mergeDateTimeFormat = c, R.getNumberFormat = d, R.setNumberFormat = C, R.mergeNumberFormat = V, R[vn] = n, R[gt] = ze, R[Et] = et, R[Lt] = ve, R;
}
function Pa(e) {
  const t = N(e.locale) ? e.locale : ye, n = N(e.fallbackLocale) || Y(e.fallbackLocale) || v(e.fallbackLocale) || e.fallbackLocale === false ? e.fallbackLocale : t, r = x(e.missing) ? e.missing : void 0, a = F(e.silentTranslationWarn) || pe(e.silentTranslationWarn) ? !e.silentTranslationWarn : true, s = F(e.silentFallbackWarn) || pe(e.silentFallbackWarn) ? !e.silentFallbackWarn : true, o = F(e.fallbackRoot) ? e.fallbackRoot : true, u = !!e.formatFallbackMessages, f = v(e.modifiers) ? e.modifiers : {}, g = e.pluralizationRules, T = x(e.postTranslation) ? e.postTranslation : void 0, p = N(e.warnHtmlInMessage) ? e.warnHtmlInMessage !== "off" : true, h = !!e.escapeParameterHtml, S = F(e.sync) ? e.sync : true;
  let A = e.messages;
  if (v(e.sharedMessages)) {
    const O = e.sharedMessages;
    A = Object.keys(O).reduce((b, W) => {
      const $ = b[W] || (b[W] = {});
      return X($, O[W]), b;
    }, A || {});
  }
  const { __i18n: y, __root: P, __injectWithOption: i } = e, E = e.datetimeFormats, I = e.numberFormats, m = e.flatJson;
  return { locale: t, fallbackLocale: n, messages: A, flatJson: m, datetimeFormats: E, numberFormats: I, missing: r, missingWarn: a, fallbackWarn: s, fallbackRoot: o, fallbackFormat: u, modifiers: f, pluralRules: g, postTranslation: T, warnHtmlMessage: p, escapeParameter: h, messageResolver: e.messageResolver, inheritLocale: S, __i18n: y, __root: P, __injectWithOption: i };
}
function bt(e = {}) {
  const t = Ve(Pa(e)), { __extender: n } = e, r = { id: t.id, get locale() {
    return t.locale.value;
  }, set locale(a) {
    t.locale.value = a;
  }, get fallbackLocale() {
    return t.fallbackLocale.value;
  }, set fallbackLocale(a) {
    t.fallbackLocale.value = a;
  }, get messages() {
    return t.messages.value;
  }, get datetimeFormats() {
    return t.datetimeFormats.value;
  }, get numberFormats() {
    return t.numberFormats.value;
  }, get availableLocales() {
    return t.availableLocales;
  }, get missing() {
    return t.getMissingHandler();
  }, set missing(a) {
    t.setMissingHandler(a);
  }, get silentTranslationWarn() {
    return F(t.missingWarn) ? !t.missingWarn : t.missingWarn;
  }, set silentTranslationWarn(a) {
    t.missingWarn = F(a) ? !a : a;
  }, get silentFallbackWarn() {
    return F(t.fallbackWarn) ? !t.fallbackWarn : t.fallbackWarn;
  }, set silentFallbackWarn(a) {
    t.fallbackWarn = F(a) ? !a : a;
  }, get modifiers() {
    return t.modifiers;
  }, get formatFallbackMessages() {
    return t.fallbackFormat;
  }, set formatFallbackMessages(a) {
    t.fallbackFormat = a;
  }, get postTranslation() {
    return t.getPostTranslationHandler();
  }, set postTranslation(a) {
    t.setPostTranslationHandler(a);
  }, get sync() {
    return t.inheritLocale;
  }, set sync(a) {
    t.inheritLocale = a;
  }, get warnHtmlInMessage() {
    return t.warnHtmlMessage ? "warn" : "off";
  }, set warnHtmlInMessage(a) {
    t.warnHtmlMessage = a !== "off";
  }, get escapeParameterHtml() {
    return t.escapeParameter;
  }, set escapeParameterHtml(a) {
    t.escapeParameter = a;
  }, get pluralizationRules() {
    return t.pluralRules || {};
  }, __composer: t, t(...a) {
    return Reflect.apply(t.t, t, [...a]);
  }, rt(...a) {
    return Reflect.apply(t.rt, t, [...a]);
  }, te(a, s) {
    return t.te(a, s);
  }, tm(a) {
    return t.tm(a);
  }, getLocaleMessage(a) {
    return t.getLocaleMessage(a);
  }, setLocaleMessage(a, s) {
    t.setLocaleMessage(a, s);
  }, mergeLocaleMessage(a, s) {
    t.mergeLocaleMessage(a, s);
  }, d(...a) {
    return Reflect.apply(t.d, t, [...a]);
  }, getDateTimeFormat(a) {
    return t.getDateTimeFormat(a);
  }, setDateTimeFormat(a, s) {
    t.setDateTimeFormat(a, s);
  }, mergeDateTimeFormat(a, s) {
    t.mergeDateTimeFormat(a, s);
  }, n(...a) {
    return Reflect.apply(t.n, t, [...a]);
  }, getNumberFormat(a) {
    return t.getNumberFormat(a);
  }, setNumberFormat(a, s) {
    t.setNumberFormat(a, s);
  }, mergeNumberFormat(a, s) {
    t.mergeNumberFormat(a, s);
  } };
  return r.__extender = n, r;
}
function Aa(e, t, n) {
  return { beforeCreate() {
    const r = Pe();
    if (!r) throw J(B.UNEXPECTED_ERROR);
    const a = this.$options;
    if (a.i18n) {
      const s = a.i18n;
      if (a.__i18n && (s.__i18n = a.__i18n), s.__root = t, this === this.$root) this.$i18n = en(e, s);
      else {
        s.__injectWithOption = true, s.__extender = n.__vueI18nExtend, this.$i18n = bt(s);
        const o = this.$i18n;
        o.__extender && (o.__disposer = o.__extender(this.$i18n));
      }
    } else if (a.__i18n) if (this === this.$root) this.$i18n = en(e, a);
    else {
      this.$i18n = bt({ __i18n: a.__i18n, __injectWithOption: true, __extender: n.__vueI18nExtend, __root: t });
      const s = this.$i18n;
      s.__extender && (s.__disposer = s.__extender(this.$i18n));
    }
    else this.$i18n = e;
    a.__i18nGlobal && Dn(t, a, a), this.$t = (...s) => this.$i18n.t(...s), this.$rt = (...s) => this.$i18n.rt(...s), this.$te = (s, o) => this.$i18n.te(s, o), this.$d = (...s) => this.$i18n.d(...s), this.$n = (...s) => this.$i18n.n(...s), this.$tm = (s) => this.$i18n.tm(s), n.__setInstance(r, this.$i18n);
  }, mounted() {
  }, unmounted() {
    const r = Pe();
    if (!r) throw J(B.UNEXPECTED_ERROR);
    const a = this.$i18n;
    delete this.$t, delete this.$rt, delete this.$te, delete this.$d, delete this.$n, delete this.$tm, a.__disposer && (a.__disposer(), delete a.__disposer, delete a.__extender), n.__deleteInstance(r), delete this.$i18n;
  } };
}
function en(e, t) {
  e.locale = t.locale || e.locale, e.fallbackLocale = t.fallbackLocale || e.fallbackLocale, e.missing = t.missing || e.missing, e.silentTranslationWarn = t.silentTranslationWarn || e.silentFallbackWarn, e.silentFallbackWarn = t.silentFallbackWarn || e.silentFallbackWarn, e.formatFallbackMessages = t.formatFallbackMessages || e.formatFallbackMessages, e.postTranslation = t.postTranslation || e.postTranslation, e.warnHtmlInMessage = t.warnHtmlInMessage || e.warnHtmlInMessage, e.escapeParameterHtml = t.escapeParameterHtml || e.escapeParameterHtml, e.sync = t.sync || e.sync, e.__composer[Rn](t.pluralizationRules || e.pluralizationRules);
  const n = kt(e.locale, { messages: t.messages, __i18n: t.__i18n });
  return Object.keys(n).forEach((r) => e.mergeLocaleMessage(r, n[r])), t.datetimeFormats && Object.keys(t.datetimeFormats).forEach((r) => e.mergeDateTimeFormat(r, t.datetimeFormats[r])), t.numberFormats && Object.keys(t.numberFormats).forEach((r) => e.mergeNumberFormat(r, t.numberFormats[r])), e;
}
const yt = { tag: { type: [String, Object] }, locale: { type: String }, scope: { type: String, validator: (e) => e === "parent" || e === "global", default: "parent" }, i18n: { type: Object } };
function Ra({ slots: e }, t) {
  return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((r, a) => [...r, ...a.type === un ? a.children : [a]], []) : t.reduce((n, r) => {
    const a = e[r];
    return a && (n[r] = a()), n;
  }, U());
}
function Mn() {
  return un;
}
const va = pt({ name: "i18n-t", props: X({ keypath: { type: String, required: true }, plural: { type: [Number, String], validator: (e) => j(e) || !isNaN(e) } }, yt), setup(e, t) {
  const { slots: n, attrs: r } = t, a = e.i18n || St({ useScope: e.scope, __useComponent: true });
  return () => {
    const s = Object.keys(n).filter((p) => p[0] !== "_"), o = U();
    e.locale && (o.locale = e.locale), e.plural !== void 0 && (o.plural = N(e.plural) ? +e.plural : e.plural);
    const u = Ra(t, s), f = a[gt](e.keypath, u, o), g = X(U(), r), T = N(e.tag) || M(e.tag) ? e.tag : Mn();
    return on(T, g, f);
  };
} }), tn = va;
function Fa(e) {
  return Y(e) && !N(e[0]);
}
function wn(e, t, n, r) {
  const { slots: a, attrs: s } = t;
  return () => {
    const o = { part: true };
    let u = U();
    e.locale && (o.locale = e.locale), N(e.format) ? o.key = e.format : M(e.format) && (N(e.format.key) && (o.key = e.format.key), u = Object.keys(e.format).reduce((h, S) => n.includes(S) ? X(U(), h, { [S]: e.format[S] }) : h, U()));
    const f = r(e.value, o, u);
    let g = [o.key];
    Y(f) ? g = f.map((h, S) => {
      const A = a[h.type], y = A ? A({ [h.type]: h.value, index: S, parts: f }) : [h.value];
      return Fa(y) && (y[0].key = `${h.type}-${S}`), y;
    }) : N(f) && (g = [f]);
    const T = X(U(), s), p = N(e.tag) || M(e.tag) ? e.tag : Mn();
    return on(p, T, g);
  };
}
const Da = pt({ name: "i18n-n", props: X({ value: { type: Number, required: true }, format: { type: [String, Object] } }, yt), setup(e, t) {
  const n = e.i18n || St({ useScope: e.scope, __useComponent: true });
  return wn(e, t, Sn, (...r) => n[Lt](...r));
} }), nn = Da;
function Ma(e, t) {
  const n = e;
  if (e.mode === "composition") return n.__getInstance(t) || e.global;
  {
    const r = n.__getInstance(t);
    return r != null ? r.__composer : e.global.__composer;
  }
}
function wa(e) {
  const t = (o) => {
    const { instance: u, value: f } = o;
    if (!u || !u.$) throw J(B.UNEXPECTED_ERROR);
    const g = Ma(e, u.$), T = rn(f);
    return [Reflect.apply(g.t, g, [...an(T)]), g];
  };
  return { created: (o, u) => {
    const [f, g] = t(u);
    We && (o.__i18nWatcher = ot(g.locale, () => {
      u.instance && u.instance.$forceUpdate();
    })), o.__composer = g, o.textContent = f;
  }, unmounted: (o) => {
    We && o.__i18nWatcher && (o.__i18nWatcher(), o.__i18nWatcher = void 0, delete o.__i18nWatcher), o.__composer && (o.__composer = void 0, delete o.__composer);
  }, beforeUpdate: (o, { value: u }) => {
    if (o.__composer) {
      const f = o.__composer, g = rn(u);
      o.textContent = Reflect.apply(f.t, f, [...an(g)]);
    }
  }, getSSRProps: (o) => {
    const [u] = t(o);
    return { textContent: u };
  } };
}
function rn(e) {
  if (N(e)) return { path: e };
  if (v(e)) {
    if (!("path" in e)) throw J(B.REQUIRED_VALUE, "path");
    return e;
  } else throw J(B.INVALID_VALUE);
}
function an(e) {
  const { path: t, locale: n, args: r, choice: a, plural: s } = e, o = {}, u = r || {};
  return N(n) && (o.locale = n), j(a) && (o.plural = a), j(s) && (o.plural = s), [t, u, o];
}
function Ua(e, t, ...n) {
  const r = v(n[0]) ? n[0] : {};
  (F(r.globalInstall) ? r.globalInstall : true) && ([tn.name, "I18nT"].forEach((s) => e.component(s, tn)), [nn.name, "I18nN"].forEach((s) => e.component(s, nn)), [cn.name, "I18nD"].forEach((s) => e.component(s, cn))), e.directive("t", wa(t));
}
const Wa = oe("global-vue-i18n");
function Qa(e = {}) {
  const t = __VUE_I18N_LEGACY_API__ && F(e.legacy) ? e.legacy : __VUE_I18N_LEGACY_API__, n = F(e.globalInjection) ? e.globalInjection : true, r = /* @__PURE__ */ new Map(), [a, s] = $a(e, t), o = oe("");
  function u(p) {
    return r.get(p) || null;
  }
  function f(p, h) {
    r.set(p, h);
  }
  function g(p) {
    r.delete(p);
  }
  const T = { get mode() {
    return __VUE_I18N_LEGACY_API__ && t ? "legacy" : "composition";
  }, async install(p, ...h) {
    if (p.__VUE_I18N_SYMBOL__ = o, p.provide(p.__VUE_I18N_SYMBOL__, T), v(h[0])) {
      const y = h[0];
      T.__composerExtend = y.__composerExtend, T.__vueI18nExtend = y.__vueI18nExtend;
    }
    let S = null;
    !t && n && (S = Xa(p, T.global)), __VUE_I18N_FULL_INSTALL__ && Ua(p, T, ...h), __VUE_I18N_LEGACY_API__ && t && p.mixin(Aa(s, s.__composer, T));
    const A = p.unmount;
    p.unmount = () => {
      S && S(), T.dispose(), A();
    };
  }, get global() {
    return s;
  }, dispose() {
    a.stop();
  }, __instances: r, __getInstance: u, __setInstance: f, __deleteInstance: g };
  return T;
}
function St(e = {}) {
  const t = Pe();
  if (t == null) throw J(B.MUST_BE_CALL_SETUP_TOP);
  if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__) throw J(B.NOT_INSTALLED);
  const n = Va(t), r = Ha(n), a = Fn(t), s = xa(e, a);
  if (s === "global") return Dn(r, e, a), r;
  if (s === "parent") {
    let f = sn(n, t, e.__useComponent);
    return f == null && (f = r), f;
  }
  if (s === "isolated") {
    if (n.mode !== "composition") throw J(B.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const f = n, g = X({}, e), T = sn(n, t);
    g.__root = T || r;
    const p = Ve(g);
    return f.__composerExtend && (p[be] = f.__composerExtend(p)), Jn() && Yn(() => {
      const S = p[be];
      S && (S(), delete p[be]);
    }), p;
  }
  const o = n;
  let u = o.__getInstance(t);
  if (u == null) {
    const f = X({}, e);
    "__i18n" in a && (f.__i18n = a.__i18n), r && (f.__root = r), u = Ve(f), o.__composerExtend && (u[be] = o.__composerExtend(u)), Ga(o, t, u), o.__setInstance(t, u);
  }
  return u;
}
function $a(e, t) {
  const n = Wn(), r = __VUE_I18N_LEGACY_API__ && t ? n.run(() => bt(e)) : n.run(() => Ve(e));
  if (r == null) throw J(B.UNEXPECTED_ERROR);
  return [n, r];
}
function Va(e) {
  const t = Gn(e.isCE ? Wa : e.appContext.app.__VUE_I18N_SYMBOL__);
  if (!t) throw J(e.isCE ? B.NOT_INSTALLED_WITH_PROVIDE : B.UNEXPECTED_ERROR);
  return t;
}
function xa(e, t) {
  return xe(e) ? "__i18n" in t ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function Ha(e) {
  return e.mode === "composition" ? e.global : e.global.__composer;
}
function sn(e, t, n = false) {
  let r = null;
  const a = t.root;
  let s = Ya(t, n);
  for (; s != null; ) {
    const o = e;
    if (e.mode === "composition") r = o.__getInstance(s);
    else if (__VUE_I18N_LEGACY_API__) {
      const u = o.__getInstance(s);
      u != null && (r = u.__composer, n && r && !r[vn] && (r = null));
    }
    if (r != null || a === s) break;
    s = s.parent;
  }
  return r;
}
function Ya(e, t = false) {
  return e == null ? null : t && e.vnode.ctx || e.parent;
}
function Ga(e, t, n) {
  jn(() => {
  }, t), Xn(() => {
    const r = n;
    e.__deleteInstance(t);
    const a = r[be];
    a && (a(), delete r[be]);
  }, t);
}
const ja = ["locale", "fallbackLocale", "availableLocales"], ln = ["t", "rt", "d", "n", "tm", "te"];
function Xa(e, t) {
  const n = /* @__PURE__ */ Object.create(null);
  return ja.forEach((a) => {
    const s = Object.getOwnPropertyDescriptor(t, a);
    if (!s) throw J(B.UNEXPECTED_ERROR);
    const o = $n(s.value) ? { get() {
      return s.value.value;
    }, set(u) {
      s.value.value = u;
    } } : { get() {
      return s.get && s.get();
    } };
    Object.defineProperty(n, a, o);
  }), e.config.globalProperties.$i18n = n, ln.forEach((a) => {
    const s = Object.getOwnPropertyDescriptor(t, a);
    if (!s || !s.value) throw J(B.UNEXPECTED_ERROR);
    Object.defineProperty(e.config.globalProperties, `$${a}`, s);
  }), () => {
    delete e.config.globalProperties.$i18n, ln.forEach((a) => {
      delete e.config.globalProperties[`$${a}`];
    });
  };
}
const Ka = pt({ name: "i18n-d", props: X({ value: { type: [Number, Date], required: true }, format: { type: [String, Object] } }, yt), setup(e, t) {
  const n = e.i18n || St({ useScope: e.scope, __useComponent: true });
  return wn(e, t, yn, (...r) => n[Et](...r));
} }), cn = Ka;
ka();
sa(Vr);
la(na);
ca(ft);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const e = me();
  e.__INTLIFY__ = true, xr(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
export {
  Qa as c
};

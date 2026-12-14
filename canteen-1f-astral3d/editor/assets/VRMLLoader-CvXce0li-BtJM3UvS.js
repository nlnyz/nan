import { a1 as Je, aw as Nt, a2 as Pt, aD as Ue, aW as Ye, ad as Lt, b4 as xt, ai as lt, ax as vt, aG as pt, b8 as tt, bw as yt, aC as Ke, a4 as ft, au as bt, av as Ct, as as Mt, bc as wt, b9 as Ft, a8 as Dt, ay as Ut, a6 as Xe, af as rt, bx as jt, ae as nt, aS as Bt, ba as Vt, aT as Gt, a3 as qe, aA as Me, bt as Wt, bs as zt, aF as Yt, aE as Kt, aX as Ht, aM as Tt, aa as Xt } from "./astral3d-C-LuXrgB.js";
/*! chevrotain - v9.0.1 */
var ye = (e, d) => () => (d || (d = { exports: {} }, e(d.exports, d)), d.exports), gt = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.VERSION = void 0, e.VERSION = "9.0.1";
}), _e = ye((e, d) => {
  var n = e && e.__spreadArray || function(M, Y) {
    for (var V = 0, $ = Y.length, ue = M.length; V < $; V++, ue++) M[ue] = Y[V];
    return M;
  };
  Object.defineProperty(e, "__esModule", { value: true }), e.toFastProperties = e.timer = e.peek = e.isES2015MapSupported = e.PRINT_WARNING = e.PRINT_ERROR = e.packArray = e.IDENTITY = e.NOOP = e.merge = e.groupBy = e.defaults = e.assignNoOverwrite = e.assign = e.zipObject = e.sortBy = e.indexOf = e.some = e.difference = e.every = e.isObject = e.isRegExp = e.isArray = e.partial = e.uniq = e.compact = e.reduce = e.findAll = e.find = e.cloneObj = e.cloneArr = e.contains = e.has = e.pick = e.reject = e.filter = e.dropRight = e.drop = e.isFunction = e.isUndefined = e.isString = e.forEach = e.last = e.first = e.flatten = e.map = e.mapValues = e.values = e.keys = e.isEmpty = void 0;
  function T(M) {
    return M && M.length === 0;
  }
  e.isEmpty = T;
  function E(M) {
    return M == null ? [] : Object.keys(M);
  }
  e.keys = E;
  function A(M) {
    for (var Y = [], V = Object.keys(M), $ = 0; $ < V.length; $++) Y.push(M[V[$]]);
    return Y;
  }
  e.values = A;
  function u(M, Y) {
    for (var V = [], $ = E(M), ue = 0; ue < $.length; ue++) {
      var Re = $[ue];
      V.push(Y.call(null, M[Re], Re));
    }
    return V;
  }
  e.mapValues = u;
  function v(M, Y) {
    for (var V = [], $ = 0; $ < M.length; $++) V.push(Y.call(null, M[$], $));
    return V;
  }
  e.map = v;
  function o(M) {
    for (var Y = [], V = 0; V < M.length; V++) {
      var $ = M[V];
      Array.isArray($) ? Y = Y.concat(o($)) : Y.push($);
    }
    return Y;
  }
  e.flatten = o;
  function t(M) {
    return T(M) ? void 0 : M[0];
  }
  e.first = t;
  function l(M) {
    var Y = M && M.length;
    return Y ? M[Y - 1] : void 0;
  }
  e.last = l;
  function s(M, Y) {
    if (Array.isArray(M)) for (var V = 0; V < M.length; V++) Y.call(null, M[V], V);
    else if (q(M)) for (var $ = E(M), V = 0; V < $.length; V++) {
      var ue = $[V], Re = M[ue];
      Y.call(null, Re, ue);
    }
    else throw Error("non exhaustive match");
  }
  e.forEach = s;
  function R(M) {
    return typeof M == "string";
  }
  e.isString = R;
  function p(M) {
    return M === void 0;
  }
  e.isUndefined = p;
  function y(M) {
    return M instanceof Function;
  }
  e.isFunction = y;
  function f(M, Y) {
    return Y === void 0 && (Y = 1), M.slice(Y, M.length);
  }
  e.drop = f;
  function r(M, Y) {
    return Y === void 0 && (Y = 1), M.slice(0, M.length - Y);
  }
  e.dropRight = r;
  function i(M, Y) {
    var V = [];
    if (Array.isArray(M)) for (var $ = 0; $ < M.length; $++) {
      var ue = M[$];
      Y.call(null, ue) && V.push(ue);
    }
    return V;
  }
  e.filter = i;
  function a(M, Y) {
    return i(M, function(V) {
      return !Y(V);
    });
  }
  e.reject = a;
  function m(M, Y) {
    for (var V = Object.keys(M), $ = {}, ue = 0; ue < V.length; ue++) {
      var Re = V[ue], O = M[Re];
      Y(O) && ($[Re] = O);
    }
    return $;
  }
  e.pick = m;
  function c(M, Y) {
    return q(M) ? M.hasOwnProperty(Y) : false;
  }
  e.has = c;
  function L(M, Y) {
    return H(M, function(V) {
      return V === Y;
    }) !== void 0;
  }
  e.contains = L;
  function U(M) {
    for (var Y = [], V = 0; V < M.length; V++) Y.push(M[V]);
    return Y;
  }
  e.cloneArr = U;
  function F(M) {
    var Y = {};
    for (var V in M) Object.prototype.hasOwnProperty.call(M, V) && (Y[V] = M[V]);
    return Y;
  }
  e.cloneObj = F;
  function H(M, Y) {
    for (var V = 0; V < M.length; V++) {
      var $ = M[V];
      if (Y.call(null, $)) return $;
    }
  }
  e.find = H;
  function N(M, Y) {
    for (var V = [], $ = 0; $ < M.length; $++) {
      var ue = M[$];
      Y.call(null, ue) && V.push(ue);
    }
    return V;
  }
  e.findAll = N;
  function B(M, Y, V) {
    for (var $ = Array.isArray(M), ue = $ ? M : A(M), Re = $ ? [] : E(M), O = V, h = 0; h < ue.length; h++) O = Y.call(null, O, ue[h], $ ? h : Re[h]);
    return O;
  }
  e.reduce = B;
  function C(M) {
    return a(M, function(Y) {
      return Y == null;
    });
  }
  e.compact = C;
  function k(M, Y) {
    Y === void 0 && (Y = function($) {
      return $;
    });
    var V = [];
    return B(M, function($, ue) {
      var Re = Y(ue);
      return L(V, Re) ? $ : (V.push(Re), $.concat(ue));
    }, []);
  }
  e.uniq = k;
  function x(M) {
    for (var Y = [], V = 1; V < arguments.length; V++) Y[V - 1] = arguments[V];
    var $ = [null], ue = $.concat(Y);
    return Function.bind.apply(M, ue);
  }
  e.partial = x;
  function P(M) {
    return Array.isArray(M);
  }
  e.isArray = P;
  function K(M) {
    return M instanceof RegExp;
  }
  e.isRegExp = K;
  function q(M) {
    return M instanceof Object;
  }
  e.isObject = q;
  function G(M, Y) {
    for (var V = 0; V < M.length; V++) if (!Y(M[V], V)) return false;
    return true;
  }
  e.every = G;
  function Z(M, Y) {
    return a(M, function(V) {
      return L(Y, V);
    });
  }
  e.difference = Z;
  function ee(M, Y) {
    for (var V = 0; V < M.length; V++) if (Y(M[V])) return true;
    return false;
  }
  e.some = ee;
  function se(M, Y) {
    for (var V = 0; V < M.length; V++) if (M[V] === Y) return V;
    return -1;
  }
  e.indexOf = se;
  function ie(M, Y) {
    var V = U(M);
    return V.sort(function($, ue) {
      return Y($) - Y(ue);
    }), V;
  }
  e.sortBy = ie;
  function ce(M, Y) {
    if (M.length !== Y.length) throw Error("can't zipObject with different number of keys and values!");
    for (var V = {}, $ = 0; $ < M.length; $++) V[M[$]] = Y[$];
    return V;
  }
  e.zipObject = ce;
  function pe(M) {
    for (var Y = [], V = 1; V < arguments.length; V++) Y[V - 1] = arguments[V];
    for (var $ = 0; $ < Y.length; $++) for (var ue = Y[$], Re = E(ue), O = 0; O < Re.length; O++) {
      var h = Re[O];
      M[h] = ue[h];
    }
    return M;
  }
  e.assign = pe;
  function re(M) {
    for (var Y = [], V = 1; V < arguments.length; V++) Y[V - 1] = arguments[V];
    for (var $ = 0; $ < Y.length; $++) for (var ue = Y[$], Re = E(ue), O = 0; O < Re.length; O++) {
      var h = Re[O];
      c(M, h) || (M[h] = ue[h]);
    }
    return M;
  }
  e.assignNoOverwrite = re;
  function D() {
    for (var M = [], Y = 0; Y < arguments.length; Y++) M[Y] = arguments[Y];
    return re.apply(void 0, n([{}], M));
  }
  e.defaults = D;
  function j(M, Y) {
    var V = {};
    return s(M, function($) {
      var ue = Y($), Re = V[ue];
      Re ? Re.push($) : V[ue] = [$];
    }), V;
  }
  e.groupBy = j;
  function W(M, Y) {
    for (var V = F(M), $ = E(Y), ue = 0; ue < $.length; ue++) {
      var Re = $[ue], O = Y[Re];
      V[Re] = O;
    }
    return V;
  }
  e.merge = W;
  function X() {
  }
  e.NOOP = X;
  function J(M) {
    return M;
  }
  e.IDENTITY = J;
  function ne(M) {
    for (var Y = [], V = 0; V < M.length; V++) {
      var $ = M[V];
      Y.push($ !== void 0 ? $ : void 0);
    }
    return Y;
  }
  e.packArray = ne;
  function me(M) {
    console && console.error && console.error("Error: " + M);
  }
  e.PRINT_ERROR = me;
  function ve(M) {
    console && console.warn && console.warn("Warning: " + M);
  }
  e.PRINT_WARNING = ve;
  function ge() {
    return typeof Map == "function";
  }
  e.isES2015MapSupported = ge;
  function Fe(M) {
    return M[M.length - 1];
  }
  e.peek = Fe;
  function je(M) {
    var Y = (/* @__PURE__ */ new Date()).getTime(), V = M(), $ = (/* @__PURE__ */ new Date()).getTime(), ue = $ - Y;
    return { time: ue, value: V };
  }
  e.timer = je;
  function Ce(M) {
    function Y() {
    }
    Y.prototype = M;
    var V = new Y();
    function $() {
      return typeof V.bar;
    }
    return $(), $(), M;
  }
  e.toFastProperties = Ce;
}), ht = ye((e, d) => {
  (function(n, T) {
    typeof define == "function" && define.amd ? define([], T) : typeof d == "object" && d.exports ? d.exports = T() : n.regexpToAst = T();
  })(typeof self < "u" ? self : e, function() {
    function n() {
    }
    n.prototype.saveState = function() {
      return { idx: this.idx, input: this.input, groupIdx: this.groupIdx };
    }, n.prototype.restoreState = function(r) {
      this.idx = r.idx, this.input = r.input, this.groupIdx = r.groupIdx;
    }, n.prototype.pattern = function(r) {
      this.idx = 0, this.input = r, this.groupIdx = 0, this.consumeChar("/");
      var i = this.disjunction();
      this.consumeChar("/");
      for (var a = { type: "Flags", loc: { begin: this.idx, end: r.length }, global: false, ignoreCase: false, multiLine: false, unicode: false, sticky: false }; this.isRegExpFlag(); ) switch (this.popChar()) {
        case "g":
          o(a, "global");
          break;
        case "i":
          o(a, "ignoreCase");
          break;
        case "m":
          o(a, "multiLine");
          break;
        case "u":
          o(a, "unicode");
          break;
        case "y":
          o(a, "sticky");
          break;
      }
      if (this.idx !== this.input.length) throw Error("Redundant input: " + this.input.substring(this.idx));
      return { type: "Pattern", flags: a, value: i, loc: this.loc(0) };
    }, n.prototype.disjunction = function() {
      var r = [], i = this.idx;
      for (r.push(this.alternative()); this.peekChar() === "|"; ) this.consumeChar("|"), r.push(this.alternative());
      return { type: "Disjunction", value: r, loc: this.loc(i) };
    }, n.prototype.alternative = function() {
      for (var r = [], i = this.idx; this.isTerm(); ) r.push(this.term());
      return { type: "Alternative", value: r, loc: this.loc(i) };
    }, n.prototype.term = function() {
      return this.isAssertion() ? this.assertion() : this.atom();
    }, n.prototype.assertion = function() {
      var r = this.idx;
      switch (this.popChar()) {
        case "^":
          return { type: "StartAnchor", loc: this.loc(r) };
        case "$":
          return { type: "EndAnchor", loc: this.loc(r) };
        case "\\":
          switch (this.popChar()) {
            case "b":
              return { type: "WordBoundary", loc: this.loc(r) };
            case "B":
              return { type: "NonWordBoundary", loc: this.loc(r) };
          }
          throw Error("Invalid Assertion Escape");
        case "(":
          this.consumeChar("?");
          var i;
          switch (this.popChar()) {
            case "=":
              i = "Lookahead";
              break;
            case "!":
              i = "NegativeLookahead";
              break;
          }
          t(i);
          var a = this.disjunction();
          return this.consumeChar(")"), { type: i, value: a, loc: this.loc(r) };
      }
      l();
    }, n.prototype.quantifier = function(r) {
      var i, a = this.idx;
      switch (this.popChar()) {
        case "*":
          i = { atLeast: 0, atMost: 1 / 0 };
          break;
        case "+":
          i = { atLeast: 1, atMost: 1 / 0 };
          break;
        case "?":
          i = { atLeast: 0, atMost: 1 };
          break;
        case "{":
          var m = this.integerIncludingZero();
          switch (this.popChar()) {
            case "}":
              i = { atLeast: m, atMost: m };
              break;
            case ",":
              var c;
              this.isDigit() ? (c = this.integerIncludingZero(), i = { atLeast: m, atMost: c }) : i = { atLeast: m, atMost: 1 / 0 }, this.consumeChar("}");
              break;
          }
          if (r === true && i === void 0) return;
          t(i);
          break;
      }
      if (!(r === true && i === void 0)) return t(i), this.peekChar(0) === "?" ? (this.consumeChar("?"), i.greedy = false) : i.greedy = true, i.type = "Quantifier", i.loc = this.loc(a), i;
    }, n.prototype.atom = function() {
      var r, i = this.idx;
      switch (this.peekChar()) {
        case ".":
          r = this.dotAll();
          break;
        case "\\":
          r = this.atomEscape();
          break;
        case "[":
          r = this.characterClass();
          break;
        case "(":
          r = this.group();
          break;
      }
      return r === void 0 && this.isPatternCharacter() && (r = this.patternCharacter()), t(r), r.loc = this.loc(i), this.isQuantifier() && (r.quantifier = this.quantifier()), r;
    }, n.prototype.dotAll = function() {
      return this.consumeChar("."), { type: "Set", complement: true, value: [u(`
`), u("\r"), u("\u2028"), u("\u2029")] };
    }, n.prototype.atomEscape = function() {
      switch (this.consumeChar("\\"), this.peekChar()) {
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6":
        case "7":
        case "8":
        case "9":
          return this.decimalEscapeAtom();
        case "d":
        case "D":
        case "s":
        case "S":
        case "w":
        case "W":
          return this.characterClassEscape();
        case "f":
        case "n":
        case "r":
        case "t":
        case "v":
          return this.controlEscapeAtom();
        case "c":
          return this.controlLetterEscapeAtom();
        case "0":
          return this.nulCharacterAtom();
        case "x":
          return this.hexEscapeSequenceAtom();
        case "u":
          return this.regExpUnicodeEscapeSequenceAtom();
        default:
          return this.identityEscapeAtom();
      }
    }, n.prototype.decimalEscapeAtom = function() {
      var r = this.positiveInteger();
      return { type: "GroupBackReference", value: r };
    }, n.prototype.characterClassEscape = function() {
      var r, i = false;
      switch (this.popChar()) {
        case "d":
          r = R;
          break;
        case "D":
          r = R, i = true;
          break;
        case "s":
          r = y;
          break;
        case "S":
          r = y, i = true;
          break;
        case "w":
          r = p;
          break;
        case "W":
          r = p, i = true;
          break;
      }
      return t(r), { type: "Set", value: r, complement: i };
    }, n.prototype.controlEscapeAtom = function() {
      var r;
      switch (this.popChar()) {
        case "f":
          r = u("\f");
          break;
        case "n":
          r = u(`
`);
          break;
        case "r":
          r = u("\r");
          break;
        case "t":
          r = u("	");
          break;
        case "v":
          r = u("\v");
          break;
      }
      return t(r), { type: "Character", value: r };
    }, n.prototype.controlLetterEscapeAtom = function() {
      this.consumeChar("c");
      var r = this.popChar();
      if (/[a-zA-Z]/.test(r) === false) throw Error("Invalid ");
      var i = r.toUpperCase().charCodeAt(0) - 64;
      return { type: "Character", value: i };
    }, n.prototype.nulCharacterAtom = function() {
      return this.consumeChar("0"), { type: "Character", value: u("\0") };
    }, n.prototype.hexEscapeSequenceAtom = function() {
      return this.consumeChar("x"), this.parseHexDigits(2);
    }, n.prototype.regExpUnicodeEscapeSequenceAtom = function() {
      return this.consumeChar("u"), this.parseHexDigits(4);
    }, n.prototype.identityEscapeAtom = function() {
      var r = this.popChar();
      return { type: "Character", value: u(r) };
    }, n.prototype.classPatternCharacterAtom = function() {
      switch (this.peekChar()) {
        case `
`:
        case "\r":
        case "\u2028":
        case "\u2029":
        case "\\":
        case "]":
          throw Error("TBD");
        default:
          var r = this.popChar();
          return { type: "Character", value: u(r) };
      }
    }, n.prototype.characterClass = function() {
      var r = [], i = false;
      for (this.consumeChar("["), this.peekChar(0) === "^" && (this.consumeChar("^"), i = true); this.isClassAtom(); ) {
        var a = this.classAtom(), m = a.type === "Character";
        if (m && this.isRangeDash()) {
          this.consumeChar("-");
          var c = this.classAtom(), L = c.type === "Character";
          if (L) {
            if (c.value < a.value) throw Error("Range out of order in character class");
            r.push({ from: a.value, to: c.value });
          } else v(a.value, r), r.push(u("-")), v(c.value, r);
        } else v(a.value, r);
      }
      return this.consumeChar("]"), { type: "Set", complement: i, value: r };
    }, n.prototype.classAtom = function() {
      switch (this.peekChar()) {
        case "]":
        case `
`:
        case "\r":
        case "\u2028":
        case "\u2029":
          throw Error("TBD");
        case "\\":
          return this.classEscape();
        default:
          return this.classPatternCharacterAtom();
      }
    }, n.prototype.classEscape = function() {
      switch (this.consumeChar("\\"), this.peekChar()) {
        case "b":
          return this.consumeChar("b"), { type: "Character", value: u("\b") };
        case "d":
        case "D":
        case "s":
        case "S":
        case "w":
        case "W":
          return this.characterClassEscape();
        case "f":
        case "n":
        case "r":
        case "t":
        case "v":
          return this.controlEscapeAtom();
        case "c":
          return this.controlLetterEscapeAtom();
        case "0":
          return this.nulCharacterAtom();
        case "x":
          return this.hexEscapeSequenceAtom();
        case "u":
          return this.regExpUnicodeEscapeSequenceAtom();
        default:
          return this.identityEscapeAtom();
      }
    }, n.prototype.group = function() {
      var r = true;
      switch (this.consumeChar("("), this.peekChar(0)) {
        case "?":
          this.consumeChar("?"), this.consumeChar(":"), r = false;
          break;
        default:
          this.groupIdx++;
          break;
      }
      var i = this.disjunction();
      this.consumeChar(")");
      var a = { type: "Group", capturing: r, value: i };
      return r && (a.idx = this.groupIdx), a;
    }, n.prototype.positiveInteger = function() {
      var r = this.popChar();
      if (A.test(r) === false) throw Error("Expecting a positive integer");
      for (; E.test(this.peekChar(0)); ) r += this.popChar();
      return parseInt(r, 10);
    }, n.prototype.integerIncludingZero = function() {
      var r = this.popChar();
      if (E.test(r) === false) throw Error("Expecting an integer");
      for (; E.test(this.peekChar(0)); ) r += this.popChar();
      return parseInt(r, 10);
    }, n.prototype.patternCharacter = function() {
      var r = this.popChar();
      switch (r) {
        case `
`:
        case "\r":
        case "\u2028":
        case "\u2029":
        case "^":
        case "$":
        case "\\":
        case ".":
        case "*":
        case "+":
        case "?":
        case "(":
        case ")":
        case "[":
        case "|":
          throw Error("TBD");
        default:
          return { type: "Character", value: u(r) };
      }
    }, n.prototype.isRegExpFlag = function() {
      switch (this.peekChar(0)) {
        case "g":
        case "i":
        case "m":
        case "u":
        case "y":
          return true;
        default:
          return false;
      }
    }, n.prototype.isRangeDash = function() {
      return this.peekChar() === "-" && this.isClassAtom(1);
    }, n.prototype.isDigit = function() {
      return E.test(this.peekChar(0));
    }, n.prototype.isClassAtom = function(r) {
      switch (r === void 0 && (r = 0), this.peekChar(r)) {
        case "]":
        case `
`:
        case "\r":
        case "\u2028":
        case "\u2029":
          return false;
        default:
          return true;
      }
    }, n.prototype.isTerm = function() {
      return this.isAtom() || this.isAssertion();
    }, n.prototype.isAtom = function() {
      if (this.isPatternCharacter()) return true;
      switch (this.peekChar(0)) {
        case ".":
        case "\\":
        case "[":
        case "(":
          return true;
        default:
          return false;
      }
    }, n.prototype.isAssertion = function() {
      switch (this.peekChar(0)) {
        case "^":
        case "$":
          return true;
        case "\\":
          switch (this.peekChar(1)) {
            case "b":
            case "B":
              return true;
            default:
              return false;
          }
        case "(":
          return this.peekChar(1) === "?" && (this.peekChar(2) === "=" || this.peekChar(2) === "!");
        default:
          return false;
      }
    }, n.prototype.isQuantifier = function() {
      var r = this.saveState();
      try {
        return this.quantifier(true) !== void 0;
      } catch {
        return false;
      } finally {
        this.restoreState(r);
      }
    }, n.prototype.isPatternCharacter = function() {
      switch (this.peekChar()) {
        case "^":
        case "$":
        case "\\":
        case ".":
        case "*":
        case "+":
        case "?":
        case "(":
        case ")":
        case "[":
        case "|":
        case "/":
        case `
`:
        case "\r":
        case "\u2028":
        case "\u2029":
          return false;
        default:
          return true;
      }
    }, n.prototype.parseHexDigits = function(r) {
      for (var i = "", a = 0; a < r; a++) {
        var m = this.popChar();
        if (T.test(m) === false) throw Error("Expecting a HexDecimal digits");
        i += m;
      }
      var c = parseInt(i, 16);
      return { type: "Character", value: c };
    }, n.prototype.peekChar = function(r) {
      return r === void 0 && (r = 0), this.input[this.idx + r];
    }, n.prototype.popChar = function() {
      var r = this.peekChar(0);
      return this.consumeChar(), r;
    }, n.prototype.consumeChar = function(r) {
      if (r !== void 0 && this.input[this.idx] !== r) throw Error("Expected: '" + r + "' but found: '" + this.input[this.idx] + "' at offset: " + this.idx);
      if (this.idx >= this.input.length) throw Error("Unexpected end of input");
      this.idx++;
    }, n.prototype.loc = function(r) {
      return { begin: r, end: this.idx };
    };
    var T = /[0-9a-fA-F]/, E = /[0-9]/, A = /[1-9]/;
    function u(r) {
      return r.charCodeAt(0);
    }
    function v(r, i) {
      r.length !== void 0 ? r.forEach(function(a) {
        i.push(a);
      }) : i.push(r);
    }
    function o(r, i) {
      if (r[i] === true) throw "duplicate flag " + i;
      r[i] = true;
    }
    function t(r) {
      if (r === void 0) throw Error("Internal Error - Should never get here!");
    }
    function l() {
      throw Error("Internal Error - Should never get here!");
    }
    var s, R = [];
    for (s = u("0"); s <= u("9"); s++) R.push(s);
    var p = [u("_")].concat(R);
    for (s = u("a"); s <= u("z"); s++) p.push(s);
    for (s = u("A"); s <= u("Z"); s++) p.push(s);
    var y = [u(" "), u("\f"), u(`
`), u("\r"), u("	"), u("\v"), u("	"), u("\xA0"), u("\u1680"), u("\u2000"), u("\u2001"), u("\u2002"), u("\u2003"), u("\u2004"), u("\u2005"), u("\u2006"), u("\u2007"), u("\u2008"), u("\u2009"), u("\u200A"), u("\u2028"), u("\u2029"), u("\u202F"), u("\u205F"), u("\u3000"), u("\uFEFF")];
    function f() {
    }
    return f.prototype.visitChildren = function(r) {
      for (var i in r) {
        var a = r[i];
        r.hasOwnProperty(i) && (a.type !== void 0 ? this.visit(a) : Array.isArray(a) && a.forEach(function(m) {
          this.visit(m);
        }, this));
      }
    }, f.prototype.visit = function(r) {
      switch (r.type) {
        case "Pattern":
          this.visitPattern(r);
          break;
        case "Flags":
          this.visitFlags(r);
          break;
        case "Disjunction":
          this.visitDisjunction(r);
          break;
        case "Alternative":
          this.visitAlternative(r);
          break;
        case "StartAnchor":
          this.visitStartAnchor(r);
          break;
        case "EndAnchor":
          this.visitEndAnchor(r);
          break;
        case "WordBoundary":
          this.visitWordBoundary(r);
          break;
        case "NonWordBoundary":
          this.visitNonWordBoundary(r);
          break;
        case "Lookahead":
          this.visitLookahead(r);
          break;
        case "NegativeLookahead":
          this.visitNegativeLookahead(r);
          break;
        case "Character":
          this.visitCharacter(r);
          break;
        case "Set":
          this.visitSet(r);
          break;
        case "Group":
          this.visitGroup(r);
          break;
        case "GroupBackReference":
          this.visitGroupBackReference(r);
          break;
        case "Quantifier":
          this.visitQuantifier(r);
          break;
      }
      this.visitChildren(r);
    }, f.prototype.visitPattern = function(r) {
    }, f.prototype.visitFlags = function(r) {
    }, f.prototype.visitDisjunction = function(r) {
    }, f.prototype.visitAlternative = function(r) {
    }, f.prototype.visitStartAnchor = function(r) {
    }, f.prototype.visitEndAnchor = function(r) {
    }, f.prototype.visitWordBoundary = function(r) {
    }, f.prototype.visitNonWordBoundary = function(r) {
    }, f.prototype.visitLookahead = function(r) {
    }, f.prototype.visitNegativeLookahead = function(r) {
    }, f.prototype.visitCharacter = function(r) {
    }, f.prototype.visitSet = function(r) {
    }, f.prototype.visitGroup = function(r) {
    }, f.prototype.visitGroupBackReference = function(r) {
    }, f.prototype.visitQuantifier = function(r) {
    }, { RegExpParser: n, BaseRegExpVisitor: f, VERSION: "0.5.0" };
  });
}), dt = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.clearRegExpParserCache = e.getRegExpAst = void 0;
  var d = ht(), n = {}, T = new d.RegExpParser();
  function E(u) {
    var v = u.toString();
    if (n.hasOwnProperty(v)) return n[v];
    var o = T.pattern(v);
    return n[v] = o, o;
  }
  e.getRegExpAst = E;
  function A() {
    n = {};
  }
  e.clearRegExpParserCache = A;
}), qt = ye((e) => {
  var d = e && e.__extends || /* @__PURE__ */ (function() {
    var f = function(r, i) {
      return f = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(a, m) {
        a.__proto__ = m;
      } || function(a, m) {
        for (var c in m) Object.prototype.hasOwnProperty.call(m, c) && (a[c] = m[c]);
      }, f(r, i);
    };
    return function(r, i) {
      if (typeof i != "function" && i !== null) throw new TypeError("Class extends value " + String(i) + " is not a constructor or null");
      f(r, i);
      function a() {
        this.constructor = r;
      }
      r.prototype = i === null ? Object.create(i) : (a.prototype = i.prototype, new a());
    };
  })();
  Object.defineProperty(e, "__esModule", { value: true }), e.canMatchCharCode = e.firstCharOptimizedIndices = e.getOptimizedStartCodesIndices = e.failedOptimizationPrefixMsg = void 0;
  var n = ht(), T = _e(), E = dt(), A = Rt(), u = "Complement Sets are not supported for first char optimization";
  e.failedOptimizationPrefixMsg = `Unable to use "first char" lexer optimizations:
`;
  function v(f, r) {
    r === void 0 && (r = false);
    try {
      var i = E.getRegExpAst(f), a = o(i.value, {}, i.flags.ignoreCase);
      return a;
    } catch (c) {
      if (c.message === u) r && T.PRINT_WARNING("" + e.failedOptimizationPrefixMsg + ("	Unable to optimize: < " + f.toString() + ` >
`) + `	Complement Sets cannot be automatically optimized.
	This will disable the lexer's first char optimizations.
	See: https://chevrotain.io/docs/guide/resolving_lexer_errors.html#COMPLEMENT for details.`);
      else {
        var m = "";
        r && (m = `
	This will disable the lexer's first char optimizations.
	See: https://chevrotain.io/docs/guide/resolving_lexer_errors.html#REGEXP_PARSING for details.`), T.PRINT_ERROR(e.failedOptimizationPrefixMsg + `
` + ("	Failed parsing: < " + f.toString() + ` >
`) + ("	Using the regexp-to-ast library version: " + n.VERSION + `
`) + "	Please open an issue at: https://github.com/bd82/regexp-to-ast/issues" + m);
      }
    }
    return [];
  }
  e.getOptimizedStartCodesIndices = v;
  function o(f, r, i) {
    switch (f.type) {
      case "Disjunction":
        for (var a = 0; a < f.value.length; a++) o(f.value[a], r, i);
        break;
      case "Alternative":
        for (var m = f.value, a = 0; a < m.length; a++) {
          var c = m[a];
          switch (c.type) {
            case "EndAnchor":
            case "GroupBackReference":
            case "Lookahead":
            case "NegativeLookahead":
            case "StartAnchor":
            case "WordBoundary":
            case "NonWordBoundary":
              continue;
          }
          var L = c;
          switch (L.type) {
            case "Character":
              t(L.value, r, i);
              break;
            case "Set":
              if (L.complement === true) throw Error(u);
              T.forEach(L.value, function(H) {
                if (typeof H == "number") t(H, r, i);
                else {
                  var N = H;
                  if (i === true) for (var B = N.from; B <= N.to; B++) t(B, r, i);
                  else {
                    for (var B = N.from; B <= N.to && B < A.minOptimizationVal; B++) t(B, r, i);
                    if (N.to >= A.minOptimizationVal) for (var C = N.from >= A.minOptimizationVal ? N.from : A.minOptimizationVal, k = N.to, x = A.charCodeToOptimizedIndex(C), P = A.charCodeToOptimizedIndex(k), K = x; K <= P; K++) r[K] = K;
                  }
                }
              });
              break;
            case "Group":
              o(L.value, r, i);
              break;
            default:
              throw Error("Non Exhaustive Match");
          }
          var U = L.quantifier !== void 0 && L.quantifier.atLeast === 0;
          if (L.type === "Group" && R(L) === false || L.type !== "Group" && U === false) break;
        }
        break;
      default:
        throw Error("non exhaustive match!");
    }
    return T.values(r);
  }
  e.firstCharOptimizedIndices = o;
  function t(f, r, i) {
    var a = A.charCodeToOptimizedIndex(f);
    r[a] = a, i === true && l(f, r);
  }
  function l(f, r) {
    var i = String.fromCharCode(f), a = i.toUpperCase();
    if (a !== i) {
      var m = A.charCodeToOptimizedIndex(a.charCodeAt(0));
      r[m] = m;
    } else {
      var c = i.toLowerCase();
      if (c !== i) {
        var m = A.charCodeToOptimizedIndex(c.charCodeAt(0));
        r[m] = m;
      }
    }
  }
  function s(f, r) {
    return T.find(f.value, function(i) {
      if (typeof i == "number") return T.contains(r, i);
      var a = i;
      return T.find(r, function(m) {
        return a.from <= m && m <= a.to;
      }) !== void 0;
    });
  }
  function R(f) {
    return f.quantifier && f.quantifier.atLeast === 0 ? true : f.value ? T.isArray(f.value) ? T.every(f.value, R) : R(f.value) : false;
  }
  var p = (function(f) {
    d(r, f);
    function r(i) {
      var a = f.call(this) || this;
      return a.targetCharCodes = i, a.found = false, a;
    }
    return r.prototype.visitChildren = function(i) {
      if (this.found !== true) {
        switch (i.type) {
          case "Lookahead":
            this.visitLookahead(i);
            return;
          case "NegativeLookahead":
            this.visitNegativeLookahead(i);
            return;
        }
        f.prototype.visitChildren.call(this, i);
      }
    }, r.prototype.visitCharacter = function(i) {
      T.contains(this.targetCharCodes, i.value) && (this.found = true);
    }, r.prototype.visitSet = function(i) {
      i.complement ? s(i, this.targetCharCodes) === void 0 && (this.found = true) : s(i, this.targetCharCodes) !== void 0 && (this.found = true);
    }, r;
  })(n.BaseRegExpVisitor);
  function y(f, r) {
    if (r instanceof RegExp) {
      var i = E.getRegExpAst(r), a = new p(f);
      return a.visit(i), a.found;
    } else return T.find(r, function(m) {
      return T.contains(f, m.charCodeAt(0));
    }) !== void 0;
  }
  e.canMatchCharCode = y;
}), Rt = ye((e) => {
  var d = e && e.__extends || /* @__PURE__ */ (function() {
    var D = function(j, W) {
      return D = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(X, J) {
        X.__proto__ = J;
      } || function(X, J) {
        for (var ne in J) Object.prototype.hasOwnProperty.call(J, ne) && (X[ne] = J[ne]);
      }, D(j, W);
    };
    return function(j, W) {
      if (typeof W != "function" && W !== null) throw new TypeError("Class extends value " + String(W) + " is not a constructor or null");
      D(j, W);
      function X() {
        this.constructor = j;
      }
      j.prototype = W === null ? Object.create(W) : (X.prototype = W.prototype, new X());
    };
  })();
  Object.defineProperty(e, "__esModule", { value: true }), e.charCodeToOptimizedIndex = e.minOptimizationVal = e.buildLineBreakIssueMessage = e.LineTerminatorOptimizedTester = e.isShortPattern = e.isCustomPattern = e.cloneEmptyGroups = e.performWarningRuntimeChecks = e.performRuntimeChecks = e.addStickyFlag = e.addStartOfInput = e.findUnreachablePatterns = e.findModesThatDoNotExist = e.findInvalidGroupType = e.findDuplicatePatterns = e.findUnsupportedFlags = e.findStartOfInputAnchor = e.findEmptyMatchRegExps = e.findEndOfInputAnchor = e.findInvalidPatterns = e.findMissingPatterns = e.validatePatterns = e.analyzeTokenTypes = e.enableSticky = e.disableSticky = e.SUPPORT_STICKY = e.MODES = e.DEFAULT_MODE = void 0;
  var n = ht(), T = ot(), E = _e(), A = qt(), u = dt(), v = "PATTERN";
  e.DEFAULT_MODE = "defaultMode", e.MODES = "modes", e.SUPPORT_STICKY = typeof new RegExp("(?:)").sticky == "boolean";
  function o() {
    e.SUPPORT_STICKY = false;
  }
  e.disableSticky = o;
  function t() {
    e.SUPPORT_STICKY = true;
  }
  e.enableSticky = t;
  function l(D, j) {
    j = E.defaults(j, { useSticky: e.SUPPORT_STICKY, debug: false, safeMode: false, positionTracking: "full", lineTerminatorCharacters: ["\r", `
`], tracer: function(O, h) {
      return h();
    } });
    var W = j.tracer;
    W("initCharCodeToOptimizedIndexMap", function() {
      re();
    });
    var X;
    W("Reject Lexer.NA", function() {
      X = E.reject(D, function(O) {
        return O[v] === T.Lexer.NA;
      });
    });
    var J = false, ne;
    W("Transform Patterns", function() {
      J = false, ne = E.map(X, function(O) {
        var h = O[v];
        if (E.isRegExp(h)) {
          var g = h.source;
          return g.length === 1 && g !== "^" && g !== "$" && g !== "." && !h.ignoreCase ? g : g.length === 2 && g[0] === "\\" && !E.contains(["d", "D", "s", "S", "t", "r", "n", "t", "0", "c", "b", "B", "f", "v", "w", "W"], g[1]) ? g[1] : j.useSticky ? k(h) : C(h);
        } else {
          if (E.isFunction(h)) return J = true, { exec: h };
          if (E.has(h, "exec")) return J = true, h;
          if (typeof h == "string") {
            if (h.length === 1) return h;
            var _ = h.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&"), I = new RegExp(_);
            return j.useSticky ? k(I) : C(I);
          } else throw Error("non exhaustive match");
        }
      });
    });
    var me, ve, ge, Fe, je;
    W("misc mapping", function() {
      me = E.map(X, function(O) {
        return O.tokenTypeIdx;
      }), ve = E.map(X, function(O) {
        var h = O.GROUP;
        if (h !== T.Lexer.SKIPPED) {
          if (E.isString(h)) return h;
          if (E.isUndefined(h)) return false;
          throw Error("non exhaustive match");
        }
      }), ge = E.map(X, function(O) {
        var h = O.LONGER_ALT;
        if (h) {
          var g = E.indexOf(X, h);
          return g;
        }
      }), Fe = E.map(X, function(O) {
        return O.PUSH_MODE;
      }), je = E.map(X, function(O) {
        return E.has(O, "POP_MODE");
      });
    });
    var Ce;
    W("Line Terminator Handling", function() {
      var O = se(j.lineTerminatorCharacters);
      Ce = E.map(X, function(h) {
        return false;
      }), j.positionTracking !== "onlyOffset" && (Ce = E.map(X, function(h) {
        if (E.has(h, "LINE_BREAKS")) return h.LINE_BREAKS;
        if (Z(h, O) === false) return A.canMatchCharCode(O, h.PATTERN);
      }));
    });
    var M, Y, V, $;
    W("Misc Mapping #2", function() {
      M = E.map(X, q), Y = E.map(ne, G), V = E.reduce(X, function(O, h) {
        var g = h.GROUP;
        return E.isString(g) && g !== T.Lexer.SKIPPED && (O[g] = []), O;
      }, {}), $ = E.map(ne, function(O, h) {
        return { pattern: ne[h], longerAlt: ge[h], canLineTerminator: Ce[h], isCustom: M[h], short: Y[h], group: ve[h], push: Fe[h], pop: je[h], tokenTypeIdx: me[h], tokenType: X[h] };
      });
    });
    var ue = true, Re = [];
    return j.safeMode || W("First Char Optimization", function() {
      Re = E.reduce(X, function(O, h, g) {
        if (typeof h.PATTERN == "string") {
          var _ = h.PATTERN.charCodeAt(0), I = pe(_);
          ie(O, I, $[g]);
        } else if (E.isArray(h.START_CHARS_HINT)) {
          var S;
          E.forEach(h.START_CHARS_HINT, function(w) {
            var z = typeof w == "string" ? w.charCodeAt(0) : w, Q = pe(z);
            S !== Q && (S = Q, ie(O, Q, $[g]));
          });
        } else if (E.isRegExp(h.PATTERN)) if (h.PATTERN.unicode) ue = false, j.ensureOptimizations && E.PRINT_ERROR("" + A.failedOptimizationPrefixMsg + ("	Unable to analyze < " + h.PATTERN.toString() + ` > pattern.
`) + `	The regexp unicode flag is not currently supported by the regexp-to-ast library.
	This will disable the lexer's first char optimizations.
	For details See: https://chevrotain.io/docs/guide/resolving_lexer_errors.html#UNICODE_OPTIMIZE`);
        else {
          var b = A.getOptimizedStartCodesIndices(h.PATTERN, j.ensureOptimizations);
          E.isEmpty(b) && (ue = false), E.forEach(b, function(w) {
            ie(O, w, $[g]);
          });
        }
        else j.ensureOptimizations && E.PRINT_ERROR("" + A.failedOptimizationPrefixMsg + ("	TokenType: <" + h.name + `> is using a custom token pattern without providing <start_chars_hint> parameter.
`) + `	This will disable the lexer's first char optimizations.
	For details See: https://chevrotain.io/docs/guide/resolving_lexer_errors.html#CUSTOM_OPTIMIZE`), ue = false;
        return O;
      }, []);
    }), W("ArrayPacking", function() {
      Re = E.packArray(Re);
    }), { emptyGroups: V, patternIdxToConfig: $, charCodeToPatternIdxToConfig: Re, hasCustom: J, canBeOptimized: ue };
  }
  e.analyzeTokenTypes = l;
  function s(D, j) {
    var W = [], X = p(D);
    W = W.concat(X.errors);
    var J = y(X.valid), ne = J.valid;
    return W = W.concat(J.errors), W = W.concat(R(ne)), W = W.concat(U(ne)), W = W.concat(F(ne, j)), W = W.concat(H(ne)), W;
  }
  e.validatePatterns = s;
  function R(D) {
    var j = [], W = E.filter(D, function(X) {
      return E.isRegExp(X[v]);
    });
    return j = j.concat(r(W)), j = j.concat(m(W)), j = j.concat(c(W)), j = j.concat(L(W)), j = j.concat(i(W)), j;
  }
  function p(D) {
    var j = E.filter(D, function(J) {
      return !E.has(J, v);
    }), W = E.map(j, function(J) {
      return { message: "Token Type: ->" + J.name + "<- missing static 'PATTERN' property", type: T.LexerDefinitionErrorType.MISSING_PATTERN, tokenTypes: [J] };
    }), X = E.difference(D, j);
    return { errors: W, valid: X };
  }
  e.findMissingPatterns = p;
  function y(D) {
    var j = E.filter(D, function(J) {
      var ne = J[v];
      return !E.isRegExp(ne) && !E.isFunction(ne) && !E.has(ne, "exec") && !E.isString(ne);
    }), W = E.map(j, function(J) {
      return { message: "Token Type: ->" + J.name + "<- static 'PATTERN' can only be a RegExp, a Function matching the {CustomPatternMatcherFunc} type or an Object matching the {ICustomPattern} interface.", type: T.LexerDefinitionErrorType.INVALID_PATTERN, tokenTypes: [J] };
    }), X = E.difference(D, j);
    return { errors: W, valid: X };
  }
  e.findInvalidPatterns = y;
  var f = /[^\\][\$]/;
  function r(D) {
    var j = (function(J) {
      d(ne, J);
      function ne() {
        var me = J !== null && J.apply(this, arguments) || this;
        return me.found = false, me;
      }
      return ne.prototype.visitEndAnchor = function(me) {
        this.found = true;
      }, ne;
    })(n.BaseRegExpVisitor), W = E.filter(D, function(J) {
      var ne = J[v];
      try {
        var me = u.getRegExpAst(ne), ve = new j();
        return ve.visit(me), ve.found;
      } catch {
        return f.test(ne.source);
      }
    }), X = E.map(W, function(J) {
      return { message: `Unexpected RegExp Anchor Error:
	Token Type: ->` + J.name + `<- static 'PATTERN' cannot contain end of input anchor '$'
	See chevrotain.io/docs/guide/resolving_lexer_errors.html#ANCHORS	for details.`, type: T.LexerDefinitionErrorType.EOI_ANCHOR_FOUND, tokenTypes: [J] };
    });
    return X;
  }
  e.findEndOfInputAnchor = r;
  function i(D) {
    var j = E.filter(D, function(X) {
      var J = X[v];
      return J.test("");
    }), W = E.map(j, function(X) {
      return { message: "Token Type: ->" + X.name + "<- static 'PATTERN' must not match an empty string", type: T.LexerDefinitionErrorType.EMPTY_MATCH_PATTERN, tokenTypes: [X] };
    });
    return W;
  }
  e.findEmptyMatchRegExps = i;
  var a = /[^\\[][\^]|^\^/;
  function m(D) {
    var j = (function(J) {
      d(ne, J);
      function ne() {
        var me = J !== null && J.apply(this, arguments) || this;
        return me.found = false, me;
      }
      return ne.prototype.visitStartAnchor = function(me) {
        this.found = true;
      }, ne;
    })(n.BaseRegExpVisitor), W = E.filter(D, function(J) {
      var ne = J[v];
      try {
        var me = u.getRegExpAst(ne), ve = new j();
        return ve.visit(me), ve.found;
      } catch {
        return a.test(ne.source);
      }
    }), X = E.map(W, function(J) {
      return { message: `Unexpected RegExp Anchor Error:
	Token Type: ->` + J.name + `<- static 'PATTERN' cannot contain start of input anchor '^'
	See https://chevrotain.io/docs/guide/resolving_lexer_errors.html#ANCHORS	for details.`, type: T.LexerDefinitionErrorType.SOI_ANCHOR_FOUND, tokenTypes: [J] };
    });
    return X;
  }
  e.findStartOfInputAnchor = m;
  function c(D) {
    var j = E.filter(D, function(X) {
      var J = X[v];
      return J instanceof RegExp && (J.multiline || J.global);
    }), W = E.map(j, function(X) {
      return { message: "Token Type: ->" + X.name + "<- static 'PATTERN' may NOT contain global('g') or multiline('m')", type: T.LexerDefinitionErrorType.UNSUPPORTED_FLAGS_FOUND, tokenTypes: [X] };
    });
    return W;
  }
  e.findUnsupportedFlags = c;
  function L(D) {
    var j = [], W = E.map(D, function(ne) {
      return E.reduce(D, function(me, ve) {
        return ne.PATTERN.source === ve.PATTERN.source && !E.contains(j, ve) && ve.PATTERN !== T.Lexer.NA && (j.push(ve), me.push(ve)), me;
      }, []);
    });
    W = E.compact(W);
    var X = E.filter(W, function(ne) {
      return ne.length > 1;
    }), J = E.map(X, function(ne) {
      var me = E.map(ne, function(ge) {
        return ge.name;
      }), ve = E.first(ne).PATTERN;
      return { message: "The same RegExp pattern ->" + ve + "<-" + ("has been used in all of the following Token Types: " + me.join(", ") + " <-"), type: T.LexerDefinitionErrorType.DUPLICATE_PATTERNS_FOUND, tokenTypes: ne };
    });
    return J;
  }
  e.findDuplicatePatterns = L;
  function U(D) {
    var j = E.filter(D, function(X) {
      if (!E.has(X, "GROUP")) return false;
      var J = X.GROUP;
      return J !== T.Lexer.SKIPPED && J !== T.Lexer.NA && !E.isString(J);
    }), W = E.map(j, function(X) {
      return { message: "Token Type: ->" + X.name + "<- static 'GROUP' can only be Lexer.SKIPPED/Lexer.NA/A String", type: T.LexerDefinitionErrorType.INVALID_GROUP_TYPE_FOUND, tokenTypes: [X] };
    });
    return W;
  }
  e.findInvalidGroupType = U;
  function F(D, j) {
    var W = E.filter(D, function(J) {
      return J.PUSH_MODE !== void 0 && !E.contains(j, J.PUSH_MODE);
    }), X = E.map(W, function(J) {
      var ne = "Token Type: ->" + J.name + "<- static 'PUSH_MODE' value cannot refer to a Lexer Mode ->" + J.PUSH_MODE + "<-which does not exist";
      return { message: ne, type: T.LexerDefinitionErrorType.PUSH_MODE_DOES_NOT_EXIST, tokenTypes: [J] };
    });
    return X;
  }
  e.findModesThatDoNotExist = F;
  function H(D) {
    var j = [], W = E.reduce(D, function(X, J, ne) {
      var me = J.PATTERN;
      return me === T.Lexer.NA || (E.isString(me) ? X.push({ str: me, idx: ne, tokenType: J }) : E.isRegExp(me) && B(me) && X.push({ str: me.source, idx: ne, tokenType: J })), X;
    }, []);
    return E.forEach(D, function(X, J) {
      E.forEach(W, function(ne) {
        var me = ne.str, ve = ne.idx, ge = ne.tokenType;
        if (J < ve && N(me, X.PATTERN)) {
          var Fe = "Token: ->" + ge.name + `<- can never be matched.
` + ("Because it appears AFTER the Token Type ->" + X.name + "<-") + `in the lexer's definition.
See https://chevrotain.io/docs/guide/resolving_lexer_errors.html#UNREACHABLE`;
          j.push({ message: Fe, type: T.LexerDefinitionErrorType.UNREACHABLE_PATTERN, tokenTypes: [X, ge] });
        }
      });
    }), j;
  }
  e.findUnreachablePatterns = H;
  function N(D, j) {
    if (E.isRegExp(j)) {
      var W = j.exec(D);
      return W !== null && W.index === 0;
    } else {
      if (E.isFunction(j)) return j(D, 0, [], {});
      if (E.has(j, "exec")) return j.exec(D, 0, [], {});
      if (typeof j == "string") return j === D;
      throw Error("non exhaustive match");
    }
  }
  function B(D) {
    var j = [".", "\\", "[", "]", "|", "^", "$", "(", ")", "?", "*", "+", "{"];
    return E.find(j, function(W) {
      return D.source.indexOf(W) !== -1;
    }) === void 0;
  }
  function C(D) {
    var j = D.ignoreCase ? "i" : "";
    return new RegExp("^(?:" + D.source + ")", j);
  }
  e.addStartOfInput = C;
  function k(D) {
    var j = D.ignoreCase ? "iy" : "y";
    return new RegExp("" + D.source, j);
  }
  e.addStickyFlag = k;
  function x(D, j, W) {
    var X = [];
    return E.has(D, e.DEFAULT_MODE) || X.push({ message: "A MultiMode Lexer cannot be initialized without a <" + e.DEFAULT_MODE + `> property in its definition
`, type: T.LexerDefinitionErrorType.MULTI_MODE_LEXER_WITHOUT_DEFAULT_MODE }), E.has(D, e.MODES) || X.push({ message: "A MultiMode Lexer cannot be initialized without a <" + e.MODES + `> property in its definition
`, type: T.LexerDefinitionErrorType.MULTI_MODE_LEXER_WITHOUT_MODES_PROPERTY }), E.has(D, e.MODES) && E.has(D, e.DEFAULT_MODE) && !E.has(D.modes, D.defaultMode) && X.push({ message: "A MultiMode Lexer cannot be initialized with a " + e.DEFAULT_MODE + ": <" + D.defaultMode + `>which does not exist
`, type: T.LexerDefinitionErrorType.MULTI_MODE_LEXER_DEFAULT_MODE_VALUE_DOES_NOT_EXIST }), E.has(D, e.MODES) && E.forEach(D.modes, function(J, ne) {
      E.forEach(J, function(me, ve) {
        E.isUndefined(me) && X.push({ message: "A Lexer cannot be initialized using an undefined Token Type. Mode:" + ("<" + ne + "> at index: <" + ve + `>
`), type: T.LexerDefinitionErrorType.LEXER_DEFINITION_CANNOT_CONTAIN_UNDEFINED });
      });
    }), X;
  }
  e.performRuntimeChecks = x;
  function P(D, j, W) {
    var X = [], J = false, ne = E.compact(E.flatten(E.mapValues(D.modes, function(ge) {
      return ge;
    }))), me = E.reject(ne, function(ge) {
      return ge[v] === T.Lexer.NA;
    }), ve = se(W);
    return j && E.forEach(me, function(ge) {
      var Fe = Z(ge, ve);
      if (Fe !== false) {
        var je = ee(ge, Fe), Ce = { message: je, type: Fe.issue, tokenType: ge };
        X.push(Ce);
      } else E.has(ge, "LINE_BREAKS") ? ge.LINE_BREAKS === true && (J = true) : A.canMatchCharCode(ve, ge.PATTERN) && (J = true);
    }), j && !J && X.push({ message: `Warning: No LINE_BREAKS Found.
	This Lexer has been defined to track line and column information,
	But none of the Token Types can be identified as matching a line terminator.
	See https://chevrotain.io/docs/guide/resolving_lexer_errors.html#LINE_BREAKS
	for details.`, type: T.LexerDefinitionErrorType.NO_LINE_BREAKS_FLAGS }), X;
  }
  e.performWarningRuntimeChecks = P;
  function K(D) {
    var j = {}, W = E.keys(D);
    return E.forEach(W, function(X) {
      var J = D[X];
      if (E.isArray(J)) j[X] = [];
      else throw Error("non exhaustive match");
    }), j;
  }
  e.cloneEmptyGroups = K;
  function q(D) {
    var j = D.PATTERN;
    if (E.isRegExp(j)) return false;
    if (E.isFunction(j) || E.has(j, "exec")) return true;
    if (E.isString(j)) return false;
    throw Error("non exhaustive match");
  }
  e.isCustomPattern = q;
  function G(D) {
    return E.isString(D) && D.length === 1 ? D.charCodeAt(0) : false;
  }
  e.isShortPattern = G, e.LineTerminatorOptimizedTester = { test: function(D) {
    for (var j = D.length, W = this.lastIndex; W < j; W++) {
      var X = D.charCodeAt(W);
      if (X === 10) return this.lastIndex = W + 1, true;
      if (X === 13) return D.charCodeAt(W + 1) === 10 ? this.lastIndex = W + 2 : this.lastIndex = W + 1, true;
    }
    return false;
  }, lastIndex: 0 };
  function Z(D, j) {
    if (E.has(D, "LINE_BREAKS")) return false;
    if (E.isRegExp(D.PATTERN)) {
      try {
        A.canMatchCharCode(j, D.PATTERN);
      } catch (W) {
        return { issue: T.LexerDefinitionErrorType.IDENTIFY_TERMINATOR, errMsg: W.message };
      }
      return false;
    } else {
      if (E.isString(D.PATTERN)) return false;
      if (q(D)) return { issue: T.LexerDefinitionErrorType.CUSTOM_LINE_BREAK };
      throw Error("non exhaustive match");
    }
  }
  function ee(D, j) {
    if (j.issue === T.LexerDefinitionErrorType.IDENTIFY_TERMINATOR) return `Warning: unable to identify line terminator usage in pattern.
` + ("	The problem is in the <" + D.name + `> Token Type
`) + ("	 Root cause: " + j.errMsg + `.
`) + "	For details See: https://chevrotain.io/docs/guide/resolving_lexer_errors.html#IDENTIFY_TERMINATOR";
    if (j.issue === T.LexerDefinitionErrorType.CUSTOM_LINE_BREAK) return `Warning: A Custom Token Pattern should specify the <line_breaks> option.
` + ("	The problem is in the <" + D.name + `> Token Type
`) + "	For details See: https://chevrotain.io/docs/guide/resolving_lexer_errors.html#CUSTOM_LINE_BREAK";
    throw Error("non exhaustive match");
  }
  e.buildLineBreakIssueMessage = ee;
  function se(D) {
    var j = E.map(D, function(W) {
      return E.isString(W) && W.length > 0 ? W.charCodeAt(0) : W;
    });
    return j;
  }
  function ie(D, j, W) {
    D[j] === void 0 ? D[j] = [W] : D[j].push(W);
  }
  e.minOptimizationVal = 256;
  var ce = [];
  function pe(D) {
    return D < e.minOptimizationVal ? D : ce[D];
  }
  e.charCodeToOptimizedIndex = pe;
  function re() {
    if (E.isEmpty(ce)) {
      ce = new Array(65536);
      for (var D = 0; D < 65536; D++) ce[D] = D > 255 ? 255 + ~~(D / 255) : D;
    }
  }
}), Qe = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.isTokenType = e.hasExtendingTokensTypesMapProperty = e.hasExtendingTokensTypesProperty = e.hasCategoriesProperty = e.hasShortKeyProperty = e.singleAssignCategoriesToksMap = e.assignCategoriesMapProp = e.assignCategoriesTokensProp = e.assignTokenDefaultProps = e.expandCategories = e.augmentTokenTypes = e.tokenIdxToClass = e.tokenShortNameIdx = e.tokenStructuredMatcherNoCategories = e.tokenStructuredMatcher = void 0;
  var d = _e();
  function n(f, r) {
    var i = f.tokenTypeIdx;
    return i === r.tokenTypeIdx ? true : r.isParent === true && r.categoryMatchesMap[i] === true;
  }
  e.tokenStructuredMatcher = n;
  function T(f, r) {
    return f.tokenTypeIdx === r.tokenTypeIdx;
  }
  e.tokenStructuredMatcherNoCategories = T, e.tokenShortNameIdx = 1, e.tokenIdxToClass = {};
  function E(f) {
    var r = A(f);
    u(r), o(r), v(r), d.forEach(r, function(i) {
      i.isParent = i.categoryMatches.length > 0;
    });
  }
  e.augmentTokenTypes = E;
  function A(f) {
    for (var r = d.cloneArr(f), i = f, a = true; a; ) {
      i = d.compact(d.flatten(d.map(i, function(c) {
        return c.CATEGORIES;
      })));
      var m = d.difference(i, r);
      r = r.concat(m), d.isEmpty(m) ? a = false : i = m;
    }
    return r;
  }
  e.expandCategories = A;
  function u(f) {
    d.forEach(f, function(r) {
      l(r) || (e.tokenIdxToClass[e.tokenShortNameIdx] = r, r.tokenTypeIdx = e.tokenShortNameIdx++), s(r) && !d.isArray(r.CATEGORIES) && (r.CATEGORIES = [r.CATEGORIES]), s(r) || (r.CATEGORIES = []), R(r) || (r.categoryMatches = []), p(r) || (r.categoryMatchesMap = {});
    });
  }
  e.assignTokenDefaultProps = u;
  function v(f) {
    d.forEach(f, function(r) {
      r.categoryMatches = [], d.forEach(r.categoryMatchesMap, function(i, a) {
        r.categoryMatches.push(e.tokenIdxToClass[a].tokenTypeIdx);
      });
    });
  }
  e.assignCategoriesTokensProp = v;
  function o(f) {
    d.forEach(f, function(r) {
      t([], r);
    });
  }
  e.assignCategoriesMapProp = o;
  function t(f, r) {
    d.forEach(f, function(i) {
      r.categoryMatchesMap[i.tokenTypeIdx] = true;
    }), d.forEach(r.CATEGORIES, function(i) {
      var a = f.concat(r);
      d.contains(a, i) || t(a, i);
    });
  }
  e.singleAssignCategoriesToksMap = t;
  function l(f) {
    return d.has(f, "tokenTypeIdx");
  }
  e.hasShortKeyProperty = l;
  function s(f) {
    return d.has(f, "CATEGORIES");
  }
  e.hasCategoriesProperty = s;
  function R(f) {
    return d.has(f, "categoryMatches");
  }
  e.hasExtendingTokensTypesProperty = R;
  function p(f) {
    return d.has(f, "categoryMatchesMap");
  }
  e.hasExtendingTokensTypesMapProperty = p;
  function y(f) {
    return d.has(f, "tokenTypeIdx");
  }
  e.isTokenType = y;
}), At = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.defaultLexerErrorProvider = void 0, e.defaultLexerErrorProvider = { buildUnableToPopLexerModeMessage: function(d) {
    return "Unable to pop Lexer Mode after encountering Token ->" + d.image + "<- The Mode Stack is empty";
  }, buildUnexpectedCharactersMessage: function(d, n, T, E, A) {
    return "unexpected character: ->" + d.charAt(n) + "<- at offset: " + n + "," + (" skipped " + T + " characters.");
  } };
}), ot = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.Lexer = e.LexerDefinitionErrorType = void 0;
  var d = Rt(), n = _e(), T = Qe(), E = At(), A = dt();
  (function(o) {
    o[o.MISSING_PATTERN = 0] = "MISSING_PATTERN", o[o.INVALID_PATTERN = 1] = "INVALID_PATTERN", o[o.EOI_ANCHOR_FOUND = 2] = "EOI_ANCHOR_FOUND", o[o.UNSUPPORTED_FLAGS_FOUND = 3] = "UNSUPPORTED_FLAGS_FOUND", o[o.DUPLICATE_PATTERNS_FOUND = 4] = "DUPLICATE_PATTERNS_FOUND", o[o.INVALID_GROUP_TYPE_FOUND = 5] = "INVALID_GROUP_TYPE_FOUND", o[o.PUSH_MODE_DOES_NOT_EXIST = 6] = "PUSH_MODE_DOES_NOT_EXIST", o[o.MULTI_MODE_LEXER_WITHOUT_DEFAULT_MODE = 7] = "MULTI_MODE_LEXER_WITHOUT_DEFAULT_MODE", o[o.MULTI_MODE_LEXER_WITHOUT_MODES_PROPERTY = 8] = "MULTI_MODE_LEXER_WITHOUT_MODES_PROPERTY", o[o.MULTI_MODE_LEXER_DEFAULT_MODE_VALUE_DOES_NOT_EXIST = 9] = "MULTI_MODE_LEXER_DEFAULT_MODE_VALUE_DOES_NOT_EXIST", o[o.LEXER_DEFINITION_CANNOT_CONTAIN_UNDEFINED = 10] = "LEXER_DEFINITION_CANNOT_CONTAIN_UNDEFINED", o[o.SOI_ANCHOR_FOUND = 11] = "SOI_ANCHOR_FOUND", o[o.EMPTY_MATCH_PATTERN = 12] = "EMPTY_MATCH_PATTERN", o[o.NO_LINE_BREAKS_FLAGS = 13] = "NO_LINE_BREAKS_FLAGS", o[o.UNREACHABLE_PATTERN = 14] = "UNREACHABLE_PATTERN", o[o.IDENTIFY_TERMINATOR = 15] = "IDENTIFY_TERMINATOR", o[o.CUSTOM_LINE_BREAK = 16] = "CUSTOM_LINE_BREAK";
  })(e.LexerDefinitionErrorType || (e.LexerDefinitionErrorType = {}));
  var u = { deferDefinitionErrorsHandling: false, positionTracking: "full", lineTerminatorsPattern: /\n|\r\n?/g, lineTerminatorCharacters: [`
`, "\r"], ensureOptimizations: false, safeMode: false, errorMessageProvider: E.defaultLexerErrorProvider, traceInitPerf: false, skipValidations: false };
  Object.freeze(u);
  var v = (function() {
    function o(t, l) {
      var s = this;
      if (l === void 0 && (l = u), this.lexerDefinition = t, this.lexerDefinitionErrors = [], this.lexerDefinitionWarning = [], this.patternIdxToConfig = {}, this.charCodeToPatternIdxToConfig = {}, this.modes = [], this.emptyGroups = {}, this.config = void 0, this.trackStartLines = true, this.trackEndLines = true, this.hasCustom = false, this.canModeBeOptimized = {}, typeof l == "boolean") throw Error(`The second argument to the Lexer constructor is now an ILexerConfig Object.
a boolean 2nd argument is no longer supported`);
      this.config = n.merge(u, l);
      var R = this.config.traceInitPerf;
      R === true ? (this.traceInitMaxIdent = 1 / 0, this.traceInitPerf = true) : typeof R == "number" && (this.traceInitMaxIdent = R, this.traceInitPerf = true), this.traceInitIndent = -1, this.TRACE_INIT("Lexer Constructor", function() {
        var p, y = true;
        s.TRACE_INIT("Lexer Config handling", function() {
          if (s.config.lineTerminatorsPattern === u.lineTerminatorsPattern) s.config.lineTerminatorsPattern = d.LineTerminatorOptimizedTester;
          else if (s.config.lineTerminatorCharacters === u.lineTerminatorCharacters) throw Error(`Error: Missing <lineTerminatorCharacters> property on the Lexer config.
	For details See: https://chevrotain.io/docs/guide/resolving_lexer_errors.html#MISSING_LINE_TERM_CHARS`);
          if (l.safeMode && l.ensureOptimizations) throw Error('"safeMode" and "ensureOptimizations" flags are mutually exclusive.');
          s.trackStartLines = /full|onlyStart/i.test(s.config.positionTracking), s.trackEndLines = /full/i.test(s.config.positionTracking), n.isArray(t) ? (p = { modes: {} }, p.modes[d.DEFAULT_MODE] = n.cloneArr(t), p[d.DEFAULT_MODE] = d.DEFAULT_MODE) : (y = false, p = n.cloneObj(t));
        }), s.config.skipValidations === false && (s.TRACE_INIT("performRuntimeChecks", function() {
          s.lexerDefinitionErrors = s.lexerDefinitionErrors.concat(d.performRuntimeChecks(p, s.trackStartLines, s.config.lineTerminatorCharacters));
        }), s.TRACE_INIT("performWarningRuntimeChecks", function() {
          s.lexerDefinitionWarning = s.lexerDefinitionWarning.concat(d.performWarningRuntimeChecks(p, s.trackStartLines, s.config.lineTerminatorCharacters));
        })), p.modes = p.modes ? p.modes : {}, n.forEach(p.modes, function(a, m) {
          p.modes[m] = n.reject(a, function(c) {
            return n.isUndefined(c);
          });
        });
        var f = n.keys(p.modes);
        if (n.forEach(p.modes, function(a, m) {
          s.TRACE_INIT("Mode: <" + m + "> processing", function() {
            if (s.modes.push(m), s.config.skipValidations === false && s.TRACE_INIT("validatePatterns", function() {
              s.lexerDefinitionErrors = s.lexerDefinitionErrors.concat(d.validatePatterns(a, f));
            }), n.isEmpty(s.lexerDefinitionErrors)) {
              T.augmentTokenTypes(a);
              var c;
              s.TRACE_INIT("analyzeTokenTypes", function() {
                c = d.analyzeTokenTypes(a, { lineTerminatorCharacters: s.config.lineTerminatorCharacters, positionTracking: l.positionTracking, ensureOptimizations: l.ensureOptimizations, safeMode: l.safeMode, tracer: s.TRACE_INIT.bind(s) });
              }), s.patternIdxToConfig[m] = c.patternIdxToConfig, s.charCodeToPatternIdxToConfig[m] = c.charCodeToPatternIdxToConfig, s.emptyGroups = n.merge(s.emptyGroups, c.emptyGroups), s.hasCustom = c.hasCustom || s.hasCustom, s.canModeBeOptimized[m] = c.canBeOptimized;
            }
          });
        }), s.defaultMode = p.defaultMode, !n.isEmpty(s.lexerDefinitionErrors) && !s.config.deferDefinitionErrorsHandling) {
          var r = n.map(s.lexerDefinitionErrors, function(a) {
            return a.message;
          }), i = r.join(`-----------------------
`);
          throw new Error(`Errors detected in definition of Lexer:
` + i);
        }
        n.forEach(s.lexerDefinitionWarning, function(a) {
          n.PRINT_WARNING(a.message);
        }), s.TRACE_INIT("Choosing sub-methods implementations", function() {
          if (d.SUPPORT_STICKY ? (s.chopInput = n.IDENTITY, s.match = s.matchWithTest) : (s.updateLastIndex = n.NOOP, s.match = s.matchWithExec), y && (s.handleModes = n.NOOP), s.trackStartLines === false && (s.computeNewColumn = n.IDENTITY), s.trackEndLines === false && (s.updateTokenEndLineColumnLocation = n.NOOP), /full/i.test(s.config.positionTracking)) s.createTokenInstance = s.createFullToken;
          else if (/onlyStart/i.test(s.config.positionTracking)) s.createTokenInstance = s.createStartOnlyToken;
          else if (/onlyOffset/i.test(s.config.positionTracking)) s.createTokenInstance = s.createOffsetOnlyToken;
          else throw Error('Invalid <positionTracking> config option: "' + s.config.positionTracking + '"');
          s.hasCustom ? (s.addToken = s.addTokenUsingPush, s.handlePayload = s.handlePayloadWithCustom) : (s.addToken = s.addTokenUsingMemberAccess, s.handlePayload = s.handlePayloadNoCustom);
        }), s.TRACE_INIT("Failed Optimization Warnings", function() {
          var a = n.reduce(s.canModeBeOptimized, function(m, c, L) {
            return c === false && m.push(L), m;
          }, []);
          if (l.ensureOptimizations && !n.isEmpty(a)) throw Error("Lexer Modes: < " + a.join(", ") + ` > cannot be optimized.
	 Disable the "ensureOptimizations" lexer config flag to silently ignore this and run the lexer in an un-optimized mode.
	 Or inspect the console log for details on how to resolve these issues.`);
        }), s.TRACE_INIT("clearRegExpParserCache", function() {
          A.clearRegExpParserCache();
        }), s.TRACE_INIT("toFastProperties", function() {
          n.toFastProperties(s);
        });
      });
    }
    return o.prototype.tokenize = function(t, l) {
      if (l === void 0 && (l = this.defaultMode), !n.isEmpty(this.lexerDefinitionErrors)) {
        var s = n.map(this.lexerDefinitionErrors, function(y) {
          return y.message;
        }), R = s.join(`-----------------------
`);
        throw new Error(`Unable to Tokenize because Errors detected in definition of Lexer:
` + R);
      }
      var p = this.tokenizeInternal(t, l);
      return p;
    }, o.prototype.tokenizeInternal = function(t, l) {
      var s = this, R, p, y, f, r, i, a, m, c, L, U, F, H, N, B = t, C = B.length, k = 0, x = 0, P = this.hasCustom ? 0 : Math.floor(t.length / 10), K = new Array(P), q = [], G = this.trackStartLines ? 1 : void 0, Z = this.trackStartLines ? 1 : void 0, ee = d.cloneEmptyGroups(this.emptyGroups), se = this.trackStartLines, ie = this.config.lineTerminatorsPattern, ce = 0, pe = [], re = [], D = [], j = [];
      Object.freeze(j);
      var W = void 0;
      function X() {
        return pe;
      }
      function J(S) {
        var b = d.charCodeToOptimizedIndex(S), w = re[b];
        return w === void 0 ? j : w;
      }
      var ne = function(S) {
        if (D.length === 1 && S.tokenType.PUSH_MODE === void 0) {
          var b = s.config.errorMessageProvider.buildUnableToPopLexerModeMessage(S);
          q.push({ offset: S.startOffset, line: S.startLine !== void 0 ? S.startLine : void 0, column: S.startColumn !== void 0 ? S.startColumn : void 0, length: S.image.length, message: b });
        } else {
          D.pop();
          var w = n.last(D);
          pe = s.patternIdxToConfig[w], re = s.charCodeToPatternIdxToConfig[w], ce = pe.length;
          var z = s.canModeBeOptimized[w] && s.config.safeMode === false;
          re && z ? W = J : W = X;
        }
      };
      function me(S) {
        D.push(S), re = this.charCodeToPatternIdxToConfig[S], pe = this.patternIdxToConfig[S], ce = pe.length, ce = pe.length;
        var b = this.canModeBeOptimized[S] && this.config.safeMode === false;
        re && b ? W = J : W = X;
      }
      me.call(this, l);
      for (var ve; k < C; ) {
        r = null;
        var ge = B.charCodeAt(k), Fe = W(ge), je = Fe.length;
        for (R = 0; R < je; R++) {
          ve = Fe[R];
          var Ce = ve.pattern;
          i = null;
          var M = ve.short;
          if (M !== false ? ge === M && (r = Ce) : ve.isCustom === true ? (N = Ce.exec(B, k, K, ee), N !== null ? (r = N[0], N.payload !== void 0 && (i = N.payload)) : r = null) : (this.updateLastIndex(Ce, k), r = this.match(Ce, t, k)), r !== null) {
            if (f = ve.longerAlt, f !== void 0) {
              var Y = pe[f], V = Y.pattern;
              a = null, Y.isCustom === true ? (N = V.exec(B, k, K, ee), N !== null ? (y = N[0], N.payload !== void 0 && (a = N.payload)) : y = null) : (this.updateLastIndex(V, k), y = this.match(V, t, k)), y && y.length > r.length && (r = y, i = a, ve = Y);
            }
            break;
          }
        }
        if (r !== null) {
          if (m = r.length, c = ve.group, c !== void 0 && (L = ve.tokenTypeIdx, U = this.createTokenInstance(r, k, L, ve.tokenType, G, Z, m), this.handlePayload(U, i), c === false ? x = this.addToken(K, x, U) : ee[c].push(U)), t = this.chopInput(t, m), k = k + m, Z = this.computeNewColumn(Z, m), se === true && ve.canLineTerminator === true) {
            var $ = 0, ue = void 0, Re = void 0;
            ie.lastIndex = 0;
            do
              ue = ie.test(r), ue === true && (Re = ie.lastIndex - 1, $++);
            while (ue === true);
            $ !== 0 && (G = G + $, Z = m - Re, this.updateTokenEndLineColumnLocation(U, c, Re, $, G, Z, m));
          }
          this.handleModes(ve, ne, me, U);
        } else {
          for (var O = k, h = G, g = Z, _ = false; !_ && k < C; ) for (B.charCodeAt(k), t = this.chopInput(t, 1), k++, p = 0; p < ce; p++) {
            var I = pe[p], Ce = I.pattern, M = I.short;
            if (M !== false ? B.charCodeAt(k) === M && (_ = true) : I.isCustom === true ? _ = Ce.exec(B, k, K, ee) !== null : (this.updateLastIndex(Ce, k), _ = Ce.exec(t) !== null), _ === true) break;
          }
          F = k - O, H = this.config.errorMessageProvider.buildUnexpectedCharactersMessage(B, O, F, h, g), q.push({ offset: O, line: h, column: g, length: F, message: H });
        }
      }
      return this.hasCustom || (K.length = x), { tokens: K, groups: ee, errors: q };
    }, o.prototype.handleModes = function(t, l, s, R) {
      if (t.pop === true) {
        var p = t.push;
        l(R), p !== void 0 && s.call(this, p);
      } else t.push !== void 0 && s.call(this, t.push);
    }, o.prototype.chopInput = function(t, l) {
      return t.substring(l);
    }, o.prototype.updateLastIndex = function(t, l) {
      t.lastIndex = l;
    }, o.prototype.updateTokenEndLineColumnLocation = function(t, l, s, R, p, y, f) {
      var r, i;
      l !== void 0 && (r = s === f - 1, i = r ? -1 : 0, R === 1 && r === true || (t.endLine = p + i, t.endColumn = y - 1 + -i));
    }, o.prototype.computeNewColumn = function(t, l) {
      return t + l;
    }, o.prototype.createTokenInstance = function() {
      for (var t = [], l = 0; l < arguments.length; l++) t[l] = arguments[l];
      return null;
    }, o.prototype.createOffsetOnlyToken = function(t, l, s, R) {
      return { image: t, startOffset: l, tokenTypeIdx: s, tokenType: R };
    }, o.prototype.createStartOnlyToken = function(t, l, s, R, p, y) {
      return { image: t, startOffset: l, startLine: p, startColumn: y, tokenTypeIdx: s, tokenType: R };
    }, o.prototype.createFullToken = function(t, l, s, R, p, y, f) {
      return { image: t, startOffset: l, endOffset: l + f - 1, startLine: p, endLine: p, startColumn: y, endColumn: y + f - 1, tokenTypeIdx: s, tokenType: R };
    }, o.prototype.addToken = function(t, l, s) {
      return 666;
    }, o.prototype.addTokenUsingPush = function(t, l, s) {
      return t.push(s), l;
    }, o.prototype.addTokenUsingMemberAccess = function(t, l, s) {
      return t[l] = s, l++, l;
    }, o.prototype.handlePayload = function(t, l) {
    }, o.prototype.handlePayloadNoCustom = function(t, l) {
    }, o.prototype.handlePayloadWithCustom = function(t, l) {
      l !== null && (t.payload = l);
    }, o.prototype.match = function(t, l, s) {
      return null;
    }, o.prototype.matchWithTest = function(t, l, s) {
      var R = t.test(l);
      return R === true ? l.substring(s, t.lastIndex) : null;
    }, o.prototype.matchWithExec = function(t, l) {
      var s = t.exec(l);
      return s !== null ? s[0] : s;
    }, o.prototype.TRACE_INIT = function(t, l) {
      if (this.traceInitPerf === true) {
        this.traceInitIndent++;
        var s = new Array(this.traceInitIndent + 1).join("	");
        this.traceInitIndent < this.traceInitMaxIdent && console.log(`\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680} ~ \x1B[32mVRMLLoader-CvXce0li.js:\x1B[34m1737\x1B[0m
`, 's + "--> <" + t + ">" =', s + "--> <" + t + ">");
        var R = n.timer(l), p = R.time, y = R.value, f = p > 10 ? console.warn : console.log;
        return this.traceInitIndent < this.traceInitMaxIdent && f(s + "<-- <" + t + "> time: " + p + "ms"), this.traceInitIndent--, y;
      } else return l();
    }, o.SKIPPED = "This marks a skipped Token pattern, this means each token identified by it willbe consumed and then thrown into oblivion, this can be used to for example to completely ignore whitespace.", o.NA = /NOT_APPLICABLE/, o;
  })();
  e.Lexer = v;
}), He = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.tokenMatcher = e.createTokenInstance = e.EOF = e.createToken = e.hasTokenLabel = e.tokenName = e.tokenLabel = void 0;
  var d = _e(), n = ot(), T = Qe();
  function E(c) {
    return u(c) ? c.LABEL : c.name;
  }
  e.tokenLabel = E;
  function A(c) {
    return c.name;
  }
  e.tokenName = A;
  function u(c) {
    return d.isString(c.LABEL) && c.LABEL !== "";
  }
  e.hasTokenLabel = u;
  var v = "parent", o = "categories", t = "label", l = "group", s = "push_mode", R = "pop_mode", p = "longer_alt", y = "line_breaks", f = "start_chars_hint";
  function r(c) {
    return i(c);
  }
  e.createToken = r;
  function i(c) {
    var L = c.pattern, U = {};
    if (U.name = c.name, d.isUndefined(L) || (U.PATTERN = L), d.has(c, v)) throw `The parent property is no longer supported.
See: https://github.com/chevrotain/chevrotain/issues/564#issuecomment-349062346 for details.`;
    return d.has(c, o) && (U.CATEGORIES = c[o]), T.augmentTokenTypes([U]), d.has(c, t) && (U.LABEL = c[t]), d.has(c, l) && (U.GROUP = c[l]), d.has(c, R) && (U.POP_MODE = c[R]), d.has(c, s) && (U.PUSH_MODE = c[s]), d.has(c, p) && (U.LONGER_ALT = c[p]), d.has(c, y) && (U.LINE_BREAKS = c[y]), d.has(c, f) && (U.START_CHARS_HINT = c[f]), U;
  }
  e.EOF = r({ name: "EOF", pattern: n.Lexer.NA }), T.augmentTokenTypes([e.EOF]);
  function a(c, L, U, F, H, N, B, C) {
    return { image: L, startOffset: U, endOffset: F, startLine: H, endLine: N, startColumn: B, endColumn: C, tokenTypeIdx: c.tokenTypeIdx, tokenType: c };
  }
  e.createTokenInstance = a;
  function m(c, L) {
    return T.tokenStructuredMatcher(c, L);
  }
  e.tokenMatcher = m;
}), Be = ye((e) => {
  var d = e && e.__extends || /* @__PURE__ */ (function() {
    var i = function(a, m) {
      return i = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(c, L) {
        c.__proto__ = L;
      } || function(c, L) {
        for (var U in L) Object.prototype.hasOwnProperty.call(L, U) && (c[U] = L[U]);
      }, i(a, m);
    };
    return function(a, m) {
      if (typeof m != "function" && m !== null) throw new TypeError("Class extends value " + String(m) + " is not a constructor or null");
      i(a, m);
      function c() {
        this.constructor = a;
      }
      a.prototype = m === null ? Object.create(m) : (c.prototype = m.prototype, new c());
    };
  })();
  Object.defineProperty(e, "__esModule", { value: true }), e.serializeProduction = e.serializeGrammar = e.Terminal = e.Alternation = e.RepetitionWithSeparator = e.Repetition = e.RepetitionMandatoryWithSeparator = e.RepetitionMandatory = e.Option = e.Alternative = e.Rule = e.NonTerminal = e.AbstractProduction = void 0;
  var n = _e(), T = He(), E = (function() {
    function i(a) {
      this._definition = a;
    }
    return Object.defineProperty(i.prototype, "definition", { get: function() {
      return this._definition;
    }, set: function(a) {
      this._definition = a;
    }, enumerable: false, configurable: true }), i.prototype.accept = function(a) {
      a.visit(this), n.forEach(this.definition, function(m) {
        m.accept(a);
      });
    }, i;
  })();
  e.AbstractProduction = E;
  var A = (function(i) {
    d(a, i);
    function a(m) {
      var c = i.call(this, []) || this;
      return c.idx = 1, n.assign(c, n.pick(m, function(L) {
        return L !== void 0;
      })), c;
    }
    return Object.defineProperty(a.prototype, "definition", { get: function() {
      return this.referencedRule !== void 0 ? this.referencedRule.definition : [];
    }, set: function(m) {
    }, enumerable: false, configurable: true }), a.prototype.accept = function(m) {
      m.visit(this);
    }, a;
  })(E);
  e.NonTerminal = A;
  var u = (function(i) {
    d(a, i);
    function a(m) {
      var c = i.call(this, m.definition) || this;
      return c.orgText = "", n.assign(c, n.pick(m, function(L) {
        return L !== void 0;
      })), c;
    }
    return a;
  })(E);
  e.Rule = u;
  var v = (function(i) {
    d(a, i);
    function a(m) {
      var c = i.call(this, m.definition) || this;
      return c.ignoreAmbiguities = false, n.assign(c, n.pick(m, function(L) {
        return L !== void 0;
      })), c;
    }
    return a;
  })(E);
  e.Alternative = v;
  var o = (function(i) {
    d(a, i);
    function a(m) {
      var c = i.call(this, m.definition) || this;
      return c.idx = 1, n.assign(c, n.pick(m, function(L) {
        return L !== void 0;
      })), c;
    }
    return a;
  })(E);
  e.Option = o;
  var t = (function(i) {
    d(a, i);
    function a(m) {
      var c = i.call(this, m.definition) || this;
      return c.idx = 1, n.assign(c, n.pick(m, function(L) {
        return L !== void 0;
      })), c;
    }
    return a;
  })(E);
  e.RepetitionMandatory = t;
  var l = (function(i) {
    d(a, i);
    function a(m) {
      var c = i.call(this, m.definition) || this;
      return c.idx = 1, n.assign(c, n.pick(m, function(L) {
        return L !== void 0;
      })), c;
    }
    return a;
  })(E);
  e.RepetitionMandatoryWithSeparator = l;
  var s = (function(i) {
    d(a, i);
    function a(m) {
      var c = i.call(this, m.definition) || this;
      return c.idx = 1, n.assign(c, n.pick(m, function(L) {
        return L !== void 0;
      })), c;
    }
    return a;
  })(E);
  e.Repetition = s;
  var R = (function(i) {
    d(a, i);
    function a(m) {
      var c = i.call(this, m.definition) || this;
      return c.idx = 1, n.assign(c, n.pick(m, function(L) {
        return L !== void 0;
      })), c;
    }
    return a;
  })(E);
  e.RepetitionWithSeparator = R;
  var p = (function(i) {
    d(a, i);
    function a(m) {
      var c = i.call(this, m.definition) || this;
      return c.idx = 1, c.ignoreAmbiguities = false, c.hasPredicates = false, n.assign(c, n.pick(m, function(L) {
        return L !== void 0;
      })), c;
    }
    return Object.defineProperty(a.prototype, "definition", { get: function() {
      return this._definition;
    }, set: function(m) {
      this._definition = m;
    }, enumerable: false, configurable: true }), a;
  })(E);
  e.Alternation = p;
  var y = (function() {
    function i(a) {
      this.idx = 1, n.assign(this, n.pick(a, function(m) {
        return m !== void 0;
      }));
    }
    return i.prototype.accept = function(a) {
      a.visit(this);
    }, i;
  })();
  e.Terminal = y;
  function f(i) {
    return n.map(i, r);
  }
  e.serializeGrammar = f;
  function r(i) {
    function a(L) {
      return n.map(L, r);
    }
    if (i instanceof A) return { type: "NonTerminal", name: i.nonTerminalName, idx: i.idx };
    if (i instanceof v) return { type: "Alternative", definition: a(i.definition) };
    if (i instanceof o) return { type: "Option", idx: i.idx, definition: a(i.definition) };
    if (i instanceof t) return { type: "RepetitionMandatory", idx: i.idx, definition: a(i.definition) };
    if (i instanceof l) return { type: "RepetitionMandatoryWithSeparator", idx: i.idx, separator: r(new y({ terminalType: i.separator })), definition: a(i.definition) };
    if (i instanceof R) return { type: "RepetitionWithSeparator", idx: i.idx, separator: r(new y({ terminalType: i.separator })), definition: a(i.definition) };
    if (i instanceof s) return { type: "Repetition", idx: i.idx, definition: a(i.definition) };
    if (i instanceof p) return { type: "Alternation", idx: i.idx, definition: a(i.definition) };
    if (i instanceof y) {
      var m = { type: "Terminal", name: i.terminalType.name, label: T.tokenLabel(i.terminalType), idx: i.idx }, c = i.terminalType.PATTERN;
      return i.terminalType.PATTERN && (m.pattern = n.isRegExp(c) ? c.source : c), m;
    } else {
      if (i instanceof u) return { type: "Rule", name: i.name, orgText: i.orgText, definition: a(i.definition) };
      throw Error("non exhaustive match");
    }
  }
  e.serializeProduction = r;
}), mt = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.RestWalker = void 0;
  var d = _e(), n = Be(), T = (function() {
    function A() {
    }
    return A.prototype.walk = function(u, v) {
      var o = this;
      v === void 0 && (v = []), d.forEach(u.definition, function(t, l) {
        var s = d.drop(u.definition, l + 1);
        if (t instanceof n.NonTerminal) o.walkProdRef(t, s, v);
        else if (t instanceof n.Terminal) o.walkTerminal(t, s, v);
        else if (t instanceof n.Alternative) o.walkFlat(t, s, v);
        else if (t instanceof n.Option) o.walkOption(t, s, v);
        else if (t instanceof n.RepetitionMandatory) o.walkAtLeastOne(t, s, v);
        else if (t instanceof n.RepetitionMandatoryWithSeparator) o.walkAtLeastOneSep(t, s, v);
        else if (t instanceof n.RepetitionWithSeparator) o.walkManySep(t, s, v);
        else if (t instanceof n.Repetition) o.walkMany(t, s, v);
        else if (t instanceof n.Alternation) o.walkOr(t, s, v);
        else throw Error("non exhaustive match");
      });
    }, A.prototype.walkTerminal = function(u, v, o) {
    }, A.prototype.walkProdRef = function(u, v, o) {
    }, A.prototype.walkFlat = function(u, v, o) {
      var t = v.concat(o);
      this.walk(u, t);
    }, A.prototype.walkOption = function(u, v, o) {
      var t = v.concat(o);
      this.walk(u, t);
    }, A.prototype.walkAtLeastOne = function(u, v, o) {
      var t = [new n.Option({ definition: u.definition })].concat(v, o);
      this.walk(u, t);
    }, A.prototype.walkAtLeastOneSep = function(u, v, o) {
      var t = E(u, v, o);
      this.walk(u, t);
    }, A.prototype.walkMany = function(u, v, o) {
      var t = [new n.Option({ definition: u.definition })].concat(v, o);
      this.walk(u, t);
    }, A.prototype.walkManySep = function(u, v, o) {
      var t = E(u, v, o);
      this.walk(u, t);
    }, A.prototype.walkOr = function(u, v, o) {
      var t = this, l = v.concat(o);
      d.forEach(u.definition, function(s) {
        var R = new n.Alternative({ definition: [s] });
        t.walk(R, l);
      });
    }, A;
  })();
  e.RestWalker = T;
  function E(A, u, v) {
    var o = [new n.Option({ definition: [new n.Terminal({ terminalType: A.separator })].concat(A.definition) })], t = o.concat(u, v);
    return t;
  }
}), Ze = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.GAstVisitor = void 0;
  var d = Be(), n = (function() {
    function T() {
    }
    return T.prototype.visit = function(E) {
      var A = E;
      switch (A.constructor) {
        case d.NonTerminal:
          return this.visitNonTerminal(A);
        case d.Alternative:
          return this.visitAlternative(A);
        case d.Option:
          return this.visitOption(A);
        case d.RepetitionMandatory:
          return this.visitRepetitionMandatory(A);
        case d.RepetitionMandatoryWithSeparator:
          return this.visitRepetitionMandatoryWithSeparator(A);
        case d.RepetitionWithSeparator:
          return this.visitRepetitionWithSeparator(A);
        case d.Repetition:
          return this.visitRepetition(A);
        case d.Alternation:
          return this.visitAlternation(A);
        case d.Terminal:
          return this.visitTerminal(A);
        case d.Rule:
          return this.visitRule(A);
        default:
          throw Error("non exhaustive match");
      }
    }, T.prototype.visitNonTerminal = function(E) {
    }, T.prototype.visitAlternative = function(E) {
    }, T.prototype.visitOption = function(E) {
    }, T.prototype.visitRepetition = function(E) {
    }, T.prototype.visitRepetitionMandatory = function(E) {
    }, T.prototype.visitRepetitionMandatoryWithSeparator = function(E) {
    }, T.prototype.visitRepetitionWithSeparator = function(E) {
    }, T.prototype.visitAlternation = function(E) {
    }, T.prototype.visitTerminal = function(E) {
    }, T.prototype.visitRule = function(E) {
    }, T;
  })();
  e.GAstVisitor = n;
}), it = ye((e) => {
  var d = e && e.__extends || /* @__PURE__ */ (function() {
    var R = function(p, y) {
      return R = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(f, r) {
        f.__proto__ = r;
      } || function(f, r) {
        for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (f[i] = r[i]);
      }, R(p, y);
    };
    return function(p, y) {
      if (typeof y != "function" && y !== null) throw new TypeError("Class extends value " + String(y) + " is not a constructor or null");
      R(p, y);
      function f() {
        this.constructor = p;
      }
      p.prototype = y === null ? Object.create(y) : (f.prototype = y.prototype, new f());
    };
  })();
  Object.defineProperty(e, "__esModule", { value: true }), e.collectMethods = e.DslMethodsCollectorVisitor = e.getProductionDslName = e.isBranchingProd = e.isOptionalProd = e.isSequenceProd = void 0;
  var n = _e(), T = Be(), E = Ze();
  function A(R) {
    return R instanceof T.Alternative || R instanceof T.Option || R instanceof T.Repetition || R instanceof T.RepetitionMandatory || R instanceof T.RepetitionMandatoryWithSeparator || R instanceof T.RepetitionWithSeparator || R instanceof T.Terminal || R instanceof T.Rule;
  }
  e.isSequenceProd = A;
  function u(R, p) {
    p === void 0 && (p = []);
    var y = R instanceof T.Option || R instanceof T.Repetition || R instanceof T.RepetitionWithSeparator;
    return y ? true : R instanceof T.Alternation ? n.some(R.definition, function(f) {
      return u(f, p);
    }) : R instanceof T.NonTerminal && n.contains(p, R) ? false : R instanceof T.AbstractProduction ? (R instanceof T.NonTerminal && p.push(R), n.every(R.definition, function(f) {
      return u(f, p);
    })) : false;
  }
  e.isOptionalProd = u;
  function v(R) {
    return R instanceof T.Alternation;
  }
  e.isBranchingProd = v;
  function o(R) {
    if (R instanceof T.NonTerminal) return "SUBRULE";
    if (R instanceof T.Option) return "OPTION";
    if (R instanceof T.Alternation) return "OR";
    if (R instanceof T.RepetitionMandatory) return "AT_LEAST_ONE";
    if (R instanceof T.RepetitionMandatoryWithSeparator) return "AT_LEAST_ONE_SEP";
    if (R instanceof T.RepetitionWithSeparator) return "MANY_SEP";
    if (R instanceof T.Repetition) return "MANY";
    if (R instanceof T.Terminal) return "CONSUME";
    throw Error("non exhaustive match");
  }
  e.getProductionDslName = o;
  var t = (function(R) {
    d(p, R);
    function p() {
      var y = R !== null && R.apply(this, arguments) || this;
      return y.separator = "-", y.dslMethods = { option: [], alternation: [], repetition: [], repetitionWithSeparator: [], repetitionMandatory: [], repetitionMandatoryWithSeparator: [] }, y;
    }
    return p.prototype.reset = function() {
      this.dslMethods = { option: [], alternation: [], repetition: [], repetitionWithSeparator: [], repetitionMandatory: [], repetitionMandatoryWithSeparator: [] };
    }, p.prototype.visitTerminal = function(y) {
      var f = y.terminalType.name + this.separator + "Terminal";
      n.has(this.dslMethods, f) || (this.dslMethods[f] = []), this.dslMethods[f].push(y);
    }, p.prototype.visitNonTerminal = function(y) {
      var f = y.nonTerminalName + this.separator + "Terminal";
      n.has(this.dslMethods, f) || (this.dslMethods[f] = []), this.dslMethods[f].push(y);
    }, p.prototype.visitOption = function(y) {
      this.dslMethods.option.push(y);
    }, p.prototype.visitRepetitionWithSeparator = function(y) {
      this.dslMethods.repetitionWithSeparator.push(y);
    }, p.prototype.visitRepetitionMandatory = function(y) {
      this.dslMethods.repetitionMandatory.push(y);
    }, p.prototype.visitRepetitionMandatoryWithSeparator = function(y) {
      this.dslMethods.repetitionMandatoryWithSeparator.push(y);
    }, p.prototype.visitRepetition = function(y) {
      this.dslMethods.repetition.push(y);
    }, p.prototype.visitAlternation = function(y) {
      this.dslMethods.alternation.push(y);
    }, p;
  })(E.GAstVisitor);
  e.DslMethodsCollectorVisitor = t;
  var l = new t();
  function s(R) {
    l.reset(), R.accept(l);
    var p = l.dslMethods;
    return l.reset(), p;
  }
  e.collectMethods = s;
}), Ot = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.firstForTerminal = e.firstForBranching = e.firstForSequence = e.first = void 0;
  var d = _e(), n = Be(), T = it();
  function E(o) {
    if (o instanceof n.NonTerminal) return E(o.referencedRule);
    if (o instanceof n.Terminal) return v(o);
    if (T.isSequenceProd(o)) return A(o);
    if (T.isBranchingProd(o)) return u(o);
    throw Error("non exhaustive match");
  }
  e.first = E;
  function A(o) {
    for (var t = [], l = o.definition, s = 0, R = l.length > s, p, y = true; R && y; ) p = l[s], y = T.isOptionalProd(p), t = t.concat(E(p)), s = s + 1, R = l.length > s;
    return d.uniq(t);
  }
  e.firstForSequence = A;
  function u(o) {
    var t = d.map(o.definition, function(l) {
      return E(l);
    });
    return d.uniq(d.flatten(t));
  }
  e.firstForBranching = u;
  function v(o) {
    return [o.terminalType];
  }
  e.firstForTerminal = v;
}), It = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.IN = void 0, e.IN = "_~IN~_";
}), Jt = ye((e) => {
  var d = e && e.__extends || /* @__PURE__ */ (function() {
    var s = function(R, p) {
      return s = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(y, f) {
        y.__proto__ = f;
      } || function(y, f) {
        for (var r in f) Object.prototype.hasOwnProperty.call(f, r) && (y[r] = f[r]);
      }, s(R, p);
    };
    return function(R, p) {
      if (typeof p != "function" && p !== null) throw new TypeError("Class extends value " + String(p) + " is not a constructor or null");
      s(R, p);
      function y() {
        this.constructor = R;
      }
      R.prototype = p === null ? Object.create(p) : (y.prototype = p.prototype, new y());
    };
  })();
  Object.defineProperty(e, "__esModule", { value: true }), e.buildInProdFollowPrefix = e.buildBetweenProdsFollowPrefix = e.computeAllProdsFollows = e.ResyncFollowsWalker = void 0;
  var n = mt(), T = Ot(), E = _e(), A = It(), u = Be(), v = (function(s) {
    d(R, s);
    function R(p) {
      var y = s.call(this) || this;
      return y.topProd = p, y.follows = {}, y;
    }
    return R.prototype.startWalking = function() {
      return this.walk(this.topProd), this.follows;
    }, R.prototype.walkTerminal = function(p, y, f) {
    }, R.prototype.walkProdRef = function(p, y, f) {
      var r = t(p.referencedRule, p.idx) + this.topProd.name, i = y.concat(f), a = new u.Alternative({ definition: i }), m = T.first(a);
      this.follows[r] = m;
    }, R;
  })(n.RestWalker);
  e.ResyncFollowsWalker = v;
  function o(s) {
    var R = {};
    return E.forEach(s, function(p) {
      var y = new v(p).startWalking();
      E.assign(R, y);
    }), R;
  }
  e.computeAllProdsFollows = o;
  function t(s, R) {
    return s.name + R + A.IN;
  }
  e.buildBetweenProdsFollowPrefix = t;
  function l(s) {
    var R = s.terminalType.name;
    return R + s.idx + A.IN;
  }
  e.buildInProdFollowPrefix = l;
}), at = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.defaultGrammarValidatorErrorProvider = e.defaultGrammarResolverErrorProvider = e.defaultParserErrorProvider = void 0;
  var d = He(), n = _e(), T = _e(), E = Be(), A = it();
  e.defaultParserErrorProvider = { buildMismatchTokenMessage: function(u) {
    var v = u.expected, o = u.actual;
    u.previous, u.ruleName;
    var t = d.hasTokenLabel(v), l = t ? "--> " + d.tokenLabel(v) + " <--" : "token of type --> " + v.name + " <--", s = "Expecting " + l + " but found --> '" + o.image + "' <--";
    return s;
  }, buildNotAllInputParsedMessage: function(u) {
    var v = u.firstRedundant;
    return u.ruleName, "Redundant input, expecting EOF but found: " + v.image;
  }, buildNoViableAltMessage: function(u) {
    var v = u.expectedPathsPerAlt, o = u.actual;
    u.previous;
    var t = u.customUserDescription;
    u.ruleName;
    var l = "Expecting: ", s = T.first(o).image, R = `
but found: '` + s + "'";
    if (t) return l + t + R;
    var p = T.reduce(v, function(i, a) {
      return i.concat(a);
    }, []), y = T.map(p, function(i) {
      return "[" + T.map(i, function(a) {
        return d.tokenLabel(a);
      }).join(", ") + "]";
    }), f = T.map(y, function(i, a) {
      return "  " + (a + 1) + ". " + i;
    }), r = `one of these possible Token sequences:
` + f.join(`
`);
    return l + r + R;
  }, buildEarlyExitMessage: function(u) {
    var v = u.expectedIterationPaths, o = u.actual, t = u.customUserDescription;
    u.ruleName;
    var l = "Expecting: ", s = T.first(o).image, R = `
but found: '` + s + "'";
    if (t) return l + t + R;
    var p = T.map(v, function(f) {
      return "[" + T.map(f, function(r) {
        return d.tokenLabel(r);
      }).join(",") + "]";
    }), y = `expecting at least one iteration which starts with one of these possible Token sequences::
  ` + ("<" + p.join(" ,") + ">");
    return l + y + R;
  } }, Object.freeze(e.defaultParserErrorProvider), e.defaultGrammarResolverErrorProvider = { buildRuleNotFoundError: function(u, v) {
    var o = "Invalid grammar, reference to a rule which is not defined: ->" + v.nonTerminalName + `<-
inside top level rule: ->` + u.name + "<-";
    return o;
  } }, e.defaultGrammarValidatorErrorProvider = { buildDuplicateFoundError: function(u, v) {
    function o(r) {
      return r instanceof E.Terminal ? r.terminalType.name : r instanceof E.NonTerminal ? r.nonTerminalName : "";
    }
    var t = u.name, l = T.first(v), s = l.idx, R = A.getProductionDslName(l), p = o(l), y = s > 0, f = "->" + R + (y ? s : "") + "<- " + (p ? "with argument: ->" + p + "<-" : "") + `
                  appears more than once (` + v.length + " times) in the top level rule: ->" + t + `<-.
                  For further details see: https://chevrotain.io/docs/FAQ.html#NUMERICAL_SUFFIXES
                  `;
    return f = f.replace(/[ \t]+/g, " "), f = f.replace(/\s\s+/g, `
`), f;
  }, buildNamespaceConflictError: function(u) {
    var v = `Namespace conflict found in grammar.
` + ("The grammar has both a Terminal(Token) and a Non-Terminal(Rule) named: <" + u.name + `>.
`) + `To resolve this make sure each Terminal and Non-Terminal names are unique
This is easy to accomplish by using the convention that Terminal names start with an uppercase letter
and Non-Terminal names start with a lower case letter.`;
    return v;
  }, buildAlternationPrefixAmbiguityError: function(u) {
    var v = T.map(u.prefixPath, function(l) {
      return d.tokenLabel(l);
    }).join(", "), o = u.alternation.idx === 0 ? "" : u.alternation.idx, t = "Ambiguous alternatives: <" + u.ambiguityIndices.join(" ,") + `> due to common lookahead prefix
` + ("in <OR" + o + "> inside <" + u.topLevelRule.name + `> Rule,
`) + ("<" + v + `> may appears as a prefix path in all these alternatives.
`) + `See: https://chevrotain.io/docs/guide/resolving_grammar_errors.html#COMMON_PREFIX
For Further details.`;
    return t;
  }, buildAlternationAmbiguityError: function(u) {
    var v = T.map(u.prefixPath, function(l) {
      return d.tokenLabel(l);
    }).join(", "), o = u.alternation.idx === 0 ? "" : u.alternation.idx, t = "Ambiguous Alternatives Detected: <" + u.ambiguityIndices.join(" ,") + "> in <OR" + o + ">" + (" inside <" + u.topLevelRule.name + `> Rule,
`) + ("<" + v + `> may appears as a prefix path in all these alternatives.
`);
    return t = t + `See: https://chevrotain.io/docs/guide/resolving_grammar_errors.html#AMBIGUOUS_ALTERNATIVES
For Further details.`, t;
  }, buildEmptyRepetitionError: function(u) {
    var v = A.getProductionDslName(u.repetition);
    u.repetition.idx !== 0 && (v += u.repetition.idx);
    var o = "The repetition <" + v + "> within Rule <" + u.topLevelRule.name + `> can never consume any tokens.
This could lead to an infinite loop.`;
    return o;
  }, buildTokenNameError: function(u) {
    return "deprecated";
  }, buildEmptyAlternationError: function(u) {
    var v = "Ambiguous empty alternative: <" + (u.emptyChoiceIdx + 1) + ">" + (" in <OR" + u.alternation.idx + "> inside <" + u.topLevelRule.name + `> Rule.
`) + "Only the last alternative may be an empty alternative.";
    return v;
  }, buildTooManyAlternativesError: function(u) {
    var v = `An Alternation cannot have more than 256 alternatives:
` + ("<OR" + u.alternation.idx + "> inside <" + u.topLevelRule.name + `> Rule.
 has ` + (u.alternation.definition.length + 1) + " alternatives.");
    return v;
  }, buildLeftRecursionError: function(u) {
    var v = u.topLevelRule.name, o = n.map(u.leftRecursionPath, function(s) {
      return s.name;
    }), t = v + " --> " + o.concat([v]).join(" --> "), l = `Left Recursion found in grammar.
` + ("rule: <" + v + `> can be invoked from itself (directly or indirectly)
`) + (`without consuming any Tokens. The grammar path that causes this is:
 ` + t + `
`) + ` To fix this refactor your grammar to remove the left recursion.
see: https://en.wikipedia.org/wiki/LL_parser#Left_Factoring.`;
    return l;
  }, buildInvalidRuleNameError: function(u) {
    return "deprecated";
  }, buildDuplicateRuleNameError: function(u) {
    var v;
    u.topLevelRule instanceof E.Rule ? v = u.topLevelRule.name : v = u.topLevelRule;
    var o = "Duplicate definition, rule: ->" + v + "<- is already defined in the grammar: ->" + u.grammarName + "<-";
    return o;
  } };
}), $t = ye((e) => {
  var d = e && e.__extends || /* @__PURE__ */ (function() {
    var v = function(o, t) {
      return v = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(l, s) {
        l.__proto__ = s;
      } || function(l, s) {
        for (var R in s) Object.prototype.hasOwnProperty.call(s, R) && (l[R] = s[R]);
      }, v(o, t);
    };
    return function(o, t) {
      if (typeof t != "function" && t !== null) throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
      v(o, t);
      function l() {
        this.constructor = o;
      }
      o.prototype = t === null ? Object.create(t) : (l.prototype = t.prototype, new l());
    };
  })();
  Object.defineProperty(e, "__esModule", { value: true }), e.GastRefResolverVisitor = e.resolveGrammar = void 0;
  var n = Ve(), T = _e(), E = Ze();
  function A(v, o) {
    var t = new u(v, o);
    return t.resolveRefs(), t.errors;
  }
  e.resolveGrammar = A;
  var u = (function(v) {
    d(o, v);
    function o(t, l) {
      var s = v.call(this) || this;
      return s.nameToTopRule = t, s.errMsgProvider = l, s.errors = [], s;
    }
    return o.prototype.resolveRefs = function() {
      var t = this;
      T.forEach(T.values(this.nameToTopRule), function(l) {
        t.currTopLevel = l, l.accept(t);
      });
    }, o.prototype.visitNonTerminal = function(t) {
      var l = this.nameToTopRule[t.nonTerminalName];
      if (l) t.referencedRule = l;
      else {
        var s = this.errMsgProvider.buildRuleNotFoundError(this.currTopLevel, t);
        this.errors.push({ message: s, type: n.ParserDefinitionErrorType.UNRESOLVED_SUBRULE_REF, ruleName: this.currTopLevel.name, unresolvedRefName: t.nonTerminalName });
      }
    }, o;
  })(E.GAstVisitor);
  e.GastRefResolverVisitor = u;
}), st = ye((e) => {
  var d = e && e.__extends || /* @__PURE__ */ (function() {
    var r = function(i, a) {
      return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(m, c) {
        m.__proto__ = c;
      } || function(m, c) {
        for (var L in c) Object.prototype.hasOwnProperty.call(c, L) && (m[L] = c[L]);
      }, r(i, a);
    };
    return function(i, a) {
      if (typeof a != "function" && a !== null) throw new TypeError("Class extends value " + String(a) + " is not a constructor or null");
      r(i, a);
      function m() {
        this.constructor = i;
      }
      i.prototype = a === null ? Object.create(a) : (m.prototype = a.prototype, new m());
    };
  })();
  Object.defineProperty(e, "__esModule", { value: true }), e.nextPossibleTokensAfter = e.possiblePathsFrom = e.NextTerminalAfterAtLeastOneSepWalker = e.NextTerminalAfterAtLeastOneWalker = e.NextTerminalAfterManySepWalker = e.NextTerminalAfterManyWalker = e.AbstractNextTerminalAfterProductionWalker = e.NextAfterTokenWalker = e.AbstractNextPossibleTokensWalker = void 0;
  var n = mt(), T = _e(), E = Ot(), A = Be(), u = (function(r) {
    d(i, r);
    function i(a, m) {
      var c = r.call(this) || this;
      return c.topProd = a, c.path = m, c.possibleTokTypes = [], c.nextProductionName = "", c.nextProductionOccurrence = 0, c.found = false, c.isAtEndOfPath = false, c;
    }
    return i.prototype.startWalking = function() {
      if (this.found = false, this.path.ruleStack[0] !== this.topProd.name) throw Error("The path does not start with the walker's top Rule!");
      return this.ruleStack = T.cloneArr(this.path.ruleStack).reverse(), this.occurrenceStack = T.cloneArr(this.path.occurrenceStack).reverse(), this.ruleStack.pop(), this.occurrenceStack.pop(), this.updateExpectedNext(), this.walk(this.topProd), this.possibleTokTypes;
    }, i.prototype.walk = function(a, m) {
      m === void 0 && (m = []), this.found || r.prototype.walk.call(this, a, m);
    }, i.prototype.walkProdRef = function(a, m, c) {
      if (a.referencedRule.name === this.nextProductionName && a.idx === this.nextProductionOccurrence) {
        var L = m.concat(c);
        this.updateExpectedNext(), this.walk(a.referencedRule, L);
      }
    }, i.prototype.updateExpectedNext = function() {
      T.isEmpty(this.ruleStack) ? (this.nextProductionName = "", this.nextProductionOccurrence = 0, this.isAtEndOfPath = true) : (this.nextProductionName = this.ruleStack.pop(), this.nextProductionOccurrence = this.occurrenceStack.pop());
    }, i;
  })(n.RestWalker);
  e.AbstractNextPossibleTokensWalker = u;
  var v = (function(r) {
    d(i, r);
    function i(a, m) {
      var c = r.call(this, a, m) || this;
      return c.path = m, c.nextTerminalName = "", c.nextTerminalOccurrence = 0, c.nextTerminalName = c.path.lastTok.name, c.nextTerminalOccurrence = c.path.lastTokOccurrence, c;
    }
    return i.prototype.walkTerminal = function(a, m, c) {
      if (this.isAtEndOfPath && a.terminalType.name === this.nextTerminalName && a.idx === this.nextTerminalOccurrence && !this.found) {
        var L = m.concat(c), U = new A.Alternative({ definition: L });
        this.possibleTokTypes = E.first(U), this.found = true;
      }
    }, i;
  })(u);
  e.NextAfterTokenWalker = v;
  var o = (function(r) {
    d(i, r);
    function i(a, m) {
      var c = r.call(this) || this;
      return c.topRule = a, c.occurrence = m, c.result = { token: void 0, occurrence: void 0, isEndOfRule: void 0 }, c;
    }
    return i.prototype.startWalking = function() {
      return this.walk(this.topRule), this.result;
    }, i;
  })(n.RestWalker);
  e.AbstractNextTerminalAfterProductionWalker = o;
  var t = (function(r) {
    d(i, r);
    function i() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return i.prototype.walkMany = function(a, m, c) {
      if (a.idx === this.occurrence) {
        var L = T.first(m.concat(c));
        this.result.isEndOfRule = L === void 0, L instanceof A.Terminal && (this.result.token = L.terminalType, this.result.occurrence = L.idx);
      } else r.prototype.walkMany.call(this, a, m, c);
    }, i;
  })(o);
  e.NextTerminalAfterManyWalker = t;
  var l = (function(r) {
    d(i, r);
    function i() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return i.prototype.walkManySep = function(a, m, c) {
      if (a.idx === this.occurrence) {
        var L = T.first(m.concat(c));
        this.result.isEndOfRule = L === void 0, L instanceof A.Terminal && (this.result.token = L.terminalType, this.result.occurrence = L.idx);
      } else r.prototype.walkManySep.call(this, a, m, c);
    }, i;
  })(o);
  e.NextTerminalAfterManySepWalker = l;
  var s = (function(r) {
    d(i, r);
    function i() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return i.prototype.walkAtLeastOne = function(a, m, c) {
      if (a.idx === this.occurrence) {
        var L = T.first(m.concat(c));
        this.result.isEndOfRule = L === void 0, L instanceof A.Terminal && (this.result.token = L.terminalType, this.result.occurrence = L.idx);
      } else r.prototype.walkAtLeastOne.call(this, a, m, c);
    }, i;
  })(o);
  e.NextTerminalAfterAtLeastOneWalker = s;
  var R = (function(r) {
    d(i, r);
    function i() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return i.prototype.walkAtLeastOneSep = function(a, m, c) {
      if (a.idx === this.occurrence) {
        var L = T.first(m.concat(c));
        this.result.isEndOfRule = L === void 0, L instanceof A.Terminal && (this.result.token = L.terminalType, this.result.occurrence = L.idx);
      } else r.prototype.walkAtLeastOneSep.call(this, a, m, c);
    }, i;
  })(o);
  e.NextTerminalAfterAtLeastOneSepWalker = R;
  function p(r, i, a) {
    a === void 0 && (a = []), a = T.cloneArr(a);
    var m = [], c = 0;
    function L(N) {
      return N.concat(T.drop(r, c + 1));
    }
    function U(N) {
      var B = p(L(N), i, a);
      return m.concat(B);
    }
    for (; a.length < i && c < r.length; ) {
      var F = r[c];
      if (F instanceof A.Alternative || F instanceof A.NonTerminal) return U(F.definition);
      if (F instanceof A.Option) m = U(F.definition);
      else if (F instanceof A.RepetitionMandatory) {
        var H = F.definition.concat([new A.Repetition({ definition: F.definition })]);
        return U(H);
      } else if (F instanceof A.RepetitionMandatoryWithSeparator) {
        var H = [new A.Alternative({ definition: F.definition }), new A.Repetition({ definition: [new A.Terminal({ terminalType: F.separator })].concat(F.definition) })];
        return U(H);
      } else if (F instanceof A.RepetitionWithSeparator) {
        var H = F.definition.concat([new A.Repetition({ definition: [new A.Terminal({ terminalType: F.separator })].concat(F.definition) })]);
        m = U(H);
      } else if (F instanceof A.Repetition) {
        var H = F.definition.concat([new A.Repetition({ definition: F.definition })]);
        m = U(H);
      } else {
        if (F instanceof A.Alternation) return T.forEach(F.definition, function(N) {
          T.isEmpty(N.definition) === false && (m = U(N.definition));
        }), m;
        if (F instanceof A.Terminal) a.push(F.terminalType);
        else throw Error("non exhaustive match");
      }
      c++;
    }
    return m.push({ partialPath: a, suffixDef: T.drop(r, c) }), m;
  }
  e.possiblePathsFrom = p;
  function y(r, i, a, m) {
    var c = "EXIT_NONE_TERMINAL", L = [c], U = "EXIT_ALTERNATIVE", F = false, H = i.length, N = H - m - 1, B = [], C = [];
    for (C.push({ idx: -1, def: r, ruleStack: [], occurrenceStack: [] }); !T.isEmpty(C); ) {
      var k = C.pop();
      if (k === U) {
        F && T.last(C).idx <= N && C.pop();
        continue;
      }
      var x = k.def, P = k.idx, K = k.ruleStack, q = k.occurrenceStack;
      if (!T.isEmpty(x)) {
        var G = x[0];
        if (G === c) {
          var Z = { idx: P, def: T.drop(x), ruleStack: T.dropRight(K), occurrenceStack: T.dropRight(q) };
          C.push(Z);
        } else if (G instanceof A.Terminal) if (P < H - 1) {
          var ee = P + 1, se = i[ee];
          if (a(se, G.terminalType)) {
            var Z = { idx: ee, def: T.drop(x), ruleStack: K, occurrenceStack: q };
            C.push(Z);
          }
        } else if (P === H - 1) B.push({ nextTokenType: G.terminalType, nextTokenOccurrence: G.idx, ruleStack: K, occurrenceStack: q }), F = true;
        else throw Error("non exhaustive match");
        else if (G instanceof A.NonTerminal) {
          var ie = T.cloneArr(K);
          ie.push(G.nonTerminalName);
          var ce = T.cloneArr(q);
          ce.push(G.idx);
          var Z = { idx: P, def: G.definition.concat(L, T.drop(x)), ruleStack: ie, occurrenceStack: ce };
          C.push(Z);
        } else if (G instanceof A.Option) {
          var pe = { idx: P, def: T.drop(x), ruleStack: K, occurrenceStack: q };
          C.push(pe), C.push(U);
          var re = { idx: P, def: G.definition.concat(T.drop(x)), ruleStack: K, occurrenceStack: q };
          C.push(re);
        } else if (G instanceof A.RepetitionMandatory) {
          var D = new A.Repetition({ definition: G.definition, idx: G.idx }), j = G.definition.concat([D], T.drop(x)), Z = { idx: P, def: j, ruleStack: K, occurrenceStack: q };
          C.push(Z);
        } else if (G instanceof A.RepetitionMandatoryWithSeparator) {
          var W = new A.Terminal({ terminalType: G.separator }), D = new A.Repetition({ definition: [W].concat(G.definition), idx: G.idx }), j = G.definition.concat([D], T.drop(x)), Z = { idx: P, def: j, ruleStack: K, occurrenceStack: q };
          C.push(Z);
        } else if (G instanceof A.RepetitionWithSeparator) {
          var pe = { idx: P, def: T.drop(x), ruleStack: K, occurrenceStack: q };
          C.push(pe), C.push(U);
          var W = new A.Terminal({ terminalType: G.separator }), X = new A.Repetition({ definition: [W].concat(G.definition), idx: G.idx }), j = G.definition.concat([X], T.drop(x)), re = { idx: P, def: j, ruleStack: K, occurrenceStack: q };
          C.push(re);
        } else if (G instanceof A.Repetition) {
          var pe = { idx: P, def: T.drop(x), ruleStack: K, occurrenceStack: q };
          C.push(pe), C.push(U);
          var X = new A.Repetition({ definition: G.definition, idx: G.idx }), j = G.definition.concat([X], T.drop(x)), re = { idx: P, def: j, ruleStack: K, occurrenceStack: q };
          C.push(re);
        } else if (G instanceof A.Alternation) for (var J = G.definition.length - 1; J >= 0; J--) {
          var ne = G.definition[J], me = { idx: P, def: ne.definition.concat(T.drop(x)), ruleStack: K, occurrenceStack: q };
          C.push(me), C.push(U);
        }
        else if (G instanceof A.Alternative) C.push({ idx: P, def: G.definition.concat(T.drop(x)), ruleStack: K, occurrenceStack: q });
        else if (G instanceof A.Rule) C.push(f(G, P, K, q));
        else throw Error("non exhaustive match");
      }
    }
    return B;
  }
  e.nextPossibleTokensAfter = y;
  function f(r, i, a, m) {
    var c = T.cloneArr(a);
    c.push(r.name);
    var L = T.cloneArr(m);
    return L.push(1), { idx: i, def: r.definition, ruleStack: c, occurrenceStack: L };
  }
}), ct = ye((e) => {
  var d = e && e.__extends || /* @__PURE__ */ (function() {
    var N = function(B, C) {
      return N = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(k, x) {
        k.__proto__ = x;
      } || function(k, x) {
        for (var P in x) Object.prototype.hasOwnProperty.call(x, P) && (k[P] = x[P]);
      }, N(B, C);
    };
    return function(B, C) {
      if (typeof C != "function" && C !== null) throw new TypeError("Class extends value " + String(C) + " is not a constructor or null");
      N(B, C);
      function k() {
        this.constructor = B;
      }
      B.prototype = C === null ? Object.create(C) : (k.prototype = C.prototype, new k());
    };
  })();
  Object.defineProperty(e, "__esModule", { value: true }), e.areTokenCategoriesNotUsed = e.isStrictPrefixOfPath = e.containsPath = e.getLookaheadPathsForOptionalProd = e.getLookaheadPathsForOr = e.lookAheadSequenceFromAlternatives = e.buildSingleAlternativeLookaheadFunction = e.buildAlternativesLookAheadFunc = e.buildLookaheadFuncForOptionalProd = e.buildLookaheadFuncForOr = e.getProdType = e.PROD_TYPE = void 0;
  var n = _e(), T = st(), E = mt(), A = Qe(), u = Be(), v = Ze(), o;
  (function(N) {
    N[N.OPTION = 0] = "OPTION", N[N.REPETITION = 1] = "REPETITION", N[N.REPETITION_MANDATORY = 2] = "REPETITION_MANDATORY", N[N.REPETITION_MANDATORY_WITH_SEPARATOR = 3] = "REPETITION_MANDATORY_WITH_SEPARATOR", N[N.REPETITION_WITH_SEPARATOR = 4] = "REPETITION_WITH_SEPARATOR", N[N.ALTERNATION = 5] = "ALTERNATION";
  })(o = e.PROD_TYPE || (e.PROD_TYPE = {}));
  function t(N) {
    if (N instanceof u.Option) return o.OPTION;
    if (N instanceof u.Repetition) return o.REPETITION;
    if (N instanceof u.RepetitionMandatory) return o.REPETITION_MANDATORY;
    if (N instanceof u.RepetitionMandatoryWithSeparator) return o.REPETITION_MANDATORY_WITH_SEPARATOR;
    if (N instanceof u.RepetitionWithSeparator) return o.REPETITION_WITH_SEPARATOR;
    if (N instanceof u.Alternation) return o.ALTERNATION;
    throw Error("non exhaustive match");
  }
  e.getProdType = t;
  function l(N, B, C, k, x, P) {
    var K = c(N, B, C), q = H(K) ? A.tokenStructuredMatcherNoCategories : A.tokenStructuredMatcher;
    return P(K, k, q, x);
  }
  e.buildLookaheadFuncForOr = l;
  function s(N, B, C, k, x, P) {
    var K = L(N, B, x, C), q = H(K) ? A.tokenStructuredMatcherNoCategories : A.tokenStructuredMatcher;
    return P(K[0], q, k);
  }
  e.buildLookaheadFuncForOptionalProd = s;
  function R(N, B, C, k) {
    var x = N.length, P = n.every(N, function(G) {
      return n.every(G, function(Z) {
        return Z.length === 1;
      });
    });
    if (B) return function(G) {
      for (var Z = n.map(G, function(X) {
        return X.GATE;
      }), ee = 0; ee < x; ee++) {
        var se = N[ee], ie = se.length, ce = Z[ee];
        if (!(ce !== void 0 && ce.call(this) === false)) e: for (var pe = 0; pe < ie; pe++) {
          for (var re = se[pe], D = re.length, j = 0; j < D; j++) {
            var W = this.LA(j + 1);
            if (C(W, re[j]) === false) continue e;
          }
          return ee;
        }
      }
    };
    if (P && !k) {
      var K = n.map(N, function(G) {
        return n.flatten(G);
      }), q = n.reduce(K, function(G, Z, ee) {
        return n.forEach(Z, function(se) {
          n.has(G, se.tokenTypeIdx) || (G[se.tokenTypeIdx] = ee), n.forEach(se.categoryMatches, function(ie) {
            n.has(G, ie) || (G[ie] = ee);
          });
        }), G;
      }, []);
      return function() {
        var G = this.LA(1);
        return q[G.tokenTypeIdx];
      };
    } else return function() {
      for (var G = 0; G < x; G++) {
        var Z = N[G], ee = Z.length;
        e: for (var se = 0; se < ee; se++) {
          for (var ie = Z[se], ce = ie.length, pe = 0; pe < ce; pe++) {
            var re = this.LA(pe + 1);
            if (C(re, ie[pe]) === false) continue e;
          }
          return G;
        }
      }
    };
  }
  e.buildAlternativesLookAheadFunc = R;
  function p(N, B, C) {
    var k = n.every(N, function(Z) {
      return Z.length === 1;
    }), x = N.length;
    if (k && !C) {
      var P = n.flatten(N);
      if (P.length === 1 && n.isEmpty(P[0].categoryMatches)) {
        var K = P[0], q = K.tokenTypeIdx;
        return function() {
          return this.LA(1).tokenTypeIdx === q;
        };
      } else {
        var G = n.reduce(P, function(Z, ee, se) {
          return Z[ee.tokenTypeIdx] = true, n.forEach(ee.categoryMatches, function(ie) {
            Z[ie] = true;
          }), Z;
        }, []);
        return function() {
          var Z = this.LA(1);
          return G[Z.tokenTypeIdx] === true;
        };
      }
    } else return function() {
      e: for (var Z = 0; Z < x; Z++) {
        for (var ee = N[Z], se = ee.length, ie = 0; ie < se; ie++) {
          var ce = this.LA(ie + 1);
          if (B(ce, ee[ie]) === false) continue e;
        }
        return true;
      }
      return false;
    };
  }
  e.buildSingleAlternativeLookaheadFunction = p;
  var y = (function(N) {
    d(B, N);
    function B(C, k, x) {
      var P = N.call(this) || this;
      return P.topProd = C, P.targetOccurrence = k, P.targetProdType = x, P;
    }
    return B.prototype.startWalking = function() {
      return this.walk(this.topProd), this.restDef;
    }, B.prototype.checkIsTarget = function(C, k, x, P) {
      return C.idx === this.targetOccurrence && this.targetProdType === k ? (this.restDef = x.concat(P), true) : false;
    }, B.prototype.walkOption = function(C, k, x) {
      this.checkIsTarget(C, o.OPTION, k, x) || N.prototype.walkOption.call(this, C, k, x);
    }, B.prototype.walkAtLeastOne = function(C, k, x) {
      this.checkIsTarget(C, o.REPETITION_MANDATORY, k, x) || N.prototype.walkOption.call(this, C, k, x);
    }, B.prototype.walkAtLeastOneSep = function(C, k, x) {
      this.checkIsTarget(C, o.REPETITION_MANDATORY_WITH_SEPARATOR, k, x) || N.prototype.walkOption.call(this, C, k, x);
    }, B.prototype.walkMany = function(C, k, x) {
      this.checkIsTarget(C, o.REPETITION, k, x) || N.prototype.walkOption.call(this, C, k, x);
    }, B.prototype.walkManySep = function(C, k, x) {
      this.checkIsTarget(C, o.REPETITION_WITH_SEPARATOR, k, x) || N.prototype.walkOption.call(this, C, k, x);
    }, B;
  })(E.RestWalker), f = (function(N) {
    d(B, N);
    function B(C, k, x) {
      var P = N.call(this) || this;
      return P.targetOccurrence = C, P.targetProdType = k, P.targetRef = x, P.result = [], P;
    }
    return B.prototype.checkIsTarget = function(C, k) {
      C.idx === this.targetOccurrence && this.targetProdType === k && (this.targetRef === void 0 || C === this.targetRef) && (this.result = C.definition);
    }, B.prototype.visitOption = function(C) {
      this.checkIsTarget(C, o.OPTION);
    }, B.prototype.visitRepetition = function(C) {
      this.checkIsTarget(C, o.REPETITION);
    }, B.prototype.visitRepetitionMandatory = function(C) {
      this.checkIsTarget(C, o.REPETITION_MANDATORY);
    }, B.prototype.visitRepetitionMandatoryWithSeparator = function(C) {
      this.checkIsTarget(C, o.REPETITION_MANDATORY_WITH_SEPARATOR);
    }, B.prototype.visitRepetitionWithSeparator = function(C) {
      this.checkIsTarget(C, o.REPETITION_WITH_SEPARATOR);
    }, B.prototype.visitAlternation = function(C) {
      this.checkIsTarget(C, o.ALTERNATION);
    }, B;
  })(v.GAstVisitor);
  function r(N) {
    for (var B = new Array(N), C = 0; C < N; C++) B[C] = [];
    return B;
  }
  function i(N) {
    for (var B = [""], C = 0; C < N.length; C++) {
      for (var k = N[C], x = [], P = 0; P < B.length; P++) {
        var K = B[P];
        x.push(K + "_" + k.tokenTypeIdx);
        for (var q = 0; q < k.categoryMatches.length; q++) {
          var G = "_" + k.categoryMatches[q];
          x.push(K + G);
        }
      }
      B = x;
    }
    return B;
  }
  function a(N, B, C) {
    for (var k = 0; k < N.length; k++) if (k !== C) for (var x = N[k], P = 0; P < B.length; P++) {
      var K = B[P];
      if (x[K] === true) return false;
    }
    return true;
  }
  function m(N, B) {
    for (var C = n.map(N, function(ee) {
      return T.possiblePathsFrom([ee], 1);
    }), k = r(C.length), x = n.map(C, function(ee) {
      var se = {};
      return n.forEach(ee, function(ie) {
        var ce = i(ie.partialPath);
        n.forEach(ce, function(pe) {
          se[pe] = true;
        });
      }), se;
    }), P = C, K = 1; K <= B; K++) {
      var q = P;
      P = r(q.length);
      for (var G = function(ee) {
        for (var se = q[ee], ie = 0; ie < se.length; ie++) {
          var ce = se[ie].partialPath, pe = se[ie].suffixDef, re = i(ce), D = a(x, re, ee);
          if (D || n.isEmpty(pe) || ce.length === B) {
            var j = k[ee];
            if (U(j, ce) === false) {
              j.push(ce);
              for (var W = 0; W < re.length; W++) {
                var X = re[W];
                x[ee][X] = true;
              }
            }
          } else {
            var J = T.possiblePathsFrom(pe, K + 1, ce);
            P[ee] = P[ee].concat(J), n.forEach(J, function(ne) {
              var me = i(ne.partialPath);
              n.forEach(me, function(ve) {
                x[ee][ve] = true;
              });
            });
          }
        }
      }, Z = 0; Z < q.length; Z++) G(Z);
    }
    return k;
  }
  e.lookAheadSequenceFromAlternatives = m;
  function c(N, B, C, k) {
    var x = new f(N, o.ALTERNATION, k);
    return B.accept(x), m(x.result, C);
  }
  e.getLookaheadPathsForOr = c;
  function L(N, B, C, k) {
    var x = new f(N, C);
    B.accept(x);
    var P = x.result, K = new y(B, N, C), q = K.startWalking(), G = new u.Alternative({ definition: P }), Z = new u.Alternative({ definition: q });
    return m([G, Z], k);
  }
  e.getLookaheadPathsForOptionalProd = L;
  function U(N, B) {
    e: for (var C = 0; C < N.length; C++) {
      var k = N[C];
      if (k.length === B.length) {
        for (var x = 0; x < k.length; x++) {
          var P = B[x], K = k[x], q = P === K || K.categoryMatchesMap[P.tokenTypeIdx] !== void 0;
          if (q === false) continue e;
        }
        return true;
      }
    }
    return false;
  }
  e.containsPath = U;
  function F(N, B) {
    return N.length < B.length && n.every(N, function(C, k) {
      var x = B[k];
      return C === x || x.categoryMatchesMap[C.tokenTypeIdx];
    });
  }
  e.isStrictPrefixOfPath = F;
  function H(N) {
    return n.every(N, function(B) {
      return n.every(B, function(C) {
        return n.every(C, function(k) {
          return n.isEmpty(k.categoryMatches);
        });
      });
    });
  }
  e.areTokenCategoriesNotUsed = H;
}), kt = ye((e) => {
  var d = e && e.__extends || /* @__PURE__ */ (function() {
    var k = function(x, P) {
      return k = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(K, q) {
        K.__proto__ = q;
      } || function(K, q) {
        for (var G in q) Object.prototype.hasOwnProperty.call(q, G) && (K[G] = q[G]);
      }, k(x, P);
    };
    return function(x, P) {
      if (typeof P != "function" && P !== null) throw new TypeError("Class extends value " + String(P) + " is not a constructor or null");
      k(x, P);
      function K() {
        this.constructor = x;
      }
      x.prototype = P === null ? Object.create(P) : (K.prototype = P.prototype, new K());
    };
  })();
  Object.defineProperty(e, "__esModule", { value: true }), e.checkPrefixAlternativesAmbiguities = e.validateSomeNonEmptyLookaheadPath = e.validateTooManyAlts = e.RepetionCollector = e.validateAmbiguousAlternationAlternatives = e.validateEmptyOrAlternative = e.getFirstNoneTerminal = e.validateNoLeftRecursion = e.validateRuleIsOverridden = e.validateRuleDoesNotAlreadyExist = e.OccurrenceValidationCollector = e.identifyProductionForDuplicates = e.validateGrammar = void 0;
  var n = _e(), T = _e(), E = Ve(), A = it(), u = ct(), v = st(), o = Be(), t = Ze();
  function l(k, x, P, K, q) {
    var G = n.map(k, function(D) {
      return s(D, K);
    }), Z = n.map(k, function(D) {
      return i(D, D, K);
    }), ee = [], se = [], ie = [];
    T.every(Z, T.isEmpty) && (ee = T.map(k, function(D) {
      return c(D, K);
    }), se = T.map(k, function(D) {
      return L(D, x, K);
    }), ie = H(k, x, K));
    var ce = C(k, P, K), pe = T.map(k, function(D) {
      return F(D, K);
    }), re = T.map(k, function(D) {
      return f(D, k, q, K);
    });
    return n.flatten(G.concat(ie, Z, ee, se, ce, pe, re));
  }
  e.validateGrammar = l;
  function s(k, x) {
    var P = new y();
    k.accept(P);
    var K = P.allProductions, q = n.groupBy(K, R), G = n.pick(q, function(ee) {
      return ee.length > 1;
    }), Z = n.map(n.values(G), function(ee) {
      var se = n.first(ee), ie = x.buildDuplicateFoundError(k, ee), ce = A.getProductionDslName(se), pe = { message: ie, type: E.ParserDefinitionErrorType.DUPLICATE_PRODUCTIONS, ruleName: k.name, dslName: ce, occurrence: se.idx }, re = p(se);
      return re && (pe.parameter = re), pe;
    });
    return Z;
  }
  function R(k) {
    return A.getProductionDslName(k) + "_#_" + k.idx + "_#_" + p(k);
  }
  e.identifyProductionForDuplicates = R;
  function p(k) {
    return k instanceof o.Terminal ? k.terminalType.name : k instanceof o.NonTerminal ? k.nonTerminalName : "";
  }
  var y = (function(k) {
    d(x, k);
    function x() {
      var P = k !== null && k.apply(this, arguments) || this;
      return P.allProductions = [], P;
    }
    return x.prototype.visitNonTerminal = function(P) {
      this.allProductions.push(P);
    }, x.prototype.visitOption = function(P) {
      this.allProductions.push(P);
    }, x.prototype.visitRepetitionWithSeparator = function(P) {
      this.allProductions.push(P);
    }, x.prototype.visitRepetitionMandatory = function(P) {
      this.allProductions.push(P);
    }, x.prototype.visitRepetitionMandatoryWithSeparator = function(P) {
      this.allProductions.push(P);
    }, x.prototype.visitRepetition = function(P) {
      this.allProductions.push(P);
    }, x.prototype.visitAlternation = function(P) {
      this.allProductions.push(P);
    }, x.prototype.visitTerminal = function(P) {
      this.allProductions.push(P);
    }, x;
  })(t.GAstVisitor);
  e.OccurrenceValidationCollector = y;
  function f(k, x, P, K) {
    var q = [], G = T.reduce(x, function(ee, se) {
      return se.name === k.name ? ee + 1 : ee;
    }, 0);
    if (G > 1) {
      var Z = K.buildDuplicateRuleNameError({ topLevelRule: k, grammarName: P });
      q.push({ message: Z, type: E.ParserDefinitionErrorType.DUPLICATE_RULE_NAME, ruleName: k.name });
    }
    return q;
  }
  e.validateRuleDoesNotAlreadyExist = f;
  function r(k, x, P) {
    var K = [], q;
    return n.contains(x, k) || (q = "Invalid rule override, rule: ->" + k + "<- cannot be overridden in the grammar: ->" + P + "<-as it is not defined in any of the super grammars ", K.push({ message: q, type: E.ParserDefinitionErrorType.INVALID_RULE_OVERRIDE, ruleName: k })), K;
  }
  e.validateRuleIsOverridden = r;
  function i(k, x, P, K) {
    K === void 0 && (K = []);
    var q = [], G = a(x.definition);
    if (n.isEmpty(G)) return [];
    var Z = k.name, ee = n.contains(G, k);
    ee && q.push({ message: P.buildLeftRecursionError({ topLevelRule: k, leftRecursionPath: K }), type: E.ParserDefinitionErrorType.LEFT_RECURSION, ruleName: Z });
    var se = n.difference(G, K.concat([k])), ie = n.map(se, function(ce) {
      var pe = n.cloneArr(K);
      return pe.push(ce), i(k, ce, P, pe);
    });
    return q.concat(n.flatten(ie));
  }
  e.validateNoLeftRecursion = i;
  function a(k) {
    var x = [];
    if (n.isEmpty(k)) return x;
    var P = n.first(k);
    if (P instanceof o.NonTerminal) x.push(P.referencedRule);
    else if (P instanceof o.Alternative || P instanceof o.Option || P instanceof o.RepetitionMandatory || P instanceof o.RepetitionMandatoryWithSeparator || P instanceof o.RepetitionWithSeparator || P instanceof o.Repetition) x = x.concat(a(P.definition));
    else if (P instanceof o.Alternation) x = n.flatten(n.map(P.definition, function(Z) {
      return a(Z.definition);
    }));
    else if (!(P instanceof o.Terminal)) throw Error("non exhaustive match");
    var K = A.isOptionalProd(P), q = k.length > 1;
    if (K && q) {
      var G = n.drop(k);
      return x.concat(a(G));
    } else return x;
  }
  e.getFirstNoneTerminal = a;
  var m = (function(k) {
    d(x, k);
    function x() {
      var P = k !== null && k.apply(this, arguments) || this;
      return P.alternations = [], P;
    }
    return x.prototype.visitAlternation = function(P) {
      this.alternations.push(P);
    }, x;
  })(t.GAstVisitor);
  function c(k, x) {
    var P = new m();
    k.accept(P);
    var K = P.alternations, q = n.reduce(K, function(G, Z) {
      var ee = n.dropRight(Z.definition), se = n.map(ee, function(ie, ce) {
        var pe = v.nextPossibleTokensAfter([ie], [], null, 1);
        return n.isEmpty(pe) ? { message: x.buildEmptyAlternationError({ topLevelRule: k, alternation: Z, emptyChoiceIdx: ce }), type: E.ParserDefinitionErrorType.NONE_LAST_EMPTY_ALT, ruleName: k.name, occurrence: Z.idx, alternative: ce + 1 } : null;
      });
      return G.concat(n.compact(se));
    }, []);
    return q;
  }
  e.validateEmptyOrAlternative = c;
  function L(k, x, P) {
    var K = new m();
    k.accept(K);
    var q = K.alternations;
    q = T.reject(q, function(Z) {
      return Z.ignoreAmbiguities === true;
    });
    var G = n.reduce(q, function(Z, ee) {
      var se = ee.idx, ie = ee.maxLookahead || x, ce = u.getLookaheadPathsForOr(se, k, ie, ee), pe = N(ce, ee, k, P), re = B(ce, ee, k, P);
      return Z.concat(pe, re);
    }, []);
    return G;
  }
  e.validateAmbiguousAlternationAlternatives = L;
  var U = (function(k) {
    d(x, k);
    function x() {
      var P = k !== null && k.apply(this, arguments) || this;
      return P.allProductions = [], P;
    }
    return x.prototype.visitRepetitionWithSeparator = function(P) {
      this.allProductions.push(P);
    }, x.prototype.visitRepetitionMandatory = function(P) {
      this.allProductions.push(P);
    }, x.prototype.visitRepetitionMandatoryWithSeparator = function(P) {
      this.allProductions.push(P);
    }, x.prototype.visitRepetition = function(P) {
      this.allProductions.push(P);
    }, x;
  })(t.GAstVisitor);
  e.RepetionCollector = U;
  function F(k, x) {
    var P = new m();
    k.accept(P);
    var K = P.alternations, q = n.reduce(K, function(G, Z) {
      return Z.definition.length > 255 && G.push({ message: x.buildTooManyAlternativesError({ topLevelRule: k, alternation: Z }), type: E.ParserDefinitionErrorType.TOO_MANY_ALTS, ruleName: k.name, occurrence: Z.idx }), G;
    }, []);
    return q;
  }
  e.validateTooManyAlts = F;
  function H(k, x, P) {
    var K = [];
    return T.forEach(k, function(q) {
      var G = new U();
      q.accept(G);
      var Z = G.allProductions;
      T.forEach(Z, function(ee) {
        var se = u.getProdType(ee), ie = ee.maxLookahead || x, ce = ee.idx, pe = u.getLookaheadPathsForOptionalProd(ce, q, se, ie), re = pe[0];
        if (T.isEmpty(T.flatten(re))) {
          var D = P.buildEmptyRepetitionError({ topLevelRule: q, repetition: ee });
          K.push({ message: D, type: E.ParserDefinitionErrorType.NO_NON_EMPTY_LOOKAHEAD, ruleName: q.name });
        }
      });
    }), K;
  }
  e.validateSomeNonEmptyLookaheadPath = H;
  function N(k, x, P, K) {
    var q = [], G = T.reduce(k, function(ee, se, ie) {
      return x.definition[ie].ignoreAmbiguities === true || T.forEach(se, function(ce) {
        var pe = [ie];
        T.forEach(k, function(re, D) {
          ie !== D && u.containsPath(re, ce) && x.definition[D].ignoreAmbiguities !== true && pe.push(D);
        }), pe.length > 1 && !u.containsPath(q, ce) && (q.push(ce), ee.push({ alts: pe, path: ce }));
      }), ee;
    }, []), Z = n.map(G, function(ee) {
      var se = T.map(ee.alts, function(ce) {
        return ce + 1;
      }), ie = K.buildAlternationAmbiguityError({ topLevelRule: P, alternation: x, ambiguityIndices: se, prefixPath: ee.path });
      return { message: ie, type: E.ParserDefinitionErrorType.AMBIGUOUS_ALTS, ruleName: P.name, occurrence: x.idx, alternatives: [ee.alts] };
    });
    return Z;
  }
  function B(k, x, P, K) {
    var q = [], G = T.reduce(k, function(Z, ee, se) {
      var ie = T.map(ee, function(ce) {
        return { idx: se, path: ce };
      });
      return Z.concat(ie);
    }, []);
    return T.forEach(G, function(Z) {
      var ee = x.definition[Z.idx];
      if (ee.ignoreAmbiguities !== true) {
        var se = Z.idx, ie = Z.path, ce = T.findAll(G, function(re) {
          return x.definition[re.idx].ignoreAmbiguities !== true && re.idx < se && u.isStrictPrefixOfPath(re.path, ie);
        }), pe = T.map(ce, function(re) {
          var D = [re.idx + 1, se + 1], j = x.idx === 0 ? "" : x.idx, W = K.buildAlternationPrefixAmbiguityError({ topLevelRule: P, alternation: x, ambiguityIndices: D, prefixPath: re.path });
          return { message: W, type: E.ParserDefinitionErrorType.AMBIGUOUS_PREFIX_ALTS, ruleName: P.name, occurrence: j, alternatives: D };
        });
        q = q.concat(pe);
      }
    }), q;
  }
  e.checkPrefixAlternativesAmbiguities = B;
  function C(k, x, P) {
    var K = [], q = T.map(x, function(G) {
      return G.name;
    });
    return T.forEach(k, function(G) {
      var Z = G.name;
      if (T.contains(q, Z)) {
        var ee = P.buildNamespaceConflictError(G);
        K.push({ message: ee, type: E.ParserDefinitionErrorType.CONFLICT_TOKENS_RULES_NAMESPACE, ruleName: Z });
      }
    }), K;
  }
}), Qt = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.validateGrammar = e.resolveGrammar = void 0;
  var d = _e(), n = $t(), T = kt(), E = at();
  function A(v) {
    v = d.defaults(v, { errMsgProvider: E.defaultGrammarResolverErrorProvider });
    var o = {};
    return d.forEach(v.rules, function(t) {
      o[t.name] = t;
    }), n.resolveGrammar(o, v.errMsgProvider);
  }
  e.resolveGrammar = A;
  function u(v) {
    return v = d.defaults(v, { errMsgProvider: E.defaultGrammarValidatorErrorProvider }), T.validateGrammar(v.rules, v.maxLookahead, v.tokenTypes, v.errMsgProvider, v.grammarName);
  }
  e.validateGrammar = u;
}), et = ye((e) => {
  var d = e && e.__extends || /* @__PURE__ */ (function() {
    var y = function(f, r) {
      return y = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(i, a) {
        i.__proto__ = a;
      } || function(i, a) {
        for (var m in a) Object.prototype.hasOwnProperty.call(a, m) && (i[m] = a[m]);
      }, y(f, r);
    };
    return function(f, r) {
      if (typeof r != "function" && r !== null) throw new TypeError("Class extends value " + String(r) + " is not a constructor or null");
      y(f, r);
      function i() {
        this.constructor = f;
      }
      f.prototype = r === null ? Object.create(r) : (i.prototype = r.prototype, new i());
    };
  })();
  Object.defineProperty(e, "__esModule", { value: true }), e.EarlyExitException = e.NotAllInputParsedException = e.NoViableAltException = e.MismatchedTokenException = e.isRecognitionException = void 0;
  var n = _e(), T = "MismatchedTokenException", E = "NoViableAltException", A = "EarlyExitException", u = "NotAllInputParsedException", v = [T, E, A, u];
  Object.freeze(v);
  function o(y) {
    return n.contains(v, y.name);
  }
  e.isRecognitionException = o;
  var t = (function(y) {
    d(f, y);
    function f(r, i) {
      var a = this.constructor, m = y.call(this, r) || this;
      return m.token = i, m.resyncedTokens = [], Object.setPrototypeOf(m, a.prototype), Error.captureStackTrace && Error.captureStackTrace(m, m.constructor), m;
    }
    return f;
  })(Error), l = (function(y) {
    d(f, y);
    function f(r, i, a) {
      var m = y.call(this, r, i) || this;
      return m.previousToken = a, m.name = T, m;
    }
    return f;
  })(t);
  e.MismatchedTokenException = l;
  var s = (function(y) {
    d(f, y);
    function f(r, i, a) {
      var m = y.call(this, r, i) || this;
      return m.previousToken = a, m.name = E, m;
    }
    return f;
  })(t);
  e.NoViableAltException = s;
  var R = (function(y) {
    d(f, y);
    function f(r, i) {
      var a = y.call(this, r, i) || this;
      return a.name = u, a;
    }
    return f;
  })(t);
  e.NotAllInputParsedException = R;
  var p = (function(y) {
    d(f, y);
    function f(r, i, a) {
      var m = y.call(this, r, i) || this;
      return m.previousToken = a, m.name = A, m;
    }
    return f;
  })(t);
  e.EarlyExitException = p;
}), _t = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.attemptInRepetitionRecovery = e.Recoverable = e.InRuleRecoveryException = e.IN_RULE_RECOVERY_EXCEPTION = e.EOF_FOLLOW_KEY = void 0;
  var d = He(), n = _e(), T = et(), E = It(), A = Ve();
  e.EOF_FOLLOW_KEY = {}, e.IN_RULE_RECOVERY_EXCEPTION = "InRuleRecoveryException";
  function u(t) {
    this.name = e.IN_RULE_RECOVERY_EXCEPTION, this.message = t;
  }
  e.InRuleRecoveryException = u, u.prototype = Error.prototype;
  var v = (function() {
    function t() {
    }
    return t.prototype.initRecoverable = function(l) {
      this.firstAfterRepMap = {}, this.resyncFollows = {}, this.recoveryEnabled = n.has(l, "recoveryEnabled") ? l.recoveryEnabled : A.DEFAULT_PARSER_CONFIG.recoveryEnabled, this.recoveryEnabled && (this.attemptInRepetitionRecovery = o);
    }, t.prototype.getTokenToInsert = function(l) {
      var s = d.createTokenInstance(l, "", NaN, NaN, NaN, NaN, NaN, NaN);
      return s.isInsertedInRecovery = true, s;
    }, t.prototype.canTokenTypeBeInsertedInRecovery = function(l) {
      return true;
    }, t.prototype.tryInRepetitionRecovery = function(l, s, R, p) {
      for (var y = this, f = this.findReSyncTokenType(), r = this.exportLexerState(), i = [], a = false, m = this.LA(1), c = this.LA(1), L = function() {
        var U = y.LA(0), F = y.errorMessageProvider.buildMismatchTokenMessage({ expected: p, actual: m, previous: U, ruleName: y.getCurrRuleFullName() }), H = new T.MismatchedTokenException(F, m, y.LA(0));
        H.resyncedTokens = n.dropRight(i), y.SAVE_ERROR(H);
      }; !a; ) if (this.tokenMatcher(c, p)) {
        L();
        return;
      } else if (R.call(this)) {
        L(), l.apply(this, s);
        return;
      } else this.tokenMatcher(c, f) ? a = true : (c = this.SKIP_TOKEN(), this.addToResyncTokens(c, i));
      this.importLexerState(r);
    }, t.prototype.shouldInRepetitionRecoveryBeTried = function(l, s, R) {
      return !(R === false || l === void 0 || s === void 0 || this.tokenMatcher(this.LA(1), l) || this.isBackTracking() || this.canPerformInRuleRecovery(l, this.getFollowsForInRuleRecovery(l, s)));
    }, t.prototype.getFollowsForInRuleRecovery = function(l, s) {
      var R = this.getCurrentGrammarPath(l, s), p = this.getNextPossibleTokenTypes(R);
      return p;
    }, t.prototype.tryInRuleRecovery = function(l, s) {
      if (this.canRecoverWithSingleTokenInsertion(l, s)) {
        var R = this.getTokenToInsert(l);
        return R;
      }
      if (this.canRecoverWithSingleTokenDeletion(l)) {
        var p = this.SKIP_TOKEN();
        return this.consumeToken(), p;
      }
      throw new u("sad sad panda");
    }, t.prototype.canPerformInRuleRecovery = function(l, s) {
      return this.canRecoverWithSingleTokenInsertion(l, s) || this.canRecoverWithSingleTokenDeletion(l);
    }, t.prototype.canRecoverWithSingleTokenInsertion = function(l, s) {
      var R = this;
      if (!this.canTokenTypeBeInsertedInRecovery(l) || n.isEmpty(s)) return false;
      var p = this.LA(1), y = n.find(s, function(f) {
        return R.tokenMatcher(p, f);
      }) !== void 0;
      return y;
    }, t.prototype.canRecoverWithSingleTokenDeletion = function(l) {
      var s = this.tokenMatcher(this.LA(2), l);
      return s;
    }, t.prototype.isInCurrentRuleReSyncSet = function(l) {
      var s = this.getCurrFollowKey(), R = this.getFollowSetFromFollowKey(s);
      return n.contains(R, l);
    }, t.prototype.findReSyncTokenType = function() {
      for (var l = this.flattenFollowSet(), s = this.LA(1), R = 2; ; ) {
        var p = s.tokenType;
        if (n.contains(l, p)) return p;
        s = this.LA(R), R++;
      }
    }, t.prototype.getCurrFollowKey = function() {
      if (this.RULE_STACK.length === 1) return e.EOF_FOLLOW_KEY;
      var l = this.getLastExplicitRuleShortName(), s = this.getLastExplicitRuleOccurrenceIndex(), R = this.getPreviousExplicitRuleShortName();
      return { ruleName: this.shortRuleNameToFullName(l), idxInCallingRule: s, inRule: this.shortRuleNameToFullName(R) };
    }, t.prototype.buildFullFollowKeyStack = function() {
      var l = this, s = this.RULE_STACK, R = this.RULE_OCCURRENCE_STACK;
      return n.map(s, function(p, y) {
        return y === 0 ? e.EOF_FOLLOW_KEY : { ruleName: l.shortRuleNameToFullName(p), idxInCallingRule: R[y], inRule: l.shortRuleNameToFullName(s[y - 1]) };
      });
    }, t.prototype.flattenFollowSet = function() {
      var l = this, s = n.map(this.buildFullFollowKeyStack(), function(R) {
        return l.getFollowSetFromFollowKey(R);
      });
      return n.flatten(s);
    }, t.prototype.getFollowSetFromFollowKey = function(l) {
      if (l === e.EOF_FOLLOW_KEY) return [d.EOF];
      var s = l.ruleName + l.idxInCallingRule + E.IN + l.inRule;
      return this.resyncFollows[s];
    }, t.prototype.addToResyncTokens = function(l, s) {
      return this.tokenMatcher(l, d.EOF) || s.push(l), s;
    }, t.prototype.reSyncTo = function(l) {
      for (var s = [], R = this.LA(1); this.tokenMatcher(R, l) === false; ) R = this.SKIP_TOKEN(), this.addToResyncTokens(R, s);
      return n.dropRight(s);
    }, t.prototype.attemptInRepetitionRecovery = function(l, s, R, p, y, f, r) {
    }, t.prototype.getCurrentGrammarPath = function(l, s) {
      var R = this.getHumanReadableRuleStack(), p = n.cloneArr(this.RULE_OCCURRENCE_STACK), y = { ruleStack: R, occurrenceStack: p, lastTok: l, lastTokOccurrence: s };
      return y;
    }, t.prototype.getHumanReadableRuleStack = function() {
      var l = this;
      return n.map(this.RULE_STACK, function(s) {
        return l.shortRuleNameToFullName(s);
      });
    }, t;
  })();
  e.Recoverable = v;
  function o(t, l, s, R, p, y, f) {
    var r = this.getKeyForAutomaticLookahead(R, p), i = this.firstAfterRepMap[r];
    if (i === void 0) {
      var a = this.getCurrRuleFullName(), m = this.getGAstProductions()[a], c = new y(m, p);
      i = c.startWalking(), this.firstAfterRepMap[r] = i;
    }
    var L = i.token, U = i.occurrence, F = i.isEndOfRule;
    this.RULE_STACK.length === 1 && F && L === void 0 && (L = d.EOF, U = 1), this.shouldInRepetitionRecoveryBeTried(L, U, f) && this.tryInRepetitionRecovery(t, l, s, L);
  }
  e.attemptInRepetitionRecovery = o;
}), Et = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.getKeyForAutomaticLookahead = e.AT_LEAST_ONE_SEP_IDX = e.MANY_SEP_IDX = e.AT_LEAST_ONE_IDX = e.MANY_IDX = e.OPTION_IDX = e.OR_IDX = e.BITS_FOR_ALT_IDX = e.BITS_FOR_RULE_IDX = e.BITS_FOR_OCCURRENCE_IDX = e.BITS_FOR_METHOD_TYPE = void 0, e.BITS_FOR_METHOD_TYPE = 4, e.BITS_FOR_OCCURRENCE_IDX = 8, e.BITS_FOR_RULE_IDX = 12, e.BITS_FOR_ALT_IDX = 8, e.OR_IDX = 1 << e.BITS_FOR_OCCURRENCE_IDX, e.OPTION_IDX = 2 << e.BITS_FOR_OCCURRENCE_IDX, e.MANY_IDX = 3 << e.BITS_FOR_OCCURRENCE_IDX, e.AT_LEAST_ONE_IDX = 4 << e.BITS_FOR_OCCURRENCE_IDX, e.MANY_SEP_IDX = 5 << e.BITS_FOR_OCCURRENCE_IDX, e.AT_LEAST_ONE_SEP_IDX = 6 << e.BITS_FOR_OCCURRENCE_IDX;
  function d(n, T, E) {
    return E | T | n;
  }
  e.getKeyForAutomaticLookahead = d, 32 - e.BITS_FOR_ALT_IDX;
}), Zt = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.LooksAhead = void 0;
  var d = ct(), n = _e(), T = Ve(), E = Et(), A = it(), u = (function() {
    function v() {
    }
    return v.prototype.initLooksAhead = function(o) {
      this.dynamicTokensEnabled = n.has(o, "dynamicTokensEnabled") ? o.dynamicTokensEnabled : T.DEFAULT_PARSER_CONFIG.dynamicTokensEnabled, this.maxLookahead = n.has(o, "maxLookahead") ? o.maxLookahead : T.DEFAULT_PARSER_CONFIG.maxLookahead, this.lookAheadFuncsCache = n.isES2015MapSupported() ? /* @__PURE__ */ new Map() : [], n.isES2015MapSupported() ? (this.getLaFuncFromCache = this.getLaFuncFromMap, this.setLaFuncCache = this.setLaFuncCacheUsingMap) : (this.getLaFuncFromCache = this.getLaFuncFromObj, this.setLaFuncCache = this.setLaFuncUsingObj);
    }, v.prototype.preComputeLookaheadFunctions = function(o) {
      var t = this;
      n.forEach(o, function(l) {
        t.TRACE_INIT(l.name + " Rule Lookahead", function() {
          var s = A.collectMethods(l), R = s.alternation, p = s.repetition, y = s.option, f = s.repetitionMandatory, r = s.repetitionMandatoryWithSeparator, i = s.repetitionWithSeparator;
          n.forEach(R, function(a) {
            var m = a.idx === 0 ? "" : a.idx;
            t.TRACE_INIT("" + A.getProductionDslName(a) + m, function() {
              var c = d.buildLookaheadFuncForOr(a.idx, l, a.maxLookahead || t.maxLookahead, a.hasPredicates, t.dynamicTokensEnabled, t.lookAheadBuilderForAlternatives), L = E.getKeyForAutomaticLookahead(t.fullRuleNameToShort[l.name], E.OR_IDX, a.idx);
              t.setLaFuncCache(L, c);
            });
          }), n.forEach(p, function(a) {
            t.computeLookaheadFunc(l, a.idx, E.MANY_IDX, d.PROD_TYPE.REPETITION, a.maxLookahead, A.getProductionDslName(a));
          }), n.forEach(y, function(a) {
            t.computeLookaheadFunc(l, a.idx, E.OPTION_IDX, d.PROD_TYPE.OPTION, a.maxLookahead, A.getProductionDslName(a));
          }), n.forEach(f, function(a) {
            t.computeLookaheadFunc(l, a.idx, E.AT_LEAST_ONE_IDX, d.PROD_TYPE.REPETITION_MANDATORY, a.maxLookahead, A.getProductionDslName(a));
          }), n.forEach(r, function(a) {
            t.computeLookaheadFunc(l, a.idx, E.AT_LEAST_ONE_SEP_IDX, d.PROD_TYPE.REPETITION_MANDATORY_WITH_SEPARATOR, a.maxLookahead, A.getProductionDslName(a));
          }), n.forEach(i, function(a) {
            t.computeLookaheadFunc(l, a.idx, E.MANY_SEP_IDX, d.PROD_TYPE.REPETITION_WITH_SEPARATOR, a.maxLookahead, A.getProductionDslName(a));
          });
        });
      });
    }, v.prototype.computeLookaheadFunc = function(o, t, l, s, R, p) {
      var y = this;
      this.TRACE_INIT("" + p + (t === 0 ? "" : t), function() {
        var f = d.buildLookaheadFuncForOptionalProd(t, o, R || y.maxLookahead, y.dynamicTokensEnabled, s, y.lookAheadBuilderForOptional), r = E.getKeyForAutomaticLookahead(y.fullRuleNameToShort[o.name], l, t);
        y.setLaFuncCache(r, f);
      });
    }, v.prototype.lookAheadBuilderForOptional = function(o, t, l) {
      return d.buildSingleAlternativeLookaheadFunction(o, t, l);
    }, v.prototype.lookAheadBuilderForAlternatives = function(o, t, l, s) {
      return d.buildAlternativesLookAheadFunc(o, t, l, s);
    }, v.prototype.getKeyForAutomaticLookahead = function(o, t) {
      var l = this.getLastExplicitRuleShortName();
      return E.getKeyForAutomaticLookahead(l, o, t);
    }, v.prototype.getLaFuncFromCache = function(o) {
    }, v.prototype.getLaFuncFromMap = function(o) {
      return this.lookAheadFuncsCache.get(o);
    }, v.prototype.getLaFuncFromObj = function(o) {
      return this.lookAheadFuncsCache[o];
    }, v.prototype.setLaFuncCache = function(o, t) {
    }, v.prototype.setLaFuncCacheUsingMap = function(o, t) {
      this.lookAheadFuncsCache.set(o, t);
    }, v.prototype.setLaFuncUsingObj = function(o, t) {
      this.lookAheadFuncsCache[o] = t;
    }, v;
  })();
  e.LooksAhead = u;
}), er = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.addNoneTerminalToCst = e.addTerminalToCst = e.setNodeLocationFull = e.setNodeLocationOnlyOffset = void 0;
  function d(A, u) {
    isNaN(A.startOffset) === true ? (A.startOffset = u.startOffset, A.endOffset = u.endOffset) : A.endOffset < u.endOffset && (A.endOffset = u.endOffset);
  }
  e.setNodeLocationOnlyOffset = d;
  function n(A, u) {
    isNaN(A.startOffset) === true ? (A.startOffset = u.startOffset, A.startColumn = u.startColumn, A.startLine = u.startLine, A.endOffset = u.endOffset, A.endColumn = u.endColumn, A.endLine = u.endLine) : A.endOffset < u.endOffset && (A.endOffset = u.endOffset, A.endColumn = u.endColumn, A.endLine = u.endLine);
  }
  e.setNodeLocationFull = n;
  function T(A, u, v) {
    A.children[v] === void 0 ? A.children[v] = [u] : A.children[v].push(u);
  }
  e.addTerminalToCst = T;
  function E(A, u, v) {
    A.children[u] === void 0 ? A.children[u] = [v] : A.children[u].push(v);
  }
  e.addNoneTerminalToCst = E;
}), St = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.defineNameProp = e.functionName = e.classNameFromInstance = void 0;
  var d = _e();
  function n(u) {
    return E(u.constructor);
  }
  e.classNameFromInstance = n;
  var T = "name";
  function E(u) {
    var v = u.name;
    return v || "anonymous";
  }
  e.functionName = E;
  function A(u, v) {
    var o = Object.getOwnPropertyDescriptor(u, T);
    return d.isUndefined(o) || o.configurable ? (Object.defineProperty(u, T, { enumerable: false, configurable: true, writable: false, value: v }), true) : false;
  }
  e.defineNameProp = A;
}), tr = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.validateRedundantMethods = e.validateMissingCstMethods = e.validateVisitor = e.CstVisitorDefinitionError = e.createBaseVisitorConstructorWithDefaults = e.createBaseSemanticVisitorConstructor = e.defaultVisit = void 0;
  var d = _e(), n = St();
  function T(s, R) {
    for (var p = d.keys(s), y = p.length, f = 0; f < y; f++) for (var r = p[f], i = s[r], a = i.length, m = 0; m < a; m++) {
      var c = i[m];
      c.tokenTypeIdx === void 0 && this[c.name](c.children, R);
    }
  }
  e.defaultVisit = T;
  function E(s, R) {
    var p = function() {
    };
    n.defineNameProp(p, s + "BaseSemantics");
    var y = { visit: function(f, r) {
      if (d.isArray(f) && (f = f[0]), !d.isUndefined(f)) return this[f.name](f.children, r);
    }, validateVisitor: function() {
      var f = v(this, R);
      if (!d.isEmpty(f)) {
        var r = d.map(f, function(i) {
          return i.msg;
        });
        throw Error("Errors Detected in CST Visitor <" + n.functionName(this.constructor) + `>:
	` + ("" + r.join(`

`).replace(/\n/g, `
	`)));
      }
    } };
    return p.prototype = y, p.prototype.constructor = p, p._RULE_NAMES = R, p;
  }
  e.createBaseSemanticVisitorConstructor = E;
  function A(s, R, p) {
    var y = function() {
    };
    n.defineNameProp(y, s + "BaseSemanticsWithDefaults");
    var f = Object.create(p.prototype);
    return d.forEach(R, function(r) {
      f[r] = T;
    }), y.prototype = f, y.prototype.constructor = y, y;
  }
  e.createBaseVisitorConstructorWithDefaults = A;
  var u;
  (function(s) {
    s[s.REDUNDANT_METHOD = 0] = "REDUNDANT_METHOD", s[s.MISSING_METHOD = 1] = "MISSING_METHOD";
  })(u = e.CstVisitorDefinitionError || (e.CstVisitorDefinitionError = {}));
  function v(s, R) {
    var p = o(s, R), y = l(s, R);
    return p.concat(y);
  }
  e.validateVisitor = v;
  function o(s, R) {
    var p = d.map(R, function(y) {
      if (!d.isFunction(s[y])) return { msg: "Missing visitor method: <" + y + "> on " + n.functionName(s.constructor) + " CST Visitor.", type: u.MISSING_METHOD, methodName: y };
    });
    return d.compact(p);
  }
  e.validateMissingCstMethods = o;
  var t = ["constructor", "visit", "validateVisitor"];
  function l(s, R) {
    var p = [];
    for (var y in s) d.isFunction(s[y]) && !d.contains(t, y) && !d.contains(R, y) && p.push({ msg: "Redundant visitor method: <" + y + "> on " + n.functionName(s.constructor) + ` CST Visitor
There is no Grammar Rule corresponding to this method's name.
`, type: u.REDUNDANT_METHOD, methodName: y });
    return p;
  }
  e.validateRedundantMethods = l;
}), rr = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.TreeBuilder = void 0;
  var d = er(), n = _e(), T = tr(), E = Ve(), A = (function() {
    function u() {
    }
    return u.prototype.initTreeBuilder = function(v) {
      if (this.CST_STACK = [], this.outputCst = v.outputCst, this.nodeLocationTracking = n.has(v, "nodeLocationTracking") ? v.nodeLocationTracking : E.DEFAULT_PARSER_CONFIG.nodeLocationTracking, !this.outputCst) this.cstInvocationStateUpdate = n.NOOP, this.cstFinallyStateUpdate = n.NOOP, this.cstPostTerminal = n.NOOP, this.cstPostNonTerminal = n.NOOP, this.cstPostRule = n.NOOP;
      else if (/full/i.test(this.nodeLocationTracking)) this.recoveryEnabled ? (this.setNodeLocationFromToken = d.setNodeLocationFull, this.setNodeLocationFromNode = d.setNodeLocationFull, this.cstPostRule = n.NOOP, this.setInitialNodeLocation = this.setInitialNodeLocationFullRecovery) : (this.setNodeLocationFromToken = n.NOOP, this.setNodeLocationFromNode = n.NOOP, this.cstPostRule = this.cstPostRuleFull, this.setInitialNodeLocation = this.setInitialNodeLocationFullRegular);
      else if (/onlyOffset/i.test(this.nodeLocationTracking)) this.recoveryEnabled ? (this.setNodeLocationFromToken = d.setNodeLocationOnlyOffset, this.setNodeLocationFromNode = d.setNodeLocationOnlyOffset, this.cstPostRule = n.NOOP, this.setInitialNodeLocation = this.setInitialNodeLocationOnlyOffsetRecovery) : (this.setNodeLocationFromToken = n.NOOP, this.setNodeLocationFromNode = n.NOOP, this.cstPostRule = this.cstPostRuleOnlyOffset, this.setInitialNodeLocation = this.setInitialNodeLocationOnlyOffsetRegular);
      else if (/none/i.test(this.nodeLocationTracking)) this.setNodeLocationFromToken = n.NOOP, this.setNodeLocationFromNode = n.NOOP, this.cstPostRule = n.NOOP, this.setInitialNodeLocation = n.NOOP;
      else throw Error('Invalid <nodeLocationTracking> config option: "' + v.nodeLocationTracking + '"');
    }, u.prototype.setInitialNodeLocationOnlyOffsetRecovery = function(v) {
      v.location = { startOffset: NaN, endOffset: NaN };
    }, u.prototype.setInitialNodeLocationOnlyOffsetRegular = function(v) {
      v.location = { startOffset: this.LA(1).startOffset, endOffset: NaN };
    }, u.prototype.setInitialNodeLocationFullRecovery = function(v) {
      v.location = { startOffset: NaN, startLine: NaN, startColumn: NaN, endOffset: NaN, endLine: NaN, endColumn: NaN };
    }, u.prototype.setInitialNodeLocationFullRegular = function(v) {
      var o = this.LA(1);
      v.location = { startOffset: o.startOffset, startLine: o.startLine, startColumn: o.startColumn, endOffset: NaN, endLine: NaN, endColumn: NaN };
    }, u.prototype.cstInvocationStateUpdate = function(v, o) {
      var t = { name: v, children: {} };
      this.setInitialNodeLocation(t), this.CST_STACK.push(t);
    }, u.prototype.cstFinallyStateUpdate = function() {
      this.CST_STACK.pop();
    }, u.prototype.cstPostRuleFull = function(v) {
      var o = this.LA(0), t = v.location;
      t.startOffset <= o.startOffset ? (t.endOffset = o.endOffset, t.endLine = o.endLine, t.endColumn = o.endColumn) : (t.startOffset = NaN, t.startLine = NaN, t.startColumn = NaN);
    }, u.prototype.cstPostRuleOnlyOffset = function(v) {
      var o = this.LA(0), t = v.location;
      t.startOffset <= o.startOffset ? t.endOffset = o.endOffset : t.startOffset = NaN;
    }, u.prototype.cstPostTerminal = function(v, o) {
      var t = this.CST_STACK[this.CST_STACK.length - 1];
      d.addTerminalToCst(t, o, v), this.setNodeLocationFromToken(t.location, o);
    }, u.prototype.cstPostNonTerminal = function(v, o) {
      var t = this.CST_STACK[this.CST_STACK.length - 1];
      d.addNoneTerminalToCst(t, o, v), this.setNodeLocationFromNode(t.location, v.location);
    }, u.prototype.getBaseCstVisitorConstructor = function() {
      if (n.isUndefined(this.baseCstVisitorConstructor)) {
        var v = T.createBaseSemanticVisitorConstructor(this.className, n.keys(this.gastProductionsCache));
        return this.baseCstVisitorConstructor = v, v;
      }
      return this.baseCstVisitorConstructor;
    }, u.prototype.getBaseCstVisitorConstructorWithDefaults = function() {
      if (n.isUndefined(this.baseCstVisitorWithDefaultsConstructor)) {
        var v = T.createBaseVisitorConstructorWithDefaults(this.className, n.keys(this.gastProductionsCache), this.getBaseCstVisitorConstructor());
        return this.baseCstVisitorWithDefaultsConstructor = v, v;
      }
      return this.baseCstVisitorWithDefaultsConstructor;
    }, u.prototype.getLastExplicitRuleShortName = function() {
      var v = this.RULE_STACK;
      return v[v.length - 1];
    }, u.prototype.getPreviousExplicitRuleShortName = function() {
      var v = this.RULE_STACK;
      return v[v.length - 2];
    }, u.prototype.getLastExplicitRuleOccurrenceIndex = function() {
      var v = this.RULE_OCCURRENCE_STACK;
      return v[v.length - 1];
    }, u;
  })();
  e.TreeBuilder = A;
}), nr = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.LexerAdapter = void 0;
  var d = Ve(), n = (function() {
    function T() {
    }
    return T.prototype.initLexerAdapter = function() {
      this.tokVector = [], this.tokVectorLength = 0, this.currIdx = -1;
    }, Object.defineProperty(T.prototype, "input", { get: function() {
      return this.tokVector;
    }, set: function(E) {
      if (this.selfAnalysisDone !== true) throw Error("Missing <performSelfAnalysis> invocation at the end of the Parser's constructor.");
      this.reset(), this.tokVector = E, this.tokVectorLength = E.length;
    }, enumerable: false, configurable: true }), T.prototype.SKIP_TOKEN = function() {
      return this.currIdx <= this.tokVector.length - 2 ? (this.consumeToken(), this.LA(1)) : d.END_OF_FILE;
    }, T.prototype.LA = function(E) {
      var A = this.currIdx + E;
      return A < 0 || this.tokVectorLength <= A ? d.END_OF_FILE : this.tokVector[A];
    }, T.prototype.consumeToken = function() {
      this.currIdx++;
    }, T.prototype.exportLexerState = function() {
      return this.currIdx;
    }, T.prototype.importLexerState = function(E) {
      this.currIdx = E;
    }, T.prototype.resetLexerState = function() {
      this.currIdx = -1;
    }, T.prototype.moveToTerminatedState = function() {
      this.currIdx = this.tokVector.length - 1;
    }, T.prototype.getLexerPosition = function() {
      return this.exportLexerState();
    }, T;
  })();
  e.LexerAdapter = n;
}), or = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.RecognizerApi = void 0;
  var d = _e(), n = et(), T = Ve(), E = at(), A = kt(), u = Be(), v = (function() {
    function o() {
    }
    return o.prototype.ACTION = function(t) {
      return t.call(this);
    }, o.prototype.consume = function(t, l, s) {
      return this.consumeInternal(l, t, s);
    }, o.prototype.subrule = function(t, l, s) {
      return this.subruleInternal(l, t, s);
    }, o.prototype.option = function(t, l) {
      return this.optionInternal(l, t);
    }, o.prototype.or = function(t, l) {
      return this.orInternal(l, t);
    }, o.prototype.many = function(t, l) {
      return this.manyInternal(t, l);
    }, o.prototype.atLeastOne = function(t, l) {
      return this.atLeastOneInternal(t, l);
    }, o.prototype.CONSUME = function(t, l) {
      return this.consumeInternal(t, 0, l);
    }, o.prototype.CONSUME1 = function(t, l) {
      return this.consumeInternal(t, 1, l);
    }, o.prototype.CONSUME2 = function(t, l) {
      return this.consumeInternal(t, 2, l);
    }, o.prototype.CONSUME3 = function(t, l) {
      return this.consumeInternal(t, 3, l);
    }, o.prototype.CONSUME4 = function(t, l) {
      return this.consumeInternal(t, 4, l);
    }, o.prototype.CONSUME5 = function(t, l) {
      return this.consumeInternal(t, 5, l);
    }, o.prototype.CONSUME6 = function(t, l) {
      return this.consumeInternal(t, 6, l);
    }, o.prototype.CONSUME7 = function(t, l) {
      return this.consumeInternal(t, 7, l);
    }, o.prototype.CONSUME8 = function(t, l) {
      return this.consumeInternal(t, 8, l);
    }, o.prototype.CONSUME9 = function(t, l) {
      return this.consumeInternal(t, 9, l);
    }, o.prototype.SUBRULE = function(t, l) {
      return this.subruleInternal(t, 0, l);
    }, o.prototype.SUBRULE1 = function(t, l) {
      return this.subruleInternal(t, 1, l);
    }, o.prototype.SUBRULE2 = function(t, l) {
      return this.subruleInternal(t, 2, l);
    }, o.prototype.SUBRULE3 = function(t, l) {
      return this.subruleInternal(t, 3, l);
    }, o.prototype.SUBRULE4 = function(t, l) {
      return this.subruleInternal(t, 4, l);
    }, o.prototype.SUBRULE5 = function(t, l) {
      return this.subruleInternal(t, 5, l);
    }, o.prototype.SUBRULE6 = function(t, l) {
      return this.subruleInternal(t, 6, l);
    }, o.prototype.SUBRULE7 = function(t, l) {
      return this.subruleInternal(t, 7, l);
    }, o.prototype.SUBRULE8 = function(t, l) {
      return this.subruleInternal(t, 8, l);
    }, o.prototype.SUBRULE9 = function(t, l) {
      return this.subruleInternal(t, 9, l);
    }, o.prototype.OPTION = function(t) {
      return this.optionInternal(t, 0);
    }, o.prototype.OPTION1 = function(t) {
      return this.optionInternal(t, 1);
    }, o.prototype.OPTION2 = function(t) {
      return this.optionInternal(t, 2);
    }, o.prototype.OPTION3 = function(t) {
      return this.optionInternal(t, 3);
    }, o.prototype.OPTION4 = function(t) {
      return this.optionInternal(t, 4);
    }, o.prototype.OPTION5 = function(t) {
      return this.optionInternal(t, 5);
    }, o.prototype.OPTION6 = function(t) {
      return this.optionInternal(t, 6);
    }, o.prototype.OPTION7 = function(t) {
      return this.optionInternal(t, 7);
    }, o.prototype.OPTION8 = function(t) {
      return this.optionInternal(t, 8);
    }, o.prototype.OPTION9 = function(t) {
      return this.optionInternal(t, 9);
    }, o.prototype.OR = function(t) {
      return this.orInternal(t, 0);
    }, o.prototype.OR1 = function(t) {
      return this.orInternal(t, 1);
    }, o.prototype.OR2 = function(t) {
      return this.orInternal(t, 2);
    }, o.prototype.OR3 = function(t) {
      return this.orInternal(t, 3);
    }, o.prototype.OR4 = function(t) {
      return this.orInternal(t, 4);
    }, o.prototype.OR5 = function(t) {
      return this.orInternal(t, 5);
    }, o.prototype.OR6 = function(t) {
      return this.orInternal(t, 6);
    }, o.prototype.OR7 = function(t) {
      return this.orInternal(t, 7);
    }, o.prototype.OR8 = function(t) {
      return this.orInternal(t, 8);
    }, o.prototype.OR9 = function(t) {
      return this.orInternal(t, 9);
    }, o.prototype.MANY = function(t) {
      this.manyInternal(0, t);
    }, o.prototype.MANY1 = function(t) {
      this.manyInternal(1, t);
    }, o.prototype.MANY2 = function(t) {
      this.manyInternal(2, t);
    }, o.prototype.MANY3 = function(t) {
      this.manyInternal(3, t);
    }, o.prototype.MANY4 = function(t) {
      this.manyInternal(4, t);
    }, o.prototype.MANY5 = function(t) {
      this.manyInternal(5, t);
    }, o.prototype.MANY6 = function(t) {
      this.manyInternal(6, t);
    }, o.prototype.MANY7 = function(t) {
      this.manyInternal(7, t);
    }, o.prototype.MANY8 = function(t) {
      this.manyInternal(8, t);
    }, o.prototype.MANY9 = function(t) {
      this.manyInternal(9, t);
    }, o.prototype.MANY_SEP = function(t) {
      this.manySepFirstInternal(0, t);
    }, o.prototype.MANY_SEP1 = function(t) {
      this.manySepFirstInternal(1, t);
    }, o.prototype.MANY_SEP2 = function(t) {
      this.manySepFirstInternal(2, t);
    }, o.prototype.MANY_SEP3 = function(t) {
      this.manySepFirstInternal(3, t);
    }, o.prototype.MANY_SEP4 = function(t) {
      this.manySepFirstInternal(4, t);
    }, o.prototype.MANY_SEP5 = function(t) {
      this.manySepFirstInternal(5, t);
    }, o.prototype.MANY_SEP6 = function(t) {
      this.manySepFirstInternal(6, t);
    }, o.prototype.MANY_SEP7 = function(t) {
      this.manySepFirstInternal(7, t);
    }, o.prototype.MANY_SEP8 = function(t) {
      this.manySepFirstInternal(8, t);
    }, o.prototype.MANY_SEP9 = function(t) {
      this.manySepFirstInternal(9, t);
    }, o.prototype.AT_LEAST_ONE = function(t) {
      this.atLeastOneInternal(0, t);
    }, o.prototype.AT_LEAST_ONE1 = function(t) {
      return this.atLeastOneInternal(1, t);
    }, o.prototype.AT_LEAST_ONE2 = function(t) {
      this.atLeastOneInternal(2, t);
    }, o.prototype.AT_LEAST_ONE3 = function(t) {
      this.atLeastOneInternal(3, t);
    }, o.prototype.AT_LEAST_ONE4 = function(t) {
      this.atLeastOneInternal(4, t);
    }, o.prototype.AT_LEAST_ONE5 = function(t) {
      this.atLeastOneInternal(5, t);
    }, o.prototype.AT_LEAST_ONE6 = function(t) {
      this.atLeastOneInternal(6, t);
    }, o.prototype.AT_LEAST_ONE7 = function(t) {
      this.atLeastOneInternal(7, t);
    }, o.prototype.AT_LEAST_ONE8 = function(t) {
      this.atLeastOneInternal(8, t);
    }, o.prototype.AT_LEAST_ONE9 = function(t) {
      this.atLeastOneInternal(9, t);
    }, o.prototype.AT_LEAST_ONE_SEP = function(t) {
      this.atLeastOneSepFirstInternal(0, t);
    }, o.prototype.AT_LEAST_ONE_SEP1 = function(t) {
      this.atLeastOneSepFirstInternal(1, t);
    }, o.prototype.AT_LEAST_ONE_SEP2 = function(t) {
      this.atLeastOneSepFirstInternal(2, t);
    }, o.prototype.AT_LEAST_ONE_SEP3 = function(t) {
      this.atLeastOneSepFirstInternal(3, t);
    }, o.prototype.AT_LEAST_ONE_SEP4 = function(t) {
      this.atLeastOneSepFirstInternal(4, t);
    }, o.prototype.AT_LEAST_ONE_SEP5 = function(t) {
      this.atLeastOneSepFirstInternal(5, t);
    }, o.prototype.AT_LEAST_ONE_SEP6 = function(t) {
      this.atLeastOneSepFirstInternal(6, t);
    }, o.prototype.AT_LEAST_ONE_SEP7 = function(t) {
      this.atLeastOneSepFirstInternal(7, t);
    }, o.prototype.AT_LEAST_ONE_SEP8 = function(t) {
      this.atLeastOneSepFirstInternal(8, t);
    }, o.prototype.AT_LEAST_ONE_SEP9 = function(t) {
      this.atLeastOneSepFirstInternal(9, t);
    }, o.prototype.RULE = function(t, l, s) {
      if (s === void 0 && (s = T.DEFAULT_RULE_CONFIG), d.contains(this.definedRulesNames, t)) {
        var R = E.defaultGrammarValidatorErrorProvider.buildDuplicateRuleNameError({ topLevelRule: t, grammarName: this.className }), p = { message: R, type: T.ParserDefinitionErrorType.DUPLICATE_RULE_NAME, ruleName: t };
        this.definitionErrors.push(p);
      }
      this.definedRulesNames.push(t);
      var y = this.defineRule(t, l, s);
      return this[t] = y, y;
    }, o.prototype.OVERRIDE_RULE = function(t, l, s) {
      s === void 0 && (s = T.DEFAULT_RULE_CONFIG);
      var R = [];
      R = R.concat(A.validateRuleIsOverridden(t, this.definedRulesNames, this.className)), this.definitionErrors = this.definitionErrors.concat(R);
      var p = this.defineRule(t, l, s);
      return this[t] = p, p;
    }, o.prototype.BACKTRACK = function(t, l) {
      return function() {
        this.isBackTrackingStack.push(1);
        var s = this.saveRecogState();
        try {
          return t.apply(this, l), true;
        } catch (R) {
          if (n.isRecognitionException(R)) return false;
          throw R;
        } finally {
          this.reloadRecogState(s), this.isBackTrackingStack.pop();
        }
      };
    }, o.prototype.getGAstProductions = function() {
      return this.gastProductionsCache;
    }, o.prototype.getSerializedGastProductions = function() {
      return u.serializeGrammar(d.values(this.gastProductionsCache));
    }, o;
  })();
  e.RecognizerApi = v;
}), ir = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.RecognizerEngine = void 0;
  var d = _e(), n = Et(), T = et(), E = ct(), A = st(), u = Ve(), v = _t(), o = He(), t = Qe(), l = St(), s = (function() {
    function R() {
    }
    return R.prototype.initRecognizerEngine = function(p, y) {
      if (this.className = l.classNameFromInstance(this), this.shortRuleNameToFull = {}, this.fullRuleNameToShort = {}, this.ruleShortNameIdx = 256, this.tokenMatcher = t.tokenStructuredMatcherNoCategories, this.definedRulesNames = [], this.tokensMap = {}, this.isBackTrackingStack = [], this.RULE_STACK = [], this.RULE_OCCURRENCE_STACK = [], this.gastProductionsCache = {}, d.has(y, "serializedGrammar")) throw Error(`The Parser's configuration can no longer contain a <serializedGrammar> property.
	See: https://chevrotain.io/docs/changes/BREAKING_CHANGES.html#_6-0-0
	For Further details.`);
      if (d.isArray(p)) {
        if (d.isEmpty(p)) throw Error(`A Token Vocabulary cannot be empty.
	Note that the first argument for the parser constructor
	is no longer a Token vector (since v4.0).`);
        if (typeof p[0].startOffset == "number") throw Error(`The Parser constructor no longer accepts a token vector as the first argument.
	See: https://chevrotain.io/docs/changes/BREAKING_CHANGES.html#_4-0-0
	For Further details.`);
      }
      if (d.isArray(p)) this.tokensMap = d.reduce(p, function(a, m) {
        return a[m.name] = m, a;
      }, {});
      else if (d.has(p, "modes") && d.every(d.flatten(d.values(p.modes)), t.isTokenType)) {
        var f = d.flatten(d.values(p.modes)), r = d.uniq(f);
        this.tokensMap = d.reduce(r, function(a, m) {
          return a[m.name] = m, a;
        }, {});
      } else if (d.isObject(p)) this.tokensMap = d.cloneObj(p);
      else throw new Error("<tokensDictionary> argument must be An Array of Token constructors, A dictionary of Token constructors or an IMultiModeLexerDefinition");
      this.tokensMap.EOF = o.EOF;
      var i = d.every(d.values(p), function(a) {
        return d.isEmpty(a.categoryMatches);
      });
      this.tokenMatcher = i ? t.tokenStructuredMatcherNoCategories : t.tokenStructuredMatcher, t.augmentTokenTypes(d.values(this.tokensMap));
    }, R.prototype.defineRule = function(p, y, f) {
      if (this.selfAnalysisDone) throw Error("Grammar rule <" + p + `> may not be defined after the 'performSelfAnalysis' method has been called'
Make sure that all grammar rule definitions are done before 'performSelfAnalysis' is called.`);
      var r = d.has(f, "resyncEnabled") ? f.resyncEnabled : u.DEFAULT_RULE_CONFIG.resyncEnabled, i = d.has(f, "recoveryValueFunc") ? f.recoveryValueFunc : u.DEFAULT_RULE_CONFIG.recoveryValueFunc, a = this.ruleShortNameIdx << n.BITS_FOR_METHOD_TYPE + n.BITS_FOR_OCCURRENCE_IDX;
      this.ruleShortNameIdx++, this.shortRuleNameToFull[a] = p, this.fullRuleNameToShort[p] = a;
      function m(U) {
        try {
          if (this.outputCst === true) {
            y.apply(this, U);
            var F = this.CST_STACK[this.CST_STACK.length - 1];
            return this.cstPostRule(F), F;
          } else return y.apply(this, U);
        } catch (H) {
          return this.invokeRuleCatch(H, r, i);
        } finally {
          this.ruleFinallyStateUpdate();
        }
      }
      var c = function(U, F) {
        return U === void 0 && (U = 0), this.ruleInvocationStateUpdate(a, p, U), m.call(this, F);
      }, L = "ruleName";
      return c[L] = p, c.originalGrammarAction = y, c;
    }, R.prototype.invokeRuleCatch = function(p, y, f) {
      var r = this.RULE_STACK.length === 1, i = y && !this.isBackTracking() && this.recoveryEnabled;
      if (T.isRecognitionException(p)) {
        var a = p;
        if (i) {
          var m = this.findReSyncTokenType();
          if (this.isInCurrentRuleReSyncSet(m)) if (a.resyncedTokens = this.reSyncTo(m), this.outputCst) {
            var c = this.CST_STACK[this.CST_STACK.length - 1];
            return c.recoveredNode = true, c;
          } else return f();
          else {
            if (this.outputCst) {
              var c = this.CST_STACK[this.CST_STACK.length - 1];
              c.recoveredNode = true, a.partialCstResult = c;
            }
            throw a;
          }
        } else {
          if (r) return this.moveToTerminatedState(), f();
          throw a;
        }
      } else throw p;
    }, R.prototype.optionInternal = function(p, y) {
      var f = this.getKeyForAutomaticLookahead(n.OPTION_IDX, y);
      return this.optionInternalLogic(p, y, f);
    }, R.prototype.optionInternalLogic = function(p, y, f) {
      var r = this, i = this.getLaFuncFromCache(f), a, m;
      if (p.DEF !== void 0) {
        if (a = p.DEF, m = p.GATE, m !== void 0) {
          var c = i;
          i = function() {
            return m.call(r) && c.call(r);
          };
        }
      } else a = p;
      if (i.call(this) === true) return a.call(this);
    }, R.prototype.atLeastOneInternal = function(p, y) {
      var f = this.getKeyForAutomaticLookahead(n.AT_LEAST_ONE_IDX, p);
      return this.atLeastOneInternalLogic(p, y, f);
    }, R.prototype.atLeastOneInternalLogic = function(p, y, f) {
      var r = this, i = this.getLaFuncFromCache(f), a, m;
      if (y.DEF !== void 0) {
        if (a = y.DEF, m = y.GATE, m !== void 0) {
          var c = i;
          i = function() {
            return m.call(r) && c.call(r);
          };
        }
      } else a = y;
      if (i.call(this) === true) for (var L = this.doSingleRepetition(a); i.call(this) === true && L === true; ) L = this.doSingleRepetition(a);
      else throw this.raiseEarlyExitException(p, E.PROD_TYPE.REPETITION_MANDATORY, y.ERR_MSG);
      this.attemptInRepetitionRecovery(this.atLeastOneInternal, [p, y], i, n.AT_LEAST_ONE_IDX, p, A.NextTerminalAfterAtLeastOneWalker);
    }, R.prototype.atLeastOneSepFirstInternal = function(p, y) {
      var f = this.getKeyForAutomaticLookahead(n.AT_LEAST_ONE_SEP_IDX, p);
      this.atLeastOneSepFirstInternalLogic(p, y, f);
    }, R.prototype.atLeastOneSepFirstInternalLogic = function(p, y, f) {
      var r = this, i = y.DEF, a = y.SEP, m = this.getLaFuncFromCache(f);
      if (m.call(this) === true) {
        i.call(this);
        for (var c = function() {
          return r.tokenMatcher(r.LA(1), a);
        }; this.tokenMatcher(this.LA(1), a) === true; ) this.CONSUME(a), i.call(this);
        this.attemptInRepetitionRecovery(this.repetitionSepSecondInternal, [p, a, c, i, A.NextTerminalAfterAtLeastOneSepWalker], c, n.AT_LEAST_ONE_SEP_IDX, p, A.NextTerminalAfterAtLeastOneSepWalker);
      } else throw this.raiseEarlyExitException(p, E.PROD_TYPE.REPETITION_MANDATORY_WITH_SEPARATOR, y.ERR_MSG);
    }, R.prototype.manyInternal = function(p, y) {
      var f = this.getKeyForAutomaticLookahead(n.MANY_IDX, p);
      return this.manyInternalLogic(p, y, f);
    }, R.prototype.manyInternalLogic = function(p, y, f) {
      var r = this, i = this.getLaFuncFromCache(f), a, m;
      if (y.DEF !== void 0) {
        if (a = y.DEF, m = y.GATE, m !== void 0) {
          var c = i;
          i = function() {
            return m.call(r) && c.call(r);
          };
        }
      } else a = y;
      for (var L = true; i.call(this) === true && L === true; ) L = this.doSingleRepetition(a);
      this.attemptInRepetitionRecovery(this.manyInternal, [p, y], i, n.MANY_IDX, p, A.NextTerminalAfterManyWalker, L);
    }, R.prototype.manySepFirstInternal = function(p, y) {
      var f = this.getKeyForAutomaticLookahead(n.MANY_SEP_IDX, p);
      this.manySepFirstInternalLogic(p, y, f);
    }, R.prototype.manySepFirstInternalLogic = function(p, y, f) {
      var r = this, i = y.DEF, a = y.SEP, m = this.getLaFuncFromCache(f);
      if (m.call(this) === true) {
        i.call(this);
        for (var c = function() {
          return r.tokenMatcher(r.LA(1), a);
        }; this.tokenMatcher(this.LA(1), a) === true; ) this.CONSUME(a), i.call(this);
        this.attemptInRepetitionRecovery(this.repetitionSepSecondInternal, [p, a, c, i, A.NextTerminalAfterManySepWalker], c, n.MANY_SEP_IDX, p, A.NextTerminalAfterManySepWalker);
      }
    }, R.prototype.repetitionSepSecondInternal = function(p, y, f, r, i) {
      for (; f(); ) this.CONSUME(y), r.call(this);
      this.attemptInRepetitionRecovery(this.repetitionSepSecondInternal, [p, y, f, r, i], f, n.AT_LEAST_ONE_SEP_IDX, p, i);
    }, R.prototype.doSingleRepetition = function(p) {
      var y = this.getLexerPosition();
      p.call(this);
      var f = this.getLexerPosition();
      return f > y;
    }, R.prototype.orInternal = function(p, y) {
      var f = this.getKeyForAutomaticLookahead(n.OR_IDX, y), r = d.isArray(p) ? p : p.DEF, i = this.getLaFuncFromCache(f), a = i.call(this, r);
      if (a !== void 0) {
        var m = r[a];
        return m.ALT.call(this);
      }
      this.raiseNoAltException(y, p.ERR_MSG);
    }, R.prototype.ruleFinallyStateUpdate = function() {
      if (this.RULE_STACK.pop(), this.RULE_OCCURRENCE_STACK.pop(), this.cstFinallyStateUpdate(), this.RULE_STACK.length === 0 && this.isAtEndOfInput() === false) {
        var p = this.LA(1), y = this.errorMessageProvider.buildNotAllInputParsedMessage({ firstRedundant: p, ruleName: this.getCurrRuleFullName() });
        this.SAVE_ERROR(new T.NotAllInputParsedException(y, p));
      }
    }, R.prototype.subruleInternal = function(p, y, f) {
      var r;
      try {
        var i = f !== void 0 ? f.ARGS : void 0;
        return r = p.call(this, y, i), this.cstPostNonTerminal(r, f !== void 0 && f.LABEL !== void 0 ? f.LABEL : p.ruleName), r;
      } catch (a) {
        this.subruleInternalError(a, f, p.ruleName);
      }
    }, R.prototype.subruleInternalError = function(p, y, f) {
      throw T.isRecognitionException(p) && p.partialCstResult !== void 0 && (this.cstPostNonTerminal(p.partialCstResult, y !== void 0 && y.LABEL !== void 0 ? y.LABEL : f), delete p.partialCstResult), p;
    }, R.prototype.consumeInternal = function(p, y, f) {
      var r;
      try {
        var i = this.LA(1);
        this.tokenMatcher(i, p) === true ? (this.consumeToken(), r = i) : this.consumeInternalError(p, i, f);
      } catch (a) {
        r = this.consumeInternalRecovery(p, y, a);
      }
      return this.cstPostTerminal(f !== void 0 && f.LABEL !== void 0 ? f.LABEL : p.name, r), r;
    }, R.prototype.consumeInternalError = function(p, y, f) {
      var r, i = this.LA(0);
      throw f !== void 0 && f.ERR_MSG ? r = f.ERR_MSG : r = this.errorMessageProvider.buildMismatchTokenMessage({ expected: p, actual: y, previous: i, ruleName: this.getCurrRuleFullName() }), this.SAVE_ERROR(new T.MismatchedTokenException(r, y, i));
    }, R.prototype.consumeInternalRecovery = function(p, y, f) {
      if (this.recoveryEnabled && f.name === "MismatchedTokenException" && !this.isBackTracking()) {
        var r = this.getFollowsForInRuleRecovery(p, y);
        try {
          return this.tryInRuleRecovery(p, r);
        } catch (i) {
          throw i.name === v.IN_RULE_RECOVERY_EXCEPTION ? f : i;
        }
      } else throw f;
    }, R.prototype.saveRecogState = function() {
      var p = this.errors, y = d.cloneArr(this.RULE_STACK);
      return { errors: p, lexerState: this.exportLexerState(), RULE_STACK: y, CST_STACK: this.CST_STACK };
    }, R.prototype.reloadRecogState = function(p) {
      this.errors = p.errors, this.importLexerState(p.lexerState), this.RULE_STACK = p.RULE_STACK;
    }, R.prototype.ruleInvocationStateUpdate = function(p, y, f) {
      this.RULE_OCCURRENCE_STACK.push(f), this.RULE_STACK.push(p), this.cstInvocationStateUpdate(y, p);
    }, R.prototype.isBackTracking = function() {
      return this.isBackTrackingStack.length !== 0;
    }, R.prototype.getCurrRuleFullName = function() {
      var p = this.getLastExplicitRuleShortName();
      return this.shortRuleNameToFull[p];
    }, R.prototype.shortRuleNameToFullName = function(p) {
      return this.shortRuleNameToFull[p];
    }, R.prototype.isAtEndOfInput = function() {
      return this.tokenMatcher(this.LA(1), o.EOF);
    }, R.prototype.reset = function() {
      this.resetLexerState(), this.isBackTrackingStack = [], this.errors = [], this.RULE_STACK = [], this.CST_STACK = [], this.RULE_OCCURRENCE_STACK = [];
    }, R;
  })();
  e.RecognizerEngine = s;
}), ar = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.ErrorHandler = void 0;
  var d = et(), n = _e(), T = ct(), E = Ve(), A = (function() {
    function u() {
    }
    return u.prototype.initErrorHandler = function(v) {
      this._errors = [], this.errorMessageProvider = n.has(v, "errorMessageProvider") ? v.errorMessageProvider : E.DEFAULT_PARSER_CONFIG.errorMessageProvider;
    }, u.prototype.SAVE_ERROR = function(v) {
      if (d.isRecognitionException(v)) return v.context = { ruleStack: this.getHumanReadableRuleStack(), ruleOccurrenceStack: n.cloneArr(this.RULE_OCCURRENCE_STACK) }, this._errors.push(v), v;
      throw Error("Trying to save an Error which is not a RecognitionException");
    }, Object.defineProperty(u.prototype, "errors", { get: function() {
      return n.cloneArr(this._errors);
    }, set: function(v) {
      this._errors = v;
    }, enumerable: false, configurable: true }), u.prototype.raiseEarlyExitException = function(v, o, t) {
      for (var l = this.getCurrRuleFullName(), s = this.getGAstProductions()[l], R = T.getLookaheadPathsForOptionalProd(v, s, o, this.maxLookahead), p = R[0], y = [], f = 1; f <= this.maxLookahead; f++) y.push(this.LA(f));
      var r = this.errorMessageProvider.buildEarlyExitMessage({ expectedIterationPaths: p, actual: y, previous: this.LA(0), customUserDescription: t, ruleName: l });
      throw this.SAVE_ERROR(new d.EarlyExitException(r, this.LA(1), this.LA(0)));
    }, u.prototype.raiseNoAltException = function(v, o) {
      for (var t = this.getCurrRuleFullName(), l = this.getGAstProductions()[t], s = T.getLookaheadPathsForOr(v, l, this.maxLookahead), R = [], p = 1; p <= this.maxLookahead; p++) R.push(this.LA(p));
      var y = this.LA(0), f = this.errorMessageProvider.buildNoViableAltMessage({ expectedPathsPerAlt: s, actual: R, previous: y, customUserDescription: o, ruleName: this.getCurrRuleFullName() });
      throw this.SAVE_ERROR(new d.NoViableAltException(f, this.LA(1), y));
    }, u;
  })();
  e.ErrorHandler = A;
}), sr = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.ContentAssist = void 0;
  var d = st(), n = _e(), T = (function() {
    function E() {
    }
    return E.prototype.initContentAssist = function() {
    }, E.prototype.computeContentAssist = function(A, u) {
      var v = this.gastProductionsCache[A];
      if (n.isUndefined(v)) throw Error("Rule ->" + A + "<- does not exist in this grammar.");
      return d.nextPossibleTokensAfter([v], u, this.tokenMatcher, this.maxLookahead);
    }, E.prototype.getNextPossibleTokenTypes = function(A) {
      var u = n.first(A.ruleStack), v = this.getGAstProductions(), o = v[u], t = new d.NextAfterTokenWalker(o, A).startWalking();
      return t;
    }, E;
  })();
  e.ContentAssist = T;
}), cr = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.GastRecorder = void 0;
  var d = _e(), n = Be(), T = ot(), E = Qe(), A = He(), u = Ve(), v = Et(), o = { description: "This Object indicates the Parser is during Recording Phase" };
  Object.freeze(o);
  var t = true, l = Math.pow(2, v.BITS_FOR_OCCURRENCE_IDX) - 1, s = A.createToken({ name: "RECORDING_PHASE_TOKEN", pattern: T.Lexer.NA });
  E.augmentTokenTypes([s]);
  var R = A.createTokenInstance(s, `This IToken indicates the Parser is in Recording Phase
	See: https://chevrotain.io/docs/guide/internals.html#grammar-recording for details`, -1, -1, -1, -1, -1, -1);
  Object.freeze(R);
  var p = { name: `This CSTNode indicates the Parser is in Recording Phase
	See: https://chevrotain.io/docs/guide/internals.html#grammar-recording for details`, children: {} }, y = (function() {
    function m() {
    }
    return m.prototype.initGastRecorder = function(c) {
      this.recordingProdStack = [], this.RECORDING_PHASE = false;
    }, m.prototype.enableRecording = function() {
      var c = this;
      this.RECORDING_PHASE = true, this.TRACE_INIT("Enable Recording", function() {
        for (var L = function(F) {
          var H = F > 0 ? F : "";
          c["CONSUME" + H] = function(N, B) {
            return this.consumeInternalRecord(N, F, B);
          }, c["SUBRULE" + H] = function(N, B) {
            return this.subruleInternalRecord(N, F, B);
          }, c["OPTION" + H] = function(N) {
            return this.optionInternalRecord(N, F);
          }, c["OR" + H] = function(N) {
            return this.orInternalRecord(N, F);
          }, c["MANY" + H] = function(N) {
            this.manyInternalRecord(F, N);
          }, c["MANY_SEP" + H] = function(N) {
            this.manySepFirstInternalRecord(F, N);
          }, c["AT_LEAST_ONE" + H] = function(N) {
            this.atLeastOneInternalRecord(F, N);
          }, c["AT_LEAST_ONE_SEP" + H] = function(N) {
            this.atLeastOneSepFirstInternalRecord(F, N);
          };
        }, U = 0; U < 10; U++) L(U);
        c.consume = function(F, H, N) {
          return this.consumeInternalRecord(H, F, N);
        }, c.subrule = function(F, H, N) {
          return this.subruleInternalRecord(H, F, N);
        }, c.option = function(F, H) {
          return this.optionInternalRecord(H, F);
        }, c.or = function(F, H) {
          return this.orInternalRecord(H, F);
        }, c.many = function(F, H) {
          this.manyInternalRecord(F, H);
        }, c.atLeastOne = function(F, H) {
          this.atLeastOneInternalRecord(F, H);
        }, c.ACTION = c.ACTION_RECORD, c.BACKTRACK = c.BACKTRACK_RECORD, c.LA = c.LA_RECORD;
      });
    }, m.prototype.disableRecording = function() {
      var c = this;
      this.RECORDING_PHASE = false, this.TRACE_INIT("Deleting Recording methods", function() {
        for (var L = 0; L < 10; L++) {
          var U = L > 0 ? L : "";
          delete c["CONSUME" + U], delete c["SUBRULE" + U], delete c["OPTION" + U], delete c["OR" + U], delete c["MANY" + U], delete c["MANY_SEP" + U], delete c["AT_LEAST_ONE" + U], delete c["AT_LEAST_ONE_SEP" + U];
        }
        delete c.consume, delete c.subrule, delete c.option, delete c.or, delete c.many, delete c.atLeastOne, delete c.ACTION, delete c.BACKTRACK, delete c.LA;
      });
    }, m.prototype.ACTION_RECORD = function(c) {
    }, m.prototype.BACKTRACK_RECORD = function(c, L) {
      return function() {
        return true;
      };
    }, m.prototype.LA_RECORD = function(c) {
      return u.END_OF_FILE;
    }, m.prototype.topLevelRuleRecord = function(c, L) {
      try {
        var U = new n.Rule({ definition: [], name: c });
        return U.name = c, this.recordingProdStack.push(U), L.call(this), this.recordingProdStack.pop(), U;
      } catch (F) {
        if (F.KNOWN_RECORDER_ERROR !== true) try {
          F.message = F.message + `
	 This error was thrown during the "grammar recording phase" For more info see:
	https://chevrotain.io/docs/guide/internals.html#grammar-recording`;
        } catch {
          throw F;
        }
        throw F;
      }
    }, m.prototype.optionInternalRecord = function(c, L) {
      return f.call(this, n.Option, c, L);
    }, m.prototype.atLeastOneInternalRecord = function(c, L) {
      f.call(this, n.RepetitionMandatory, L, c);
    }, m.prototype.atLeastOneSepFirstInternalRecord = function(c, L) {
      f.call(this, n.RepetitionMandatoryWithSeparator, L, c, t);
    }, m.prototype.manyInternalRecord = function(c, L) {
      f.call(this, n.Repetition, L, c);
    }, m.prototype.manySepFirstInternalRecord = function(c, L) {
      f.call(this, n.RepetitionWithSeparator, L, c, t);
    }, m.prototype.orInternalRecord = function(c, L) {
      return r.call(this, c, L);
    }, m.prototype.subruleInternalRecord = function(c, L, U) {
      if (a(L), !c || d.has(c, "ruleName") === false) {
        var F = new Error("<SUBRULE" + i(L) + "> argument is invalid" + (" expecting a Parser method reference but got: <" + JSON.stringify(c) + ">") + (`
 inside top level rule: <` + this.recordingProdStack[0].name + ">"));
        throw F.KNOWN_RECORDER_ERROR = true, F;
      }
      var H = d.peek(this.recordingProdStack), N = c.ruleName, B = new n.NonTerminal({ idx: L, nonTerminalName: N, referencedRule: void 0 });
      return H.definition.push(B), this.outputCst ? p : o;
    }, m.prototype.consumeInternalRecord = function(c, L, U) {
      if (a(L), !E.hasShortKeyProperty(c)) {
        var F = new Error("<CONSUME" + i(L) + "> argument is invalid" + (" expecting a TokenType reference but got: <" + JSON.stringify(c) + ">") + (`
 inside top level rule: <` + this.recordingProdStack[0].name + ">"));
        throw F.KNOWN_RECORDER_ERROR = true, F;
      }
      var H = d.peek(this.recordingProdStack), N = new n.Terminal({ idx: L, terminalType: c });
      return H.definition.push(N), R;
    }, m;
  })();
  e.GastRecorder = y;
  function f(m, c, L, U) {
    U === void 0 && (U = false), a(L);
    var F = d.peek(this.recordingProdStack), H = d.isFunction(c) ? c : c.DEF, N = new m({ definition: [], idx: L });
    return U && (N.separator = c.SEP), d.has(c, "MAX_LOOKAHEAD") && (N.maxLookahead = c.MAX_LOOKAHEAD), this.recordingProdStack.push(N), H.call(this), F.definition.push(N), this.recordingProdStack.pop(), o;
  }
  function r(m, c) {
    var L = this;
    a(c);
    var U = d.peek(this.recordingProdStack), F = d.isArray(m) === false, H = F === false ? m : m.DEF, N = new n.Alternation({ definition: [], idx: c, ignoreAmbiguities: F && m.IGNORE_AMBIGUITIES === true });
    d.has(m, "MAX_LOOKAHEAD") && (N.maxLookahead = m.MAX_LOOKAHEAD);
    var B = d.some(H, function(C) {
      return d.isFunction(C.GATE);
    });
    return N.hasPredicates = B, U.definition.push(N), d.forEach(H, function(C) {
      var k = new n.Alternative({ definition: [] });
      N.definition.push(k), d.has(C, "IGNORE_AMBIGUITIES") ? k.ignoreAmbiguities = C.IGNORE_AMBIGUITIES : d.has(C, "GATE") && (k.ignoreAmbiguities = true), L.recordingProdStack.push(k), C.ALT.call(L), L.recordingProdStack.pop();
    }), o;
  }
  function i(m) {
    return m === 0 ? "" : "" + m;
  }
  function a(m) {
    if (m < 0 || m > l) {
      var c = new Error("Invalid DSL Method idx value: <" + m + `>
	` + ("Idx value must be a none negative value smaller than " + (l + 1)));
      throw c.KNOWN_RECORDER_ERROR = true, c;
    }
  }
}), ur = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.PerformanceTracer = void 0;
  var d = _e(), n = Ve(), T = (function() {
    function E() {
    }
    return E.prototype.initPerformanceTracer = function(A) {
      if (d.has(A, "traceInitPerf")) {
        var u = A.traceInitPerf, v = typeof u == "number";
        this.traceInitMaxIdent = v ? u : 1 / 0, this.traceInitPerf = v ? u > 0 : u;
      } else this.traceInitMaxIdent = 0, this.traceInitPerf = n.DEFAULT_PARSER_CONFIG.traceInitPerf;
      this.traceInitIndent = -1;
    }, E.prototype.TRACE_INIT = function(A, u) {
      if (this.traceInitPerf === true) {
        this.traceInitIndent++;
        var v = new Array(this.traceInitIndent + 1).join("	");
        this.traceInitIndent < this.traceInitMaxIdent && console.log(`\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680} ~ \x1B[32mVRMLLoader-CvXce0li.js:\x1B[34m4220\x1B[0m
`, 'v + "--> <" + I + ">" =', v + "--> <" + A + ">");
        var o = d.timer(u), t = o.time, l = o.value, s = t > 10 ? console.warn : console.log;
        return this.traceInitIndent < this.traceInitMaxIdent && s(v + "<-- <" + A + "> time: " + t + "ms"), this.traceInitIndent--, l;
      } else return u();
    }, E;
  })();
  e.PerformanceTracer = T;
}), lr = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.applyMixins = void 0;
  function d(n, T) {
    T.forEach(function(E) {
      var A = E.prototype;
      Object.getOwnPropertyNames(A).forEach(function(u) {
        if (u !== "constructor") {
          var v = Object.getOwnPropertyDescriptor(A, u);
          v && (v.get || v.set) ? Object.defineProperty(n.prototype, u, v) : n.prototype[u] = E.prototype[u];
        }
      });
    });
  }
  e.applyMixins = d;
}), Ve = ye((e) => {
  var d = e && e.__extends || /* @__PURE__ */ (function() {
    var U = function(F, H) {
      return U = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(N, B) {
        N.__proto__ = B;
      } || function(N, B) {
        for (var C in B) Object.prototype.hasOwnProperty.call(B, C) && (N[C] = B[C]);
      }, U(F, H);
    };
    return function(F, H) {
      if (typeof H != "function" && H !== null) throw new TypeError("Class extends value " + String(H) + " is not a constructor or null");
      U(F, H);
      function N() {
        this.constructor = F;
      }
      F.prototype = H === null ? Object.create(H) : (N.prototype = H.prototype, new N());
    };
  })();
  Object.defineProperty(e, "__esModule", { value: true }), e.EmbeddedActionsParser = e.CstParser = e.Parser = e.EMPTY_ALT = e.ParserDefinitionErrorType = e.DEFAULT_RULE_CONFIG = e.DEFAULT_PARSER_CONFIG = e.END_OF_FILE = void 0;
  var n = _e(), T = Jt(), E = He(), A = at(), u = Qt(), v = _t(), o = Zt(), t = rr(), l = nr(), s = or(), R = ir(), p = ar(), y = sr(), f = cr(), r = ur(), i = lr();
  e.END_OF_FILE = E.createTokenInstance(E.EOF, "", NaN, NaN, NaN, NaN, NaN, NaN), Object.freeze(e.END_OF_FILE), e.DEFAULT_PARSER_CONFIG = Object.freeze({ recoveryEnabled: false, maxLookahead: 3, dynamicTokensEnabled: false, outputCst: true, errorMessageProvider: A.defaultParserErrorProvider, nodeLocationTracking: "none", traceInitPerf: false, skipValidations: false }), e.DEFAULT_RULE_CONFIG = Object.freeze({ recoveryValueFunc: function() {
  }, resyncEnabled: true }), (function(U) {
    U[U.INVALID_RULE_NAME = 0] = "INVALID_RULE_NAME", U[U.DUPLICATE_RULE_NAME = 1] = "DUPLICATE_RULE_NAME", U[U.INVALID_RULE_OVERRIDE = 2] = "INVALID_RULE_OVERRIDE", U[U.DUPLICATE_PRODUCTIONS = 3] = "DUPLICATE_PRODUCTIONS", U[U.UNRESOLVED_SUBRULE_REF = 4] = "UNRESOLVED_SUBRULE_REF", U[U.LEFT_RECURSION = 5] = "LEFT_RECURSION", U[U.NONE_LAST_EMPTY_ALT = 6] = "NONE_LAST_EMPTY_ALT", U[U.AMBIGUOUS_ALTS = 7] = "AMBIGUOUS_ALTS", U[U.CONFLICT_TOKENS_RULES_NAMESPACE = 8] = "CONFLICT_TOKENS_RULES_NAMESPACE", U[U.INVALID_TOKEN_NAME = 9] = "INVALID_TOKEN_NAME", U[U.NO_NON_EMPTY_LOOKAHEAD = 10] = "NO_NON_EMPTY_LOOKAHEAD", U[U.AMBIGUOUS_PREFIX_ALTS = 11] = "AMBIGUOUS_PREFIX_ALTS", U[U.TOO_MANY_ALTS = 12] = "TOO_MANY_ALTS";
  })(e.ParserDefinitionErrorType || (e.ParserDefinitionErrorType = {}));
  function a(U) {
    return U === void 0 && (U = void 0), function() {
      return U;
    };
  }
  e.EMPTY_ALT = a;
  var m = (function() {
    function U(F, H) {
      this.definitionErrors = [], this.selfAnalysisDone = false;
      var N = this;
      if (N.initErrorHandler(H), N.initLexerAdapter(), N.initLooksAhead(H), N.initRecognizerEngine(F, H), N.initRecoverable(H), N.initTreeBuilder(H), N.initContentAssist(), N.initGastRecorder(H), N.initPerformanceTracer(H), n.has(H, "ignoredIssues")) throw new Error(`The <ignoredIssues> IParserConfig property has been deprecated.
	Please use the <IGNORE_AMBIGUITIES> flag on the relevant DSL method instead.
	See: https://chevrotain.io/docs/guide/resolving_grammar_errors.html#IGNORING_AMBIGUITIES
	For further details.`);
      this.skipValidations = n.has(H, "skipValidations") ? H.skipValidations : e.DEFAULT_PARSER_CONFIG.skipValidations;
    }
    return U.performSelfAnalysis = function(F) {
      throw Error("The **static** `performSelfAnalysis` method has been deprecated.	\nUse the **instance** method with the same name instead.");
    }, U.prototype.performSelfAnalysis = function() {
      var F = this;
      this.TRACE_INIT("performSelfAnalysis", function() {
        var H;
        F.selfAnalysisDone = true;
        var N = F.className;
        F.TRACE_INIT("toFastProps", function() {
          n.toFastProperties(F);
        }), F.TRACE_INIT("Grammar Recording", function() {
          try {
            F.enableRecording(), n.forEach(F.definedRulesNames, function(C) {
              var k = F[C], x = k.originalGrammarAction, P = void 0;
              F.TRACE_INIT(C + " Rule", function() {
                P = F.topLevelRuleRecord(C, x);
              }), F.gastProductionsCache[C] = P;
            });
          } finally {
            F.disableRecording();
          }
        });
        var B = [];
        if (F.TRACE_INIT("Grammar Resolving", function() {
          B = u.resolveGrammar({ rules: n.values(F.gastProductionsCache) }), F.definitionErrors = F.definitionErrors.concat(B);
        }), F.TRACE_INIT("Grammar Validations", function() {
          if (n.isEmpty(B) && F.skipValidations === false) {
            var C = u.validateGrammar({ rules: n.values(F.gastProductionsCache), maxLookahead: F.maxLookahead, tokenTypes: n.values(F.tokensMap), errMsgProvider: A.defaultGrammarValidatorErrorProvider, grammarName: N });
            F.definitionErrors = F.definitionErrors.concat(C);
          }
        }), n.isEmpty(F.definitionErrors) && (F.recoveryEnabled && F.TRACE_INIT("computeAllProdsFollows", function() {
          var C = T.computeAllProdsFollows(n.values(F.gastProductionsCache));
          F.resyncFollows = C;
        }), F.TRACE_INIT("ComputeLookaheadFunctions", function() {
          F.preComputeLookaheadFunctions(n.values(F.gastProductionsCache));
        })), !U.DEFER_DEFINITION_ERRORS_HANDLING && !n.isEmpty(F.definitionErrors)) throw H = n.map(F.definitionErrors, function(C) {
          return C.message;
        }), new Error(`Parser Definition Errors detected:
 ` + H.join(`
-------------------------------
`));
      });
    }, U.DEFER_DEFINITION_ERRORS_HANDLING = false, U;
  })();
  e.Parser = m, i.applyMixins(m, [v.Recoverable, o.LooksAhead, t.TreeBuilder, l.LexerAdapter, R.RecognizerEngine, s.RecognizerApi, p.ErrorHandler, y.ContentAssist, f.GastRecorder, r.PerformanceTracer]);
  var c = (function(U) {
    d(F, U);
    function F(H, N) {
      N === void 0 && (N = e.DEFAULT_PARSER_CONFIG);
      var B = this, C = n.cloneObj(N);
      return C.outputCst = true, B = U.call(this, H, C) || this, B;
    }
    return F;
  })(m);
  e.CstParser = c;
  var L = (function(U) {
    d(F, U);
    function F(H, N) {
      N === void 0 && (N = e.DEFAULT_PARSER_CONFIG);
      var B = this, C = n.cloneObj(N);
      return C.outputCst = false, B = U.call(this, H, C) || this, B;
    }
    return F;
  })(m);
  e.EmbeddedActionsParser = L;
}), pr = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.createSyntaxDiagramsCode = void 0;
  var d = gt();
  function n(T, E) {
    var A = E === void 0 ? {} : E, u = A.resourceBase, v = u === void 0 ? "https://unpkg.com/chevrotain@" + d.VERSION + "/diagrams/" : u, o = A.css, t = o === void 0 ? "https://unpkg.com/chevrotain@" + d.VERSION + "/diagrams/diagrams.css" : o, l = `
<!-- This is a generated file -->
<!DOCTYPE html>
<meta charset="utf-8">
<style>
  body {
    background-color: hsl(30, 20%, 95%)
  }
</style>

`, s = `
<link rel='stylesheet' href='` + t + `'>
`, R = `
<script src='` + v + `vendor/railroad-diagrams.js'><\/script>
<script src='` + v + `src/diagrams_builder.js'><\/script>
<script src='` + v + `src/diagrams_behavior.js'><\/script>
<script src='` + v + `src/main.js'><\/script>
`, p = `
<div id="diagrams" align="center"></div>
`, y = `
<script>
    window.serializedGrammar = ` + JSON.stringify(T, null, "  ") + `;
<\/script>
`, f = `
<script>
    var diagramsDiv = document.getElementById("diagrams");
    main.drawDiagramsFromSerializedGrammar(serializedGrammar, diagramsDiv);
<\/script>
`;
    return l + s + R + p + y + f;
  }
  e.createSyntaxDiagramsCode = n;
}), fr = ye((e) => {
  Object.defineProperty(e, "__esModule", { value: true }), e.Parser = e.createSyntaxDiagramsCode = e.clearCache = e.GAstVisitor = e.serializeProduction = e.serializeGrammar = e.Terminal = e.Rule = e.RepetitionWithSeparator = e.RepetitionMandatoryWithSeparator = e.RepetitionMandatory = e.Repetition = e.Option = e.NonTerminal = e.Alternative = e.Alternation = e.defaultLexerErrorProvider = e.NoViableAltException = e.NotAllInputParsedException = e.MismatchedTokenException = e.isRecognitionException = e.EarlyExitException = e.defaultParserErrorProvider = e.tokenName = e.tokenMatcher = e.tokenLabel = e.EOF = e.createTokenInstance = e.createToken = e.LexerDefinitionErrorType = e.Lexer = e.EMPTY_ALT = e.ParserDefinitionErrorType = e.EmbeddedActionsParser = e.CstParser = e.VERSION = void 0;
  var d = gt();
  Object.defineProperty(e, "VERSION", { enumerable: true, get: function() {
    return d.VERSION;
  } });
  var n = Ve();
  Object.defineProperty(e, "CstParser", { enumerable: true, get: function() {
    return n.CstParser;
  } }), Object.defineProperty(e, "EmbeddedActionsParser", { enumerable: true, get: function() {
    return n.EmbeddedActionsParser;
  } }), Object.defineProperty(e, "ParserDefinitionErrorType", { enumerable: true, get: function() {
    return n.ParserDefinitionErrorType;
  } }), Object.defineProperty(e, "EMPTY_ALT", { enumerable: true, get: function() {
    return n.EMPTY_ALT;
  } });
  var T = ot();
  Object.defineProperty(e, "Lexer", { enumerable: true, get: function() {
    return T.Lexer;
  } }), Object.defineProperty(e, "LexerDefinitionErrorType", { enumerable: true, get: function() {
    return T.LexerDefinitionErrorType;
  } });
  var E = He();
  Object.defineProperty(e, "createToken", { enumerable: true, get: function() {
    return E.createToken;
  } }), Object.defineProperty(e, "createTokenInstance", { enumerable: true, get: function() {
    return E.createTokenInstance;
  } }), Object.defineProperty(e, "EOF", { enumerable: true, get: function() {
    return E.EOF;
  } }), Object.defineProperty(e, "tokenLabel", { enumerable: true, get: function() {
    return E.tokenLabel;
  } }), Object.defineProperty(e, "tokenMatcher", { enumerable: true, get: function() {
    return E.tokenMatcher;
  } }), Object.defineProperty(e, "tokenName", { enumerable: true, get: function() {
    return E.tokenName;
  } });
  var A = at();
  Object.defineProperty(e, "defaultParserErrorProvider", { enumerable: true, get: function() {
    return A.defaultParserErrorProvider;
  } });
  var u = et();
  Object.defineProperty(e, "EarlyExitException", { enumerable: true, get: function() {
    return u.EarlyExitException;
  } }), Object.defineProperty(e, "isRecognitionException", { enumerable: true, get: function() {
    return u.isRecognitionException;
  } }), Object.defineProperty(e, "MismatchedTokenException", { enumerable: true, get: function() {
    return u.MismatchedTokenException;
  } }), Object.defineProperty(e, "NotAllInputParsedException", { enumerable: true, get: function() {
    return u.NotAllInputParsedException;
  } }), Object.defineProperty(e, "NoViableAltException", { enumerable: true, get: function() {
    return u.NoViableAltException;
  } });
  var v = At();
  Object.defineProperty(e, "defaultLexerErrorProvider", { enumerable: true, get: function() {
    return v.defaultLexerErrorProvider;
  } });
  var o = Be();
  Object.defineProperty(e, "Alternation", { enumerable: true, get: function() {
    return o.Alternation;
  } }), Object.defineProperty(e, "Alternative", { enumerable: true, get: function() {
    return o.Alternative;
  } }), Object.defineProperty(e, "NonTerminal", { enumerable: true, get: function() {
    return o.NonTerminal;
  } }), Object.defineProperty(e, "Option", { enumerable: true, get: function() {
    return o.Option;
  } }), Object.defineProperty(e, "Repetition", { enumerable: true, get: function() {
    return o.Repetition;
  } }), Object.defineProperty(e, "RepetitionMandatory", { enumerable: true, get: function() {
    return o.RepetitionMandatory;
  } }), Object.defineProperty(e, "RepetitionMandatoryWithSeparator", { enumerable: true, get: function() {
    return o.RepetitionMandatoryWithSeparator;
  } }), Object.defineProperty(e, "RepetitionWithSeparator", { enumerable: true, get: function() {
    return o.RepetitionWithSeparator;
  } }), Object.defineProperty(e, "Rule", { enumerable: true, get: function() {
    return o.Rule;
  } }), Object.defineProperty(e, "Terminal", { enumerable: true, get: function() {
    return o.Terminal;
  } });
  var t = Be();
  Object.defineProperty(e, "serializeGrammar", { enumerable: true, get: function() {
    return t.serializeGrammar;
  } }), Object.defineProperty(e, "serializeProduction", { enumerable: true, get: function() {
    return t.serializeProduction;
  } });
  var l = Ze();
  Object.defineProperty(e, "GAstVisitor", { enumerable: true, get: function() {
    return l.GAstVisitor;
  } });
  function s() {
    console.warn(`The clearCache function was 'soft' removed from the Chevrotain API.
	 It performs no action other than printing this message.
	 Please avoid using it as it will be completely removed in the future`);
  }
  e.clearCache = s;
  var R = pr();
  Object.defineProperty(e, "createSyntaxDiagramsCode", { enumerable: true, get: function() {
    return R.createSyntaxDiagramsCode;
  } });
  var p = /* @__PURE__ */ (function() {
    function y() {
      throw new Error(`The Parser class has been deprecated, use CstParser or EmbeddedActionsParser instead.
See: https://chevrotain.io/docs/changes/BREAKING_CHANGES.html#_7-0-0`);
    }
    return y;
  })();
  e.Parser = p;
});
const $e = fr();
class yr extends Je {
  constructor(d) {
    super(d);
  }
  load(d, n, T, E) {
    const A = this, u = A.path === "" ? Nt.extractUrlBase(d) : A.path, v = new Pt(A.manager);
    v.setPriority(A.priority), v.setCache(A.cache), v.setPath(A.path), v.setRequestHeader(A.requestHeader), v.setWithCredentials(A.withCredentials), v.load(d, function(o) {
      try {
        n(A.parse(o, u));
      } catch (t) {
        E ? E(t) : console.error(t), A.manager.itemError(d);
      }
    }, T, E);
  }
  parse(d, n) {
    const T = {};
    function E(O) {
      const h = A(), g = new hr(h.tokens), _ = new mr(h.tokenVocabulary), I = u(_.getBaseCstVisitorConstructor()), S = g.lex(O);
      _.input = S.tokens;
      const b = _.vrml();
      if (_.errors.length > 0) throw console.error(_.errors), Error("THREE.VRMLLoader: Parsing errors detected.");
      return I.visit(b);
    }
    function A() {
      const O = $e.createToken, h = O({ name: "RouteIdentifier", pattern: /[^\x30-\x39\0-\x20\x22\x27\x23\x2b\x2c\x2d\x2e\x5b\x5d\x5c\x7b\x7d][^\0-\x20\x22\x27\x23\x2b\x2c\x2d\x2e\x5b\x5d\x5c\x7b\x7d]*[\.][^\x30-\x39\0-\x20\x22\x27\x23\x2b\x2c\x2d\x2e\x5b\x5d\x5c\x7b\x7d][^\0-\x20\x22\x27\x23\x2b\x2c\x2d\x2e\x5b\x5d\x5c\x7b\x7d]*/ }), g = O({ name: "Identifier", pattern: /[^\x30-\x39\0-\x20\x22\x27\x23\x2b\x2c\x2d\x2e\x5b\x5d\x5c\x7b\x7d]([^\0-\x20\x22\x27\x23\x2b\x2c\x2e\x5b\x5d\x5c\x7b\x7d])*/, longer_alt: h }), _ = ["Anchor", "Billboard", "Collision", "Group", "Transform", "Inline", "LOD", "Switch", "PerspectiveCamera", "OrthographicCamera", "AudioClip", "DirectionalLight", "PointLight", "Script", "Shape", "Sound", "SpotLight", "WorldInfo", "CylinderSensor", "PlaneSensor", "ProximitySensor", "SphereSensor", "TimeSensor", "TouchSensor", "VisibilitySensor", "Box", "Cone", "Cylinder", "ElevationGrid", "Extrusion", "IndexedFaceSet", "IndexedLineSet", "PointSet", "Sphere", "Color", "Coordinate", "Normal", "TextureCoordinate", "Appearance", "FontStyle", "ImageTexture", "Material", "MovieTexture", "PixelTexture", "TextureTransform", "ColorInterpolator", "CoordinateInterpolator", "NormalInterpolator", "OrientationInterpolator", "PositionInterpolator", "ScalarInterpolator", "Background", "Fog", "NavigationInfo", "Viewpoint", "Text"], I = O({ name: "Version", pattern: /#VRML.*/, longer_alt: g }), S = O({ name: "NodeName", pattern: new RegExp(_.join("|")), longer_alt: g }), b = O({ name: "DEF", pattern: /DEF/, longer_alt: g }), w = O({ name: "USE", pattern: /USE/, longer_alt: g }), z = O({ name: "ROUTE", pattern: /ROUTE/, longer_alt: g }), Q = O({ name: "TO", pattern: /TO/, longer_alt: g }), te = O({ name: "StringLiteral", pattern: /"(?:[^\\"]|\\[bfnrtv"\\/]|\\u[0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F])*"/ }), ae = O({ name: "HexLiteral", pattern: /0[xX][0-9a-fA-F]+/ }), Oe = O({ name: "NumberLiteral", pattern: /[-+]?[0-9]*\.?[0-9]+([eE][-+]?[0-9]+)?/ }), Le = O({ name: "TrueLiteral", pattern: /TRUE/ }), Ae = O({ name: "FalseLiteral", pattern: /FALSE/ }), Ee = O({ name: "NullLiteral", pattern: /NULL/ }), Te = O({ name: "LSquare", pattern: /\[/ }), Ne = O({ name: "RSquare", pattern: /]/ }), Pe = O({ name: "LCurly", pattern: /{/ }), Ie = O({ name: "RCurly", pattern: /}/ }), be = O({ name: "Comment", pattern: /#.*/, group: $e.Lexer.SKIPPED }), Se = [O({ name: "WhiteSpace", pattern: /[ ,\s]/, group: $e.Lexer.SKIPPED }), S, b, w, z, Q, Le, Ae, Ee, I, g, h, te, ae, Oe, Te, Ne, Pe, Ie, be], De = {};
      for (let we = 0, ke = Se.length; we < ke; we++) {
        const le = Se[we];
        De[le.name] = le;
      }
      return { tokens: Se, tokenVocabulary: De };
    }
    function u(O) {
      class h extends O {
        constructor() {
          super(), this.validateVisitor();
        }
        vrml(I) {
          const S = { version: this.visit(I.version), nodes: [], routes: [] };
          for (let b = 0, w = I.node.length; b < w; b++) {
            const z = I.node[b];
            S.nodes.push(this.visit(z));
          }
          if (I.route) for (let b = 0, w = I.route.length; b < w; b++) {
            const z = I.route[b];
            S.routes.push(this.visit(z));
          }
          return S;
        }
        version(I) {
          return I.Version[0].image;
        }
        node(I) {
          const S = { name: I.NodeName[0].image, fields: [] };
          if (I.field) for (let b = 0, w = I.field.length; b < w; b++) {
            const z = I.field[b];
            S.fields.push(this.visit(z));
          }
          return I.def && (S.DEF = this.visit(I.def[0])), S;
        }
        field(I) {
          const S = { name: I.Identifier[0].image, type: null, values: null };
          let b;
          return I.singleFieldValue && (b = this.visit(I.singleFieldValue[0])), I.multiFieldValue && (b = this.visit(I.multiFieldValue[0])), S.type = b.type, S.values = b.values, S;
        }
        def(I) {
          return (I.Identifier || I.NodeName)[0].image;
        }
        use(I) {
          return { USE: (I.Identifier || I.NodeName)[0].image };
        }
        singleFieldValue(I) {
          return g(this, I);
        }
        multiFieldValue(I) {
          return g(this, I);
        }
        route(I) {
          return { FROM: I.RouteIdentifier[0].image, TO: I.RouteIdentifier[1].image };
        }
      }
      function g(_, I) {
        const S = { type: null, values: [] };
        if (I.node) {
          S.type = "node";
          for (let b = 0, w = I.node.length; b < w; b++) {
            const z = I.node[b];
            S.values.push(_.visit(z));
          }
        }
        if (I.use) {
          S.type = "use";
          for (let b = 0, w = I.use.length; b < w; b++) {
            const z = I.use[b];
            S.values.push(_.visit(z));
          }
        }
        if (I.StringLiteral) {
          S.type = "string";
          for (let b = 0, w = I.StringLiteral.length; b < w; b++) {
            const z = I.StringLiteral[b];
            S.values.push(z.image.replace(/'|"/g, ""));
          }
        }
        if (I.NumberLiteral) {
          S.type = "number";
          for (let b = 0, w = I.NumberLiteral.length; b < w; b++) {
            const z = I.NumberLiteral[b];
            S.values.push(parseFloat(z.image));
          }
        }
        if (I.HexLiteral) {
          S.type = "hex";
          for (let b = 0, w = I.HexLiteral.length; b < w; b++) {
            const z = I.HexLiteral[b];
            S.values.push(z.image);
          }
        }
        if (I.TrueLiteral) {
          S.type = "boolean";
          for (let b = 0, w = I.TrueLiteral.length; b < w; b++) I.TrueLiteral[b].image === "TRUE" && S.values.push(true);
        }
        if (I.FalseLiteral) {
          S.type = "boolean";
          for (let b = 0, w = I.FalseLiteral.length; b < w; b++) I.FalseLiteral[b].image === "FALSE" && S.values.push(false);
        }
        return I.NullLiteral && (S.type = "null", I.NullLiteral.forEach(function() {
          S.values.push(null);
        })), S;
      }
      return new h();
    }
    function v(O) {
      const h = O.nodes, g = new xt();
      for (let _ = 0, I = h.length; _ < I; _++) {
        const S = h[_];
        o(S);
      }
      for (let _ = 0, I = h.length; _ < I; _++) {
        const S = h[_], b = t(S);
        b instanceof lt && g.add(b), S.name === "WorldInfo" && (g.userData.worldInfo = b);
      }
      return g;
    }
    function o(O) {
      O.DEF && (T[O.DEF] = O);
      const h = O.fields;
      for (let g = 0, _ = h.length; g < _; g++) {
        const I = h[g];
        if (I.type === "node") {
          const S = I.values;
          for (let b = 0, w = S.length; b < w; b++) o(S[b]);
        }
      }
    }
    function t(O) {
      return O.USE ? G(O.USE) : (O.build !== void 0 || (O.build = l(O)), O.build);
    }
    function l(O) {
      const h = O.name;
      let g;
      switch (h) {
        case "Anchor":
        case "Group":
        case "Transform":
        case "Collision":
          g = s(O);
          break;
        case "Background":
          g = R(O);
          break;
        case "Shape":
          g = p(O);
          break;
        case "Appearance":
          g = y(O);
          break;
        case "Material":
          g = f(O);
          break;
        case "ImageTexture":
          g = m(O);
          break;
        case "PixelTexture":
          g = a(O);
          break;
        case "TextureTransform":
          g = c(O);
          break;
        case "IndexedFaceSet":
          g = H(O);
          break;
        case "IndexedLineSet":
          g = N(O);
          break;
        case "PointSet":
          g = B(O);
          break;
        case "Box":
          g = C(O);
          break;
        case "Cone":
          g = k(O);
          break;
        case "Cylinder":
          g = x(O);
          break;
        case "Sphere":
          g = P(O);
          break;
        case "ElevationGrid":
          g = K(O);
          break;
        case "Extrusion":
          g = q(O);
          break;
        case "Color":
        case "Coordinate":
        case "Normal":
        case "TextureCoordinate":
          g = L(O);
          break;
        case "WorldInfo":
          g = U(O);
          break;
        case "OrthographicCamera":
        case "PerspectiveCamera":
          g = F(O, h);
          break;
        case "Billboard":
        case "Inline":
        case "LOD":
        case "Switch":
        case "AudioClip":
        case "DirectionalLight":
        case "PointLight":
        case "Script":
        case "Sound":
        case "SpotLight":
        case "CylinderSensor":
        case "PlaneSensor":
        case "ProximitySensor":
        case "SphereSensor":
        case "TimeSensor":
        case "TouchSensor":
        case "VisibilitySensor":
        case "Text":
        case "FontStyle":
        case "MovieTexture":
        case "ColorInterpolator":
        case "CoordinateInterpolator":
        case "NormalInterpolator":
        case "OrientationInterpolator":
        case "PositionInterpolator":
        case "ScalarInterpolator":
        case "Fog":
        case "NavigationInfo":
        case "Viewpoint":
          break;
        default:
          console.warn("THREE.VRMLLoader: Unknown node:", h);
          break;
      }
      return g !== void 0 && O.DEF !== void 0 && g.hasOwnProperty("name") === true && (g.name = O.DEF), g;
    }
    function s(O) {
      const h = new vt(), g = O.fields;
      for (let _ = 0, I = g.length; _ < I; _++) {
        const S = g[_], b = S.name, w = S.values;
        switch (b) {
          case "bboxCenter":
            break;
          case "bboxSize":
            break;
          case "center":
            break;
          case "children":
            Z(w, h);
            break;
          case "description":
            break;
          case "collide":
            break;
          case "parameter":
            break;
          case "rotation":
            const z = new Ue(w[0], w[1], w[2]).normalize(), Q = w[3];
            h.quaternion.setFromAxisAngle(z, Q);
            break;
          case "scale":
            h.scale.set(w[0], w[1], w[2]);
            break;
          case "scaleOrientation":
            break;
          case "translation":
            h.position.set(w[0], w[1], w[2]);
            break;
          case "proxy":
            break;
          case "url":
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", b);
            break;
        }
      }
      return h;
    }
    function R(O) {
      const h = new vt();
      let g, _, I, S;
      const b = O.fields;
      for (let z = 0, Q = b.length; z < Q; z++) {
        const te = b[z], ae = te.name, Oe = te.values;
        switch (ae) {
          case "groundAngle":
            g = Oe;
            break;
          case "groundColor":
            _ = Oe;
            break;
          case "backUrl":
            break;
          case "bottomUrl":
            break;
          case "frontUrl":
            break;
          case "leftUrl":
            break;
          case "rightUrl":
            break;
          case "topUrl":
            break;
          case "skyAngle":
            I = Oe;
            break;
          case "skyColor":
            S = Oe;
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", ae);
            break;
        }
      }
      const w = 1e4;
      if (S) {
        const z = new pt(w, 32, 16), Q = new tt({ fog: false, side: yt, depthWrite: false, depthTest: false });
        S.length > 3 ? ($(z, w, I, Y(S), true), Q.vertexColors = true) : Q.color.setRGB(S[0], S[1], S[2], Ke);
        const te = new ft(z, Q);
        h.add(te);
      }
      if (_ && _.length > 0) {
        const z = new pt(w, 32, 16, 0, 2 * Math.PI, 0.5 * Math.PI, 1.5 * Math.PI), Q = new tt({ fog: false, side: yt, vertexColors: true, depthWrite: false, depthTest: false });
        $(z, w, g, Y(_), false);
        const te = new ft(z, Q);
        h.add(te);
      }
      return h.renderOrder = -1 / 0, h;
    }
    function p(O) {
      const h = O.fields;
      let g = new tt({ name: Je.DEFAULT_MATERIAL_NAME, color: 0 }), _;
      for (let S = 0, b = h.length; S < b; S++) {
        const w = h[S], z = w.name, Q = w.values;
        switch (z) {
          case "appearance":
            Q[0] !== null && (g = t(Q[0]));
            break;
          case "geometry":
            Q[0] !== null && (_ = t(Q[0]));
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", z);
            break;
        }
      }
      let I;
      if (_ && _.attributes.position) {
        const S = _._type;
        if (S === "points") {
          const b = new bt({ name: Je.DEFAULT_MATERIAL_NAME, color: 16777215, opacity: g.opacity, transparent: g.transparent });
          _.attributes.color !== void 0 ? b.vertexColors = true : g.isMeshPhongMaterial && b.color.copy(g.emissive), I = new Ct(_, b);
        } else if (S === "line") {
          const b = new Mt({ name: Je.DEFAULT_MATERIAL_NAME, color: 16777215, opacity: g.opacity, transparent: g.transparent });
          _.attributes.color !== void 0 ? b.vertexColors = true : g.isMeshPhongMaterial && b.color.copy(g.emissive), I = new wt(_, b);
        } else _._solid !== void 0 && (g.side = _._solid ? Ft : Dt), _.attributes.color !== void 0 && (g.vertexColors = true), I = new ft(_, g);
      } else I = new lt(), I.visible = false;
      return I;
    }
    function y(O) {
      let h = new Ut(), g;
      const _ = O.fields;
      for (let I = 0, S = _.length; I < S; I++) {
        const b = _[I], w = b.name, z = b.values;
        switch (w) {
          case "material":
            if (z[0] !== null) {
              const te = t(z[0]);
              te.diffuseColor && h.color.copy(te.diffuseColor), te.emissiveColor && h.emissive.copy(te.emissiveColor), te.shininess && (h.shininess = te.shininess), te.specularColor && h.specular.copy(te.specularColor), te.transparency && (h.opacity = 1 - te.transparency), te.transparency > 0 && (h.transparent = true);
            } else h = new tt({ name: Je.DEFAULT_MATERIAL_NAME, color: 0 });
            break;
          case "texture":
            const Q = z[0];
            Q !== null && (Q.name === "ImageTexture" || Q.name === "PixelTexture") && (h.map = t(Q));
            break;
          case "textureTransform":
            z[0] !== null && (g = t(z[0]));
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", w);
            break;
        }
      }
      if (h.map) {
        if (h.map.__type) {
          switch (h.map.__type) {
            case Ge.INTENSITY_ALPHA:
              h.opacity = 1;
              break;
            case Ge.RGB:
              h.color.set(16777215);
              break;
            case Ge.RGBA:
              h.color.set(16777215), h.opacity = 1;
              break;
          }
          delete h.map.__type;
        }
        g && (h.map.center.copy(g.center), h.map.rotation = g.rotation, h.map.repeat.copy(g.scale), h.map.offset.copy(g.translation));
      }
      return h;
    }
    function f(O) {
      const h = {}, g = O.fields;
      for (let _ = 0, I = g.length; _ < I; _++) {
        const S = g[_], b = S.name, w = S.values;
        switch (b) {
          case "ambientIntensity":
            break;
          case "diffuseColor":
            h.diffuseColor = new Xe().setRGB(w[0], w[1], w[2], Ke);
            break;
          case "emissiveColor":
            h.emissiveColor = new Xe().setRGB(w[0], w[1], w[2], Ke);
            break;
          case "shininess":
            h.shininess = w[0];
            break;
          case "specularColor":
            h.specularColor = new Xe().setRGB(w[0], w[1], w[2], Ke);
            break;
          case "transparency":
            h.transparency = w[0];
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", b);
            break;
        }
      }
      return h;
    }
    function r(O, h, g) {
      let _;
      switch (h) {
        case Ge.INTENSITY:
          _ = parseInt(O), g.r = _, g.g = _, g.b = _, g.a = 1;
          break;
        case Ge.INTENSITY_ALPHA:
          _ = parseInt("0x" + O.substring(2, 4)), g.r = _, g.g = _, g.b = _, g.a = parseInt("0x" + O.substring(4, 6));
          break;
        case Ge.RGB:
          g.r = parseInt("0x" + O.substring(2, 4)), g.g = parseInt("0x" + O.substring(4, 6)), g.b = parseInt("0x" + O.substring(6, 8)), g.a = 1;
          break;
        case Ge.RGBA:
          g.r = parseInt("0x" + O.substring(2, 4)), g.g = parseInt("0x" + O.substring(4, 6)), g.b = parseInt("0x" + O.substring(6, 8)), g.a = parseInt("0x" + O.substring(8, 10));
          break;
      }
    }
    function i(O) {
      let h;
      switch (O) {
        case 1:
          h = Ge.INTENSITY;
          break;
        case 2:
          h = Ge.INTENSITY_ALPHA;
          break;
        case 3:
          h = Ge.RGB;
          break;
        case 4:
          h = Ge.RGBA;
          break;
      }
      return h;
    }
    function a(O) {
      let h, g = nt, _ = nt;
      const I = O.fields;
      for (let S = 0, b = I.length; S < b; S++) {
        const w = I[S], z = w.name, Q = w.values;
        switch (z) {
          case "image":
            const te = Q[0], ae = Q[1], Oe = Q[2], Le = i(Oe), Ae = new Uint8Array(4 * te * ae), Ee = { r: 0, g: 0, b: 0, a: 0 };
            for (let Te = 3, Ne = 0, Pe = Q.length; Te < Pe; Te++, Ne++) {
              r(Q[Te], Le, Ee);
              const Ie = Ne * 4;
              Ae[Ie + 0] = Ee.r, Ae[Ie + 1] = Ee.g, Ae[Ie + 2] = Ee.b, Ae[Ie + 3] = Ee.a;
            }
            h = new jt(Ae, te, ae), h.colorSpace = Ke, h.needsUpdate = true, h.__type = Le;
            break;
          case "repeatS":
            Q[0] === false && (g = rt);
            break;
          case "repeatT":
            Q[0] === false && (_ = rt);
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", z);
            break;
        }
      }
      return h && (h.wrapS = g, h.wrapT = _), h;
    }
    function m(O) {
      let h, g = nt, _ = nt;
      const I = O.fields;
      for (let S = 0, b = I.length; S < b; S++) {
        const w = I[S], z = w.name, Q = w.values;
        switch (z) {
          case "url":
            const te = Q[0];
            te && (h = ue.load(te));
            break;
          case "repeatS":
            Q[0] === false && (g = rt);
            break;
          case "repeatT":
            Q[0] === false && (_ = rt);
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", z);
            break;
        }
      }
      return h && (h.wrapS = g, h.wrapT = _, h.colorSpace = Ke), h;
    }
    function c(O) {
      const h = { center: new Ye(), rotation: new Ye(), scale: new Ye(), translation: new Ye() }, g = O.fields;
      for (let _ = 0, I = g.length; _ < I; _++) {
        const S = g[_], b = S.name, w = S.values;
        switch (b) {
          case "center":
            h.center.set(w[0], w[1]);
            break;
          case "rotation":
            h.rotation = w[0];
            break;
          case "scale":
            h.scale.set(w[0], w[1]);
            break;
          case "translation":
            h.translation.set(w[0], w[1]);
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", b);
            break;
        }
      }
      return h;
    }
    function L(O) {
      return O.fields[0].values;
    }
    function U(O) {
      const h = {}, g = O.fields;
      for (let _ = 0, I = g.length; _ < I; _++) {
        const S = g[_], b = S.name, w = S.values;
        switch (b) {
          case "title":
            h.title = w[0];
            break;
          case "info":
            h.info = w;
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", b);
            break;
        }
      }
      return h;
    }
    function F(O, h) {
      const g = h === "PerspectiveCamera" ? new Bt() : new Vt(), _ = typeof window < "u" ? window.innerWidth : 1, I = typeof window < "u" ? window.innerHeight : 1, S = _ / I, b = O.fields;
      for (let w = 0, z = b.length; w < z; w++) {
        const Q = b[w], te = Q.name, ae = Q.values;
        switch (te) {
          case "position":
            g.position.set(ae[0], ae[1], ae[0]);
            break;
          case "orientation":
            const Oe = new Ue(ae[0], ae[1], ae[2]).normalize(), Le = ae[3];
            g.quaternion.setFromAxisAngle(Oe, Le);
            break;
          case "focalDistance":
            g.userData.focalDistance = ae[0];
            break;
          case "heightAngle":
            g.fov = Gt.radToDeg(ae[0]), g.aspect = S, g.updateProjectionMatrix();
            break;
          case "height":
            const Ae = ae[0] / 2, Ee = Ae * S;
            g.left = -Ee, g.right = Ee, g.top = Ae, g.bottom = -Ae, g.updateProjectionMatrix();
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", te);
            break;
        }
      }
      return g;
    }
    function H(O) {
      let h, g, _, I, S = true, b = true, w = 0, z, Q, te, ae, Oe = true, Le = true;
      const Ae = O.fields;
      for (let Se = 0, De = Ae.length; Se < De; Se++) {
        const we = Ae[Se], ke = we.name, le = we.values;
        switch (ke) {
          case "color":
            const he = le[0];
            he !== null && (h = t(he));
            break;
          case "coord":
            const oe = le[0];
            oe !== null && (g = t(oe));
            break;
          case "normal":
            const fe = le[0];
            fe !== null && (_ = t(fe));
            break;
          case "texCoord":
            const de = le[0];
            de !== null && (I = t(de));
            break;
          case "ccw":
            S = le[0];
            break;
          case "colorIndex":
            z = le;
            break;
          case "colorPerVertex":
            Oe = le[0];
            break;
          case "convex":
            break;
          case "coordIndex":
            Q = le;
            break;
          case "creaseAngle":
            w = le[0];
            break;
          case "normalIndex":
            te = le;
            break;
          case "normalPerVertex":
            Le = le[0];
            break;
          case "solid":
            b = le[0];
            break;
          case "texCoordIndex":
            ae = le;
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", ke);
            break;
        }
      }
      if (Q === void 0) return console.warn("THREE.VRMLLoader: Missing coordIndex."), new qe();
      const Ee = ee(Q, S);
      let Te, Ne, Pe;
      if (h) {
        if (Oe === true) if (z && z.length > 0) {
          const Se = ee(z, S);
          Te = ne(Ee, Se, h, 3);
        } else Te = ge(Ee, new Me(h, 3));
        else if (z && z.length > 0) {
          const Se = ie(h, z), De = se(Se, Q);
          Te = me(Ee, De);
        } else {
          const Se = se(h, Q);
          Te = me(Ee, Se);
        }
        V(Te);
      }
      if (_) if (Le === true) if (te && te.length > 0) {
        const Se = ee(te, S);
        Ne = ne(Ee, Se, _, 3);
      } else Ne = ge(Ee, new Me(_, 3));
      else if (te && te.length > 0) {
        const Se = ie(_, te), De = se(Se, Q);
        Ne = me(Ee, De);
      } else {
        const Se = se(_, Q);
        Ne = me(Ee, Se);
      }
      else Ne = Ce(Ee, g, w);
      if (I) if (ae && ae.length > 0) {
        const Se = ee(ae, S);
        Pe = ne(Ee, Se, I, 2);
      } else Pe = ge(Ee, new Me(I, 2));
      const Ie = new qe(), be = ge(Ee, new Me(g, 3));
      return Ie.setAttribute("position", be), Ie.setAttribute("normal", Ne), Te && Ie.setAttribute("color", Te), Pe && Ie.setAttribute("uv", Pe), Ie._solid = b, Ie._type = "mesh", Ie;
    }
    function N(O) {
      let h, g, _, I, S = true;
      const b = O.fields;
      for (let ae = 0, Oe = b.length; ae < Oe; ae++) {
        const Le = b[ae], Ae = Le.name, Ee = Le.values;
        switch (Ae) {
          case "color":
            const Te = Ee[0];
            Te !== null && (h = t(Te));
            break;
          case "coord":
            const Ne = Ee[0];
            Ne !== null && (g = t(Ne));
            break;
          case "colorIndex":
            _ = Ee;
            break;
          case "colorPerVertex":
            S = Ee[0];
            break;
          case "coordIndex":
            I = Ee;
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", Ae);
            break;
        }
      }
      let w;
      const z = ce(I);
      if (h) {
        if (S === true) if (_.length > 0) {
          const ae = ce(_);
          w = ne(z, ae, h, 3);
        } else w = ge(z, new Me(h, 3));
        else if (_.length > 0) {
          const ae = ie(h, _), Oe = pe(ae, I);
          w = ve(z, Oe);
        } else {
          const ae = pe(h, I);
          w = ve(z, ae);
        }
        V(w);
      }
      const Q = new qe(), te = ge(z, new Me(g, 3));
      return Q.setAttribute("position", te), w && Q.setAttribute("color", w), Q._type = "line", Q;
    }
    function B(O) {
      let h, g;
      const _ = O.fields;
      for (let S = 0, b = _.length; S < b; S++) {
        const w = _[S], z = w.name, Q = w.values;
        switch (z) {
          case "color":
            const te = Q[0];
            te !== null && (h = t(te));
            break;
          case "coord":
            const ae = Q[0];
            ae !== null && (g = t(ae));
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", z);
            break;
        }
      }
      const I = new qe();
      if (I.setAttribute("position", new Me(g, 3)), h) {
        const S = new Me(h, 3);
        V(S), I.setAttribute("color", S);
      }
      return I._type = "points", I;
    }
    function C(O) {
      const h = new Ue(2, 2, 2), g = O.fields;
      for (let _ = 0, I = g.length; _ < I; _++) {
        const S = g[_], b = S.name, w = S.values;
        switch (b) {
          case "size":
            h.x = w[0], h.y = w[1], h.z = w[2];
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", b);
            break;
        }
      }
      return new Wt(h.x, h.y, h.z);
    }
    function k(O) {
      let h = 1, g = 2, _ = false;
      const I = O.fields;
      for (let S = 0, b = I.length; S < b; S++) {
        const w = I[S], z = w.name, Q = w.values;
        switch (z) {
          case "bottom":
            _ = !Q[0];
            break;
          case "bottomRadius":
            h = Q[0];
            break;
          case "height":
            g = Q[0];
            break;
          case "side":
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", z);
            break;
        }
      }
      return new zt(h, g, 16, 1, _);
    }
    function x(O) {
      let h = 1, g = 2;
      const _ = O.fields;
      for (let I = 0, S = _.length; I < S; I++) {
        const b = _[I], w = b.name, z = b.values;
        switch (w) {
          case "bottom":
            break;
          case "radius":
            h = z[0];
            break;
          case "height":
            g = z[0];
            break;
          case "side":
            break;
          case "top":
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", w);
            break;
        }
      }
      return new Yt(h, h, g, 16, 1);
    }
    function P(O) {
      let h = 1;
      const g = O.fields;
      for (let _ = 0, I = g.length; _ < I; _++) {
        const S = g[_], b = S.name, w = S.values;
        switch (b) {
          case "radius":
            h = w[0];
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", b);
            break;
        }
      }
      return new pt(h, 16, 16);
    }
    function K(O) {
      let h, g, _, I, S = true, b = true, w = true, z = true, Q = 0, te = 2, ae = 2, Oe = 1, Le = 1;
      const Ae = O.fields;
      for (let le = 0, he = Ae.length; le < he; le++) {
        const oe = Ae[le], fe = oe.name, de = oe.values;
        switch (fe) {
          case "color":
            const xe = de[0];
            xe !== null && (h = t(xe));
            break;
          case "normal":
            const We = de[0];
            We !== null && (g = t(We));
            break;
          case "texCoord":
            const ze = de[0];
            ze !== null && (_ = t(ze));
            break;
          case "height":
            I = de;
            break;
          case "ccw":
            z = de[0];
            break;
          case "colorPerVertex":
            S = de[0];
            break;
          case "creaseAngle":
            Q = de[0];
            break;
          case "normalPerVertex":
            b = de[0];
            break;
          case "solid":
            w = de[0];
            break;
          case "xDimension":
            te = de[0];
            break;
          case "xSpacing":
            Oe = de[0];
            break;
          case "zDimension":
            ae = de[0];
            break;
          case "zSpacing":
            Le = de[0];
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", fe);
            break;
        }
      }
      const Ee = [], Te = [], Ne = [], Pe = [];
      for (let le = 0; le < ae; le++) for (let he = 0; he < te; he++) {
        const oe = le * te + he, fe = Oe * le, de = I[oe], xe = Le * he;
        if (Ee.push(fe, de, xe), h && S === true) {
          const We = h[oe * 3 + 0], ze = h[oe * 3 + 1], ut = h[oe * 3 + 2];
          Ne.push(We, ze, ut);
        }
        if (g && b === true) {
          const We = g[oe * 3 + 0], ze = g[oe * 3 + 1], ut = g[oe * 3 + 2];
          Te.push(We, ze, ut);
        }
        if (_) {
          const We = _[oe * 2 + 0], ze = _[oe * 2 + 1];
          Pe.push(We, ze);
        } else Pe.push(le / (te - 1), he / (ae - 1));
      }
      const Ie = [];
      for (let le = 0; le < te - 1; le++) for (let he = 0; he < ae - 1; he++) {
        const oe = le + he * te, fe = le + (he + 1) * te, de = le + 1 + (he + 1) * te, xe = le + 1 + he * te;
        z === true ? (Ie.push(oe, de, fe), Ie.push(de, oe, xe)) : (Ie.push(oe, fe, de), Ie.push(de, xe, oe));
      }
      const be = ge(Ie, new Me(Ee, 3)), Se = ge(Ie, new Me(Pe, 2));
      let De, we;
      if (h) {
        if (S === false) {
          for (let le = 0; le < te - 1; le++) for (let he = 0; he < ae - 1; he++) {
            const oe = le + he * (te - 1), fe = h[oe * 3 + 0], de = h[oe * 3 + 1], xe = h[oe * 3 + 2];
            Ne.push(fe, de, xe), Ne.push(fe, de, xe), Ne.push(fe, de, xe), Ne.push(fe, de, xe), Ne.push(fe, de, xe), Ne.push(fe, de, xe);
          }
          De = new Me(Ne, 3);
        } else De = ge(Ie, new Me(Ne, 3));
        V(De);
      }
      if (g) if (b === false) {
        for (let le = 0; le < te - 1; le++) for (let he = 0; he < ae - 1; he++) {
          const oe = le + he * (te - 1), fe = g[oe * 3 + 0], de = g[oe * 3 + 1], xe = g[oe * 3 + 2];
          Te.push(fe, de, xe), Te.push(fe, de, xe), Te.push(fe, de, xe), Te.push(fe, de, xe), Te.push(fe, de, xe), Te.push(fe, de, xe);
        }
        we = new Me(Te, 3);
      } else we = ge(Ie, new Me(Te, 3));
      else we = Ce(Ie, Ee, Q);
      const ke = new qe();
      return ke.setAttribute("position", be), ke.setAttribute("normal", we), ke.setAttribute("uv", Se), De && ke.setAttribute("color", De), ke._solid = w, ke._type = "mesh", ke;
    }
    function q(O) {
      let h = [1, 1, 1, -1, -1, -1, -1, 1, 1, 1], g = [0, 0, 0, 0, 1, 0], _, I, S = true, b = true, w = 0, z = true, Q = true;
      const te = O.fields;
      for (let ke = 0, le = te.length; ke < le; ke++) {
        const he = te[ke], oe = he.name, fe = he.values;
        switch (oe) {
          case "beginCap":
            S = fe[0];
            break;
          case "ccw":
            b = fe[0];
            break;
          case "convex":
            break;
          case "creaseAngle":
            w = fe[0];
            break;
          case "crossSection":
            h = fe;
            break;
          case "endCap":
            z = fe[0];
            break;
          case "orientation":
            I = fe;
            break;
          case "scale":
            _ = fe;
            break;
          case "solid":
            Q = fe[0];
            break;
          case "spine":
            g = fe;
            break;
          default:
            console.warn("THREE.VRMLLoader: Unknown field:", oe);
            break;
        }
      }
      const ae = h[0] === h[h.length - 2] && h[1] === h[h.length - 1], Oe = [], Le = new Ue(), Ae = new Ue(), Ee = new Ue(), Te = new Ue(), Ne = new Kt();
      for (let ke = 0, le = 0, he = 0, oe = g.length; ke < oe; ke += 3, le += 2, he += 4) {
        Le.fromArray(g, ke), Ae.x = _ ? _[le + 0] : 1, Ae.y = 1, Ae.z = _ ? _[le + 1] : 1, Ee.x = I ? I[he + 0] : 0, Ee.y = I ? I[he + 1] : 0, Ee.z = I ? I[he + 2] : 1;
        const fe = I ? I[he + 3] : 0;
        for (let de = 0, xe = h.length; de < xe; de += 2) Te.x = h[de + 0], Te.y = 0, Te.z = h[de + 1], Te.multiply(Ae), Ne.setFromAxisAngle(Ee, fe), Te.applyQuaternion(Ne), Te.add(Le), Oe.push(Te.x, Te.y, Te.z);
      }
      const Pe = [], Ie = g.length / 3, be = h.length / 2;
      for (let ke = 0; ke < Ie - 1; ke++) for (let le = 0; le < be - 1; le++) {
        const he = le + ke * be;
        let oe = le + 1 + ke * be;
        const fe = le + (ke + 1) * be;
        let de = le + 1 + (ke + 1) * be;
        le === be - 2 && ae === true && (oe = ke * be, de = (ke + 1) * be), b === true ? (Pe.push(he, oe, fe), Pe.push(fe, oe, de)) : (Pe.push(he, fe, oe), Pe.push(fe, de, oe));
      }
      if (S === true || z === true) {
        const ke = [];
        for (let oe = 0, fe = h.length; oe < fe; oe += 2) ke.push(new Ye(h[oe], h[oe + 1]));
        const le = Ht.triangulateShape(ke, []), he = [];
        for (let oe = 0, fe = le.length; oe < fe; oe++) {
          const de = le[oe];
          he.push(de[0], de[1], de[2]);
        }
        if (S === true) for (let oe = 0, fe = he.length; oe < fe; oe += 3) b === true ? Pe.push(he[oe + 0], he[oe + 1], he[oe + 2]) : Pe.push(he[oe + 0], he[oe + 2], he[oe + 1]);
        if (z === true) {
          const oe = be * (Ie - 1);
          for (let fe = 0, de = he.length; fe < de; fe += 3) b === true ? Pe.push(oe + he[fe + 0], oe + he[fe + 2], oe + he[fe + 1]) : Pe.push(oe + he[fe + 0], oe + he[fe + 1], oe + he[fe + 2]);
        }
      }
      const Se = ge(Pe, new Me(Oe, 3)), De = Ce(Pe, Oe, w), we = new qe();
      return we.setAttribute("position", Se), we.setAttribute("normal", De), we._solid = Q, we._type = "mesh", we;
    }
    function G(O) {
      const h = T[O], g = t(h);
      return g.isObject3D || g.isMaterial ? g.clone() : g;
    }
    function Z(O, h) {
      for (let g = 0, _ = O.length; g < _; g++) {
        const I = t(O[g]);
        I instanceof lt && h.add(I);
      }
    }
    function ee(O, h) {
      const g = [];
      let _ = 0;
      for (let I = 0, S = O.length; I < S; I++) {
        const b = O[_], w = O[I + (h ? 1 : 2)], z = O[I + (h ? 2 : 1)];
        g.push(b, w, z), (O[I + 3] === -1 || I + 3 >= S) && (I += 3, _ = I + 1);
      }
      return g;
    }
    function se(O, h) {
      const g = [];
      let _ = 0;
      for (let I = 0, S = h.length; I < S; I++) {
        const b = _ * 3, w = O[b], z = O[b + 1], Q = O[b + 2];
        g.push(w, z, Q), (h[I + 3] === -1 || I + 3 >= S) && (I += 3, _++);
      }
      return g;
    }
    function ie(O, h) {
      const g = [];
      for (let _ = 0, I = h.length; _ < I; _++) {
        const S = h[_] * 3, b = O[S], w = O[S + 1], z = O[S + 2];
        g.push(b, w, z);
      }
      return g;
    }
    function ce(O) {
      const h = [];
      for (let g = 0, _ = O.length; g < _; g++) {
        const I = O[g], S = O[g + 1];
        h.push(I, S), (O[g + 2] === -1 || g + 2 >= _) && (g += 2);
      }
      return h;
    }
    function pe(O, h) {
      const g = [];
      let _ = 0;
      for (let I = 0, S = h.length; I < S; I++) {
        const b = _ * 3, w = O[b], z = O[b + 1], Q = O[b + 2];
        g.push(w, z, Q), (h[I + 2] === -1 || I + 2 >= S) && (I += 2, _++);
      }
      return g;
    }
    const re = new Ue(), D = new Ue(), j = new Ue(), W = new Ye(), X = new Ye(), J = new Ye();
    function ne(O, h, g, _) {
      const I = [];
      for (let S = 0, b = O.length; S < b; S += 3) {
        const w = h[S], z = h[S + 1], Q = h[S + 2];
        _ === 2 ? (W.fromArray(g, w * _), X.fromArray(g, z * _), J.fromArray(g, Q * _), I.push(W.x, W.y), I.push(X.x, X.y), I.push(J.x, J.y)) : (re.fromArray(g, w * _), D.fromArray(g, z * _), j.fromArray(g, Q * _), I.push(re.x, re.y, re.z), I.push(D.x, D.y, D.z), I.push(j.x, j.y, j.z));
      }
      return new Me(I, _);
    }
    function me(O, h) {
      const g = [];
      for (let _ = 0, I = 0, S = O.length; _ < S; _ += 3, I++) re.fromArray(h, I * 3), g.push(re.x, re.y, re.z), g.push(re.x, re.y, re.z), g.push(re.x, re.y, re.z);
      return new Me(g, 3);
    }
    function ve(O, h) {
      const g = [];
      for (let _ = 0, I = 0, S = O.length; _ < S; _ += 2, I++) re.fromArray(h, I * 3), g.push(re.x, re.y, re.z), g.push(re.x, re.y, re.z);
      return new Me(g, 3);
    }
    function ge(O, h) {
      const g = h.array, _ = h.itemSize, I = new g.constructor(O.length * _);
      let S = 0, b = 0;
      for (let w = 0, z = O.length; w < z; w++) {
        S = O[w] * _;
        for (let Q = 0; Q < _; Q++) I[b++] = g[S++];
      }
      return new Me(I, _);
    }
    const Fe = new Ue(), je = new Ue();
    function Ce(O, h, g) {
      const _ = [], I = {};
      for (let b = 0, w = O.length; b < w; b += 3) {
        const z = O[b], Q = O[b + 1], te = O[b + 2], ae = new Er(z, Q, te);
        re.fromArray(h, z * 3), D.fromArray(h, Q * 3), j.fromArray(h, te * 3), je.subVectors(j, D), Fe.subVectors(re, D), je.cross(Fe), je.normalize(), ae.normal.copy(je), I[z] === void 0 && (I[z] = []), I[Q] === void 0 && (I[Q] = []), I[te] === void 0 && (I[te] = []), I[z].push(ae.normal), I[Q].push(ae.normal), I[te].push(ae.normal), _.push(ae);
      }
      const S = [];
      for (let b = 0, w = _.length; b < w; b++) {
        const z = _[b], Q = M(I[z.a], z.normal, g), te = M(I[z.b], z.normal, g), ae = M(I[z.c], z.normal, g);
        re.fromArray(h, z.a * 3), D.fromArray(h, z.b * 3), j.fromArray(h, z.c * 3), S.push(Q.x, Q.y, Q.z), S.push(te.x, te.y, te.z), S.push(ae.x, ae.y, ae.z);
      }
      return new Me(S, 3);
    }
    function M(O, h, g) {
      const _ = new Ue();
      if (g === 0) _.copy(h);
      else for (let I = 0, S = O.length; I < S; I++) O[I].angleTo(h) < g && _.add(O[I]);
      return _.normalize();
    }
    function Y(O) {
      const h = [];
      for (let g = 0, _ = O.length; g < _; g += 3) h.push(new Xe(O[g], O[g + 1], O[g + 2]));
      return h;
    }
    function V(O) {
      const h = new Xe();
      for (let g = 0; g < O.count; g++) h.fromBufferAttribute(O, g), Tt.colorSpaceToWorking(h, Ke), O.setXYZ(g, h.r, h.g, h.b);
    }
    function $(O, h, g, _, I) {
      const S = [], b = I === true ? 0 : Math.PI;
      for (let Oe = 0, Le = _.length; Oe < Le; Oe++) {
        let Ae = Oe === 0 ? 0 : g[Oe - 1];
        Ae = I === true ? Ae : b - Ae;
        const Ee = new Ue();
        Ee.setFromSphericalCoords(h, Ae, 0), S.push(Ee);
      }
      const w = O.index, z = O.attributes.position, Q = new Xt(new Float32Array(O.attributes.position.count * 3), 3), te = new Ue(), ae = new Xe();
      for (let Oe = 0; Oe < w.count; Oe++) {
        const Le = w.getX(Oe);
        te.fromBufferAttribute(z, Le);
        let Ae, Ee, Te = 1;
        for (let Ie = 1; Ie < S.length; Ie++) {
          Ae = Ie - 1, Ee = Ie;
          const be = S[Ae], Se = S[Ee];
          if (I === true) {
            if (te.y <= be.y && te.y > Se.y) {
              Te = Math.abs(be.y - te.y) / Math.abs(be.y - Se.y);
              break;
            }
          } else if (te.y >= be.y && te.y < Se.y) {
            Te = Math.abs(be.y - te.y) / Math.abs(be.y - Se.y);
            break;
          }
        }
        const Ne = _[Ae], Pe = _[Ee];
        ae.copy(Ne).lerp(Pe, Te), Tt.colorSpaceToWorking(ae, Ke), Q.setXYZ(Le, ae.r, ae.g, ae.b);
      }
      O.setAttribute("color", Q);
    }
    const ue = new Lt(this.manager);
    if (ue.setPriority(this.priority), ue.setCache(this.cache), ue.setPath(this.resourcePath || n).setCrossOrigin(this.crossOrigin), d.indexOf("#VRML V2.0") === -1) throw Error("THREE.VRMLLexer: Version of VRML asset not supported.");
    const Re = E(d);
    return v(Re);
  }
}
class hr {
  constructor(d) {
    this.lexer = new $e.Lexer(d);
  }
  lex(d) {
    const n = this.lexer.tokenize(d);
    if (n.errors.length > 0) throw console.error(n.errors), Error("THREE.VRMLLexer: Lexing errors detected.");
    return n;
  }
}
const dr = $e.CstParser;
class mr extends dr {
  constructor(d) {
    super(d);
    const n = this, T = d.Version, E = d.LCurly, A = d.RCurly, u = d.LSquare, v = d.RSquare, o = d.Identifier, t = d.RouteIdentifier, l = d.StringLiteral, s = d.HexLiteral, R = d.NumberLiteral, p = d.TrueLiteral, y = d.FalseLiteral, f = d.NullLiteral, r = d.DEF, i = d.USE, a = d.ROUTE, m = d.TO, c = d.NodeName;
    n.RULE("vrml", function() {
      n.SUBRULE(n.version), n.AT_LEAST_ONE(function() {
        n.SUBRULE(n.node);
      }), n.MANY(function() {
        n.SUBRULE(n.route);
      });
    }), n.RULE("version", function() {
      n.CONSUME(T);
    }), n.RULE("node", function() {
      n.OPTION(function() {
        n.SUBRULE(n.def);
      }), n.CONSUME(c), n.CONSUME(E), n.MANY(function() {
        n.SUBRULE(n.field);
      }), n.CONSUME(A);
    }), n.RULE("field", function() {
      n.CONSUME(o), n.OR2([{ ALT: function() {
        n.SUBRULE(n.singleFieldValue);
      } }, { ALT: function() {
        n.SUBRULE(n.multiFieldValue);
      } }]);
    }), n.RULE("def", function() {
      n.CONSUME(r), n.OR([{ ALT: function() {
        n.CONSUME(o);
      } }, { ALT: function() {
        n.CONSUME(c);
      } }]);
    }), n.RULE("use", function() {
      n.CONSUME(i), n.OR([{ ALT: function() {
        n.CONSUME(o);
      } }, { ALT: function() {
        n.CONSUME(c);
      } }]);
    }), n.RULE("singleFieldValue", function() {
      n.AT_LEAST_ONE(function() {
        n.OR([{ ALT: function() {
          n.SUBRULE(n.node);
        } }, { ALT: function() {
          n.SUBRULE(n.use);
        } }, { ALT: function() {
          n.CONSUME(l);
        } }, { ALT: function() {
          n.CONSUME(s);
        } }, { ALT: function() {
          n.CONSUME(R);
        } }, { ALT: function() {
          n.CONSUME(p);
        } }, { ALT: function() {
          n.CONSUME(y);
        } }, { ALT: function() {
          n.CONSUME(f);
        } }]);
      });
    }), n.RULE("multiFieldValue", function() {
      n.CONSUME(u), n.MANY(function() {
        n.OR([{ ALT: function() {
          n.SUBRULE(n.node);
        } }, { ALT: function() {
          n.SUBRULE(n.use);
        } }, { ALT: function() {
          n.CONSUME(l);
        } }, { ALT: function() {
          n.CONSUME(s);
        } }, { ALT: function() {
          n.CONSUME(R);
        } }, { ALT: function() {
          n.CONSUME(f);
        } }]);
      }), n.CONSUME(v);
    }), n.RULE("route", function() {
      n.CONSUME(a), n.CONSUME(t), n.CONSUME(m), n.CONSUME2(t);
    }), this.performSelfAnalysis();
  }
}
class Er {
  constructor(d, n, T) {
    this.a = d, this.b = n, this.c = T, this.normal = new Ue();
  }
}
const Ge = { INTENSITY: 1, INTENSITY_ALPHA: 2, RGB: 3, RGBA: 4 };
export {
  yr as VRMLLoader
};

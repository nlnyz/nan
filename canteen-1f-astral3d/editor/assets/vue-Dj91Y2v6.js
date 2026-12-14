/**
* @vue/shared v3.5.33
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function or(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const oe = {}, Ut = [], Ve = () => {
}, Di = () => false, Zn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), es = (e) => e.startsWith("onUpdate:"), ge = Object.assign, lr = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Nl = Object.prototype.hasOwnProperty, ie = (e, t) => Nl.call(e, t), K = Array.isArray, Gt = (e) => Tn(e) === "[object Map]", Fi = (e) => Tn(e) === "[object Set]", Nr = (e) => Tn(e) === "[object Date]", $ = (e) => typeof e == "function", fe = (e) => typeof e == "string", De = (e) => typeof e == "symbol", ne = (e) => e !== null && typeof e == "object", Li = (e) => (ne(e) || $(e)) && $(e.then) && $(e.catch), Bi = Object.prototype.toString, Tn = (e) => Bi.call(e), Ml = (e) => Tn(e).slice(8, -1), Hi = (e) => Tn(e) === "[object Object]", ts = (e) => fe(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, dn = or(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ns = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Dl = /-\w/g, Pe = ns((e) => e.replace(Dl, (t) => t.slice(1).toUpperCase())), Fl = /\B([A-Z])/g, Dt = ns((e) => e.replace(Fl, "-$1").toLowerCase()), ss = ns((e) => e.charAt(0).toUpperCase() + e.slice(1)), vs = ns((e) => e ? `on${ss(e)}` : ""), et = (e, t) => !Object.is(e, t), bs = (e, ...t) => {
  for (let n = 0; n < e.length; n++) e[n](...t);
}, ki = (e, t, n, s = false) => {
  Object.defineProperty(e, t, { configurable: true, enumerable: false, writable: s, value: n });
}, Ll = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Vi = (e) => {
  const t = fe(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let Mr;
const rs = () => Mr || (Mr = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function is(e) {
  if (K(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], r = fe(s) ? Vl(s) : is(s);
      if (r) for (const i in r) t[i] = r[i];
    }
    return t;
  } else if (fe(e) || ne(e)) return e;
}
const Bl = /;(?![^(]*\))/g, Hl = /:([^]+)/, kl = /\/\*[^]*?\*\//g;
function Vl(e) {
  const t = {};
  return e.replace(kl, "").split(Bl).forEach((n) => {
    if (n) {
      const s = n.split(Hl);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function os(e) {
  let t = "";
  if (fe(e)) t = e;
  else if (K(e)) for (let n = 0; n < e.length; n++) {
    const s = os(e[n]);
    s && (t += s + " ");
  }
  else if (ne(e)) for (const n in e) e[n] && (t += n + " ");
  return t.trim();
}
function wa(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !fe(t) && (e.class = os(t)), n && (e.style = is(n)), e;
}
const jl = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Ul = or(jl);
function ji(e) {
  return !!e || e === "";
}
function Gl(e, t) {
  if (e.length !== t.length) return false;
  let n = true;
  for (let s = 0; n && s < e.length; s++) n = cr(e[s], t[s]);
  return n;
}
function cr(e, t) {
  if (e === t) return true;
  let n = Nr(e), s = Nr(t);
  if (n || s) return n && s ? e.getTime() === t.getTime() : false;
  if (n = De(e), s = De(t), n || s) return e === t;
  if (n = K(e), s = K(t), n || s) return n && s ? Gl(e, t) : false;
  if (n = ne(e), s = ne(t), n || s) {
    if (!n || !s) return false;
    const r = Object.keys(e).length, i = Object.keys(t).length;
    if (r !== i) return false;
    for (const o in e) {
      const l = e.hasOwnProperty(o), c = t.hasOwnProperty(o);
      if (l && !c || !l && c || !cr(e[o], t[o])) return false;
    }
  }
  return String(e) === String(t);
}
const Ui = (e) => !!(e && e.__v_isRef === true), Kl = (e) => fe(e) ? e : e == null ? "" : K(e) || ne(e) && (e.toString === Bi || !$(e.toString)) ? Ui(e) ? Kl(e.value) : JSON.stringify(e, Gi, 2) : String(e), Gi = (e, t) => Ui(t) ? Gi(e, t.value) : Gt(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((n, [s, r], i) => (n[Es(s, i) + " =>"] = r, n), {}) } : Fi(t) ? { [`Set(${t.size})`]: [...t.values()].map((n) => Es(n)) } : De(t) ? Es(t) : ne(t) && !K(t) && !Hi(t) ? String(t) : t, Es = (e, t = "") => {
  var n;
  return De(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e;
};
function Wl(e) {
  return e == null ? "initial" : typeof e == "string" ? e === "" ? " " : e : String(e);
}
/**
* @vue/reactivity v3.5.33
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let _e;
class Ki {
  constructor(t = false) {
    this.detached = t, this._active = true, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = false, this.__v_skip = true, this.parent = _e, !t && _e && (this.index = (_e.scopes || (_e.scopes = [])).push(this) - 1);
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = true;
      let t, n;
      if (this.scopes) for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].pause();
      for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].pause();
    }
  }
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = false;
      let t, n;
      if (this.scopes) for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].resume();
      for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = _e;
      try {
        return _e = this, t();
      } finally {
        _e = n;
      }
    }
  }
  on() {
    ++this._on === 1 && (this.prevScope = _e, _e = this);
  }
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (_e === this) _e = this.prevScope;
      else {
        let t = _e;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = false;
      let n, s;
      for (n = 0, s = this.effects.length; n < s; n++) this.effects[n].stop();
      for (this.effects.length = 0, n = 0, s = this.cleanups.length; n < s; n++) this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        for (n = 0, s = this.scopes.length; n < s; n++) this.scopes[n].stop(true);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const r = this.parent.scopes.pop();
        r && r !== this && (this.parent.scopes[this.index] = r, r.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Wi(e) {
  return new Ki(e);
}
function $i() {
  return _e;
}
function $l(e, t = false) {
  _e && _e.cleanups.push(e);
}
let ue;
const Cs = /* @__PURE__ */ new WeakSet();
class qi {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, _e && _e.active && _e.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Cs.has(this) && (Cs.delete(this), this.trigger()));
  }
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Yi(this);
  }
  run() {
    if (!(this.flags & 1)) return this.fn();
    this.flags |= 2, Dr(this), Qi(this);
    const t = ue, n = je;
    ue = this, je = true;
    try {
      return this.fn();
    } finally {
      zi(this), ue = t, je = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep) ar(t);
      this.deps = this.depsTail = void 0, Dr(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Cs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  runIfDirty() {
    Ls(this) && this.run();
  }
  get dirty() {
    return Ls(this);
  }
}
let Ji = 0, pn, gn;
function Yi(e, t = false) {
  if (e.flags |= 8, t) {
    e.next = gn, gn = e;
    return;
  }
  e.next = pn, pn = e;
}
function ur() {
  Ji++;
}
function fr() {
  if (--Ji > 0) return;
  if (gn) {
    let t = gn;
    for (gn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; pn; ) {
    let t = pn;
    for (pn = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
        t.trigger();
      } catch (s) {
        e || (e = s);
      }
      t = n;
    }
  }
  if (e) throw e;
}
function Qi(e) {
  for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function zi(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const r = s.prevDep;
    s.version === -1 ? (s === n && (n = r), ar(s), ql(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = r;
  }
  e.deps = t, e.depsTail = n;
}
function Ls(e) {
  for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Xi(t.dep.computed) || t.dep.version !== t.version)) return true;
  return !!e._dirty;
}
function Xi(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Cn) || (e.globalVersion = Cn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ls(e)))) return;
  e.flags |= 2;
  const t = e.dep, n = ue, s = je;
  ue = e, je = true;
  try {
    Qi(e);
    const r = e.fn(e._value);
    (t.version === 0 || et(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    ue = n, je = s, zi(e), e.flags &= -3;
  }
}
function ar(e, t = false) {
  const { dep: n, prevSub: s, nextSub: r } = e;
  if (s && (s.nextSub = r, e.prevSub = void 0), r && (r.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep) ar(i, true);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function ql(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let je = true;
const Zi = [];
function ft() {
  Zi.push(je), je = false;
}
function at() {
  const e = Zi.pop();
  je = e === void 0 ? true : e;
}
function Dr(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = ue;
    ue = void 0;
    try {
      t();
    } finally {
      ue = n;
    }
  }
}
let Cn = 0;
class Jl {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class ls {
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = true;
  }
  track(t) {
    if (!ue || !je || ue === this.computed) return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ue) n = this.activeLink = new Jl(ue, this), ue.deps ? (n.prevDep = ue.depsTail, ue.depsTail.nextDep = n, ue.depsTail = n) : ue.deps = ue.depsTail = n, eo(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = ue.depsTail, n.nextDep = void 0, ue.depsTail.nextDep = n, ue.depsTail = n, ue.deps === n && (ue.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, Cn++, this.notify(t);
  }
  notify(t) {
    ur();
    try {
      for (let n = this.subs; n; n = n.prevSub) n.sub.notify() && n.sub.dep.notify();
    } finally {
      fr();
    }
  }
}
function eo(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep) eo(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Vn = /* @__PURE__ */ new WeakMap(), It = Symbol(""), Bs = Symbol(""), An = Symbol("");
function Se(e, t, n) {
  if (je && ue) {
    let s = Vn.get(e);
    s || Vn.set(e, s = /* @__PURE__ */ new Map());
    let r = s.get(n);
    r || (s.set(n, r = new ls()), r.map = s, r.key = n), r.track();
  }
}
function lt(e, t, n, s, r, i) {
  const o = Vn.get(e);
  if (!o) {
    Cn++;
    return;
  }
  const l = (c) => {
    c && c.trigger();
  };
  if (ur(), t === "clear") o.forEach(l);
  else {
    const c = K(e), f = c && ts(n);
    if (c && n === "length") {
      const u = Number(s);
      o.forEach((a, p) => {
        (p === "length" || p === An || !De(p) && p >= u) && l(a);
      });
    } else switch ((n !== void 0 || o.has(void 0)) && l(o.get(n)), f && l(o.get(An)), t) {
      case "add":
        c ? f && l(o.get("length")) : (l(o.get(It)), Gt(e) && l(o.get(Bs)));
        break;
      case "delete":
        c || (l(o.get(It)), Gt(e) && l(o.get(Bs)));
        break;
      case "set":
        Gt(e) && l(o.get(It));
        break;
    }
  }
  fr();
}
function Yl(e, t) {
  const n = Vn.get(e);
  return n && n.get(t);
}
function Ht(e) {
  const t = X(e);
  return t === e ? t : (Se(t, "iterate", An), Me(e) ? t : t.map(Ue));
}
function cs(e) {
  return Se(e = X(e), "iterate", An), e;
}
function Ze(e, t) {
  return ht(e) ? Yt(ut(e) ? Ue(t) : t) : Ue(t);
}
const Ql = { __proto__: null, [Symbol.iterator]() {
  return As(this, Symbol.iterator, (e) => Ze(this, e));
}, concat(...e) {
  return Ht(this).concat(...e.map((t) => K(t) ? Ht(t) : t));
}, entries() {
  return As(this, "entries", (e) => (e[1] = Ze(this, e[1]), e));
}, every(e, t) {
  return st(this, "every", e, t, void 0, arguments);
}, filter(e, t) {
  return st(this, "filter", e, t, (n) => n.map((s) => Ze(this, s)), arguments);
}, find(e, t) {
  return st(this, "find", e, t, (n) => Ze(this, n), arguments);
}, findIndex(e, t) {
  return st(this, "findIndex", e, t, void 0, arguments);
}, findLast(e, t) {
  return st(this, "findLast", e, t, (n) => Ze(this, n), arguments);
}, findLastIndex(e, t) {
  return st(this, "findLastIndex", e, t, void 0, arguments);
}, forEach(e, t) {
  return st(this, "forEach", e, t, void 0, arguments);
}, includes(...e) {
  return Ss(this, "includes", e);
}, indexOf(...e) {
  return Ss(this, "indexOf", e);
}, join(e) {
  return Ht(this).join(e);
}, lastIndexOf(...e) {
  return Ss(this, "lastIndexOf", e);
}, map(e, t) {
  return st(this, "map", e, t, void 0, arguments);
}, pop() {
  return rn(this, "pop");
}, push(...e) {
  return rn(this, "push", e);
}, reduce(e, ...t) {
  return Fr(this, "reduce", e, t);
}, reduceRight(e, ...t) {
  return Fr(this, "reduceRight", e, t);
}, shift() {
  return rn(this, "shift");
}, some(e, t) {
  return st(this, "some", e, t, void 0, arguments);
}, splice(...e) {
  return rn(this, "splice", e);
}, toReversed() {
  return Ht(this).toReversed();
}, toSorted(e) {
  return Ht(this).toSorted(e);
}, toSpliced(...e) {
  return Ht(this).toSpliced(...e);
}, unshift(...e) {
  return rn(this, "unshift", e);
}, values() {
  return As(this, "values", (e) => Ze(this, e));
} };
function As(e, t, n) {
  const s = cs(e), r = s[t]();
  return s !== e && !Me(e) && (r._next = r.next, r.next = () => {
    const i = r._next();
    return i.done || (i.value = n(i.value)), i;
  }), r;
}
const zl = Array.prototype;
function st(e, t, n, s, r, i) {
  const o = cs(e), l = o !== e && !Me(e), c = o[t];
  if (c !== zl[t]) {
    const a = c.apply(e, i);
    return l ? Ue(a) : a;
  }
  let f = n;
  o !== e && (l ? f = function(a, p) {
    return n.call(this, Ze(e, a), p, e);
  } : n.length > 2 && (f = function(a, p) {
    return n.call(this, a, p, e);
  }));
  const u = c.call(o, f, s);
  return l && r ? r(u) : u;
}
function Fr(e, t, n, s) {
  const r = cs(e), i = r !== e && !Me(e);
  let o = n, l = false;
  r !== e && (i ? (l = s.length === 0, o = function(f, u, a) {
    return l && (l = false, f = Ze(e, f)), n.call(this, f, Ze(e, u), a, e);
  }) : n.length > 3 && (o = function(f, u, a) {
    return n.call(this, f, u, a, e);
  }));
  const c = r[t](o, ...s);
  return l ? Ze(e, c) : c;
}
function Ss(e, t, n) {
  const s = X(e);
  Se(s, "iterate", An);
  const r = s[t](...n);
  return (r === -1 || r === false) && as(n[0]) ? (n[0] = X(n[0]), s[t](...n)) : r;
}
function rn(e, t, n = []) {
  ft(), ur();
  const s = X(e)[t].apply(e, n);
  return fr(), at(), s;
}
const Xl = or("__proto__,__v_isRef,__isVue"), to = new Set(Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(De));
function Zl(e) {
  De(e) || (e = String(e));
  const t = X(this);
  return Se(t, "has", e), t.hasOwnProperty(e);
}
class no {
  constructor(t = false, n = false) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const r = this._isReadonly, i = this._isShallow;
    if (n === "__v_isReactive") return !r;
    if (n === "__v_isReadonly") return r;
    if (n === "__v_isShallow") return i;
    if (n === "__v_raw") return s === (r ? i ? co : lo : i ? oo : io).get(t) || Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = K(t);
    if (!r) {
      let c;
      if (o && (c = Ql[n])) return c;
      if (n === "hasOwnProperty") return Zl;
    }
    const l = Reflect.get(t, n, ae(t) ? t : s);
    if ((De(n) ? to.has(n) : Xl(n)) || (r || Se(t, "get", n), i)) return l;
    if (ae(l)) {
      const c = o && ts(n) ? l : l.value;
      return r && ne(c) ? ks(c) : c;
    }
    return ne(l) ? r ? ks(l) : Pn(l) : l;
  }
}
class so extends no {
  constructor(t = false) {
    super(false, t);
  }
  set(t, n, s, r) {
    let i = t[n];
    const o = K(t) && ts(n);
    if (!this._isShallow) {
      const f = ht(i);
      if (!Me(s) && !ht(s) && (i = X(i), s = X(s)), !o && ae(i) && !ae(s)) return f || (i.value = s), true;
    }
    const l = o ? Number(n) < t.length : ie(t, n), c = Reflect.set(t, n, s, ae(t) ? t : r);
    return t === X(r) && (l ? et(s, i) && lt(t, "set", n, s) : lt(t, "add", n, s)), c;
  }
  deleteProperty(t, n) {
    const s = ie(t, n);
    t[n];
    const r = Reflect.deleteProperty(t, n);
    return r && s && lt(t, "delete", n, void 0), r;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!De(n) || !to.has(n)) && Se(t, "has", n), s;
  }
  ownKeys(t) {
    return Se(t, "iterate", K(t) ? "length" : It), Reflect.ownKeys(t);
  }
}
class ro extends no {
  constructor(t = false) {
    super(true, t);
  }
  set(t, n) {
    return true;
  }
  deleteProperty(t, n) {
    return true;
  }
}
const ec = new so(), tc = new ro(), nc = new so(true), sc = new ro(true), Hs = (e) => e, Mn = (e) => Reflect.getPrototypeOf(e);
function rc(e, t, n) {
  return function(...s) {
    const r = this.__v_raw, i = X(r), o = Gt(i), l = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, f = r[e](...s), u = n ? Hs : t ? Yt : Ue;
    return !t && Se(i, "iterate", c ? Bs : It), ge(Object.create(f), { next() {
      const { value: a, done: p } = f.next();
      return p ? { value: a, done: p } : { value: l ? [u(a[0]), u(a[1])] : u(a), done: p };
    } });
  };
}
function Dn(e) {
  return function(...t) {
    return e === "delete" ? false : e === "clear" ? void 0 : this;
  };
}
function ic(e, t) {
  const n = { get(r) {
    const i = this.__v_raw, o = X(i), l = X(r);
    e || (et(r, l) && Se(o, "get", r), Se(o, "get", l));
    const { has: c } = Mn(o), f = t ? Hs : e ? Yt : Ue;
    if (c.call(o, r)) return f(i.get(r));
    if (c.call(o, l)) return f(i.get(l));
    i !== o && i.get(r);
  }, get size() {
    const r = this.__v_raw;
    return !e && Se(X(r), "iterate", It), r.size;
  }, has(r) {
    const i = this.__v_raw, o = X(i), l = X(r);
    return e || (et(r, l) && Se(o, "has", r), Se(o, "has", l)), r === l ? i.has(r) : i.has(r) || i.has(l);
  }, forEach(r, i) {
    const o = this, l = o.__v_raw, c = X(l), f = t ? Hs : e ? Yt : Ue;
    return !e && Se(c, "iterate", It), l.forEach((u, a) => r.call(i, f(u), f(a), o));
  } };
  return ge(n, e ? { add: Dn("add"), set: Dn("set"), delete: Dn("delete"), clear: Dn("clear") } : { add(r) {
    const i = X(this), o = Mn(i), l = X(r), c = !t && !Me(r) && !ht(r) ? l : r;
    return o.has.call(i, c) || et(r, c) && o.has.call(i, r) || et(l, c) && o.has.call(i, l) || (i.add(c), lt(i, "add", c, c)), this;
  }, set(r, i) {
    !t && !Me(i) && !ht(i) && (i = X(i));
    const o = X(this), { has: l, get: c } = Mn(o);
    let f = l.call(o, r);
    f || (r = X(r), f = l.call(o, r));
    const u = c.call(o, r);
    return o.set(r, i), f ? et(i, u) && lt(o, "set", r, i) : lt(o, "add", r, i), this;
  }, delete(r) {
    const i = X(this), { has: o, get: l } = Mn(i);
    let c = o.call(i, r);
    c || (r = X(r), c = o.call(i, r)), l && l.call(i, r);
    const f = i.delete(r);
    return c && lt(i, "delete", r, void 0), f;
  }, clear() {
    const r = X(this), i = r.size !== 0, o = r.clear();
    return i && lt(r, "clear", void 0, void 0), o;
  } }), ["keys", "values", "entries", Symbol.iterator].forEach((r) => {
    n[r] = rc(r, e, t);
  }), n;
}
function us(e, t) {
  const n = ic(e, t);
  return (s, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? s : Reflect.get(ie(n, r) && r in s ? n : s, r, i);
}
const oc = { get: us(false, false) }, lc = { get: us(false, true) }, cc = { get: us(true, false) }, uc = { get: us(true, true) }, io = /* @__PURE__ */ new WeakMap(), oo = /* @__PURE__ */ new WeakMap(), lo = /* @__PURE__ */ new WeakMap(), co = /* @__PURE__ */ new WeakMap();
function fc(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function ac(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : fc(Ml(e));
}
function Pn(e) {
  return ht(e) ? e : fs(e, false, ec, oc, io);
}
function uo(e) {
  return fs(e, false, nc, lc, oo);
}
function ks(e) {
  return fs(e, true, tc, cc, lo);
}
function Ta(e) {
  return fs(e, true, sc, uc, co);
}
function fs(e, t, n, s, r) {
  if (!ne(e) || e.__v_raw && !(t && e.__v_isReactive)) return e;
  const i = ac(e);
  if (i === 0) return e;
  const o = r.get(e);
  if (o) return o;
  const l = new Proxy(e, i === 2 ? s : n);
  return r.set(e, l), l;
}
function ut(e) {
  return ht(e) ? ut(e.__v_raw) : !!(e && e.__v_isReactive);
}
function ht(e) {
  return !!(e && e.__v_isReadonly);
}
function Me(e) {
  return !!(e && e.__v_isShallow);
}
function as(e) {
  return e ? !!e.__v_raw : false;
}
function X(e) {
  const t = e && e.__v_raw;
  return t ? X(t) : e;
}
function hr(e) {
  return !ie(e, "__v_skip") && Object.isExtensible(e) && ki(e, "__v_skip", true), e;
}
const Ue = (e) => ne(e) ? Pn(e) : e, Yt = (e) => ne(e) ? ks(e) : e;
function ae(e) {
  return e ? e.__v_isRef === true : false;
}
function Kt(e) {
  return ao(e, false);
}
function fo(e) {
  return ao(e, true);
}
function ao(e, t) {
  return ae(e) ? e : new hc(e, t);
}
class hc {
  constructor(t, n) {
    this.dep = new ls(), this.__v_isRef = true, this.__v_isShallow = false, this._rawValue = n ? t : X(t), this._value = n ? t : Ue(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || Me(t) || ht(t);
    t = s ? t : X(t), et(t, n) && (this._rawValue = t, this._value = s ? t : Ue(t), this.dep.trigger());
  }
}
function Ct(e) {
  return ae(e) ? e.value : e;
}
function Pa(e) {
  return $(e) ? e() : Ct(e);
}
const dc = { get: (e, t, n) => t === "__v_raw" ? e : Ct(Reflect.get(e, t, n)), set: (e, t, n, s) => {
  const r = e[t];
  return ae(r) && !ae(n) ? (r.value = n, true) : Reflect.set(e, t, n, s);
} };
function ho(e) {
  return ut(e) ? e : new Proxy(e, dc);
}
class pc {
  constructor(t) {
    this.__v_isRef = true, this._value = void 0;
    const n = this.dep = new ls(), { get: s, set: r } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = s, this._set = r;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Oa(e) {
  return new pc(e);
}
function gc(e) {
  const t = K(e) ? new Array(e.length) : {};
  for (const n in e) t[n] = po(e, n);
  return t;
}
class mc {
  constructor(t, n, s) {
    this._object = t, this._defaultValue = s, this.__v_isRef = true, this._value = void 0, this._key = De(n) ? n : String(n), this._raw = X(t);
    let r = true, i = t;
    if (!K(t) || De(this._key) || !ts(this._key)) do
      r = !as(i) || Me(i);
    while (r && (i = i.__v_raw));
    this._shallow = r;
  }
  get value() {
    let t = this._object[this._key];
    return this._shallow && (t = Ct(t)), this._value = t === void 0 ? this._defaultValue : t;
  }
  set value(t) {
    if (this._shallow && ae(this._raw[this._key])) {
      const n = this._object[this._key];
      if (ae(n)) {
        n.value = t;
        return;
      }
    }
    this._object[this._key] = t;
  }
  get dep() {
    return Yl(this._raw, this._key);
  }
}
class yc {
  constructor(t) {
    this._getter = t, this.__v_isRef = true, this.__v_isReadonly = true, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function Ia(e, t, n) {
  return ae(e) ? e : $(e) ? new yc(e) : ne(e) && arguments.length > 1 ? po(e, t, n) : Kt(e);
}
function po(e, t, n) {
  return new mc(e, t, n);
}
class _c {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new ls(this), this.__v_isRef = true, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Cn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && ue !== this) return Yi(this, true), true;
  }
  get value() {
    const t = this.dep.track();
    return Xi(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function vc(e, t, n = false) {
  let s, r;
  return $(e) ? s = e : (s = e.get, r = e.set), new _c(s, r, n);
}
const Fn = {}, jn = /* @__PURE__ */ new WeakMap();
let Tt;
function bc(e, t = false, n = Tt) {
  if (n) {
    let s = jn.get(n);
    s || jn.set(n, s = []), s.push(e);
  }
}
function Ec(e, t, n = oe) {
  const { immediate: s, deep: r, once: i, scheduler: o, augmentJob: l, call: c } = n, f = (M) => r ? M : Me(M) || r === false || r === 0 ? ct(M, 1) : ct(M);
  let u, a, p, g, _ = false, y = false;
  if (ae(e) ? (a = () => e.value, _ = Me(e)) : ut(e) ? (a = () => f(e), _ = true) : K(e) ? (y = true, _ = e.some((M) => ut(M) || Me(M)), a = () => e.map((M) => {
    if (ae(M)) return M.value;
    if (ut(M)) return f(M);
    if ($(M)) return c ? c(M, 2) : M();
  })) : $(e) ? t ? a = c ? () => c(e, 2) : e : a = () => {
    if (p) {
      ft();
      try {
        p();
      } finally {
        at();
      }
    }
    const M = Tt;
    Tt = u;
    try {
      return c ? c(e, 3, [g]) : e(g);
    } finally {
      Tt = M;
    }
  } : a = Ve, t && r) {
    const M = a, x = r === true ? 1 / 0 : r;
    a = () => ct(M(), x);
  }
  const O = $i(), I = () => {
    u.stop(), O && O.active && lr(O.effects, u);
  };
  if (i && t) {
    const M = t;
    t = (...x) => {
      M(...x), I();
    };
  }
  let S = y ? new Array(e.length).fill(Fn) : Fn;
  const w = (M) => {
    if (!(!(u.flags & 1) || !u.dirty && !M)) if (t) {
      const x = u.run();
      if (r || _ || (y ? x.some((j, L) => et(j, S[L])) : et(x, S))) {
        p && p();
        const j = Tt;
        Tt = u;
        try {
          const L = [x, S === Fn ? void 0 : y && S[0] === Fn ? [] : S, g];
          S = x, c ? c(t, 3, L) : t(...L);
        } finally {
          Tt = j;
        }
      }
    } else u.run();
  };
  return l && l(w), u = new qi(a), u.scheduler = o ? () => o(w, false) : w, g = (M) => bc(M, false, u), p = u.onStop = () => {
    const M = jn.get(u);
    if (M) {
      if (c) c(M, 4);
      else for (const x of M) x();
      jn.delete(u);
    }
  }, t ? s ? w(true) : S = u.run() : o ? o(w.bind(null, true), true) : u.run(), I.pause = u.pause.bind(u), I.resume = u.resume.bind(u), I.stop = I, I;
}
function ct(e, t = 1 / 0, n) {
  if (t <= 0 || !ne(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
  if (n.set(e, t), t--, ae(e)) ct(e.value, t, n);
  else if (K(e)) for (let s = 0; s < e.length; s++) ct(e[s], t, n);
  else if (Fi(e) || Gt(e)) e.forEach((s) => {
    ct(s, t, n);
  });
  else if (Hi(e)) {
    for (const s in e) ct(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, s) && ct(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.33
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function On(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (r) {
    nn(r, t, n);
  }
}
function Ge(e, t, n, s) {
  if ($(e)) {
    const r = On(e, t, n, s);
    return r && Li(r) && r.catch((i) => {
      nn(i, t, n);
    }), r;
  }
  if (K(e)) {
    const r = [];
    for (let i = 0; i < e.length; i++) r.push(Ge(e[i], t, n, s));
    return r;
  }
}
function nn(e, t, n, s = true) {
  const r = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: o } = t && t.appContext.config || oe;
  if (t) {
    let l = t.parent;
    const c = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; l; ) {
      const u = l.ec;
      if (u) {
        for (let a = 0; a < u.length; a++) if (u[a](e, c, f) === false) return;
      }
      l = l.parent;
    }
    if (i) {
      ft(), On(i, null, 10, [e, c, f]), at();
      return;
    }
  }
  Cc(e, n, r, s, o);
}
function Cc(e, t, n, s = true, r = false) {
  if (r) throw e;
  console.error(e);
}
const we = [];
let ze = -1;
const Wt = [];
let bt = null, Vt = 0;
const go = Promise.resolve();
let Un = null;
function dr(e) {
  const t = Un || go;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Ac(e) {
  let t = ze + 1, n = we.length;
  for (; t < n; ) {
    const s = t + n >>> 1, r = we[s], i = Sn(r);
    i < e || i === e && r.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function pr(e) {
  if (!(e.flags & 1)) {
    const t = Sn(e), n = we[we.length - 1];
    !n || !(e.flags & 2) && t >= Sn(n) ? we.push(e) : we.splice(Ac(t), 0, e), e.flags |= 1, mo();
  }
}
function mo() {
  Un || (Un = go.then(_o));
}
function Gn(e) {
  K(e) ? Wt.push(...e) : bt && e.id === -1 ? bt.splice(Vt + 1, 0, e) : e.flags & 1 || (Wt.push(e), e.flags |= 1), mo();
}
function Lr(e, t, n = ze + 1) {
  for (; n < we.length; n++) {
    const s = we[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid) continue;
      we.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function yo(e) {
  if (Wt.length) {
    const t = [...new Set(Wt)].sort((n, s) => Sn(n) - Sn(s));
    if (Wt.length = 0, bt) {
      bt.push(...t);
      return;
    }
    for (bt = t, Vt = 0; Vt < bt.length; Vt++) {
      const n = bt[Vt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    bt = null, Vt = 0;
  }
}
const Sn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function _o(e) {
  try {
    for (ze = 0; ze < we.length; ze++) {
      const t = we[ze];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), On(t, t.i, t.i ? 15 : 14), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; ze < we.length; ze++) {
      const t = we[ze];
      t && (t.flags &= -2);
    }
    ze = -1, we.length = 0, yo(), Un = null, (we.length || Wt.length) && _o();
  }
}
let Ce = null, vo = null;
function Kn(e) {
  const t = Ce;
  return Ce = e, vo = e && e.type.__scopeId || null, t;
}
function Sc(e, t = Ce, n) {
  if (!t || e._n) return e;
  const s = (...r) => {
    s._d && Jn(-1);
    const i = Kn(t);
    let o;
    try {
      o = e(...r);
    } finally {
      Kn(i), s._d && Jn(1);
    }
    return o;
  };
  return s._n = true, s._c = true, s._d = true, s;
}
function Na(e, t) {
  if (Ce === null) return e;
  const n = gs(Ce), s = e.dirs || (e.dirs = []);
  for (let r = 0; r < t.length; r++) {
    let [i, o, l, c = oe] = t[r];
    i && ($(i) && (i = { mounted: i, updated: i }), i.deep && ct(o), s.push({ dir: i, instance: n, value: o, oldValue: void 0, arg: l, modifiers: c }));
  }
  return e;
}
function Rt(e, t, n, s) {
  const r = e.dirs, i = t && t.dirs;
  for (let o = 0; o < r.length; o++) {
    const l = r[o];
    i && (l.oldValue = i[o].value);
    let c = l.dir[s];
    c && (ft(), Ge(c, n, 8, [e.el, l, e, t]), at());
  }
}
function Hn(e, t) {
  if (Ee) {
    let n = Ee.provides;
    const s = Ee.parent && Ee.parent.provides;
    s === n && (n = Ee.provides = Object.create(s)), n[e] = t;
  }
}
function He(e, t, n = false) {
  const s = Ft();
  if (s || Nt) {
    let r = Nt ? Nt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (r && e in r) return r[e];
    if (arguments.length > 1) return n && $(t) ? t.call(s && s.proxy) : t;
  }
}
function Rc() {
  return !!(Ft() || Nt);
}
const xc = Symbol.for("v-scx"), wc = () => He(xc);
function Ma(e, t) {
  return gr(e, null, t);
}
function $t(e, t, n) {
  return gr(e, t, n);
}
function gr(e, t, n = oe) {
  const { immediate: s, deep: r, flush: i, once: o } = n, l = ge({}, n), c = t && s || !t && i !== "post";
  let f;
  if (Xt) {
    if (i === "sync") {
      const g = wc();
      f = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!c) {
      const g = () => {
      };
      return g.stop = Ve, g.resume = Ve, g.pause = Ve, g;
    }
  }
  const u = Ee;
  l.call = (g, _, y) => Ge(g, u, _, y);
  let a = false;
  i === "post" ? l.scheduler = (g) => {
    Ae(g, u && u.suspense);
  } : i !== "sync" && (a = true, l.scheduler = (g, _) => {
    _ ? g() : pr(g);
  }), l.augmentJob = (g) => {
    t && (g.flags |= 4), a && (g.flags |= 2, u && (g.id = u.uid, g.i = u));
  };
  const p = Ec(e, t, l);
  return Xt && (f ? f.push(p) : c && p()), p;
}
function Tc(e, t, n) {
  const s = this.proxy, r = fe(e) ? e.includes(".") ? bo(s, e) : () => s[e] : e.bind(s, s);
  let i;
  $(t) ? i = t : (i = t.handler, n = t);
  const o = Nn(this), l = gr(r, i.bind(s), n);
  return o(), l;
}
function bo(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let r = 0; r < n.length && s; r++) s = s[n[r]];
    return s;
  };
}
const yt = /* @__PURE__ */ new WeakMap(), Eo = Symbol("_vte"), Co = (e) => e.__isTeleport, Pt = (e) => e && (e.disabled || e.disabled === ""), Pc = (e) => e && (e.defer || e.defer === ""), Br = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Hr = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Vs = (e, t) => {
  const n = e && e.to;
  return fe(n) ? t ? t(n) : null : n;
}, Oc = { name: "Teleport", __isTeleport: true, process(e, t, n, s, r, i, o, l, c, f) {
  const { mc: u, pc: a, pbc: p, o: { insert: g, querySelector: _, createText: y, createComment: O, parentNode: I } } = f, S = Pt(t.props);
  let { dynamicChildren: w } = t;
  const M = (L, B, A) => {
    L.shapeFlag & 16 && u(L.children, B, A, r, i, o, l, c);
  }, x = (L = t) => {
    const B = Pt(L.props), A = L.target = Vs(L.props, _), V = js(A, L, y, g);
    A && (o !== "svg" && Br(A) ? o = "svg" : o !== "mathml" && Hr(A) && (o = "mathml"), r && r.isCE && (r.ce._teleportTargets || (r.ce._teleportTargets = /* @__PURE__ */ new Set())).add(A), B || (M(L, A, V), fn(L, false)));
  }, j = (L) => {
    const B = () => {
      if (yt.get(L) === B) {
        if (yt.delete(L), Pt(L.props)) {
          const A = I(L.el) || n;
          M(L, A, L.anchor), fn(L, true);
        }
        x(L);
      }
    };
    yt.set(L, B), Ae(B, i);
  };
  if (e == null) {
    const L = t.el = y(""), B = t.anchor = y("");
    if (g(L, n, s), g(B, n, s), Pc(t.props) || i && i.pendingBranch) {
      j(t);
      return;
    }
    S && (M(t, n, B), fn(t, true)), x();
  } else {
    t.el = e.el;
    const L = t.anchor = e.anchor, B = yt.get(e);
    if (B) {
      B.flags |= 8, yt.delete(e), j(t);
      return;
    }
    t.targetStart = e.targetStart;
    const A = t.target = e.target, V = t.targetAnchor = e.targetAnchor, J = Pt(e.props), T = J ? n : A, Q = J ? L : V;
    if (o === "svg" || Br(A) ? o = "svg" : (o === "mathml" || Hr(A)) && (o = "mathml"), w ? (p(e.dynamicChildren, w, T, r, i, o, l), Sr(e, t, true)) : c || a(e, t, T, Q, r, i, o, l, false), S) J ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Ln(t, n, L, f, 1);
    else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
      const se = t.target = Vs(t.props, _);
      se && Ln(t, se, null, f, 0);
    } else J && Ln(t, A, V, f, 1);
    fn(t, S);
  }
}, remove(e, t, n, { um: s, o: { remove: r } }, i) {
  const { shapeFlag: o, children: l, anchor: c, targetStart: f, targetAnchor: u, target: a, props: p } = e;
  let g = i || !Pt(p);
  const _ = yt.get(e);
  if (_ && (_.flags |= 8, yt.delete(e), g = false), a && (r(f), r(u)), i && r(c), o & 16) for (let y = 0; y < l.length; y++) {
    const O = l[y];
    s(O, t, n, g, !!O.dynamicChildren);
  }
}, move: Ln, hydrate: Ic };
function Ln(e, t, n, { o: { insert: s }, m: r }, i = 2) {
  i === 0 && s(e.targetAnchor, t, n);
  const { el: o, anchor: l, shapeFlag: c, children: f, props: u } = e, a = i === 2;
  if (a && s(o, t, n), !yt.has(e) && (!a || Pt(u)) && c & 16) for (let p = 0; p < f.length; p++) r(f[p], t, n, 2);
  a && s(l, t, n);
}
function Ic(e, t, n, s, r, i, { o: { nextSibling: o, parentNode: l, querySelector: c, insert: f, createText: u } }, a) {
  function p(O, I) {
    let S = I;
    for (; S; ) {
      if (S && S.nodeType === 8) {
        if (S.data === "teleport start anchor") t.targetStart = S;
        else if (S.data === "teleport anchor") {
          t.targetAnchor = S, O._lpa = t.targetAnchor && o(t.targetAnchor);
          break;
        }
      }
      S = o(S);
    }
  }
  function g(O, I) {
    I.anchor = a(o(O), I, l(O), n, s, r, i);
  }
  const _ = t.target = Vs(t.props, c), y = Pt(t.props);
  if (_) {
    const O = _._lpa || _.firstChild;
    t.shapeFlag & 16 && (y ? (g(e, t), p(_, O), t.targetAnchor || js(_, t, u, f, l(e) === _ ? e : null)) : (t.anchor = o(e), p(_, O), t.targetAnchor || js(_, t, u, f), a(O && o(O), t, _, n, s, r, i))), fn(t, y);
  } else y && t.shapeFlag & 16 && (g(e, t), t.targetStart = e, t.targetAnchor = o(e));
  return t.anchor && o(t.anchor);
}
const Da = Oc;
function fn(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let s, r;
    for (t ? (s = e.el, r = e.anchor) : (s = e.targetStart, r = e.targetAnchor); s && s !== r; ) s.nodeType === 1 && s.setAttribute("data-v-owner", n.uid), s = s.nextSibling;
    n.ut();
  }
}
function js(e, t, n, s, r = null) {
  const i = t.targetStart = n(""), o = t.targetAnchor = n("");
  return i[Eo] = o, e && (s(i, e, r), s(o, e, r)), o;
}
const Xe = Symbol("_leaveCb"), on = Symbol("_enterCb");
function Ao() {
  const e = { isMounted: false, isLeaving: false, isUnmounting: false, leavingVNodes: /* @__PURE__ */ new Map() };
  return vr(() => {
    e.isMounted = true;
  }), Io(() => {
    e.isUnmounting = true;
  }), e;
}
const Le = [Function, Array], So = { mode: String, appear: Boolean, persisted: Boolean, onBeforeEnter: Le, onEnter: Le, onAfterEnter: Le, onEnterCancelled: Le, onBeforeLeave: Le, onLeave: Le, onAfterLeave: Le, onLeaveCancelled: Le, onBeforeAppear: Le, onAppear: Le, onAfterAppear: Le, onAppearCancelled: Le }, Ro = (e) => {
  const t = e.subTree;
  return t.component ? Ro(t.component) : t;
}, Nc = { name: "BaseTransition", props: So, setup(e, { slots: t }) {
  const n = Ft(), s = Ao();
  return () => {
    const r = t.default && mr(t.default(), true), i = r && r.length ? xo(r) : n.subTree ? Ru() : void 0;
    if (!i) return;
    const o = X(e), { mode: l } = o;
    if (s.isLeaving) return Rs(i);
    const c = kr(i);
    if (!c) return Rs(i);
    let f = Rn(c, o, s, n, (a) => f = a);
    c.type !== ve && Mt(c, f);
    let u = n.subTree && kr(n.subTree);
    if (u && u.type !== ve && !tt(u, c) && Ro(n).type !== ve) {
      let a = Rn(u, o, s, n);
      if (Mt(u, a), l === "out-in" && c.type !== ve) return s.isLeaving = true, a.afterLeave = () => {
        s.isLeaving = false, n.job.flags & 8 || n.update(), delete a.afterLeave, u = void 0;
      }, Rs(i);
      l === "in-out" && c.type !== ve ? a.delayLeave = (p, g, _) => {
        const y = wo(s, u);
        y[String(u.key)] = u, p[Xe] = () => {
          g(), p[Xe] = void 0, delete f.delayedLeave, u = void 0;
        }, f.delayedLeave = () => {
          _(), delete f.delayedLeave, u = void 0;
        };
      } : u = void 0;
    } else u && (u = void 0);
    return i;
  };
} };
function xo(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e) if (n.type !== ve) {
      t = n;
      break;
    }
  }
  return t;
}
const Mc = Nc;
function wo(e, t) {
  const { leavingVNodes: n } = e;
  let s = n.get(t.type);
  return s || (s = /* @__PURE__ */ Object.create(null), n.set(t.type, s)), s;
}
function Rn(e, t, n, s, r) {
  const { appear: i, mode: o, persisted: l = false, onBeforeEnter: c, onEnter: f, onAfterEnter: u, onEnterCancelled: a, onBeforeLeave: p, onLeave: g, onAfterLeave: _, onLeaveCancelled: y, onBeforeAppear: O, onAppear: I, onAfterAppear: S, onAppearCancelled: w } = t, M = String(e.key), x = wo(n, e), j = (A, V) => {
    A && Ge(A, s, 9, V);
  }, L = (A, V) => {
    const J = V[1];
    j(A, V), K(A) ? A.every((T) => T.length <= 1) && J() : A.length <= 1 && J();
  }, B = { mode: o, persisted: l, beforeEnter(A) {
    let V = c;
    if (!n.isMounted) if (i) V = O || c;
    else return;
    A[Xe] && A[Xe](true);
    const J = x[M];
    J && tt(e, J) && J.el[Xe] && J.el[Xe](), j(V, [A]);
  }, enter(A) {
    if (x[M] === e) return;
    let V = f, J = u, T = a;
    if (!n.isMounted) if (i) V = I || f, J = S || u, T = w || a;
    else return;
    let Q = false;
    A[on] = (ye) => {
      Q || (Q = true, ye ? j(T, [A]) : j(J, [A]), B.delayedLeave && B.delayedLeave(), A[on] = void 0);
    };
    const se = A[on].bind(null, false);
    V ? L(V, [A, se]) : se();
  }, leave(A, V) {
    const J = String(e.key);
    if (A[on] && A[on](true), n.isUnmounting) return V();
    j(p, [A]);
    let T = false;
    A[Xe] = (se) => {
      T || (T = true, V(), se ? j(y, [A]) : j(_, [A]), A[Xe] = void 0, x[J] === e && delete x[J]);
    };
    const Q = A[Xe].bind(null, false);
    x[J] = e, g ? L(g, [A, Q]) : Q();
  }, clone(A) {
    const V = Rn(A, t, n, s, r);
    return r && r(V), V;
  } };
  return B;
}
function Rs(e) {
  if (In(e)) return e = At(e), e.children = null, e;
}
function kr(e) {
  if (!In(e)) return Co(e.type) && e.children ? xo(e.children) : e;
  if (e.component) return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16) return n[0];
    if (t & 32 && $(n.default)) return n.default();
  }
}
function Mt(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Mt(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function mr(e, t = false, n) {
  let s = [], r = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    const l = n == null ? o.key : String(n) + String(o.key != null ? o.key : i);
    o.type === Te ? (o.patchFlag & 128 && r++, s = s.concat(mr(o.children, t, l))) : (t || o.type !== ve) && s.push(l != null ? At(o, { key: l }) : o);
  }
  if (r > 1) for (let i = 0; i < s.length; i++) s[i].patchFlag = -2;
  return s;
}
function yr(e, t) {
  return $(e) ? ge({ name: e.name }, t, { setup: e }) : e;
}
function _r(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Fa(e) {
  const t = Ft(), n = fo(null);
  if (t) {
    const r = t.refs === oe ? t.refs = {} : t.refs;
    Object.defineProperty(r, e, { enumerable: true, get: () => n.value, set: (i) => n.value = i });
  }
  return n;
}
function Vr(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Wn = /* @__PURE__ */ new WeakMap();
function mn(e, t, n, s, r = false) {
  if (K(e)) {
    e.forEach((y, O) => mn(y, t && (K(t) ? t[O] : t), n, s, r));
    return;
  }
  if (qt(s) && !r) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && mn(e, t, n, s.component.subTree);
    return;
  }
  const i = s.shapeFlag & 4 ? gs(s.component) : s.el, o = r ? null : i, { i: l, r: c } = e, f = t && t.r, u = l.refs === oe ? l.refs = {} : l.refs, a = l.setupState, p = X(a), g = a === oe ? Di : (y) => Vr(u, y) ? false : ie(p, y), _ = (y, O) => !(O && Vr(u, O));
  if (f != null && f !== c) {
    if (jr(t), fe(f)) u[f] = null, g(f) && (a[f] = null);
    else if (ae(f)) {
      const y = t;
      _(f, y.k) && (f.value = null), y.k && (u[y.k] = null);
    }
  }
  if ($(c)) On(c, l, 12, [o, u]);
  else {
    const y = fe(c), O = ae(c);
    if (y || O) {
      const I = () => {
        if (e.f) {
          const S = y ? g(c) ? a[c] : u[c] : _() || !e.k ? c.value : u[e.k];
          if (r) K(S) && lr(S, i);
          else if (K(S)) S.includes(i) || S.push(i);
          else if (y) u[c] = [i], g(c) && (a[c] = u[c]);
          else {
            const w = [i];
            _(c, e.k) && (c.value = w), e.k && (u[e.k] = w);
          }
        } else y ? (u[c] = o, g(c) && (a[c] = o)) : O && (_(c, e.k) && (c.value = o), e.k && (u[e.k] = o));
      };
      if (o) {
        const S = () => {
          I(), Wn.delete(e);
        };
        S.id = -1, Wn.set(e, S), Ae(S, n);
      } else jr(e), I();
    }
  }
}
function jr(e) {
  const t = Wn.get(e);
  t && (t.flags |= 8, Wn.delete(e));
}
const Ur = (e) => e.nodeType === 8;
rs().requestIdleCallback;
rs().cancelIdleCallback;
function Dc(e, t) {
  if (Ur(e) && e.data === "[") {
    let n = 1, s = e.nextSibling;
    for (; s; ) {
      if (s.nodeType === 1) {
        if (t(s) === false) break;
      } else if (Ur(s)) if (s.data === "]") {
        if (--n === 0) break;
      } else s.data === "[" && n++;
      s = s.nextSibling;
    }
  } else t(e);
}
const qt = (e) => !!e.type.__asyncLoader;
function La(e) {
  $(e) && (e = { loader: e });
  const { loader: t, loadingComponent: n, errorComponent: s, delay: r = 200, hydrate: i, timeout: o, suspensible: l = true, onError: c } = e;
  let f = null, u, a = 0;
  const p = () => (a++, f = null, g()), g = () => {
    let _;
    return f || (_ = f = t().catch((y) => {
      if (y = y instanceof Error ? y : new Error(String(y)), c) return new Promise((O, I) => {
        c(y, () => O(p()), () => I(y), a + 1);
      });
      throw y;
    }).then((y) => _ !== f && f ? f : (y && (y.__esModule || y[Symbol.toStringTag] === "Module") && (y = y.default), u = y, y)));
  };
  return yr({ name: "AsyncComponentWrapper", __asyncLoader: g, __asyncHydrate(_, y, O) {
    let I = false;
    (y.bu || (y.bu = [])).push(() => I = true);
    const S = () => {
      I || O();
    }, w = i ? () => {
      const M = i(S, (x) => Dc(_, x));
      M && (y.bum || (y.bum = [])).push(M);
    } : S;
    u ? w() : g().then(() => !y.isUnmounted && w());
  }, get __asyncResolved() {
    return u;
  }, setup() {
    const _ = Ee;
    if (_r(_), u) return () => Bn(u, _);
    const y = (w) => {
      f = null, nn(w, _, 13, !s);
    };
    if (l && _.suspense || Xt) return g().then((w) => () => Bn(w, _)).catch((w) => (y(w), () => s ? pe(s, { error: w }) : null));
    const O = Kt(false), I = Kt(), S = Kt(!!r);
    return r && setTimeout(() => {
      S.value = false;
    }, r), o != null && setTimeout(() => {
      if (!O.value && !I.value) {
        const w = new Error(`Async component timed out after ${o}ms.`);
        y(w), I.value = w;
      }
    }, o), g().then(() => {
      O.value = true, _.parent && In(_.parent.vnode) && _.parent.update();
    }).catch((w) => {
      y(w), I.value = w;
    }), () => {
      if (O.value && u) return Bn(u, _);
      if (I.value && s) return pe(s, { error: I.value });
      if (n && !S.value) return Bn(n, _);
    };
  } });
}
function Bn(e, t) {
  const { ref: n, props: s, children: r, ce: i } = t.vnode, o = pe(e, s, r);
  return o.ref = n, o.ce = i, delete t.vnode.ce, o;
}
const In = (e) => e.type.__isKeepAlive;
function Fc(e, t) {
  To(e, "a", t);
}
function Lc(e, t) {
  To(e, "da", t);
}
function To(e, t, n = Ee) {
  const s = e.__wdc || (e.__wdc = () => {
    let r = n;
    for (; r; ) {
      if (r.isDeactivated) return;
      r = r.parent;
    }
    return e();
  });
  if (hs(t, s, n), n) {
    let r = n.parent;
    for (; r && r.parent; ) In(r.parent.vnode) && Bc(s, t, n, r), r = r.parent;
  }
}
function Bc(e, t, n, s) {
  const r = hs(t, e, s, true);
  br(() => {
    lr(s[t], r);
  }, n);
}
function hs(e, t, n = Ee, s = false) {
  if (n) {
    const r = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...o) => {
      ft();
      const l = Nn(n), c = Ge(t, n, e, o);
      return l(), at(), c;
    });
    return s ? r.unshift(i) : r.push(i), i;
  }
}
const dt = (e) => (t, n = Ee) => {
  (!Xt || e === "sp") && hs(e, (...s) => t(...s), n);
}, Hc = dt("bm"), vr = dt("m"), Po = dt("bu"), Oo = dt("u"), Io = dt("bum"), br = dt("um"), kc = dt("sp"), Vc = dt("rtg"), jc = dt("rtc");
function Uc(e, t = Ee) {
  hs("ec", e, t);
}
const No = "components";
function Ba(e, t) {
  return Do(No, e, true, t) || e;
}
const Mo = Symbol.for("v-ndc");
function Ha(e) {
  return fe(e) ? Do(No, e, false) || e : e || Mo;
}
function Do(e, t, n = true, s = false) {
  const r = Ce || Ee;
  if (r) {
    const i = r.type;
    {
      const l = Mu(i, false);
      if (l && (l === t || l === Pe(t) || l === ss(Pe(t)))) return i;
    }
    const o = Gr(r[e] || i[e], t) || Gr(r.appContext[e], t);
    return !o && s ? i : o;
  }
}
function Gr(e, t) {
  return e && (e[t] || e[Pe(t)] || e[ss(Pe(t))]);
}
function ka(e, t, n, s) {
  let r;
  const i = n && n[s], o = K(e);
  if (o || fe(e)) {
    const l = o && ut(e);
    let c = false, f = false;
    l && (c = !Me(e), f = ht(e), e = cs(e)), r = new Array(e.length);
    for (let u = 0, a = e.length; u < a; u++) r[u] = t(c ? f ? Yt(Ue(e[u])) : Ue(e[u]) : e[u], u, void 0, i && i[u]);
  } else if (typeof e == "number") {
    r = new Array(e);
    for (let l = 0; l < e; l++) r[l] = t(l + 1, l, void 0, i && i[l]);
  } else if (ne(e)) if (e[Symbol.iterator]) r = Array.from(e, (l, c) => t(l, c, void 0, i && i[c]));
  else {
    const l = Object.keys(e);
    r = new Array(l.length);
    for (let c = 0, f = l.length; c < f; c++) {
      const u = l[c];
      r[c] = t(e[u], u, c, i && i[c]);
    }
  }
  else r = [];
  return n && (n[s] = r), r;
}
function Va(e, t) {
  for (let n = 0; n < t.length; n++) {
    const s = t[n];
    if (K(s)) for (let r = 0; r < s.length; r++) e[s[r].name] = s[r].fn;
    else s && (e[s.name] = s.key ? (...r) => {
      const i = s.fn(...r);
      return i && (i.key = s.key), i;
    } : s.fn);
  }
  return e;
}
function ja(e, t, n = {}, s, r) {
  if (Ce.ce || Ce.parent && qt(Ce.parent) && Ce.parent.ce) {
    const f = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), qn(), qs(Te, null, [pe("slot", n, s && s())], f ? -2 : 64);
  }
  let i = e[t];
  i && i._c && (i._d = false), qn();
  const o = i && Fo(i(n)), l = n.key || o && o.key, c = qs(Te, { key: (l && !De(l) ? l : `_${t}`) + (!o && s ? "_fb" : "") }, o || (s ? s() : []), o && e._ === 1 ? 64 : -2);
  return !r && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), i && i._c && (i._d = true), c;
}
function Fo(e) {
  return e.some((t) => zt(t) ? !(t.type === ve || t.type === Te && !Fo(t.children)) : true) ? e : null;
}
const Us = (e) => e ? sl(e) ? gs(e) : Us(e.parent) : null, yn = ge(/* @__PURE__ */ Object.create(null), { $: (e) => e, $el: (e) => e.vnode.el, $data: (e) => e.data, $props: (e) => e.props, $attrs: (e) => e.attrs, $slots: (e) => e.slots, $refs: (e) => e.refs, $parent: (e) => Us(e.parent), $root: (e) => Us(e.root), $host: (e) => e.ce, $emit: (e) => e.emit, $options: (e) => Bo(e), $forceUpdate: (e) => e.f || (e.f = () => {
  pr(e.update);
}), $nextTick: (e) => e.n || (e.n = dr.bind(e.proxy)), $watch: (e) => Tc.bind(e) }), xs = (e, t) => e !== oe && !e.__isScriptSetup && ie(e, t), Gc = { get({ _: e }, t) {
  if (t === "__v_skip") return true;
  const { ctx: n, setupState: s, data: r, props: i, accessCache: o, type: l, appContext: c } = e;
  if (t[0] !== "$") {
    const p = o[t];
    if (p !== void 0) switch (p) {
      case 1:
        return s[t];
      case 2:
        return r[t];
      case 4:
        return n[t];
      case 3:
        return i[t];
    }
    else {
      if (xs(s, t)) return o[t] = 1, s[t];
      if (r !== oe && ie(r, t)) return o[t] = 2, r[t];
      if (ie(i, t)) return o[t] = 3, i[t];
      if (n !== oe && ie(n, t)) return o[t] = 4, n[t];
      Gs && (o[t] = 0);
    }
  }
  const f = yn[t];
  let u, a;
  if (f) return t === "$attrs" && Se(e.attrs, "get", ""), f(e);
  if ((u = l.__cssModules) && (u = u[t])) return u;
  if (n !== oe && ie(n, t)) return o[t] = 4, n[t];
  if (a = c.config.globalProperties, ie(a, t)) return a[t];
}, set({ _: e }, t, n) {
  const { data: s, setupState: r, ctx: i } = e;
  return xs(r, t) ? (r[t] = n, true) : s !== oe && ie(s, t) ? (s[t] = n, true) : ie(e.props, t) || t[0] === "$" && t.slice(1) in e ? false : (i[t] = n, true);
}, has({ _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: r, props: i, type: o } }, l) {
  let c;
  return !!(n[l] || e !== oe && l[0] !== "$" && ie(e, l) || xs(t, l) || ie(i, l) || ie(s, l) || ie(yn, l) || ie(r.config.globalProperties, l) || (c = o.__cssModules) && c[l]);
}, defineProperty(e, t, n) {
  return n.get != null ? e._.accessCache[t] = 0 : ie(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
} };
function Ua() {
  return Kc().attrs;
}
function Kc(e) {
  const t = Ft();
  return t.setupContext || (t.setupContext = il(t));
}
function Kr(e) {
  return K(e) ? e.reduce((t, n) => (t[n] = null, t), {}) : e;
}
let Gs = true;
function Wc(e) {
  const t = Bo(e), n = e.proxy, s = e.ctx;
  Gs = false, t.beforeCreate && Wr(t.beforeCreate, e, "bc");
  const { data: r, computed: i, methods: o, watch: l, provide: c, inject: f, created: u, beforeMount: a, mounted: p, beforeUpdate: g, updated: _, activated: y, deactivated: O, beforeDestroy: I, beforeUnmount: S, destroyed: w, unmounted: M, render: x, renderTracked: j, renderTriggered: L, errorCaptured: B, serverPrefetch: A, expose: V, inheritAttrs: J, components: T, directives: Q, filters: se } = t;
  if (f && $c(f, s, null), o) for (const q in o) {
    const ee = o[q];
    $(ee) && (s[q] = ee.bind(n));
  }
  if (r) {
    const q = r.call(n, n);
    ne(q) && (e.data = Pn(q));
  }
  if (Gs = true, i) for (const q in i) {
    const ee = i[q], nt = $(ee) ? ee.bind(n, n) : $(ee.get) ? ee.get.bind(n, n) : Ve, pt = !$(ee) && $(ee.set) ? ee.set.bind(n) : Ve, We = Be({ get: nt, set: pt });
    Object.defineProperty(s, q, { enumerable: true, configurable: true, get: () => We.value, set: (Oe) => We.value = Oe });
  }
  if (l) for (const q in l) Lo(l[q], s, n, q);
  if (c) {
    const q = $(c) ? c.call(n) : c;
    Reflect.ownKeys(q).forEach((ee) => {
      Hn(ee, q[ee]);
    });
  }
  u && Wr(u, e, "c");
  function Z(q, ee) {
    K(ee) ? ee.forEach((nt) => q(nt.bind(n))) : ee && q(ee.bind(n));
  }
  if (Z(Hc, a), Z(vr, p), Z(Po, g), Z(Oo, _), Z(Fc, y), Z(Lc, O), Z(Uc, B), Z(jc, j), Z(Vc, L), Z(Io, S), Z(br, M), Z(kc, A), K(V)) if (V.length) {
    const q = e.exposed || (e.exposed = {});
    V.forEach((ee) => {
      Object.defineProperty(q, ee, { get: () => n[ee], set: (nt) => n[ee] = nt, enumerable: true });
    });
  } else e.exposed || (e.exposed = {});
  x && e.render === Ve && (e.render = x), J != null && (e.inheritAttrs = J), T && (e.components = T), Q && (e.directives = Q), A && _r(e);
}
function $c(e, t, n = Ve) {
  K(e) && (e = Ks(e));
  for (const s in e) {
    const r = e[s];
    let i;
    ne(r) ? "default" in r ? i = He(r.from || s, r.default, true) : i = He(r.from || s) : i = He(r), ae(i) ? Object.defineProperty(t, s, { enumerable: true, configurable: true, get: () => i.value, set: (o) => i.value = o }) : t[s] = i;
  }
}
function Wr(e, t, n) {
  Ge(K(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Lo(e, t, n, s) {
  let r = s.includes(".") ? bo(n, s) : () => n[s];
  if (fe(e)) {
    const i = t[e];
    $(i) && $t(r, i);
  } else if ($(e)) $t(r, e.bind(n));
  else if (ne(e)) if (K(e)) e.forEach((i) => Lo(i, t, n, s));
  else {
    const i = $(e.handler) ? e.handler.bind(n) : t[e.handler];
    $(i) && $t(r, i, e);
  }
}
function Bo(e) {
  const t = e.type, { mixins: n, extends: s } = t, { mixins: r, optionsCache: i, config: { optionMergeStrategies: o } } = e.appContext, l = i.get(t);
  let c;
  return l ? c = l : !r.length && !n && !s ? c = t : (c = {}, r.length && r.forEach((f) => $n(c, f, o, true)), $n(c, t, o)), ne(t) && i.set(t, c), c;
}
function $n(e, t, n, s = false) {
  const { mixins: r, extends: i } = t;
  i && $n(e, i, n, true), r && r.forEach((o) => $n(e, o, n, true));
  for (const o in t) if (!(s && o === "expose")) {
    const l = qc[o] || n && n[o];
    e[o] = l ? l(e[o], t[o]) : t[o];
  }
  return e;
}
const qc = { data: $r, props: qr, emits: qr, methods: an, computed: an, beforeCreate: Re, created: Re, beforeMount: Re, mounted: Re, beforeUpdate: Re, updated: Re, beforeDestroy: Re, beforeUnmount: Re, destroyed: Re, unmounted: Re, activated: Re, deactivated: Re, errorCaptured: Re, serverPrefetch: Re, components: an, directives: an, watch: Yc, provide: $r, inject: Jc };
function $r(e, t) {
  return t ? e ? function() {
    return ge($(e) ? e.call(this, this) : e, $(t) ? t.call(this, this) : t);
  } : t : e;
}
function Jc(e, t) {
  return an(Ks(e), Ks(t));
}
function Ks(e) {
  if (K(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Re(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function an(e, t) {
  return e ? ge(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function qr(e, t) {
  return e ? K(e) && K(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ge(/* @__PURE__ */ Object.create(null), Kr(e), Kr(t ?? {})) : t;
}
function Yc(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = ge(/* @__PURE__ */ Object.create(null), e);
  for (const s in t) n[s] = Re(e[s], t[s]);
  return n;
}
function Ho() {
  return { app: null, config: { isNativeTag: Di, performance: false, globalProperties: {}, optionMergeStrategies: {}, errorHandler: void 0, warnHandler: void 0, compilerOptions: {} }, mixins: [], components: {}, directives: {}, provides: /* @__PURE__ */ Object.create(null), optionsCache: /* @__PURE__ */ new WeakMap(), propsCache: /* @__PURE__ */ new WeakMap(), emitsCache: /* @__PURE__ */ new WeakMap() };
}
let Qc = 0;
function zc(e, t) {
  return function(s, r = null) {
    $(s) || (s = ge({}, s)), r != null && !ne(r) && (r = null);
    const i = Ho(), o = /* @__PURE__ */ new WeakSet(), l = [];
    let c = false;
    const f = i.app = { _uid: Qc++, _component: s, _props: r, _container: null, _context: i, _instance: null, version: Fu, get config() {
      return i.config;
    }, set config(u) {
    }, use(u, ...a) {
      return o.has(u) || (u && $(u.install) ? (o.add(u), u.install(f, ...a)) : $(u) && (o.add(u), u(f, ...a))), f;
    }, mixin(u) {
      return i.mixins.includes(u) || i.mixins.push(u), f;
    }, component(u, a) {
      return a ? (i.components[u] = a, f) : i.components[u];
    }, directive(u, a) {
      return a ? (i.directives[u] = a, f) : i.directives[u];
    }, mount(u, a, p) {
      if (!c) {
        const g = f._ceVNode || pe(s, r);
        return g.appContext = i, p === true ? p = "svg" : p === false && (p = void 0), e(g, u, p), c = true, f._container = u, u.__vue_app__ = f, gs(g.component);
      }
    }, onUnmount(u) {
      l.push(u);
    }, unmount() {
      c && (Ge(l, f._instance, 16), e(null, f._container), delete f._container.__vue_app__);
    }, provide(u, a) {
      return i.provides[u] = a, f;
    }, runWithContext(u) {
      const a = Nt;
      Nt = f;
      try {
        return u();
      } finally {
        Nt = a;
      }
    } };
    return f;
  };
}
let Nt = null;
const Xc = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Pe(t)}Modifiers`] || e[`${Dt(t)}Modifiers`];
function Zc(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || oe;
  let r = n;
  const i = t.startsWith("update:"), o = i && Xc(s, t.slice(7));
  o && (o.trim && (r = n.map((u) => fe(u) ? u.trim() : u)), o.number && (r = n.map(Ll)));
  let l, c = s[l = vs(t)] || s[l = vs(Pe(t))];
  !c && i && (c = s[l = vs(Dt(t))]), c && Ge(c, e, 6, r);
  const f = s[l + "Once"];
  if (f) {
    if (!e.emitted) e.emitted = {};
    else if (e.emitted[l]) return;
    e.emitted[l] = true, Ge(f, e, 6, r);
  }
}
const eu = /* @__PURE__ */ new WeakMap();
function ko(e, t, n = false) {
  const s = n ? eu : t.emitsCache, r = s.get(e);
  if (r !== void 0) return r;
  const i = e.emits;
  let o = {}, l = false;
  if (!$(e)) {
    const c = (f) => {
      const u = ko(f, t, true);
      u && (l = true, ge(o, u));
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !i && !l ? (ne(e) && s.set(e, null), null) : (K(i) ? i.forEach((c) => o[c] = null) : ge(o, i), ne(e) && s.set(e, o), o);
}
function ds(e, t) {
  return !e || !Zn(t) ? false : (t = t.slice(2).replace(/Once$/, ""), ie(e, t[0].toLowerCase() + t.slice(1)) || ie(e, Dt(t)) || ie(e, t));
}
function Jr(e) {
  const { type: t, vnode: n, proxy: s, withProxy: r, propsOptions: [i], slots: o, attrs: l, emit: c, render: f, renderCache: u, props: a, data: p, setupState: g, ctx: _, inheritAttrs: y } = e, O = Kn(e);
  let I, S;
  try {
    if (n.shapeFlag & 4) {
      const M = r || s, x = M;
      I = ke(f.call(x, M, u, a, g, p, _)), S = l;
    } else {
      const M = t;
      I = ke(M.length > 1 ? M(a, { attrs: l, slots: o, emit: c }) : M(a, null)), S = t.props ? l : nu(l);
    }
  } catch (M) {
    vn.length = 0, nn(M, e, 1), I = pe(ve);
  }
  let w = I;
  if (S && y !== false) {
    const M = Object.keys(S), { shapeFlag: x } = w;
    M.length && x & 7 && (i && M.some(es) && (S = su(S, i)), w = At(w, S, false, true));
  }
  return n.dirs && (w = At(w, null, false, true), w.dirs = w.dirs ? w.dirs.concat(n.dirs) : n.dirs), n.transition && Mt(w, n.transition), I = w, Kn(O), I;
}
function tu(e, t = true) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const r = e[s];
    if (zt(r)) {
      if (r.type !== ve || r.children === "v-if") {
        if (n) return;
        n = r;
      }
    } else return;
  }
  return n;
}
const nu = (e) => {
  let t;
  for (const n in e) (n === "class" || n === "style" || Zn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, su = (e, t) => {
  const n = {};
  for (const s in e) (!es(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function ru(e, t, n) {
  const { props: s, children: r, component: i } = e, { props: o, children: l, patchFlag: c } = t, f = i.emitsOptions;
  if (t.dirs || t.transition) return true;
  if (n && c >= 0) {
    if (c & 1024) return true;
    if (c & 16) return s ? Yr(s, o, f) : !!o;
    if (c & 8) {
      const u = t.dynamicProps;
      for (let a = 0; a < u.length; a++) {
        const p = u[a];
        if (Vo(o, s, p) && !ds(f, p)) return true;
      }
    }
  } else return (r || l) && (!l || !l.$stable) ? true : s === o ? false : s ? o ? Yr(s, o, f) : true : !!o;
  return false;
}
function Yr(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length) return true;
  for (let r = 0; r < s.length; r++) {
    const i = s[r];
    if (Vo(t, e, i) && !ds(n, i)) return true;
  }
  return false;
}
function Vo(e, t, n) {
  const s = e[n], r = t[n];
  return n === "style" && ne(s) && ne(r) ? !cr(s, r) : s !== r;
}
function Er({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const r = t.subTree;
    if (r.suspense && r.suspense.activeBranch === e && (r.suspense.vnode.el = r.el = s, e = r), r === e) (e = t.vnode).el = s, t = t.parent;
    else break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const jo = {}, Uo = () => Object.create(jo), Go = (e) => Object.getPrototypeOf(e) === jo;
function iu(e, t, n, s = false) {
  const r = {}, i = Uo();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Ko(e, t, r, i);
  for (const o in e.propsOptions[0]) o in r || (r[o] = void 0);
  n ? e.props = s ? r : uo(r) : e.type.props ? e.props = r : e.props = i, e.attrs = i;
}
function ou(e, t, n, s) {
  const { props: r, attrs: i, vnode: { patchFlag: o } } = e, l = X(r), [c] = e.propsOptions;
  let f = false;
  if ((s || o > 0) && !(o & 16)) {
    if (o & 8) {
      const u = e.vnode.dynamicProps;
      for (let a = 0; a < u.length; a++) {
        let p = u[a];
        if (ds(e.emitsOptions, p)) continue;
        const g = t[p];
        if (c) if (ie(i, p)) g !== i[p] && (i[p] = g, f = true);
        else {
          const _ = Pe(p);
          r[_] = Ws(c, l, _, g, e, false);
        }
        else g !== i[p] && (i[p] = g, f = true);
      }
    }
  } else {
    Ko(e, t, r, i) && (f = true);
    let u;
    for (const a in l) (!t || !ie(t, a) && ((u = Dt(a)) === a || !ie(t, u))) && (c ? n && (n[a] !== void 0 || n[u] !== void 0) && (r[a] = Ws(c, l, a, void 0, e, true)) : delete r[a]);
    if (i !== l) for (const a in i) (!t || !ie(t, a)) && (delete i[a], f = true);
  }
  f && lt(e.attrs, "set", "");
}
function Ko(e, t, n, s) {
  const [r, i] = e.propsOptions;
  let o = false, l;
  if (t) for (let c in t) {
    if (dn(c)) continue;
    const f = t[c];
    let u;
    r && ie(r, u = Pe(c)) ? !i || !i.includes(u) ? n[u] = f : (l || (l = {}))[u] = f : ds(e.emitsOptions, c) || (!(c in s) || f !== s[c]) && (s[c] = f, o = true);
  }
  if (i) {
    const c = X(n), f = l || oe;
    for (let u = 0; u < i.length; u++) {
      const a = i[u];
      n[a] = Ws(r, c, a, f[a], e, !ie(f, a));
    }
  }
  return o;
}
function Ws(e, t, n, s, r, i) {
  const o = e[n];
  if (o != null) {
    const l = ie(o, "default");
    if (l && s === void 0) {
      const c = o.default;
      if (o.type !== Function && !o.skipFactory && $(c)) {
        const { propsDefaults: f } = r;
        if (n in f) s = f[n];
        else {
          const u = Nn(r);
          s = f[n] = c.call(null, t), u();
        }
      } else s = c;
      r.ce && r.ce._setProp(n, s);
    }
    o[0] && (i && !l ? s = false : o[1] && (s === "" || s === Dt(n)) && (s = true));
  }
  return s;
}
const lu = /* @__PURE__ */ new WeakMap();
function Wo(e, t, n = false) {
  const s = n ? lu : t.propsCache, r = s.get(e);
  if (r) return r;
  const i = e.props, o = {}, l = [];
  let c = false;
  if (!$(e)) {
    const u = (a) => {
      c = true;
      const [p, g] = Wo(a, t, true);
      ge(o, p), g && l.push(...g);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!i && !c) return ne(e) && s.set(e, Ut), Ut;
  if (K(i)) for (let u = 0; u < i.length; u++) {
    const a = Pe(i[u]);
    Qr(a) && (o[a] = oe);
  }
  else if (i) for (const u in i) {
    const a = Pe(u);
    if (Qr(a)) {
      const p = i[u], g = o[a] = K(p) || $(p) ? { type: p } : ge({}, p), _ = g.type;
      let y = false, O = true;
      if (K(_)) for (let I = 0; I < _.length; ++I) {
        const S = _[I], w = $(S) && S.name;
        if (w === "Boolean") {
          y = true;
          break;
        } else w === "String" && (O = false);
      }
      else y = $(_) && _.name === "Boolean";
      g[0] = y, g[1] = O, (y || ie(g, "default")) && l.push(a);
    }
  }
  const f = [o, l];
  return ne(e) && s.set(e, f), f;
}
function Qr(e) {
  return e[0] !== "$" && !dn(e);
}
const Cr = (e) => e === "_" || e === "_ctx" || e === "$stable", Ar = (e) => K(e) ? e.map(ke) : [ke(e)], cu = (e, t, n) => {
  if (t._n) return t;
  const s = Sc((...r) => Ar(t(...r)), n);
  return s._c = false, s;
}, $o = (e, t, n) => {
  const s = e._ctx;
  for (const r in e) {
    if (Cr(r)) continue;
    const i = e[r];
    if ($(i)) t[r] = cu(r, i, s);
    else if (i != null) {
      const o = Ar(i);
      t[r] = () => o;
    }
  }
}, qo = (e, t) => {
  const n = Ar(t);
  e.slots.default = () => n;
}, Jo = (e, t, n) => {
  for (const s in t) (n || !Cr(s)) && (e[s] = t[s]);
}, uu = (e, t, n) => {
  const s = e.slots = Uo();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (Jo(s, t, n), n && ki(s, "_", r, true)) : $o(t, s);
  } else t && qo(e, t);
}, fu = (e, t, n) => {
  const { vnode: s, slots: r } = e;
  let i = true, o = oe;
  if (s.shapeFlag & 32) {
    const l = t._;
    l ? n && l === 1 ? i = false : Jo(r, t, n) : (i = !t.$stable, $o(t, r)), o = t;
  } else t && (qo(e, t), o = { default: 1 });
  if (i) for (const l in r) !Cr(l) && o[l] == null && delete r[l];
}, Ae = bu;
function au(e) {
  return hu(e);
}
function hu(e, t) {
  const n = rs();
  n.__VUE__ = true;
  const { insert: s, remove: r, patchProp: i, createElement: o, createText: l, createComment: c, setText: f, setElementText: u, parentNode: a, nextSibling: p, setScopeId: g = Ve, insertStaticContent: _ } = e, y = (h, d, m, v = null, C = null, b = null, D = void 0, N = null, P = !!d.dynamicChildren) => {
    if (h === d) return;
    h && !tt(h, d) && (v = E(h), Oe(h, C, b, true), h = null), d.patchFlag === -2 && (P = false, d.dynamicChildren = null);
    const { type: R, ref: W, shapeFlag: H } = d;
    switch (R) {
      case ps:
        O(h, d, m, v);
        break;
      case ve:
        I(h, d, m, v);
        break;
      case _n:
        h == null && S(d, m, v, D);
        break;
      case Te:
        T(h, d, m, v, C, b, D, N, P);
        break;
      default:
        H & 1 ? x(h, d, m, v, C, b, D, N, P) : H & 6 ? Q(h, d, m, v, C, b, D, N, P) : (H & 64 || H & 128) && R.process(h, d, m, v, C, b, D, N, P, U);
    }
    W != null && C ? mn(W, h && h.ref, b, d || h, !d) : W == null && h && h.ref != null && mn(h.ref, null, b, h, true);
  }, O = (h, d, m, v) => {
    if (h == null) s(d.el = l(d.children), m, v);
    else {
      const C = d.el = h.el;
      d.children !== h.children && f(C, d.children);
    }
  }, I = (h, d, m, v) => {
    h == null ? s(d.el = c(d.children || ""), m, v) : d.el = h.el;
  }, S = (h, d, m, v) => {
    [h.el, h.anchor] = _(h.children, d, m, v, h.el, h.anchor);
  }, w = ({ el: h, anchor: d }, m, v) => {
    let C;
    for (; h && h !== d; ) C = p(h), s(h, m, v), h = C;
    s(d, m, v);
  }, M = ({ el: h, anchor: d }) => {
    let m;
    for (; h && h !== d; ) m = p(h), r(h), h = m;
    r(d);
  }, x = (h, d, m, v, C, b, D, N, P) => {
    if (d.type === "svg" ? D = "svg" : d.type === "math" && (D = "mathml"), h == null) j(d, m, v, C, b, D, N, P);
    else {
      const R = h.el && h.el._isVueCE ? h.el : null;
      try {
        R && R._beginPatch(), A(h, d, C, b, D, N, P);
      } finally {
        R && R._endPatch();
      }
    }
  }, j = (h, d, m, v, C, b, D, N) => {
    let P, R;
    const { props: W, shapeFlag: H, transition: G, dirs: Y } = h;
    if (P = h.el = o(h.type, b, W && W.is, W), H & 8 ? u(P, h.children) : H & 16 && B(h.children, P, null, v, C, ws(h, b), D, N), Y && Rt(h, null, v, "created"), L(P, h, h.scopeId, D, v), W) {
      for (const le in W) le !== "value" && !dn(le) && i(P, le, null, W[le], b, v);
      "value" in W && i(P, "value", null, W.value, b), (R = W.onVnodeBeforeMount) && Ye(R, v, h);
    }
    Y && Rt(h, null, v, "beforeMount");
    const te = du(C, G);
    te && G.beforeEnter(P), s(P, d, m), ((R = W && W.onVnodeMounted) || te || Y) && Ae(() => {
      try {
        R && Ye(R, v, h), te && G.enter(P), Y && Rt(h, null, v, "mounted");
      } finally {
      }
    }, C);
  }, L = (h, d, m, v, C) => {
    if (m && g(h, m), v) for (let b = 0; b < v.length; b++) g(h, v[b]);
    if (C) {
      let b = C.subTree;
      if (d === b || zo(b.type) && (b.ssContent === d || b.ssFallback === d)) {
        const D = C.vnode;
        L(h, D, D.scopeId, D.slotScopeIds, C.parent);
      }
    }
  }, B = (h, d, m, v, C, b, D, N, P = 0) => {
    for (let R = P; R < h.length; R++) {
      const W = h[R] = N ? ot(h[R]) : ke(h[R]);
      y(null, W, d, m, v, C, b, D, N);
    }
  }, A = (h, d, m, v, C, b, D) => {
    const N = d.el = h.el;
    let { patchFlag: P, dynamicChildren: R, dirs: W } = d;
    P |= h.patchFlag & 16;
    const H = h.props || oe, G = d.props || oe;
    let Y;
    if (m && xt(m, false), (Y = G.onVnodeBeforeUpdate) && Ye(Y, m, d, h), W && Rt(d, h, m, "beforeUpdate"), m && xt(m, true), (H.innerHTML && G.innerHTML == null || H.textContent && G.textContent == null) && u(N, ""), R ? V(h.dynamicChildren, R, N, m, v, ws(d, C), b) : D || ee(h, d, N, null, m, v, ws(d, C), b, false), P > 0) {
      if (P & 16) J(N, H, G, m, C);
      else if (P & 2 && H.class !== G.class && i(N, "class", null, G.class, C), P & 4 && i(N, "style", H.style, G.style, C), P & 8) {
        const te = d.dynamicProps;
        for (let le = 0; le < te.length; le++) {
          const ce = te[le], de = H[ce], be = G[ce];
          (be !== de || ce === "value") && i(N, ce, de, be, C, m);
        }
      }
      P & 1 && h.children !== d.children && u(N, d.children);
    } else !D && R == null && J(N, H, G, m, C);
    ((Y = G.onVnodeUpdated) || W) && Ae(() => {
      Y && Ye(Y, m, d, h), W && Rt(d, h, m, "updated");
    }, v);
  }, V = (h, d, m, v, C, b, D) => {
    for (let N = 0; N < d.length; N++) {
      const P = h[N], R = d[N], W = P.el && (P.type === Te || !tt(P, R) || P.shapeFlag & 198) ? a(P.el) : m;
      y(P, R, W, null, v, C, b, D, true);
    }
  }, J = (h, d, m, v, C) => {
    if (d !== m) {
      if (d !== oe) for (const b in d) !dn(b) && !(b in m) && i(h, b, d[b], null, C, v);
      for (const b in m) {
        if (dn(b)) continue;
        const D = m[b], N = d[b];
        D !== N && b !== "value" && i(h, b, N, D, C, v);
      }
      "value" in m && i(h, "value", d.value, m.value, C);
    }
  }, T = (h, d, m, v, C, b, D, N, P) => {
    const R = d.el = h ? h.el : l(""), W = d.anchor = h ? h.anchor : l("");
    let { patchFlag: H, dynamicChildren: G, slotScopeIds: Y } = d;
    Y && (N = N ? N.concat(Y) : Y), h == null ? (s(R, m, v), s(W, m, v), B(d.children || [], m, W, C, b, D, N, P)) : H > 0 && H & 64 && G && h.dynamicChildren && h.dynamicChildren.length === G.length ? (V(h.dynamicChildren, G, m, C, b, D, N), (d.key != null || C && d === C.subTree) && Sr(h, d, true)) : ee(h, d, m, W, C, b, D, N, P);
  }, Q = (h, d, m, v, C, b, D, N, P) => {
    d.slotScopeIds = N, h == null ? d.shapeFlag & 512 ? C.ctx.activate(d, m, v, D, P) : se(d, m, v, C, b, D, P) : ye(h, d, P);
  }, se = (h, d, m, v, C, b, D) => {
    const N = h.component = Pu(h, v, C);
    if (In(h) && (N.ctx.renderer = U), Ou(N, false, D), N.asyncDep) {
      if (C && C.registerDep(N, Z, D), !h.el) {
        const P = N.subTree = pe(ve);
        I(null, P, d, m), h.placeholder = P.el;
      }
    } else Z(N, h, d, m, C, b, D);
  }, ye = (h, d, m) => {
    const v = d.component = h.component;
    if (ru(h, d, m)) if (v.asyncDep && !v.asyncResolved) {
      q(v, d, m);
      return;
    } else v.next = d, v.update();
    else d.el = h.el, v.vnode = d;
  }, Z = (h, d, m, v, C, b, D) => {
    const N = () => {
      if (h.isMounted) {
        let { next: H, bu: G, u: Y, parent: te, vnode: le } = h;
        {
          const qe = Yo(h);
          if (qe) {
            H && (H.el = le.el, q(h, H, D)), qe.asyncDep.then(() => {
              Ae(() => {
                h.isUnmounted || R();
              }, C);
            });
            return;
          }
        }
        let ce = H, de;
        xt(h, false), H ? (H.el = le.el, q(h, H, D)) : H = le, G && bs(G), (de = H.props && H.props.onVnodeBeforeUpdate) && Ye(de, te, H, le), xt(h, true);
        const be = Jr(h), $e = h.subTree;
        h.subTree = be, y($e, be, a($e.el), E($e), h, C, b), H.el = be.el, ce === null && Er(h, be.el), Y && Ae(Y, C), (de = H.props && H.props.onVnodeUpdated) && Ae(() => Ye(de, te, H, le), C);
      } else {
        let H;
        const { el: G, props: Y } = d, { bm: te, m: le, parent: ce, root: de, type: be } = h, $e = qt(d);
        xt(h, false), te && bs(te), !$e && (H = Y && Y.onVnodeBeforeMount) && Ye(H, ce, d), xt(h, true);
        {
          de.ce && de.ce._hasShadowRoot() && de.ce._injectChildStyle(be, h.parent ? h.parent.type : void 0);
          const qe = h.subTree = Jr(h);
          y(null, qe, m, v, h, C, b), d.el = qe.el;
        }
        if (le && Ae(le, C), !$e && (H = Y && Y.onVnodeMounted)) {
          const qe = d;
          Ae(() => Ye(H, ce, qe), C);
        }
        (d.shapeFlag & 256 || ce && qt(ce.vnode) && ce.vnode.shapeFlag & 256) && h.a && Ae(h.a, C), h.isMounted = true, d = m = v = null;
      }
    };
    h.scope.on();
    const P = h.effect = new qi(N);
    h.scope.off();
    const R = h.update = P.run.bind(P), W = h.job = P.runIfDirty.bind(P);
    W.i = h, W.id = h.uid, P.scheduler = () => pr(W), xt(h, true), R();
  }, q = (h, d, m) => {
    d.component = h;
    const v = h.vnode.props;
    h.vnode = d, h.next = null, ou(h, d.props, v, m), fu(h, d.children, m), ft(), Lr(h), at();
  }, ee = (h, d, m, v, C, b, D, N, P = false) => {
    const R = h && h.children, W = h ? h.shapeFlag : 0, H = d.children, { patchFlag: G, shapeFlag: Y } = d;
    if (G > 0) {
      if (G & 128) {
        pt(R, H, m, v, C, b, D, N, P);
        return;
      } else if (G & 256) {
        nt(R, H, m, v, C, b, D, N, P);
        return;
      }
    }
    Y & 8 ? (W & 16 && Fe(R, C, b), H !== R && u(m, H)) : W & 16 ? Y & 16 ? pt(R, H, m, v, C, b, D, N, P) : Fe(R, C, b, true) : (W & 8 && u(m, ""), Y & 16 && B(H, m, v, C, b, D, N, P));
  }, nt = (h, d, m, v, C, b, D, N, P) => {
    h = h || Ut, d = d || Ut;
    const R = h.length, W = d.length, H = Math.min(R, W);
    let G;
    for (G = 0; G < H; G++) {
      const Y = d[G] = P ? ot(d[G]) : ke(d[G]);
      y(h[G], Y, m, null, C, b, D, N, P);
    }
    R > W ? Fe(h, C, b, true, false, H) : B(d, m, v, C, b, D, N, P, H);
  }, pt = (h, d, m, v, C, b, D, N, P) => {
    let R = 0;
    const W = d.length;
    let H = h.length - 1, G = W - 1;
    for (; R <= H && R <= G; ) {
      const Y = h[R], te = d[R] = P ? ot(d[R]) : ke(d[R]);
      if (tt(Y, te)) y(Y, te, m, null, C, b, D, N, P);
      else break;
      R++;
    }
    for (; R <= H && R <= G; ) {
      const Y = h[H], te = d[G] = P ? ot(d[G]) : ke(d[G]);
      if (tt(Y, te)) y(Y, te, m, null, C, b, D, N, P);
      else break;
      H--, G--;
    }
    if (R > H) {
      if (R <= G) {
        const Y = G + 1, te = Y < W ? d[Y].el : v;
        for (; R <= G; ) y(null, d[R] = P ? ot(d[R]) : ke(d[R]), m, te, C, b, D, N, P), R++;
      }
    } else if (R > G) for (; R <= H; ) Oe(h[R], C, b, true), R++;
    else {
      const Y = R, te = R, le = /* @__PURE__ */ new Map();
      for (R = te; R <= G; R++) {
        const Ne = d[R] = P ? ot(d[R]) : ke(d[R]);
        Ne.key != null && le.set(Ne.key, R);
      }
      let ce, de = 0;
      const be = G - te + 1;
      let $e = false, qe = 0;
      const sn = new Array(be);
      for (R = 0; R < be; R++) sn[R] = 0;
      for (R = Y; R <= H; R++) {
        const Ne = h[R];
        if (de >= be) {
          Oe(Ne, C, b, true);
          continue;
        }
        let Je;
        if (Ne.key != null) Je = le.get(Ne.key);
        else for (ce = te; ce <= G; ce++) if (sn[ce - te] === 0 && tt(Ne, d[ce])) {
          Je = ce;
          break;
        }
        Je === void 0 ? Oe(Ne, C, b, true) : (sn[Je - te] = R + 1, Je >= qe ? qe = Je : $e = true, y(Ne, d[Je], m, null, C, b, D, N, P), de++);
      }
      const Pr = $e ? pu(sn) : Ut;
      for (ce = Pr.length - 1, R = be - 1; R >= 0; R--) {
        const Ne = te + R, Je = d[Ne], Or = d[Ne + 1], Ir = Ne + 1 < W ? Or.el || Qo(Or) : v;
        sn[R] === 0 ? y(null, Je, m, Ir, C, b, D, N, P) : $e && (ce < 0 || R !== Pr[ce] ? We(Je, m, Ir, 2) : ce--);
      }
    }
  }, We = (h, d, m, v, C = null) => {
    const { el: b, type: D, transition: N, children: P, shapeFlag: R } = h;
    if (R & 6) {
      We(h.component.subTree, d, m, v);
      return;
    }
    if (R & 128) {
      h.suspense.move(d, m, v);
      return;
    }
    if (R & 64) {
      D.move(h, d, m, U);
      return;
    }
    if (D === Te) {
      s(b, d, m);
      for (let H = 0; H < P.length; H++) We(P[H], d, m, v);
      s(h.anchor, d, m);
      return;
    }
    if (D === _n) {
      w(h, d, m);
      return;
    }
    if (v !== 2 && R & 1 && N) if (v === 0) N.beforeEnter(b), s(b, d, m), Ae(() => N.enter(b), C);
    else {
      const { leave: H, delayLeave: G, afterLeave: Y } = N, te = () => {
        h.ctx.isUnmounted ? r(b) : s(b, d, m);
      }, le = () => {
        b._isLeaving && b[Xe](true), H(b, () => {
          te(), Y && Y();
        });
      };
      G ? G(b, te, le) : le();
    }
    else s(b, d, m);
  }, Oe = (h, d, m, v = false, C = false) => {
    const { type: b, props: D, ref: N, children: P, dynamicChildren: R, shapeFlag: W, patchFlag: H, dirs: G, cacheIndex: Y, memo: te } = h;
    if (H === -2 && (C = false), N != null && (ft(), mn(N, null, m, h, true), at()), Y != null && (d.renderCache[Y] = void 0), W & 256) {
      d.ctx.deactivate(h);
      return;
    }
    const le = W & 1 && G, ce = !qt(h);
    let de;
    if (ce && (de = D && D.onVnodeBeforeUnmount) && Ye(de, d, h), W & 6) St(h.component, m, v);
    else {
      if (W & 128) {
        h.suspense.unmount(m, v);
        return;
      }
      le && Rt(h, null, d, "beforeUnmount"), W & 64 ? h.type.remove(h, d, m, U, v) : R && !R.hasOnce && (b !== Te || H > 0 && H & 64) ? Fe(R, d, m, false, true) : (b === Te && H & 384 || !C && W & 16) && Fe(P, d, m), v && Lt(h);
    }
    const be = te != null && Y == null;
    (ce && (de = D && D.onVnodeUnmounted) || le || be) && Ae(() => {
      de && Ye(de, d, h), le && Rt(h, null, d, "unmounted"), be && (h.el = null);
    }, m);
  }, Lt = (h) => {
    const { type: d, el: m, anchor: v, transition: C } = h;
    if (d === Te) {
      Bt(m, v);
      return;
    }
    if (d === _n) {
      M(h);
      return;
    }
    const b = () => {
      r(m), C && !C.persisted && C.afterLeave && C.afterLeave();
    };
    if (h.shapeFlag & 1 && C && !C.persisted) {
      const { leave: D, delayLeave: N } = C, P = () => D(m, b);
      N ? N(h.el, b, P) : P();
    } else b();
  }, Bt = (h, d) => {
    let m;
    for (; h !== d; ) m = p(h), r(h), h = m;
    r(d);
  }, St = (h, d, m) => {
    const { bum: v, scope: C, job: b, subTree: D, um: N, m: P, a: R } = h;
    zr(P), zr(R), v && bs(v), C.stop(), b && (b.flags |= 8, Oe(D, h, d, m)), N && Ae(N, d), Ae(() => {
      h.isUnmounted = true;
    }, d);
  }, Fe = (h, d, m, v = false, C = false, b = 0) => {
    for (let D = b; D < h.length; D++) Oe(h[D], d, m, v, C);
  }, E = (h) => {
    if (h.shapeFlag & 6) return E(h.component.subTree);
    if (h.shapeFlag & 128) return h.suspense.next();
    const d = p(h.anchor || h.el), m = d && d[Eo];
    return m ? p(m) : d;
  };
  let k = false;
  const F = (h, d, m) => {
    let v;
    h == null ? d._vnode && (Oe(d._vnode, null, null, true), v = d._vnode.component) : y(d._vnode || null, h, d, null, null, null, m), d._vnode = h, k || (k = true, Lr(v), yo(), k = false);
  }, U = { p: y, um: Oe, m: We, r: Lt, mt: se, mc: B, pc: ee, pbc: V, n: E, o: e };
  return { render: F, hydrate: void 0, createApp: zc(F) };
}
function ws({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function xt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function du(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Sr(e, t, n = false) {
  const s = e.children, r = t.children;
  if (K(s) && K(r)) for (let i = 0; i < s.length; i++) {
    const o = s[i];
    let l = r[i];
    l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = r[i] = ot(r[i]), l.el = o.el), !n && l.patchFlag !== -2 && Sr(o, l)), l.type === ps && (l.patchFlag === -1 && (l = r[i] = ot(l)), l.el = o.el), l.type === ve && !l.el && (l.el = o.el);
  }
}
function pu(e) {
  const t = e.slice(), n = [0];
  let s, r, i, o, l;
  const c = e.length;
  for (s = 0; s < c; s++) {
    const f = e[s];
    if (f !== 0) {
      if (r = n[n.length - 1], e[r] < f) {
        t[s] = r, n.push(s);
        continue;
      }
      for (i = 0, o = n.length - 1; i < o; ) l = i + o >> 1, e[n[l]] < f ? i = l + 1 : o = l;
      f < e[n[i]] && (i > 0 && (t[s] = n[i - 1]), n[i] = s);
    }
  }
  for (i = n.length, o = n[i - 1]; i-- > 0; ) n[i] = o, o = t[o];
  return n;
}
function Yo(e) {
  const t = e.subTree.component;
  if (t) return t.asyncDep && !t.asyncResolved ? t : Yo(t);
}
function zr(e) {
  if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Qo(e) {
  if (e.placeholder) return e.placeholder;
  const t = e.component;
  return t ? Qo(t.subTree) : null;
}
const zo = (e) => e.__isSuspense;
let $s = 0;
const gu = { name: "Suspense", __isSuspense: true, process(e, t, n, s, r, i, o, l, c, f) {
  if (e == null) mu(t, n, s, r, i, o, l, c, f);
  else {
    if (i && i.deps > 0 && !e.suspense.isInFallback) {
      t.suspense = e.suspense, t.suspense.vnode = t, t.el = e.el;
      return;
    }
    yu(e, t, n, s, r, o, l, c, f);
  }
}, hydrate: _u, normalize: vu }, Ga = gu;
function xn(e, t) {
  const n = e.props && e.props[t];
  $(n) && n();
}
function mu(e, t, n, s, r, i, o, l, c) {
  const { p: f, o: { createElement: u } } = c, a = u("div"), p = e.suspense = Xo(e, r, s, t, a, n, i, o, l, c);
  f(null, p.pendingBranch = e.ssContent, a, null, s, p, i, o), p.deps > 0 ? (xn(e, "onPending"), xn(e, "onFallback"), f(null, e.ssFallback, t, n, s, null, i, o), Jt(p, e.ssFallback)) : p.resolve(false, true);
}
function yu(e, t, n, s, r, i, o, l, { p: c, um: f, o: { createElement: u } }) {
  const a = t.suspense = e.suspense;
  a.vnode = t, t.el = e.el;
  const p = t.ssContent, g = t.ssFallback, { activeBranch: _, pendingBranch: y, isInFallback: O, isHydrating: I } = a;
  if (y) a.pendingBranch = p, tt(y, p) ? (c(y, p, a.hiddenContainer, null, r, a, i, o, l), a.deps <= 0 ? a.resolve() : O && (I || (c(_, g, n, s, r, null, i, o, l), Jt(a, g)))) : (a.pendingId = $s++, I ? (a.isHydrating = false, a.activeBranch = y) : f(y, r, a), a.deps = 0, a.effects.length = 0, a.hiddenContainer = u("div"), O ? (c(null, p, a.hiddenContainer, null, r, a, i, o, l), a.deps <= 0 ? a.resolve() : (c(_, g, n, s, r, null, i, o, l), Jt(a, g))) : _ && tt(_, p) ? (c(_, p, n, s, r, a, i, o, l), a.resolve(true)) : (c(null, p, a.hiddenContainer, null, r, a, i, o, l), a.deps <= 0 && a.resolve()));
  else if (_ && tt(_, p)) c(_, p, n, s, r, a, i, o, l), Jt(a, p);
  else if (xn(t, "onPending"), a.pendingBranch = p, p.shapeFlag & 512 ? a.pendingId = p.component.suspenseId : a.pendingId = $s++, c(null, p, a.hiddenContainer, null, r, a, i, o, l), a.deps <= 0) a.resolve();
  else {
    const { timeout: S, pendingId: w } = a;
    S > 0 ? setTimeout(() => {
      a.pendingId === w && a.fallback(g);
    }, S) : S === 0 && a.fallback(g);
  }
}
function Xo(e, t, n, s, r, i, o, l, c, f, u = false) {
  const { p: a, m: p, um: g, n: _, o: { parentNode: y, remove: O } } = f;
  let I;
  const S = Eu(e);
  S && t && t.pendingBranch && (I = t.pendingId, t.deps++);
  const w = e.props ? Vi(e.props.timeout) : void 0, M = i, x = { vnode: e, parent: t, parentComponent: n, namespace: o, container: s, hiddenContainer: r, deps: 0, pendingId: $s++, timeout: typeof w == "number" ? w : -1, activeBranch: null, isFallbackMountPending: false, pendingBranch: null, isInFallback: !u, isHydrating: u, isUnmounted: false, effects: [], resolve(j = false, L = false) {
    const { vnode: B, activeBranch: A, pendingBranch: V, pendingId: J, effects: T, parentComponent: Q, container: se, isInFallback: ye } = x;
    let Z = false;
    x.isHydrating ? x.isHydrating = false : j || (Z = A && V.transition && V.transition.mode === "out-in", Z && (A.transition.afterLeave = () => {
      J === x.pendingId && (p(V, se, i === M ? _(A) : i, 0), Gn(T), ye && B.ssFallback && (B.ssFallback.el = null));
    }), A && !x.isFallbackMountPending && (y(A.el) === se && (i = _(A)), g(A, Q, x, true), !Z && ye && B.ssFallback && Ae(() => B.ssFallback.el = null, x)), Z || p(V, se, i, 0)), x.isFallbackMountPending = false, Jt(x, V), x.pendingBranch = null, x.isInFallback = false;
    let q = x.parent, ee = false;
    for (; q; ) {
      if (q.pendingBranch) {
        q.effects.push(...T), ee = true;
        break;
      }
      q = q.parent;
    }
    !ee && !Z && Gn(T), x.effects = [], S && t && t.pendingBranch && I === t.pendingId && (t.deps--, t.deps === 0 && !L && t.resolve()), xn(B, "onResolve");
  }, fallback(j) {
    if (!x.pendingBranch) return;
    const { vnode: L, activeBranch: B, parentComponent: A, container: V, namespace: J } = x;
    xn(L, "onFallback");
    const T = _(B), Q = () => {
      x.isFallbackMountPending = false, x.isInFallback && (a(null, j, V, T, A, null, J, l, c), Jt(x, j));
    }, se = j.transition && j.transition.mode === "out-in";
    se && (x.isFallbackMountPending = true, B.transition.afterLeave = Q), x.isInFallback = true, g(B, A, null, true), se || Q();
  }, move(j, L, B) {
    x.activeBranch && p(x.activeBranch, j, L, B), x.container = j;
  }, next() {
    return x.activeBranch && _(x.activeBranch);
  }, registerDep(j, L, B) {
    const A = !!x.pendingBranch;
    A && x.deps++;
    const V = j.vnode.el;
    j.asyncDep.catch((J) => {
      nn(J, j, 0);
    }).then((J) => {
      if (j.isUnmounted || x.isUnmounted || x.pendingId !== j.suspenseId) return;
      Ys(), j.asyncResolved = true;
      const { vnode: T } = j;
      Qs(j, J), V && (T.el = V);
      const Q = !V && j.subTree.el;
      L(j, T, y(V || j.subTree.el), V ? null : _(j.subTree), x, o, B), Q && (T.placeholder = null, O(Q)), Er(j, T.el), A && --x.deps === 0 && x.resolve();
    });
  }, unmount(j, L) {
    x.isUnmounted = true, x.activeBranch && g(x.activeBranch, n, j, L), x.pendingBranch && g(x.pendingBranch, n, j, L);
  } };
  return x;
}
function _u(e, t, n, s, r, i, o, l, c) {
  const f = t.suspense = Xo(t, s, n, e.parentNode, document.createElement("div"), null, r, i, o, l, true), u = c(e, f.pendingBranch = t.ssContent, n, f, i, o);
  return f.deps === 0 && f.resolve(false, true), u;
}
function vu(e) {
  const { shapeFlag: t, children: n } = e, s = t & 32;
  e.ssContent = Xr(s ? n.default : n), e.ssFallback = s ? Xr(n.fallback) : pe(ve);
}
function Xr(e) {
  let t;
  if ($(e)) {
    const n = Qt && e._c;
    n && (e._d = false, qn()), e = e(), n && (e._d = true, t = Ie, Zo());
  }
  return K(e) && (e = tu(e)), e = ke(e), t && !e.dynamicChildren && (e.dynamicChildren = t.filter((n) => n !== e)), e;
}
function bu(e, t) {
  t && t.pendingBranch ? K(e) ? t.effects.push(...e) : t.effects.push(e) : Gn(e);
}
function Jt(e, t) {
  e.activeBranch = t;
  const { vnode: n, parentComponent: s } = e;
  let r = t.el;
  for (; !r && t.component; ) t = t.component.subTree, r = t.el;
  n.el = r, s && s.subTree === n && (s.vnode.el = r, Er(s, r));
}
function Eu(e) {
  const t = e.props && e.props.suspensible;
  return t != null && t !== false;
}
const Te = Symbol.for("v-fgt"), ps = Symbol.for("v-txt"), ve = Symbol.for("v-cmt"), _n = Symbol.for("v-stc"), vn = [];
let Ie = null;
function qn(e = false) {
  vn.push(Ie = e ? null : []);
}
function Zo() {
  vn.pop(), Ie = vn[vn.length - 1] || null;
}
let Qt = 1;
function Jn(e, t = false) {
  Qt += e, e < 0 && Ie && t && (Ie.hasOnce = true);
}
function el(e) {
  return e.dynamicChildren = Qt > 0 ? Ie || Ut : null, Zo(), Qt > 0 && Ie && Ie.push(e), e;
}
function Ka(e, t, n, s, r, i) {
  return el(nl(e, t, n, s, r, i, true));
}
function qs(e, t, n, s, r) {
  return el(pe(e, t, n, s, r, true));
}
function zt(e) {
  return e ? e.__v_isVNode === true : false;
}
function tt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const tl = ({ key: e }) => e ?? null, kn = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e != null ? fe(e) || ae(e) || $(e) ? { i: Ce, r: e, k: t, f: !!n } : e : null);
function nl(e, t = null, n = null, s = 0, r = null, i = e === Te ? 0 : 1, o = false, l = false) {
  const c = { __v_isVNode: true, __v_skip: true, type: e, props: t, key: t && tl(t), ref: t && kn(t), scopeId: vo, slotScopeIds: null, children: n, component: null, suspense: null, ssContent: null, ssFallback: null, dirs: null, transition: null, el: null, anchor: null, target: null, targetStart: null, targetAnchor: null, staticCount: 0, shapeFlag: i, patchFlag: s, dynamicProps: r, dynamicChildren: null, appContext: null, ctx: Ce };
  return l ? (Rr(c, n), i & 128 && e.normalize(c)) : n && (c.shapeFlag |= fe(n) ? 8 : 16), Qt > 0 && !o && Ie && (c.patchFlag > 0 || i & 6) && c.patchFlag !== 32 && Ie.push(c), c;
}
const pe = Cu;
function Cu(e, t = null, n = null, s = 0, r = null, i = false) {
  if ((!e || e === Mo) && (e = ve), zt(e)) {
    const l = At(e, t, true);
    return n && Rr(l, n), Qt > 0 && !i && Ie && (l.shapeFlag & 6 ? Ie[Ie.indexOf(e)] = l : Ie.push(l)), l.patchFlag = -2, l;
  }
  if (Du(e) && (e = e.__vccOpts), t) {
    t = Au(t);
    let { class: l, style: c } = t;
    l && !fe(l) && (t.class = os(l)), ne(c) && (as(c) && !K(c) && (c = ge({}, c)), t.style = is(c));
  }
  const o = fe(e) ? 1 : zo(e) ? 128 : Co(e) ? 64 : ne(e) ? 4 : $(e) ? 2 : 0;
  return nl(e, t, n, s, r, o, i, true);
}
function Au(e) {
  return e ? as(e) || Go(e) ? ge({}, e) : e : null;
}
function At(e, t, n = false, s = false) {
  const { props: r, ref: i, patchFlag: o, children: l, transition: c } = e, f = t ? xu(r || {}, t) : r, u = { __v_isVNode: true, __v_skip: true, type: e.type, props: f, key: f && tl(f), ref: t && t.ref ? n && i ? K(i) ? i.concat(kn(t)) : [i, kn(t)] : kn(t) : i, scopeId: e.scopeId, slotScopeIds: e.slotScopeIds, children: l, target: e.target, targetStart: e.targetStart, targetAnchor: e.targetAnchor, staticCount: e.staticCount, shapeFlag: e.shapeFlag, patchFlag: t && e.type !== Te ? o === -1 ? 16 : o | 16 : o, dynamicProps: e.dynamicProps, dynamicChildren: e.dynamicChildren, appContext: e.appContext, dirs: e.dirs, transition: c, component: e.component, suspense: e.suspense, ssContent: e.ssContent && At(e.ssContent), ssFallback: e.ssFallback && At(e.ssFallback), placeholder: e.placeholder, el: e.el, anchor: e.anchor, ctx: e.ctx, ce: e.ce };
  return c && s && Mt(u, c.clone(u)), u;
}
function Su(e = " ", t = 0) {
  return pe(ps, null, e, t);
}
function Wa(e, t) {
  const n = pe(_n, null, e);
  return n.staticCount = t, n;
}
function Ru(e = "", t = false) {
  return t ? (qn(), qs(ve, null, e)) : pe(ve, null, e);
}
function ke(e) {
  return e == null || typeof e == "boolean" ? pe(ve) : K(e) ? pe(Te, null, e.slice()) : zt(e) ? ot(e) : pe(ps, null, String(e));
}
function ot(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : At(e);
}
function Rr(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null) t = null;
  else if (K(t)) n = 16;
  else if (typeof t == "object") if (s & 65) {
    const r = t.default;
    r && (r._c && (r._d = false), Rr(e, r()), r._c && (r._d = true));
    return;
  } else {
    n = 32;
    const r = t._;
    !r && !Go(t) ? t._ctx = Ce : r === 3 && Ce && (Ce.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
  }
  else $(t) ? (t = { default: t, _ctx: Ce }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [Su(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function xu(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const r in s) if (r === "class") t.class !== s.class && (t.class = os([t.class, s.class]));
    else if (r === "style") t.style = is([t.style, s.style]);
    else if (Zn(r)) {
      const i = t[r], o = s[r];
      o && i !== o && !(K(i) && i.includes(o)) ? t[r] = i ? [].concat(i, o) : o : o == null && i == null && !es(r) && (t[r] = o);
    } else r !== "" && (t[r] = s[r]);
  }
  return t;
}
function Ye(e, t, n, s = null) {
  Ge(e, t, 7, [n, s]);
}
const wu = Ho();
let Tu = 0;
function Pu(e, t, n) {
  const s = e.type, r = (t ? t.appContext : e.appContext) || wu, i = { uid: Tu++, vnode: e, type: s, parent: t, appContext: r, root: null, next: null, subTree: null, effect: null, update: null, job: null, scope: new Ki(true), render: null, proxy: null, exposed: null, exposeProxy: null, withProxy: null, provides: t ? t.provides : Object.create(r.provides), ids: t ? t.ids : ["", 0, 0], accessCache: null, renderCache: [], components: null, directives: null, propsOptions: Wo(s, r), emitsOptions: ko(s, r), emit: null, emitted: null, propsDefaults: oe, inheritAttrs: s.inheritAttrs, ctx: oe, data: oe, props: oe, attrs: oe, slots: oe, refs: oe, setupState: oe, setupContext: null, suspense: n, suspenseId: n ? n.pendingId : 0, asyncDep: null, asyncResolved: false, isMounted: false, isUnmounted: false, isDeactivated: false, bc: null, c: null, bm: null, m: null, bu: null, u: null, um: null, bum: null, da: null, a: null, rtg: null, rtc: null, ec: null, sp: null };
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Zc.bind(null, i), e.ce && e.ce(i), i;
}
let Ee = null;
const Ft = () => Ee || Ce;
let Yn, Js;
{
  const e = rs(), t = (n, s) => {
    let r;
    return (r = e[n]) || (r = e[n] = []), r.push(s), (i) => {
      r.length > 1 ? r.forEach((o) => o(i)) : r[0](i);
    };
  };
  Yn = t("__VUE_INSTANCE_SETTERS__", (n) => Ee = n), Js = t("__VUE_SSR_SETTERS__", (n) => Xt = n);
}
const Nn = (e) => {
  const t = Ee;
  return Yn(e), e.scope.on(), () => {
    e.scope.off(), Yn(t);
  };
}, Ys = () => {
  Ee && Ee.scope.off(), Yn(null);
};
function sl(e) {
  return e.vnode.shapeFlag & 4;
}
let Xt = false;
function Ou(e, t = false, n = false) {
  t && Js(t);
  const { props: s, children: r } = e.vnode, i = sl(e);
  iu(e, s, i, t), uu(e, r, n || t);
  const o = i ? Iu(e, t) : void 0;
  return t && Js(false), o;
}
function Iu(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Gc);
  const { setup: s } = n;
  if (s) {
    ft();
    const r = e.setupContext = s.length > 1 ? il(e) : null, i = Nn(e), o = On(s, e, 0, [e.props, r]), l = Li(o);
    if (at(), i(), (l || e.sp) && !qt(e) && _r(e), l) {
      if (o.then(Ys, Ys), t) return o.then((c) => {
        Qs(e, c);
      }).catch((c) => {
        nn(c, e, 0);
      });
      e.asyncDep = o;
    } else Qs(e, o);
  } else rl(e);
}
function Qs(e, t, n) {
  $(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ne(t) && (e.setupState = ho(t)), rl(e);
}
function rl(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Ve);
  {
    const r = Nn(e);
    ft();
    try {
      Wc(e);
    } finally {
      at(), r();
    }
  }
}
const Nu = { get(e, t) {
  return Se(e, "get", ""), e[t];
} };
function il(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return { attrs: new Proxy(e.attrs, Nu), slots: e.slots, emit: e.emit, expose: t };
}
function gs(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(ho(hr(e.exposed)), { get(t, n) {
    if (n in t) return t[n];
    if (n in yn) return yn[n](e);
  }, has(t, n) {
    return n in t || n in yn;
  } })) : e.proxy;
}
function Mu(e, t = true) {
  return $(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Du(e) {
  return $(e) && "__vccOpts" in e;
}
const Be = (e, t) => vc(e, t, Xt);
function xr(e, t, n) {
  try {
    Jn(-1);
    const s = arguments.length;
    return s === 2 ? ne(t) && !K(t) ? zt(t) ? pe(e, null, [t]) : pe(e, t) : pe(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && zt(n) && (n = [n]), pe(e, t, n));
  } finally {
    Jn(1);
  }
}
const Fu = "3.5.33";
/**
* @vue/runtime-dom v3.5.33
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let zs;
const Zr = typeof window < "u" && window.trustedTypes;
if (Zr) try {
  zs = Zr.createPolicy("vue", { createHTML: (e) => e });
} catch {
}
const ol = zs ? (e) => zs.createHTML(e) : (e) => e, Lu = "http://www.w3.org/2000/svg", Bu = "http://www.w3.org/1998/Math/MathML", it = typeof document < "u" ? document : null, ei = it && it.createElement("template"), Hu = { insert: (e, t, n) => {
  t.insertBefore(e, n || null);
}, remove: (e) => {
  const t = e.parentNode;
  t && t.removeChild(e);
}, createElement: (e, t, n, s) => {
  const r = t === "svg" ? it.createElementNS(Lu, e) : t === "mathml" ? it.createElementNS(Bu, e) : n ? it.createElement(e, { is: n }) : it.createElement(e);
  return e === "select" && s && s.multiple != null && r.setAttribute("multiple", s.multiple), r;
}, createText: (e) => it.createTextNode(e), createComment: (e) => it.createComment(e), setText: (e, t) => {
  e.nodeValue = t;
}, setElementText: (e, t) => {
  e.textContent = t;
}, parentNode: (e) => e.parentNode, nextSibling: (e) => e.nextSibling, querySelector: (e) => it.querySelector(e), setScopeId(e, t) {
  e.setAttribute(t, "");
}, insertStaticContent(e, t, n, s, r, i) {
  const o = n ? n.previousSibling : t.lastChild;
  if (r && (r === i || r.nextSibling)) for (; t.insertBefore(r.cloneNode(true), n), !(r === i || !(r = r.nextSibling)); ) ;
  else {
    ei.innerHTML = ol(s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e);
    const l = ei.content;
    if (s === "svg" || s === "mathml") {
      const c = l.firstChild;
      for (; c.firstChild; ) l.appendChild(c.firstChild);
      l.removeChild(c);
    }
    t.insertBefore(l, n);
  }
  return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
} }, gt = "transition", ln = "animation", Zt = Symbol("_vtc"), ll = { name: String, type: String, css: { type: Boolean, default: true }, duration: [String, Number, Object], enterFromClass: String, enterActiveClass: String, enterToClass: String, appearFromClass: String, appearActiveClass: String, appearToClass: String, leaveFromClass: String, leaveActiveClass: String, leaveToClass: String }, cl = ge({}, So, ll), ku = (e) => (e.displayName = "Transition", e.props = cl, e), $a = ku((e, { slots: t }) => xr(Mc, ul(e), t)), wt = (e, t = []) => {
  K(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, ti = (e) => e ? K(e) ? e.some((t) => t.length > 1) : e.length > 1 : false;
function ul(e) {
  const t = {};
  for (const T in e) T in ll || (t[T] = e[T]);
  if (e.css === false) return t;
  const { name: n = "v", type: s, duration: r, enterFromClass: i = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: l = `${n}-enter-to`, appearFromClass: c = i, appearActiveClass: f = o, appearToClass: u = l, leaveFromClass: a = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: g = `${n}-leave-to` } = e, _ = Vu(r), y = _ && _[0], O = _ && _[1], { onBeforeEnter: I, onEnter: S, onEnterCancelled: w, onLeave: M, onLeaveCancelled: x, onBeforeAppear: j = I, onAppear: L = S, onAppearCancelled: B = w } = t, A = (T, Q, se, ye) => {
    T._enterCancelled = ye, _t(T, Q ? u : l), _t(T, Q ? f : o), se && se();
  }, V = (T, Q) => {
    T._isLeaving = false, _t(T, a), _t(T, g), _t(T, p), Q && Q();
  }, J = (T) => (Q, se) => {
    const ye = T ? L : S, Z = () => A(Q, T, se);
    wt(ye, [Q, Z]), ni(() => {
      _t(Q, T ? c : i), Qe(Q, T ? u : l), ti(ye) || si(Q, s, y, Z);
    });
  };
  return ge(t, { onBeforeEnter(T) {
    wt(I, [T]), Qe(T, i), Qe(T, o);
  }, onBeforeAppear(T) {
    wt(j, [T]), Qe(T, c), Qe(T, f);
  }, onEnter: J(false), onAppear: J(true), onLeave(T, Q) {
    T._isLeaving = true;
    const se = () => V(T, Q);
    Qe(T, a), T._enterCancelled ? (Qe(T, p), Xs(T)) : (Xs(T), Qe(T, p)), ni(() => {
      T._isLeaving && (_t(T, a), Qe(T, g), ti(M) || si(T, s, O, se));
    }), wt(M, [T, se]);
  }, onEnterCancelled(T) {
    A(T, false, void 0, true), wt(w, [T]);
  }, onAppearCancelled(T) {
    A(T, true, void 0, true), wt(B, [T]);
  }, onLeaveCancelled(T) {
    V(T), wt(x, [T]);
  } });
}
function Vu(e) {
  if (e == null) return null;
  if (ne(e)) return [Ts(e.enter), Ts(e.leave)];
  {
    const t = Ts(e);
    return [t, t];
  }
}
function Ts(e) {
  return Vi(e);
}
function Qe(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Zt] || (e[Zt] = /* @__PURE__ */ new Set())).add(t);
}
function _t(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.remove(s));
  const n = e[Zt];
  n && (n.delete(t), n.size || (e[Zt] = void 0));
}
function ni(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let ju = 0;
function si(e, t, n, s) {
  const r = e._endId = ++ju, i = () => {
    r === e._endId && s();
  };
  if (n != null) return setTimeout(i, n);
  const { type: o, timeout: l, propCount: c } = fl(e, t);
  if (!o) return s();
  const f = o + "end";
  let u = 0;
  const a = () => {
    e.removeEventListener(f, p), i();
  }, p = (g) => {
    g.target === e && ++u >= c && a();
  };
  setTimeout(() => {
    u < c && a();
  }, l + 1), e.addEventListener(f, p);
}
function fl(e, t) {
  const n = window.getComputedStyle(e), s = (_) => (n[_] || "").split(", "), r = s(`${gt}Delay`), i = s(`${gt}Duration`), o = ri(r, i), l = s(`${ln}Delay`), c = s(`${ln}Duration`), f = ri(l, c);
  let u = null, a = 0, p = 0;
  t === gt ? o > 0 && (u = gt, a = o, p = i.length) : t === ln ? f > 0 && (u = ln, a = f, p = c.length) : (a = Math.max(o, f), u = a > 0 ? o > f ? gt : ln : null, p = u ? u === gt ? i.length : c.length : 0);
  const g = u === gt && /\b(?:transform|all)(?:,|$)/.test(s(`${gt}Property`).toString());
  return { type: u, timeout: a, propCount: p, hasTransform: g };
}
function ri(e, t) {
  for (; e.length < t.length; ) e = e.concat(e);
  return Math.max(...t.map((n, s) => ii(n) + ii(e[s])));
}
function ii(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Xs(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Uu(e, t, n) {
  const s = e[Zt];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Qn = Symbol("_vod"), al = Symbol("_vsh"), qa = { name: "show", beforeMount(e, { value: t }, { transition: n }) {
  e[Qn] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : cn(e, t);
}, mounted(e, { value: t }, { transition: n }) {
  n && t && n.enter(e);
}, updated(e, { value: t, oldValue: n }, { transition: s }) {
  !t != !n && (s ? t ? (s.beforeEnter(e), cn(e, true), s.enter(e)) : s.leave(e, () => {
    cn(e, false);
  }) : cn(e, t));
}, beforeUnmount(e, { value: t }) {
  cn(e, t);
} };
function cn(e, t) {
  e.style.display = t ? e[Qn] : "none", e[al] = !t;
}
const hl = Symbol("");
function Ja(e) {
  const t = Ft();
  if (!t) return;
  const n = t.ut = (r = e(t.proxy)) => {
    Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach((i) => zn(i, r));
  }, s = () => {
    const r = e(t.proxy);
    t.ce ? zn(t.ce, r) : Zs(t.subTree, r), n(r);
  };
  Po(() => {
    Gn(s);
  }), vr(() => {
    $t(s, Ve, { flush: "post" });
    const r = new MutationObserver(s);
    r.observe(t.subTree.el.parentNode, { childList: true }), br(() => r.disconnect());
  });
}
function Zs(e, t) {
  if (e.shapeFlag & 128) {
    const n = e.suspense;
    e = n.activeBranch, n.pendingBranch && !n.isHydrating && n.effects.push(() => {
      Zs(n.activeBranch, t);
    });
  }
  for (; e.component; ) e = e.component.subTree;
  if (e.shapeFlag & 1 && e.el) zn(e.el, t);
  else if (e.type === Te) e.children.forEach((n) => Zs(n, t));
  else if (e.type === _n) {
    let { el: n, anchor: s } = e;
    for (; n && (zn(n, t), n !== s); ) n = n.nextSibling;
  }
}
function zn(e, t) {
  if (e.nodeType === 1) {
    const n = e.style;
    let s = "";
    for (const r in t) {
      const i = Wl(t[r]);
      n.setProperty(`--${r}`, i), s += `--${r}: ${i};`;
    }
    n[hl] = s;
  }
}
const Gu = /(?:^|;)\s*display\s*:/;
function Ku(e, t, n) {
  const s = e.style, r = fe(n);
  let i = false;
  if (n && !r) {
    if (t) if (fe(t)) for (const o of t.split(";")) {
      const l = o.slice(0, o.indexOf(":")).trim();
      n[l] == null && hn(s, l, "");
    }
    else for (const o in t) n[o] == null && hn(s, o, "");
    for (const o in n) {
      o === "display" && (i = true);
      const l = n[o];
      l != null ? $u(e, o, !fe(t) && t ? t[o] : void 0, l) || hn(s, o, l) : hn(s, o, "");
    }
  } else if (r) {
    if (t !== n) {
      const o = s[hl];
      o && (n += ";" + o), s.cssText = n, i = Gu.test(n);
    }
  } else t && e.removeAttribute("style");
  Qn in e && (e[Qn] = i ? s.display : "", e[al] && (s.display = "none"));
}
const oi = /\s*!important$/;
function hn(e, t, n) {
  if (K(n)) n.forEach((s) => hn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--")) e.setProperty(t, n);
  else {
    const s = Wu(e, t);
    oi.test(n) ? e.setProperty(Dt(s), n.replace(oi, ""), "important") : e[s] = n;
  }
}
const li = ["Webkit", "Moz", "ms"], Ps = {};
function Wu(e, t) {
  const n = Ps[t];
  if (n) return n;
  let s = Pe(t);
  if (s !== "filter" && s in e) return Ps[t] = s;
  s = ss(s);
  for (let r = 0; r < li.length; r++) {
    const i = li[r] + s;
    if (i in e) return Ps[t] = i;
  }
  return t;
}
function $u(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && fe(s) && n === s;
}
const ci = "http://www.w3.org/1999/xlink";
function ui(e, t, n, s, r, i = Ul(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ci, t.slice(6, t.length)) : e.setAttributeNS(ci, t, n) : n == null || i && !ji(n) ? e.removeAttribute(t) : e.setAttribute(t, i ? "" : De(n) ? String(n) : n);
}
function fi(e, t, n, s, r) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? ol(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && !i.includes("-")) {
    const l = i === "OPTION" ? e.getAttribute("value") || "" : e.value, c = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
    (l !== c || !("_value" in e)) && (e.value = c), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let o = false;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean" ? n = ji(n) : n == null && l === "string" ? (n = "", o = true) : l === "number" && (n = 0, o = true);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(r || t);
}
function qu(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function Ju(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const ai = Symbol("_vei");
function Yu(e, t, n, s, r = null) {
  const i = e[ai] || (e[ai] = {}), o = i[t];
  if (s && o) o.value = s;
  else {
    const [l, c] = Qu(t);
    if (s) {
      const f = i[t] = Zu(s, r);
      qu(e, l, f, c);
    } else o && (Ju(e, l, o, c), i[t] = void 0);
  }
}
const hi = /(?:Once|Passive|Capture)$/;
function Qu(e) {
  let t;
  if (hi.test(e)) {
    t = {};
    let s;
    for (; s = e.match(hi); ) e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = true;
  }
  return [e[2] === ":" ? e.slice(3) : Dt(e.slice(2)), t];
}
let Os = 0;
const zu = Promise.resolve(), Xu = () => Os || (zu.then(() => Os = 0), Os = Date.now());
function Zu(e, t) {
  const n = (s) => {
    if (!s._vts) s._vts = Date.now();
    else if (s._vts <= n.attached) return;
    Ge(ef(s, n.value), t, 5, [s]);
  };
  return n.value = e, n.attached = Xu(), n;
}
function ef(e, t) {
  if (K(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = true;
    }, t.map((s) => (r) => !r._stopped && s && s(r));
  } else return t;
}
const di = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, tf = (e, t, n, s, r, i) => {
  const o = r === "svg";
  t === "class" ? Uu(e, s, o) : t === "style" ? Ku(e, n, s) : Zn(t) ? es(t) || Yu(e, t, n, s, i) : (t[0] === "." ? (t = t.slice(1), true) : t[0] === "^" ? (t = t.slice(1), false) : nf(e, t, s, o)) ? (fi(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ui(e, t, s, o, i, t !== "value")) : e._isVueCE && (sf(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !fe(s))) ? fi(e, Pe(t), s, i, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), ui(e, t, s, o));
};
function nf(e, t, n, s) {
  if (s) return !!(t === "innerHTML" || t === "textContent" || t in e && di(t) && $(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return false;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE") return false;
  }
  return di(t) && fe(n) ? false : t in e;
}
function sf(e, t) {
  const n = e._def.props;
  if (!n) return false;
  const s = Pe(t);
  return Array.isArray(n) ? n.some((r) => Pe(r) === s) : Object.keys(n).some((r) => Pe(r) === s);
}
const dl = /* @__PURE__ */ new WeakMap(), pl = /* @__PURE__ */ new WeakMap(), Xn = Symbol("_moveCb"), pi = Symbol("_enterCb"), rf = (e) => (delete e.props.mode, e), of = rf({ name: "TransitionGroup", props: ge({}, cl, { tag: String, moveClass: String }), setup(e, { slots: t }) {
  const n = Ft(), s = Ao();
  let r, i;
  return Oo(() => {
    if (!r.length) return;
    const o = e.moveClass || `${e.name || "v"}-move`;
    if (!ff(r[0].el, n.vnode.el, o)) {
      r = [];
      return;
    }
    r.forEach(lf), r.forEach(cf);
    const l = r.filter(uf);
    Xs(n.vnode.el), l.forEach((c) => {
      const f = c.el, u = f.style;
      Qe(f, o), u.transform = u.webkitTransform = u.transitionDuration = "";
      const a = f[Xn] = (p) => {
        p && p.target !== f || (!p || p.propertyName.endsWith("transform")) && (f.removeEventListener("transitionend", a), f[Xn] = null, _t(f, o));
      };
      f.addEventListener("transitionend", a);
    }), r = [];
  }), () => {
    const o = X(e), l = ul(o);
    let c = o.tag || Te;
    if (r = [], i) for (let f = 0; f < i.length; f++) {
      const u = i[f];
      u.el && u.el instanceof Element && (r.push(u), Mt(u, Rn(u, l, s, n)), dl.set(u, gl(u.el)));
    }
    i = t.default ? mr(t.default()) : [];
    for (let f = 0; f < i.length; f++) {
      const u = i[f];
      u.key != null && Mt(u, Rn(u, l, s, n));
    }
    return pe(c, null, i);
  };
} }), Ya = of;
function lf(e) {
  const t = e.el;
  t[Xn] && t[Xn](), t[pi] && t[pi]();
}
function cf(e) {
  pl.set(e, gl(e.el));
}
function uf(e) {
  const t = dl.get(e), n = pl.get(e), s = t.left - n.left, r = t.top - n.top;
  if (s || r) {
    const i = e.el, o = i.style, l = i.getBoundingClientRect();
    let c = 1, f = 1;
    return i.offsetWidth && (c = l.width / i.offsetWidth), i.offsetHeight && (f = l.height / i.offsetHeight), (!Number.isFinite(c) || c === 0) && (c = 1), (!Number.isFinite(f) || f === 0) && (f = 1), Math.abs(c - 1) < 0.01 && (c = 1), Math.abs(f - 1) < 0.01 && (f = 1), o.transform = o.webkitTransform = `translate(${s / c}px,${r / f}px)`, o.transitionDuration = "0s", e;
  }
}
function gl(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top };
}
function ff(e, t, n) {
  const s = e.cloneNode(), r = e[Zt];
  r && r.forEach((l) => {
    l.split(/\s+/).forEach((c) => c && s.classList.remove(c));
  }), n.split(/\s+/).forEach((l) => l && s.classList.add(l)), s.style.display = "none";
  const i = t.nodeType === 1 ? t : t.parentNode;
  i.appendChild(s);
  const { hasTransform: o } = fl(s);
  return i.removeChild(s), o;
}
const af = ["ctrl", "shift", "alt", "meta"], hf = { stop: (e) => e.stopPropagation(), prevent: (e) => e.preventDefault(), self: (e) => e.target !== e.currentTarget, ctrl: (e) => !e.ctrlKey, shift: (e) => !e.shiftKey, alt: (e) => !e.altKey, meta: (e) => !e.metaKey, left: (e) => "button" in e && e.button !== 0, middle: (e) => "button" in e && e.button !== 1, right: (e) => "button" in e && e.button !== 2, exact: (e, t) => af.some((n) => e[`${n}Key`] && !t.includes(n)) }, Qa = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((r, ...i) => {
    for (let o = 0; o < t.length; o++) {
      const l = hf[t[o]];
      if (l && l(r, t)) return;
    }
    return e(r, ...i);
  }));
}, df = ge({ patchProp: tf }, Hu);
let gi;
function pf() {
  return gi || (gi = au(df));
}
const za = ((...e) => {
  const t = pf().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const r = mf(s);
    if (!r) return;
    const i = t._component;
    !$(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const o = n(r, false, gf(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), o;
  }, t;
});
function gf(e) {
  if (e instanceof SVGElement) return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function mf(e) {
  return fe(e) ? document.querySelector(e) : e;
}
/*!
* pinia v2.3.1
* (c) 2025 Eduardo San Martin Morote
* @license MIT
*/
let ml;
const ms = (e) => ml = e, yl = Symbol();
function er(e) {
  return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var bn;
(function(e) {
  e.direct = "direct", e.patchObject = "patch object", e.patchFunction = "patch function";
})(bn || (bn = {}));
function Xa() {
  const e = Wi(true), t = e.run(() => Kt({}));
  let n = [], s = [];
  const r = hr({ install(i) {
    ms(r), r._a = i, i.provide(yl, r), i.config.globalProperties.$pinia = r, s.forEach((o) => n.push(o)), s = [];
  }, use(i) {
    return this._a ? n.push(i) : s.push(i), this;
  }, _p: n, _a: null, _e: e, _s: /* @__PURE__ */ new Map(), state: t });
  return r;
}
const _l = () => {
};
function mi(e, t, n, s = _l) {
  e.push(t);
  const r = () => {
    const i = e.indexOf(t);
    i > -1 && (e.splice(i, 1), s());
  };
  return !n && $i() && $l(r), r;
}
function kt(e, ...t) {
  e.slice().forEach((n) => {
    n(...t);
  });
}
const yf = (e) => e(), yi = Symbol(), Is = Symbol();
function tr(e, t) {
  e instanceof Map && t instanceof Map ? t.forEach((n, s) => e.set(s, n)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
  for (const n in t) {
    if (!t.hasOwnProperty(n)) continue;
    const s = t[n], r = e[n];
    er(r) && er(s) && e.hasOwnProperty(n) && !ae(s) && !ut(s) ? e[n] = tr(r, s) : e[n] = s;
  }
  return e;
}
const _f = Symbol();
function vf(e) {
  return !er(e) || !e.hasOwnProperty(_f);
}
const { assign: vt } = Object;
function bf(e) {
  return !!(ae(e) && e.effect);
}
function Ef(e, t, n, s) {
  const { state: r, actions: i, getters: o } = t, l = n.state.value[e];
  let c;
  function f() {
    l || (n.state.value[e] = r ? r() : {});
    const u = gc(n.state.value[e]);
    return vt(u, i, Object.keys(o || {}).reduce((a, p) => (a[p] = hr(Be(() => {
      ms(n);
      const g = n._s.get(e);
      return o[p].call(g, g);
    })), a), {}));
  }
  return c = vl(e, f, t, n, s, true), c;
}
function vl(e, t, n = {}, s, r, i) {
  let o;
  const l = vt({ actions: {} }, n), c = { deep: true };
  let f, u, a = [], p = [], g;
  const _ = s.state.value[e];
  !i && !_ && (s.state.value[e] = {});
  let y;
  function O(B) {
    let A;
    f = u = false, typeof B == "function" ? (B(s.state.value[e]), A = { type: bn.patchFunction, storeId: e, events: g }) : (tr(s.state.value[e], B), A = { type: bn.patchObject, payload: B, storeId: e, events: g });
    const V = y = Symbol();
    dr().then(() => {
      y === V && (f = true);
    }), u = true, kt(a, A, s.state.value[e]);
  }
  const I = i ? function() {
    const { state: A } = n, V = A ? A() : {};
    this.$patch((J) => {
      vt(J, V);
    });
  } : _l;
  function S() {
    o.stop(), a = [], p = [], s._s.delete(e);
  }
  const w = (B, A = "") => {
    if (yi in B) return B[Is] = A, B;
    const V = function() {
      ms(s);
      const J = Array.from(arguments), T = [], Q = [];
      function se(q) {
        T.push(q);
      }
      function ye(q) {
        Q.push(q);
      }
      kt(p, { args: J, name: V[Is], store: x, after: se, onError: ye });
      let Z;
      try {
        Z = B.apply(this && this.$id === e ? this : x, J);
      } catch (q) {
        throw kt(Q, q), q;
      }
      return Z instanceof Promise ? Z.then((q) => (kt(T, q), q)).catch((q) => (kt(Q, q), Promise.reject(q))) : (kt(T, Z), Z);
    };
    return V[yi] = true, V[Is] = A, V;
  }, M = { _p: s, $id: e, $onAction: mi.bind(null, p), $patch: O, $reset: I, $subscribe(B, A = {}) {
    const V = mi(a, B, A.detached, () => J()), J = o.run(() => $t(() => s.state.value[e], (T) => {
      (A.flush === "sync" ? u : f) && B({ storeId: e, type: bn.direct, events: g }, T);
    }, vt({}, c, A)));
    return V;
  }, $dispose: S }, x = Pn(M);
  s._s.set(e, x);
  const L = (s._a && s._a.runWithContext || yf)(() => s._e.run(() => (o = Wi()).run(() => t({ action: w }))));
  for (const B in L) {
    const A = L[B];
    if (ae(A) && !bf(A) || ut(A)) i || (_ && vf(A) && (ae(A) ? A.value = _[B] : tr(A, _[B])), s.state.value[e][B] = A);
    else if (typeof A == "function") {
      const V = w(A, B);
      L[B] = V, l.actions[B] = A;
    }
  }
  return vt(x, L), vt(X(x), L), Object.defineProperty(x, "$state", { get: () => s.state.value[e], set: (B) => {
    O((A) => {
      vt(A, B);
    });
  } }), s._p.forEach((B) => {
    vt(x, o.run(() => B({ store: x, app: s._a, pinia: s, options: l })));
  }), _ && i && n.hydrate && n.hydrate(x.$state, _), f = true, u = true, x;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function Za(e, t, n) {
  let s, r;
  const i = typeof t == "function";
  typeof e == "string" ? (s = e, r = i ? n : t) : (r = e, s = e.id);
  function o(l, c) {
    const f = Rc();
    return l = l || (f ? He(yl, null) : null), l && ms(l), l = ml, l._s.has(s) || (i ? vl(s, t, r, l) : Ef(s, r, l)), l._s.get(s);
  }
  return o.$id = s, o;
}
/*!
* vue-router v4.6.4
* (c) 2025 Eduardo San Martin Morote
* @license MIT
*/
const jt = typeof document < "u";
function bl(e) {
  return typeof e == "object" || "displayName" in e || "props" in e || "__vccOpts" in e;
}
function Cf(e) {
  return e.__esModule || e[Symbol.toStringTag] === "Module" || e.default && bl(e.default);
}
const re = Object.assign;
function Ns(e, t) {
  const n = {};
  for (const s in t) {
    const r = t[s];
    n[s] = Ke(r) ? r.map(e) : e(r);
  }
  return n;
}
const En = () => {
}, Ke = Array.isArray;
function _i(e, t) {
  const n = {};
  for (const s in e) n[s] = s in t ? t[s] : e[s];
  return n;
}
const El = /#/g, Af = /&/g, Sf = /\//g, Rf = /=/g, xf = /\?/g, Cl = /\+/g, wf = /%5B/g, Tf = /%5D/g, Al = /%5E/g, Pf = /%60/g, Sl = /%7B/g, Of = /%7C/g, Rl = /%7D/g, If = /%20/g;
function wr(e) {
  return e == null ? "" : encodeURI("" + e).replace(Of, "|").replace(wf, "[").replace(Tf, "]");
}
function Nf(e) {
  return wr(e).replace(Sl, "{").replace(Rl, "}").replace(Al, "^");
}
function nr(e) {
  return wr(e).replace(Cl, "%2B").replace(If, "+").replace(El, "%23").replace(Af, "%26").replace(Pf, "`").replace(Sl, "{").replace(Rl, "}").replace(Al, "^");
}
function Mf(e) {
  return nr(e).replace(Rf, "%3D");
}
function Df(e) {
  return wr(e).replace(El, "%23").replace(xf, "%3F");
}
function Ff(e) {
  return Df(e).replace(Sf, "%2F");
}
function wn(e) {
  if (e == null) return null;
  try {
    return decodeURIComponent("" + e);
  } catch {
  }
  return "" + e;
}
const Lf = /\/$/, Bf = (e) => e.replace(Lf, "");
function Ms(e, t, n = "/") {
  let s, r = {}, i = "", o = "";
  const l = t.indexOf("#");
  let c = t.indexOf("?");
  return c = l >= 0 && c > l ? -1 : c, c >= 0 && (s = t.slice(0, c), i = t.slice(c, l > 0 ? l : t.length), r = e(i.slice(1))), l >= 0 && (s = s || t.slice(0, l), o = t.slice(l, t.length)), s = jf(s ?? t, n), { fullPath: s + i + o, path: s, query: r, hash: wn(o) };
}
function Hf(e, t) {
  const n = t.query ? e(t.query) : "";
  return t.path + (n && "?") + n + (t.hash || "");
}
function vi(e, t) {
  return !t || !e.toLowerCase().startsWith(t.toLowerCase()) ? e : e.slice(t.length) || "/";
}
function kf(e, t, n) {
  const s = t.matched.length - 1, r = n.matched.length - 1;
  return s > -1 && s === r && en(t.matched[s], n.matched[r]) && xl(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
}
function en(e, t) {
  return (e.aliasOf || e) === (t.aliasOf || t);
}
function xl(e, t) {
  if (Object.keys(e).length !== Object.keys(t).length) return false;
  for (var n in e) if (!Vf(e[n], t[n])) return false;
  return true;
}
function Vf(e, t) {
  return Ke(e) ? bi(e, t) : Ke(t) ? bi(t, e) : (e == null ? void 0 : e.valueOf()) === (t == null ? void 0 : t.valueOf());
}
function bi(e, t) {
  return Ke(t) ? e.length === t.length && e.every((n, s) => n === t[s]) : e.length === 1 && e[0] === t;
}
function jf(e, t) {
  if (e.startsWith("/")) return e;
  if (!e) return t;
  const n = t.split("/"), s = e.split("/"), r = s[s.length - 1];
  (r === ".." || r === ".") && s.push("");
  let i = n.length - 1, o, l;
  for (o = 0; o < s.length; o++) if (l = s[o], l !== ".") if (l === "..") i > 1 && i--;
  else break;
  return n.slice(0, i).join("/") + "/" + s.slice(o).join("/");
}
const mt = { path: "/", name: void 0, params: {}, query: {}, hash: "", fullPath: "/", matched: [], meta: {}, redirectedFrom: void 0 };
let sr = (function(e) {
  return e.pop = "pop", e.push = "push", e;
})({}), Ds = (function(e) {
  return e.back = "back", e.forward = "forward", e.unknown = "", e;
})({});
function Uf(e) {
  if (!e) if (jt) {
    const t = document.querySelector("base");
    e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^\/]+/, "");
  } else e = "/";
  return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), Bf(e);
}
const Gf = /^[^#]+#/;
function Kf(e, t) {
  return e.replace(Gf, "#") + t;
}
function Wf(e, t) {
  const n = document.documentElement.getBoundingClientRect(), s = e.getBoundingClientRect();
  return { behavior: t.behavior, left: s.left - n.left - (t.left || 0), top: s.top - n.top - (t.top || 0) };
}
const ys = () => ({ left: window.scrollX, top: window.scrollY });
function $f(e) {
  let t;
  if ("el" in e) {
    const n = e.el, s = typeof n == "string" && n.startsWith("#"), r = typeof n == "string" ? s ? document.getElementById(n.slice(1)) : document.querySelector(n) : n;
    if (!r) return;
    t = Wf(r, e);
  } else t = e;
  "scrollBehavior" in document.documentElement.style ? window.scrollTo(t) : window.scrollTo(t.left != null ? t.left : window.scrollX, t.top != null ? t.top : window.scrollY);
}
function Ei(e, t) {
  return (history.state ? history.state.position - t : -1) + e;
}
const rr = /* @__PURE__ */ new Map();
function qf(e, t) {
  rr.set(e, t);
}
function Jf(e) {
  const t = rr.get(e);
  return rr.delete(e), t;
}
function Yf(e) {
  return typeof e == "string" || e && typeof e == "object";
}
function wl(e) {
  return typeof e == "string" || typeof e == "symbol";
}
let he = (function(e) {
  return e[e.MATCHER_NOT_FOUND = 1] = "MATCHER_NOT_FOUND", e[e.NAVIGATION_GUARD_REDIRECT = 2] = "NAVIGATION_GUARD_REDIRECT", e[e.NAVIGATION_ABORTED = 4] = "NAVIGATION_ABORTED", e[e.NAVIGATION_CANCELLED = 8] = "NAVIGATION_CANCELLED", e[e.NAVIGATION_DUPLICATED = 16] = "NAVIGATION_DUPLICATED", e;
})({});
const Tl = Symbol("");
he.MATCHER_NOT_FOUND + "", he.NAVIGATION_GUARD_REDIRECT + "", he.NAVIGATION_ABORTED + "", he.NAVIGATION_CANCELLED + "", he.NAVIGATION_DUPLICATED + "";
function tn(e, t) {
  return re(new Error(), { type: e, [Tl]: true }, t);
}
function rt(e, t) {
  return e instanceof Error && Tl in e && (t == null || !!(e.type & t));
}
const Qf = ["params", "query", "hash"];
function zf(e) {
  if (typeof e == "string") return e;
  if (e.path != null) return e.path;
  const t = {};
  for (const n of Qf) n in e && (t[n] = e[n]);
  return JSON.stringify(t, null, 2);
}
function Xf(e) {
  const t = {};
  if (e === "" || e === "?") return t;
  const n = (e[0] === "?" ? e.slice(1) : e).split("&");
  for (let s = 0; s < n.length; ++s) {
    const r = n[s].replace(Cl, " "), i = r.indexOf("="), o = wn(i < 0 ? r : r.slice(0, i)), l = i < 0 ? null : wn(r.slice(i + 1));
    if (o in t) {
      let c = t[o];
      Ke(c) || (c = t[o] = [c]), c.push(l);
    } else t[o] = l;
  }
  return t;
}
function Ci(e) {
  let t = "";
  for (let n in e) {
    const s = e[n];
    if (n = Mf(n), s == null) {
      s !== void 0 && (t += (t.length ? "&" : "") + n);
      continue;
    }
    (Ke(s) ? s.map((r) => r && nr(r)) : [s && nr(s)]).forEach((r) => {
      r !== void 0 && (t += (t.length ? "&" : "") + n, r != null && (t += "=" + r));
    });
  }
  return t;
}
function Zf(e) {
  const t = {};
  for (const n in e) {
    const s = e[n];
    s !== void 0 && (t[n] = Ke(s) ? s.map((r) => r == null ? null : "" + r) : s == null ? s : "" + s);
  }
  return t;
}
const ea = Symbol(""), Ai = Symbol(""), _s = Symbol(""), Tr = Symbol(""), ir = Symbol("");
function un() {
  let e = [];
  function t(s) {
    return e.push(s), () => {
      const r = e.indexOf(s);
      r > -1 && e.splice(r, 1);
    };
  }
  function n() {
    e = [];
  }
  return { add: t, list: () => e.slice(), reset: n };
}
function Et(e, t, n, s, r, i = (o) => o()) {
  const o = s && (s.enterCallbacks[r] = s.enterCallbacks[r] || []);
  return () => new Promise((l, c) => {
    const f = (p) => {
      p === false ? c(tn(he.NAVIGATION_ABORTED, { from: n, to: t })) : p instanceof Error ? c(p) : Yf(p) ? c(tn(he.NAVIGATION_GUARD_REDIRECT, { from: t, to: p })) : (o && s.enterCallbacks[r] === o && typeof p == "function" && o.push(p), l());
    }, u = i(() => e.call(s && s.instances[r], t, n, f));
    let a = Promise.resolve(u);
    e.length < 3 && (a = a.then(f)), a.catch((p) => c(p));
  });
}
function Fs(e, t, n, s, r = (i) => i()) {
  const i = [];
  for (const o of e) for (const l in o.components) {
    let c = o.components[l];
    if (!(t !== "beforeRouteEnter" && !o.instances[l])) if (bl(c)) {
      const f = (c.__vccOpts || c)[t];
      f && i.push(Et(f, n, s, o, l, r));
    } else {
      let f = c();
      i.push(() => f.then((u) => {
        if (!u) throw new Error(`Couldn't resolve component "${l}" at "${o.path}"`);
        const a = Cf(u) ? u.default : u;
        o.mods[l] = u, o.components[l] = a;
        const p = (a.__vccOpts || a)[t];
        return p && Et(p, n, s, o, l, r)();
      }));
    }
  }
  return i;
}
function ta(e, t) {
  const n = [], s = [], r = [], i = Math.max(t.matched.length, e.matched.length);
  for (let o = 0; o < i; o++) {
    const l = t.matched[o];
    l && (e.matched.find((f) => en(f, l)) ? s.push(l) : n.push(l));
    const c = e.matched[o];
    c && (t.matched.find((f) => en(f, c)) || r.push(c));
  }
  return [n, s, r];
}
/*!
* vue-router v4.6.4
* (c) 2025 Eduardo San Martin Morote
* @license MIT
*/
let na = () => location.protocol + "//" + location.host;
function Pl(e, t) {
  const { pathname: n, search: s, hash: r } = t, i = e.indexOf("#");
  if (i > -1) {
    let o = r.includes(e.slice(i)) ? e.slice(i).length : 1, l = r.slice(o);
    return l[0] !== "/" && (l = "/" + l), vi(l, "");
  }
  return vi(n, e) + s + r;
}
function sa(e, t, n, s) {
  let r = [], i = [], o = null;
  const l = ({ state: p }) => {
    const g = Pl(e, location), _ = n.value, y = t.value;
    let O = 0;
    if (p) {
      if (n.value = g, t.value = p, o && o === _) {
        o = null;
        return;
      }
      O = y ? p.position - y.position : 0;
    } else s(g);
    r.forEach((I) => {
      I(n.value, _, { delta: O, type: sr.pop, direction: O ? O > 0 ? Ds.forward : Ds.back : Ds.unknown });
    });
  };
  function c() {
    o = n.value;
  }
  function f(p) {
    r.push(p);
    const g = () => {
      const _ = r.indexOf(p);
      _ > -1 && r.splice(_, 1);
    };
    return i.push(g), g;
  }
  function u() {
    if (document.visibilityState === "hidden") {
      const { history: p } = window;
      if (!p.state) return;
      p.replaceState(re({}, p.state, { scroll: ys() }), "");
    }
  }
  function a() {
    for (const p of i) p();
    i = [], window.removeEventListener("popstate", l), window.removeEventListener("pagehide", u), document.removeEventListener("visibilitychange", u);
  }
  return window.addEventListener("popstate", l), window.addEventListener("pagehide", u), document.addEventListener("visibilitychange", u), { pauseListeners: c, listen: f, destroy: a };
}
function Si(e, t, n, s = false, r = false) {
  return { back: e, current: t, forward: n, replaced: s, position: window.history.length, scroll: r ? ys() : null };
}
function ra(e) {
  const { history: t, location: n } = window, s = { value: Pl(e, n) }, r = { value: t.state };
  r.value || i(s.value, { back: null, current: s.value, forward: null, position: t.length - 1, replaced: true, scroll: null }, true);
  function i(c, f, u) {
    const a = e.indexOf("#"), p = a > -1 ? (n.host && document.querySelector("base") ? e : e.slice(a)) + c : na() + e + c;
    try {
      t[u ? "replaceState" : "pushState"](f, "", p), r.value = f;
    } catch (g) {
      console.error(g), n[u ? "replace" : "assign"](p);
    }
  }
  function o(c, f) {
    i(c, re({}, t.state, Si(r.value.back, c, r.value.forward, true), f, { position: r.value.position }), true), s.value = c;
  }
  function l(c, f) {
    const u = re({}, r.value, t.state, { forward: c, scroll: ys() });
    i(u.current, u, true), i(c, re({}, Si(s.value, c, null), { position: u.position + 1 }, f), false), s.value = c;
  }
  return { location: s, state: r, push: l, replace: o };
}
function ia(e) {
  e = Uf(e);
  const t = ra(e), n = sa(e, t.state, t.location, t.replace);
  function s(i, o = true) {
    o || n.pauseListeners(), history.go(i);
  }
  const r = re({ location: "", base: e, go: s, createHref: Kf.bind(null, e) }, t, n);
  return Object.defineProperty(r, "location", { enumerable: true, get: () => t.location.value }), Object.defineProperty(r, "state", { enumerable: true, get: () => t.state.value }), r;
}
function eh(e) {
  return e = location.host ? e || location.pathname + location.search : "", e.includes("#") || (e += "#"), ia(e);
}
let Ot = (function(e) {
  return e[e.Static = 0] = "Static", e[e.Param = 1] = "Param", e[e.Group = 2] = "Group", e;
})({});
var me = (function(e) {
  return e[e.Static = 0] = "Static", e[e.Param = 1] = "Param", e[e.ParamRegExp = 2] = "ParamRegExp", e[e.ParamRegExpEnd = 3] = "ParamRegExpEnd", e[e.EscapeNext = 4] = "EscapeNext", e;
})(me || {});
const oa = { type: Ot.Static, value: "" }, la = /[a-zA-Z0-9_]/;
function ca(e) {
  if (!e) return [[]];
  if (e === "/") return [[oa]];
  if (!e.startsWith("/")) throw new Error(`Invalid path "${e}"`);
  function t(g) {
    throw new Error(`ERR (${n})/"${f}": ${g}`);
  }
  let n = me.Static, s = n;
  const r = [];
  let i;
  function o() {
    i && r.push(i), i = [];
  }
  let l = 0, c, f = "", u = "";
  function a() {
    f && (n === me.Static ? i.push({ type: Ot.Static, value: f }) : n === me.Param || n === me.ParamRegExp || n === me.ParamRegExpEnd ? (i.length > 1 && (c === "*" || c === "+") && t(`A repeatable param (${f}) must be alone in its segment. eg: '/:ids+.`), i.push({ type: Ot.Param, value: f, regexp: u, repeatable: c === "*" || c === "+", optional: c === "*" || c === "?" })) : t("Invalid state to consume buffer"), f = "");
  }
  function p() {
    f += c;
  }
  for (; l < e.length; ) {
    if (c = e[l++], c === "\\" && n !== me.ParamRegExp) {
      s = n, n = me.EscapeNext;
      continue;
    }
    switch (n) {
      case me.Static:
        c === "/" ? (f && a(), o()) : c === ":" ? (a(), n = me.Param) : p();
        break;
      case me.EscapeNext:
        p(), n = s;
        break;
      case me.Param:
        c === "(" ? n = me.ParamRegExp : la.test(c) ? p() : (a(), n = me.Static, c !== "*" && c !== "?" && c !== "+" && l--);
        break;
      case me.ParamRegExp:
        c === ")" ? u[u.length - 1] == "\\" ? u = u.slice(0, -1) + c : n = me.ParamRegExpEnd : u += c;
        break;
      case me.ParamRegExpEnd:
        a(), n = me.Static, c !== "*" && c !== "?" && c !== "+" && l--, u = "";
        break;
      default:
        t("Unknown state");
        break;
    }
  }
  return n === me.ParamRegExp && t(`Unfinished custom RegExp for param "${f}"`), a(), o(), r;
}
const Ri = "[^/]+?", ua = { sensitive: false, strict: false, start: true, end: true };
var xe = (function(e) {
  return e[e._multiplier = 10] = "_multiplier", e[e.Root = 90] = "Root", e[e.Segment = 40] = "Segment", e[e.SubSegment = 30] = "SubSegment", e[e.Static = 40] = "Static", e[e.Dynamic = 20] = "Dynamic", e[e.BonusCustomRegExp = 10] = "BonusCustomRegExp", e[e.BonusWildcard = -50] = "BonusWildcard", e[e.BonusRepeatable = -20] = "BonusRepeatable", e[e.BonusOptional = -8] = "BonusOptional", e[e.BonusStrict = 0.7000000000000001] = "BonusStrict", e[e.BonusCaseSensitive = 0.25] = "BonusCaseSensitive", e;
})(xe || {});
const fa = /[.+*?^${}()[\]/\\]/g;
function aa(e, t) {
  const n = re({}, ua, t), s = [];
  let r = n.start ? "^" : "";
  const i = [];
  for (const f of e) {
    const u = f.length ? [] : [xe.Root];
    n.strict && !f.length && (r += "/");
    for (let a = 0; a < f.length; a++) {
      const p = f[a];
      let g = xe.Segment + (n.sensitive ? xe.BonusCaseSensitive : 0);
      if (p.type === Ot.Static) a || (r += "/"), r += p.value.replace(fa, "\\$&"), g += xe.Static;
      else if (p.type === Ot.Param) {
        const { value: _, repeatable: y, optional: O, regexp: I } = p;
        i.push({ name: _, repeatable: y, optional: O });
        const S = I || Ri;
        if (S !== Ri) {
          g += xe.BonusCustomRegExp;
          try {
            `${S}`;
          } catch (M) {
            throw new Error(`Invalid custom RegExp for param "${_}" (${S}): ` + M.message);
          }
        }
        let w = y ? `((?:${S})(?:/(?:${S}))*)` : `(${S})`;
        a || (w = O && f.length < 2 ? `(?:/${w})` : "/" + w), O && (w += "?"), r += w, g += xe.Dynamic, O && (g += xe.BonusOptional), y && (g += xe.BonusRepeatable), S === ".*" && (g += xe.BonusWildcard);
      }
      u.push(g);
    }
    s.push(u);
  }
  if (n.strict && n.end) {
    const f = s.length - 1;
    s[f][s[f].length - 1] += xe.BonusStrict;
  }
  n.strict || (r += "/?"), n.end ? r += "$" : n.strict && !r.endsWith("/") && (r += "(?:/|$)");
  const o = new RegExp(r, n.sensitive ? "" : "i");
  function l(f) {
    const u = f.match(o), a = {};
    if (!u) return null;
    for (let p = 1; p < u.length; p++) {
      const g = u[p] || "", _ = i[p - 1];
      a[_.name] = g && _.repeatable ? g.split("/") : g;
    }
    return a;
  }
  function c(f) {
    let u = "", a = false;
    for (const p of e) {
      (!a || !u.endsWith("/")) && (u += "/"), a = false;
      for (const g of p) if (g.type === Ot.Static) u += g.value;
      else if (g.type === Ot.Param) {
        const { value: _, repeatable: y, optional: O } = g, I = _ in f ? f[_] : "";
        if (Ke(I) && !y) throw new Error(`Provided param "${_}" is an array but it is not repeatable (* or + modifiers)`);
        const S = Ke(I) ? I.join("/") : I;
        if (!S) if (O) p.length < 2 && (u.endsWith("/") ? u = u.slice(0, -1) : a = true);
        else throw new Error(`Missing required param "${_}"`);
        u += S;
      }
    }
    return u || "/";
  }
  return { re: o, score: s, keys: i, parse: l, stringify: c };
}
function ha(e, t) {
  let n = 0;
  for (; n < e.length && n < t.length; ) {
    const s = t[n] - e[n];
    if (s) return s;
    n++;
  }
  return e.length < t.length ? e.length === 1 && e[0] === xe.Static + xe.Segment ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === xe.Static + xe.Segment ? 1 : -1 : 0;
}
function Ol(e, t) {
  let n = 0;
  const s = e.score, r = t.score;
  for (; n < s.length && n < r.length; ) {
    const i = ha(s[n], r[n]);
    if (i) return i;
    n++;
  }
  if (Math.abs(r.length - s.length) === 1) {
    if (xi(s)) return 1;
    if (xi(r)) return -1;
  }
  return r.length - s.length;
}
function xi(e) {
  const t = e[e.length - 1];
  return e.length > 0 && t[t.length - 1] < 0;
}
const da = { strict: false, end: true, sensitive: false };
function pa(e, t, n) {
  const s = aa(ca(e.path), n), r = re(s, { record: e, parent: t, children: [], alias: [] });
  return t && !r.record.aliasOf == !t.record.aliasOf && t.children.push(r), r;
}
function ga(e, t) {
  const n = [], s = /* @__PURE__ */ new Map();
  t = _i(da, t);
  function r(a) {
    return s.get(a);
  }
  function i(a, p, g) {
    const _ = !g, y = Ti(a);
    y.aliasOf = g && g.record;
    const O = _i(t, a), I = [y];
    if ("alias" in a) {
      const M = typeof a.alias == "string" ? [a.alias] : a.alias;
      for (const x of M) I.push(Ti(re({}, y, { components: g ? g.record.components : y.components, path: x, aliasOf: g ? g.record : y })));
    }
    let S, w;
    for (const M of I) {
      const { path: x } = M;
      if (p && x[0] !== "/") {
        const j = p.record.path, L = j[j.length - 1] === "/" ? "" : "/";
        M.path = p.record.path + (x && L + x);
      }
      if (S = pa(M, p, O), g ? g.alias.push(S) : (w = w || S, w !== S && w.alias.push(S), _ && a.name && !Pi(S) && o(a.name)), Il(S) && c(S), y.children) {
        const j = y.children;
        for (let L = 0; L < j.length; L++) i(j[L], S, g && g.children[L]);
      }
      g = g || S;
    }
    return w ? () => {
      o(w);
    } : En;
  }
  function o(a) {
    if (wl(a)) {
      const p = s.get(a);
      p && (s.delete(a), n.splice(n.indexOf(p), 1), p.children.forEach(o), p.alias.forEach(o));
    } else {
      const p = n.indexOf(a);
      p > -1 && (n.splice(p, 1), a.record.name && s.delete(a.record.name), a.children.forEach(o), a.alias.forEach(o));
    }
  }
  function l() {
    return n;
  }
  function c(a) {
    const p = _a(a, n);
    n.splice(p, 0, a), a.record.name && !Pi(a) && s.set(a.record.name, a);
  }
  function f(a, p) {
    let g, _ = {}, y, O;
    if ("name" in a && a.name) {
      if (g = s.get(a.name), !g) throw tn(he.MATCHER_NOT_FOUND, { location: a });
      O = g.record.name, _ = re(wi(p.params, g.keys.filter((w) => !w.optional).concat(g.parent ? g.parent.keys.filter((w) => w.optional) : []).map((w) => w.name)), a.params && wi(a.params, g.keys.map((w) => w.name))), y = g.stringify(_);
    } else if (a.path != null) y = a.path, g = n.find((w) => w.re.test(y)), g && (_ = g.parse(y), O = g.record.name);
    else {
      if (g = p.name ? s.get(p.name) : n.find((w) => w.re.test(p.path)), !g) throw tn(he.MATCHER_NOT_FOUND, { location: a, currentLocation: p });
      O = g.record.name, _ = re({}, p.params, a.params), y = g.stringify(_);
    }
    const I = [];
    let S = g;
    for (; S; ) I.unshift(S.record), S = S.parent;
    return { name: O, path: y, params: _, matched: I, meta: ya(I) };
  }
  e.forEach((a) => i(a));
  function u() {
    n.length = 0, s.clear();
  }
  return { addRoute: i, resolve: f, removeRoute: o, clearRoutes: u, getRoutes: l, getRecordMatcher: r };
}
function wi(e, t) {
  const n = {};
  for (const s of t) s in e && (n[s] = e[s]);
  return n;
}
function Ti(e) {
  const t = { path: e.path, redirect: e.redirect, name: e.name, meta: e.meta || {}, aliasOf: e.aliasOf, beforeEnter: e.beforeEnter, props: ma(e), children: e.children || [], instances: {}, leaveGuards: /* @__PURE__ */ new Set(), updateGuards: /* @__PURE__ */ new Set(), enterCallbacks: {}, components: "components" in e ? e.components || null : e.component && { default: e.component } };
  return Object.defineProperty(t, "mods", { value: {} }), t;
}
function ma(e) {
  const t = {}, n = e.props || false;
  if ("component" in e) t.default = n;
  else for (const s in e.components) t[s] = typeof n == "object" ? n[s] : n;
  return t;
}
function Pi(e) {
  for (; e; ) {
    if (e.record.aliasOf) return true;
    e = e.parent;
  }
  return false;
}
function ya(e) {
  return e.reduce((t, n) => re(t, n.meta), {});
}
function _a(e, t) {
  let n = 0, s = t.length;
  for (; n !== s; ) {
    const i = n + s >> 1;
    Ol(e, t[i]) < 0 ? s = i : n = i + 1;
  }
  const r = va(e);
  return r && (s = t.lastIndexOf(r, s - 1)), s;
}
function va(e) {
  let t = e;
  for (; t = t.parent; ) if (Il(t) && Ol(e, t) === 0) return t;
}
function Il({ record: e }) {
  return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
function Oi(e) {
  const t = He(_s), n = He(Tr), s = Be(() => {
    const c = Ct(e.to);
    return t.resolve(c);
  }), r = Be(() => {
    const { matched: c } = s.value, { length: f } = c, u = c[f - 1], a = n.matched;
    if (!u || !a.length) return -1;
    const p = a.findIndex(en.bind(null, u));
    if (p > -1) return p;
    const g = Ii(c[f - 2]);
    return f > 1 && Ii(u) === g && a[a.length - 1].path !== g ? a.findIndex(en.bind(null, c[f - 2])) : p;
  }), i = Be(() => r.value > -1 && Sa(n.params, s.value.params)), o = Be(() => r.value > -1 && r.value === n.matched.length - 1 && xl(n.params, s.value.params));
  function l(c = {}) {
    if (Aa(c)) {
      const f = t[Ct(e.replace) ? "replace" : "push"](Ct(e.to)).catch(En);
      return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => f), f;
    }
    return Promise.resolve();
  }
  return { route: s, href: Be(() => s.value.href), isActive: i, isExactActive: o, navigate: l };
}
function ba(e) {
  return e.length === 1 ? e[0] : e;
}
const Ea = yr({ name: "RouterLink", compatConfig: { MODE: 3 }, props: { to: { type: [String, Object], required: true }, replace: Boolean, activeClass: String, exactActiveClass: String, custom: Boolean, ariaCurrentValue: { type: String, default: "page" }, viewTransition: Boolean }, useLink: Oi, setup(e, { slots: t }) {
  const n = Pn(Oi(e)), { options: s } = He(_s), r = Be(() => ({ [Ni(e.activeClass, s.linkActiveClass, "router-link-active")]: n.isActive, [Ni(e.exactActiveClass, s.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive }));
  return () => {
    const i = t.default && ba(t.default(n));
    return e.custom ? i : xr("a", { "aria-current": n.isExactActive ? e.ariaCurrentValue : null, href: n.href, onClick: n.navigate, class: r.value }, i);
  };
} }), Ca = Ea;
function Aa(e) {
  if (!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) && !e.defaultPrevented && !(e.button !== void 0 && e.button !== 0)) {
    if (e.currentTarget && e.currentTarget.getAttribute) {
      const t = e.currentTarget.getAttribute("target");
      if (/\b_blank\b/i.test(t)) return;
    }
    return e.preventDefault && e.preventDefault(), true;
  }
}
function Sa(e, t) {
  for (const n in t) {
    const s = t[n], r = e[n];
    if (typeof s == "string") {
      if (s !== r) return false;
    } else if (!Ke(r) || r.length !== s.length || s.some((i, o) => i.valueOf() !== r[o].valueOf())) return false;
  }
  return true;
}
function Ii(e) {
  return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
const Ni = (e, t, n) => e ?? t ?? n, Ra = yr({ name: "RouterView", inheritAttrs: false, props: { name: { type: String, default: "default" }, route: Object }, compatConfig: { MODE: 3 }, setup(e, { attrs: t, slots: n }) {
  const s = He(ir), r = Be(() => e.route || s.value), i = He(Ai, 0), o = Be(() => {
    let f = Ct(i);
    const { matched: u } = r.value;
    let a;
    for (; (a = u[f]) && !a.components; ) f++;
    return f;
  }), l = Be(() => r.value.matched[o.value]);
  Hn(Ai, Be(() => o.value + 1)), Hn(ea, l), Hn(ir, r);
  const c = Kt();
  return $t(() => [c.value, l.value, e.name], ([f, u, a], [p, g, _]) => {
    u && (u.instances[a] = f, g && g !== u && f && f === p && (u.leaveGuards.size || (u.leaveGuards = g.leaveGuards), u.updateGuards.size || (u.updateGuards = g.updateGuards))), f && u && (!g || !en(u, g) || !p) && (u.enterCallbacks[a] || []).forEach((y) => y(f));
  }, { flush: "post" }), () => {
    const f = r.value, u = e.name, a = l.value, p = a && a.components[u];
    if (!p) return Mi(n.default, { Component: p, route: f });
    const g = a.props[u], _ = g ? g === true ? f.params : typeof g == "function" ? g(f) : g : null, O = xr(p, re({}, _, t, { onVnodeUnmounted: (I) => {
      I.component.isUnmounted && (a.instances[u] = null);
    }, ref: c }));
    return Mi(n.default, { Component: O, route: f }) || O;
  };
} });
function Mi(e, t) {
  if (!e) return null;
  const n = e(t);
  return n.length === 1 ? n[0] : n;
}
const xa = Ra;
function th(e) {
  const t = ga(e.routes, e), n = e.parseQuery || Xf, s = e.stringifyQuery || Ci, r = e.history, i = un(), o = un(), l = un(), c = fo(mt);
  let f = mt;
  jt && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
  const u = Ns.bind(null, (E) => "" + E), a = Ns.bind(null, Ff), p = Ns.bind(null, wn);
  function g(E, k) {
    let F, U;
    return wl(E) ? (F = t.getRecordMatcher(E), U = k) : U = E, t.addRoute(U, F);
  }
  function _(E) {
    const k = t.getRecordMatcher(E);
    k && t.removeRoute(k);
  }
  function y() {
    return t.getRoutes().map((E) => E.record);
  }
  function O(E) {
    return !!t.getRecordMatcher(E);
  }
  function I(E, k) {
    if (k = re({}, k || c.value), typeof E == "string") {
      const m = Ms(n, E, k.path), v = t.resolve({ path: m.path }, k), C = r.createHref(m.fullPath);
      return re(m, v, { params: p(v.params), hash: wn(m.hash), redirectedFrom: void 0, href: C });
    }
    let F;
    if (E.path != null) F = re({}, E, { path: Ms(n, E.path, k.path).path });
    else {
      const m = re({}, E.params);
      for (const v in m) m[v] == null && delete m[v];
      F = re({}, E, { params: a(m) }), k.params = a(k.params);
    }
    const U = t.resolve(F, k), z = E.hash || "";
    U.params = u(p(U.params));
    const h = Hf(s, re({}, E, { hash: Nf(z), path: U.path })), d = r.createHref(h);
    return re({ fullPath: h, hash: z, query: s === Ci ? Zf(E.query) : E.query || {} }, U, { redirectedFrom: void 0, href: d });
  }
  function S(E) {
    return typeof E == "string" ? Ms(n, E, c.value.path) : re({}, E);
  }
  function w(E, k) {
    if (f !== E) return tn(he.NAVIGATION_CANCELLED, { from: k, to: E });
  }
  function M(E) {
    return L(E);
  }
  function x(E) {
    return M(re(S(E), { replace: true }));
  }
  function j(E, k) {
    const F = E.matched[E.matched.length - 1];
    if (F && F.redirect) {
      const { redirect: U } = F;
      let z = typeof U == "function" ? U(E, k) : U;
      return typeof z == "string" && (z = z.includes("?") || z.includes("#") ? z = S(z) : { path: z }, z.params = {}), re({ query: E.query, hash: E.hash, params: z.path != null ? {} : E.params }, z);
    }
  }
  function L(E, k) {
    const F = f = I(E), U = c.value, z = E.state, h = E.force, d = E.replace === true, m = j(F, U);
    if (m) return L(re(S(m), { state: typeof m == "object" ? re({}, z, m.state) : z, force: h, replace: d }), k || F);
    const v = F;
    v.redirectedFrom = k;
    let C;
    return !h && kf(s, U, F) && (C = tn(he.NAVIGATION_DUPLICATED, { to: v, from: U }), We(U, U, true, false)), (C ? Promise.resolve(C) : V(v, U)).catch((b) => rt(b) ? rt(b, he.NAVIGATION_GUARD_REDIRECT) ? b : pt(b) : ee(b, v, U)).then((b) => {
      if (b) {
        if (rt(b, he.NAVIGATION_GUARD_REDIRECT)) return L(re({ replace: d }, S(b.to), { state: typeof b.to == "object" ? re({}, z, b.to.state) : z, force: h }), k || v);
      } else b = T(v, U, true, d, z);
      return J(v, U, b), b;
    });
  }
  function B(E, k) {
    const F = w(E, k);
    return F ? Promise.reject(F) : Promise.resolve();
  }
  function A(E) {
    const k = Bt.values().next().value;
    return k && typeof k.runWithContext == "function" ? k.runWithContext(E) : E();
  }
  function V(E, k) {
    let F;
    const [U, z, h] = ta(E, k);
    F = Fs(U.reverse(), "beforeRouteLeave", E, k);
    for (const m of U) m.leaveGuards.forEach((v) => {
      F.push(Et(v, E, k));
    });
    const d = B.bind(null, E, k);
    return F.push(d), Fe(F).then(() => {
      F = [];
      for (const m of i.list()) F.push(Et(m, E, k));
      return F.push(d), Fe(F);
    }).then(() => {
      F = Fs(z, "beforeRouteUpdate", E, k);
      for (const m of z) m.updateGuards.forEach((v) => {
        F.push(Et(v, E, k));
      });
      return F.push(d), Fe(F);
    }).then(() => {
      F = [];
      for (const m of h) if (m.beforeEnter) if (Ke(m.beforeEnter)) for (const v of m.beforeEnter) F.push(Et(v, E, k));
      else F.push(Et(m.beforeEnter, E, k));
      return F.push(d), Fe(F);
    }).then(() => (E.matched.forEach((m) => m.enterCallbacks = {}), F = Fs(h, "beforeRouteEnter", E, k, A), F.push(d), Fe(F))).then(() => {
      F = [];
      for (const m of o.list()) F.push(Et(m, E, k));
      return F.push(d), Fe(F);
    }).catch((m) => rt(m, he.NAVIGATION_CANCELLED) ? m : Promise.reject(m));
  }
  function J(E, k, F) {
    l.list().forEach((U) => A(() => U(E, k, F)));
  }
  function T(E, k, F, U, z) {
    const h = w(E, k);
    if (h) return h;
    const d = k === mt, m = jt ? history.state : {};
    F && (U || d ? r.replace(E.fullPath, re({ scroll: d && m && m.scroll }, z)) : r.push(E.fullPath, z)), c.value = E, We(E, k, F, d), pt();
  }
  let Q;
  function se() {
    Q || (Q = r.listen((E, k, F) => {
      if (!St.listening) return;
      const U = I(E), z = j(U, St.currentRoute.value);
      if (z) {
        L(re(z, { replace: true, force: true }), U).catch(En);
        return;
      }
      f = U;
      const h = c.value;
      jt && qf(Ei(h.fullPath, F.delta), ys()), V(U, h).catch((d) => rt(d, he.NAVIGATION_ABORTED | he.NAVIGATION_CANCELLED) ? d : rt(d, he.NAVIGATION_GUARD_REDIRECT) ? (L(re(S(d.to), { force: true }), U).then((m) => {
        rt(m, he.NAVIGATION_ABORTED | he.NAVIGATION_DUPLICATED) && !F.delta && F.type === sr.pop && r.go(-1, false);
      }).catch(En), Promise.reject()) : (F.delta && r.go(-F.delta, false), ee(d, U, h))).then((d) => {
        d = d || T(U, h, false), d && (F.delta && !rt(d, he.NAVIGATION_CANCELLED) ? r.go(-F.delta, false) : F.type === sr.pop && rt(d, he.NAVIGATION_ABORTED | he.NAVIGATION_DUPLICATED) && r.go(-1, false)), J(U, h, d);
      }).catch(En);
    }));
  }
  let ye = un(), Z = un(), q;
  function ee(E, k, F) {
    pt(E);
    const U = Z.list();
    return U.length ? U.forEach((z) => z(E, k, F)) : console.error(E), Promise.reject(E);
  }
  function nt() {
    return q && c.value !== mt ? Promise.resolve() : new Promise((E, k) => {
      ye.add([E, k]);
    });
  }
  function pt(E) {
    return q || (q = !E, se(), ye.list().forEach(([k, F]) => E ? F(E) : k()), ye.reset()), E;
  }
  function We(E, k, F, U) {
    const { scrollBehavior: z } = e;
    if (!jt || !z) return Promise.resolve();
    const h = !F && Jf(Ei(E.fullPath, 0)) || (U || !F) && history.state && history.state.scroll || null;
    return dr().then(() => z(E, k, h)).then((d) => d && $f(d)).catch((d) => ee(d, E, k));
  }
  const Oe = (E) => r.go(E);
  let Lt;
  const Bt = /* @__PURE__ */ new Set(), St = { currentRoute: c, listening: true, addRoute: g, removeRoute: _, clearRoutes: t.clearRoutes, hasRoute: O, getRoutes: y, resolve: I, options: e, push: M, replace: x, go: Oe, back: () => Oe(-1), forward: () => Oe(1), beforeEach: i.add, beforeResolve: o.add, afterEach: l.add, onError: Z.add, isReady: nt, install(E) {
    E.component("RouterLink", Ca), E.component("RouterView", xa), E.config.globalProperties.$router = St, Object.defineProperty(E.config.globalProperties, "$route", { enumerable: true, get: () => Ct(c) }), jt && !Lt && c.value === mt && (Lt = true, M(r.location).catch((U) => {
    }));
    const k = {};
    for (const U in mt) Object.defineProperty(k, U, { get: () => c.value[U], enumerable: true });
    E.provide(_s, St), E.provide(Tr, uo(k)), E.provide(ir, c);
    const F = E.unmount;
    Bt.add(E), E.unmount = function() {
      Bt.delete(E), Bt.size < 1 && (f = mt, Q && Q(), Q = null, c.value = mt, Lt = false, q = false), F();
    };
  } };
  function Fe(E) {
    return E.reduce((k, F) => k.then(() => A(F)), Promise.resolve());
  }
  return St;
}
function nh() {
  return He(_s);
}
function sh(e) {
  return He(Tr);
}
export {
  Sc as $,
  Ya as A,
  At as B,
  ve as C,
  ps as D,
  Po as E,
  Te as F,
  Oo as G,
  is as H,
  hr as I,
  br as J,
  os as K,
  gc as L,
  Wi as M,
  ae as N,
  $l as O,
  pe as P,
  $i as Q,
  Oa as R,
  Ta as S,
  Da as T,
  Pa as U,
  Ct as V,
  Xa as W,
  Za as X,
  Ba as Y,
  qn as Z,
  qs as _,
  ks as a,
  th as a0,
  eh as a1,
  za as a2,
  Ka as a3,
  nl as a4,
  Ru as a5,
  Kl as a6,
  ka as a7,
  Qa as a8,
  Fa as a9,
  Ha as aa,
  Wa as ab,
  nh as ac,
  Ja as ad,
  X as ae,
  Va as af,
  Ua as ag,
  Ga as ah,
  La as ai,
  wa as aj,
  Au as ak,
  sh as al,
  Io as b,
  Be as c,
  Hc as d,
  Pn as e,
  Fc as f,
  Ft as g,
  Lc as h,
  He as i,
  Su as j,
  yr as k,
  Na as l,
  xr as m,
  dr as n,
  vr as o,
  Hn as p,
  ja as q,
  Kt as r,
  xu as s,
  Ia as t,
  zt as u,
  qa as v,
  $t as w,
  fo as x,
  Ma as y,
  $a as z
};

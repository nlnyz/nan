import { a1 as Te, aw as Me, a2 as Ie, aB as Ce, bq as Ve, ax as Pe, a9 as J, aZ as ve, aE as me, aD as L, ai as ge, br as De, bs as Re, aF as Le, aG as Ne, bt as We, a4 as we, aP as je, ba as ze, aS as Ee, a6 as Ae, al as xe, am as He, an as Ge, ak as qe, a3 as Se, aa as V, aW as ue, aX as Ue, ac as ye, bu as N, aL as Xe, ae as ke, aH as Ze, af as $e, aN as Qe, aQ as Ye, a_ as Fe, b0 as fe, a$ as se, aC as oe, bv as K } from "./astral3d-C-LuXrgB.js";
const Je = /^def\s+(?:(\w+)\s+)?"?([^"]+)"?$/, Ke = /^string\s+(\w+)$/, et = /^(?:uniform\s+)?(\w+(?:\[\])?)\s+(.+)$/, pe = Symbol("valueMetadata"), de = { Attribute: 1, Prim: 6, Relationship: 8 };
class tt {
  parseText(e) {
    e = this._preprocess(e);
    const t = {}, n = e.split(`
`);
    let s = null, r = t;
    const i = [t];
    for (const a of n) if (a.includes("=")) {
      const l = this._findAssignmentOperator(a);
      if (l === -1) {
        s = a.trim();
        continue;
      }
      const u = a.slice(0, l).trim(), o = a.slice(l + 1).trim();
      if (o.endsWith("{")) {
        const c = {};
        i.push(c), r[u] = c, r = c;
      } else if (o.endsWith("(")) {
        const c = o.slice(0, -1).trim();
        r[u] = c;
        const f = {};
        r[pe] === void 0 && (r[pe] = {}), r[pe][u] = f, i.push(f), r = f;
      } else r[u] = o;
    } else if (a.includes(":") && !a.includes("=")) {
      const l = a.indexOf(":"), u = a.slice(0, l).trim(), o = a.slice(l + 1).trim();
      /^-?[\d.]+$/.test(u) && (r[u] = o);
    } else if (a.endsWith("{")) {
      s = a.slice(0, -1).trim() || s;
      const l = r[s] || {};
      i.push(l), r[s] = l, r = l;
    } else if (a.endsWith("}")) {
      if (i.pop(), i.length === 0) continue;
      r = i[i.length - 1];
    } else if (a.endsWith("(")) {
      const l = {};
      i.push(l), s = a.split("(")[0].trim() || s, r[s] = l, r = l;
    } else a.endsWith(")") ? (i.pop(), r = i[i.length - 1]) : a.trim() && (s = a.trim());
    return t;
  }
  _preprocess(e) {
    e = this._stripBlockComments(e), e = this._collapseTripleQuotedStrings(e);
    const t = e.split(`
`), n = [];
    let s = false, r = 0, i = 0, a = "";
    for (let l = 0; l < t.length; l++) {
      let u = t[l];
      u = this._stripInlineComment(u);
      const o = u.trim();
      if (s) {
        a += " " + o;
        for (const c of o) c === "[" ? r++ : c === "]" ? r-- : c === "(" && r > 0 ? i++ : c === ")" && r > 0 && i--;
        r === 0 && i === 0 && (n.push(a), a = "", s = false);
      } else {
        if (o.includes("=")) {
          const c = this._findAssignmentOperator(o);
          if (c !== -1) {
            const f = o.slice(c + 1).trim();
            let h = 0, p = 0;
            for (const d of f) d === "[" ? h++ : d === "]" && p++;
            if (h > p) {
              s = true, r = h - p, i = 0, a = o;
              continue;
            }
          }
        }
        n.push(o);
      }
    }
    return n.join(`
`);
  }
  _stripBlockComments(e) {
    const t = /\/\*|"""|'''|["']/g;
    let n = "", s = 0;
    for (; s < e.length; ) {
      t.lastIndex = s;
      const r = t.exec(e);
      if (r === null) {
        n += e.slice(s);
        break;
      }
      const i = r.index, a = r[0];
      if (a === "/*") {
        n += e.slice(s, i);
        const l = e.indexOf("*/", i + 2);
        s = l === -1 ? e.length : l + 2;
      } else {
        const l = this._findStringEnd(e, i, a);
        n += e.slice(s, l), s = l;
      }
    }
    return n;
  }
  _findStringEnd(e, t, n) {
    if (n.length === 3) {
      const s = e.indexOf(n, t + 3);
      return s === -1 ? e.length : s + 3;
    }
    for (let s = t + 1; s < e.length; s++) {
      const r = e[s];
      if (r === "\\") s++;
      else {
        if (r === n) return s + 1;
        if (r === `
`) return s;
      }
    }
    return e.length;
  }
  _collapseTripleQuotedStrings(e) {
    const t = /'''|"""/g;
    let n = "", s = 0;
    for (; s < e.length; ) {
      t.lastIndex = s;
      const r = t.exec(e);
      if (r === null) {
        n += e.slice(s);
        break;
      }
      const i = r.index, a = r[0];
      n += e.slice(s, i);
      const l = e.indexOf(a, i + 3), u = e.slice(i + 3, l === -1 ? e.length : l);
      if (n += a + u.replace(/\r/g, "").replace(/\n/g, "\\n"), l === -1) break;
      n += a, s = l + 3;
    }
    return n;
  }
  _stripInlineComment(e) {
    if (e.trim().startsWith("#usda")) return e;
    let t = false, n = null, s = false;
    for (let r = 0; r < e.length; r++) {
      const i = e[r];
      if (s) {
        s = false;
        continue;
      }
      if (i === "\\") {
        s = true;
        continue;
      }
      if (!t && (i === '"' || i === "'")) t = true, n = i;
      else if (t && i === n) t = false, n = null;
      else if (!t && i === "#") return e.slice(0, r).trimEnd();
    }
    return e;
  }
  _findAssignmentOperator(e) {
    let t = false, n = null, s = false;
    for (let r = 0; r < e.length; r++) {
      const i = e[r];
      if (s) {
        s = false;
        continue;
      }
      if (i === "\\") {
        s = true;
        continue;
      }
      if (!t && (i === '"' || i === "'")) t = true, n = i;
      else if (t && i === n) t = false, n = null;
      else if (!t && i === "=") return r;
    }
    return -1;
  }
  parseData(e) {
    const t = this.parseText(e), n = {}, s = {};
    if ("#usda 1.0" in t) {
      const i = t["#usda 1.0"];
      i.upAxis && (s.upAxis = i.upAxis.replace(/"/g, "")), i.defaultPrim && (s.defaultPrim = i.defaultPrim.replace(/"/g, "")), i.metersPerUnit !== void 0 && (s.metersPerUnit = parseFloat(i.metersPerUnit)), i.framesPerSecond !== void 0 && (s.framesPerSecond = parseFloat(i.framesPerSecond)), i.timeCodesPerSecond !== void 0 && (s.timeCodesPerSecond = parseFloat(i.timeCodesPerSecond));
    }
    n["/"] = { specType: de.Prim, fields: s };
    const r = (i, a) => {
      const l = [];
      for (const u in i) {
        if (u === "#usda 1.0" || u === "variants") continue;
        const o = u.match(Je);
        if (o) {
          const c = o[1] || "", f = o[2], h = a === "/" ? "/" + f : a + "/" + f;
          l.push(f);
          const p = { typeName: c }, d = i[u];
          this._extractPrimData(d, h, p, n, de), n[h] = { specType: de.Prim, fields: p }, r(d, h);
        }
      }
      l.length > 0 && n[a] && (n[a].fields.primChildren = l);
    };
    return r(t, "/"), this._inferSkelElementSize(n), { specsByPath: n };
  }
  _inferSkelElementSize(e) {
    for (const t in e) {
      const n = e[t];
      if (n.specType !== de.Prim || n.fields.typeName !== "Mesh") continue;
      const s = e[t + ".points"];
      if (!s || !s.fields.default) continue;
      const r = s.fields.default.length / 3;
      r !== 0 && (this._inferElementSize(e[t + ".primvars:skel:jointIndices"], r), this._inferElementSize(e[t + ".primvars:skel:jointWeights"], r));
    }
  }
  _inferElementSize(e, t) {
    if (!e || e.fields.elementSize !== void 0 || !e.fields.default) return;
    const n = e.fields.default.length;
    n > 0 && n % t === 0 && (e.fields.elementSize = n / t);
  }
  _extractPrimData(e, t, n, s, r) {
    var i;
    if (!(!e || typeof e != "object")) for (const a in e) {
      if (a.startsWith("def ")) continue;
      if (a === "prepend references") {
        n.references = [e[a]];
        continue;
      }
      if (a === "payload") {
        n.payload = e[a];
        continue;
      }
      if (a === "variants") {
        const u = {}, o = e[a];
        for (const c in o) {
          const f = c.match(Ke);
          if (f) {
            const h = f[1], p = o[c].replace(/"/g, "");
            u[h] = p;
          }
        }
        Object.keys(u).length > 0 && (n.variantSelection = u);
        continue;
      }
      if (a.startsWith("rel ")) {
        const u = a.slice(4), o = t + "." + u, c = e[a].replace(/[<>]/g, ""), f = (i = e[pe]) == null ? void 0 : i[a], h = { targetPaths: [c] };
        (f == null ? void 0 : f.bindMaterialAs) !== void 0 && (h.bindMaterialAs = this._parseString(String(f.bindMaterialAs).trim())), s[o] = { specType: r.Relationship, fields: h };
        continue;
      }
      if (a.includes("xformOpOrder")) {
        const u = e[a].replace(/[\[\]]/g, "").split(",").map((o) => o.trim().replace(/"/g, ""));
        n.xformOpOrder = u;
        continue;
      }
      const l = a.match(et);
      if (l) {
        const u = l[1], o = l[2], c = e[a];
        if (o.endsWith(".connect")) {
          const f = o.slice(0, -8), h = t + "." + f;
          let p = String(c).trim();
          p.startsWith("<") && (p = p.slice(1)), p.endsWith(">") && (p = p.slice(0, -1)), s[h] || (s[h] = { specType: r.Attribute, fields: { typeName: u } }), s[h].fields.connectionPaths = [p];
          continue;
        }
        if (o.endsWith(".timeSamples") && typeof c == "object") {
          const f = o.slice(0, -12), h = t + "." + f, p = [], d = [];
          for (const _ in c) {
            const P = parseFloat(_);
            isNaN(P) || (p.push(P), d.push(this._parseAttributeValue(u, c[_])));
          }
          const m = p.map((_, P) => ({ t: _, v: d[P] })).sort((_, P) => _.t - P.t);
          s[h] = { specType: r.Attribute, fields: { timeSamples: { times: m.map((_) => _.t), values: m.map((_) => _.v) }, typeName: u } };
        } else {
          const f = this._parseAttributeValue(u, c), h = t + "." + o;
          s[h] ? (s[h].fields.default = f, s[h].fields.typeName = u) : s[h] = { specType: r.Attribute, fields: { default: f, typeName: u } };
        }
      }
    }
  }
  _parseAttributeValue(e, t) {
    if (t == null) return;
    const n = String(t).trim();
    if (e.endsWith("[]")) {
      let s;
      try {
        let r = n.replace(/\(/g, "[").replace(/\)/g, "]");
        r.endsWith(",") && (r = r.slice(0, -1));
        const i = JSON.parse(r);
        s = Array.isArray(i) && Array.isArray(i[0]) ? i.flat() : i;
      } catch {
        s = n.replace(/[\[\]]/g, "").split(",").map((r) => {
          const i = r.trim(), a = parseFloat(i);
          return isNaN(a) ? i.replace(/"/g, "") : a;
        });
      }
      if (e.startsWith("quat")) for (let r = 0; r < s.length; r += 4) {
        const i = s[r];
        s[r] = s[r + 1], s[r + 1] = s[r + 2], s[r + 2] = s[r + 3], s[r + 3] = i;
      }
      return s;
    }
    if (e.includes("3") || e.includes("2") || e.includes("4")) return n.replace(/[()]/g, "").split(",").map((s) => parseFloat(s.trim()));
    if (e.startsWith("quat")) {
      const s = n.replace(/[()]/g, "").split(",").map((r) => parseFloat(r.trim()));
      return [s[1], s[2], s[3], s[0]];
    }
    return e.includes("matrix") ? n.replace(/[()]/g, "").split(",").map((s) => parseFloat(s.trim())) : e === "float" || e === "double" || e === "int" ? parseFloat(n) : e === "string" || e === "token" ? this._parseString(n) : e === "asset" ? n.replace(/@/g, "").replace(/"/g, "") : this._parseString(n);
  }
  _parseString(e) {
    (e.startsWith('"') && e.endsWith('"') || e.startsWith("'") && e.endsWith("'")) && (e = e.slice(1, -1));
    let t = "", n = 0;
    for (; n < e.length; ) if (e[n] === "\\" && n + 1 < e.length) {
      const s = e[n + 1];
      switch (s) {
        case "n":
          t += `
`;
          break;
        case "t":
          t += "	";
          break;
        case "r":
          t += "\r";
          break;
        case "\\":
          t += "\\";
          break;
        case '"':
          t += '"';
          break;
        case "'":
          t += "'";
          break;
        default:
          t += s;
          break;
      }
      n += 2;
    } else t += e[n], n++;
    return t;
  }
}
const _e = new TextDecoder(), Oe = new Float32Array(32);
for (let F = 0; F < 32; F++) Oe[F] = Math.pow(2, F - 15);
const st = Math.pow(2, -14), b = { Invalid: 0, Bool: 1, UChar: 2, Int: 3, UInt: 4, Int64: 5, UInt64: 6, Half: 7, Float: 8, Double: 9, String: 10, Token: 11, AssetPath: 12, Matrix2d: 13, Matrix3d: 14, Matrix4d: 15, Quatd: 16, Quatf: 17, Quath: 18, Vec2d: 19, Vec2f: 20, Vec2h: 21, Vec2i: 22, Vec3d: 23, Vec3f: 24, Vec3h: 25, Vec3i: 26, Vec4d: 27, Vec4f: 28, Vec4i: 30, Dictionary: 31, TokenListOp: 32, StringListOp: 33, PathListOp: 34, IntListOp: 36, Int64ListOp: 37, UIntListOp: 38, UInt64ListOp: 39, PathVector: 40, TokenVector: 41, Specifier: 42, Permission: 43, Variability: 44, VariantSelectionMap: 45, TimeSamples: 46, DoubleVector: 48 }, nt = 4294967295, rt = 105, it = 116;
function Be(F, e, t, n, s, r) {
  for (; e < t; ) {
    const i = F[e++];
    if (e > t) break;
    let a = i >> 4;
    if (a === 15) {
      let c;
      do {
        if (e >= t) break;
        c = F[e++], a += c;
      } while (c === 255 && e < t);
    }
    if (a > 0) {
      e + a > t && (a = t - e);
      for (let c = 0; c < a && !(s >= r); c++) n[s++] = F[e++];
    }
    if (e >= t || e + 2 > t) break;
    const l = F[e++] | F[e++] << 8;
    if (l === 0) break;
    let u = (i & 15) + 4;
    if (u === 19) {
      let c;
      do {
        if (e >= t) break;
        c = F[e++], u += c;
      } while (c === 255 && e < t);
    }
    const o = s - l;
    if (o < 0) break;
    for (let c = 0; c < u && !(s >= r); c++) n[s++] = n[o + c];
  }
  return s;
}
function be(F, e) {
  const t = new Uint8Array(e), n = F[0];
  if (n === 0) return Be(F, 1, F.length, t, 0, e), t;
  {
    let s = 1;
    const r = [];
    for (let l = 0; l < n; l++) {
      const u = (F[s] | F[s + 1] << 8 | F[s + 2] << 16 | F[s + 3] << 24) >>> 0;
      r.push(u), s += 4;
    }
    let i = s, a = 0;
    for (let l = 0; l < n; l++) {
      const u = r[l], o = Math.min(65536, e - a);
      Be(F, i, i + u, t, a, a + o), i += u, a += o;
    }
    return t;
  }
}
function E(F, e) {
  const t = e * 4 + (e * 2 + 7 >> 3) + 4, n = be(new Uint8Array(F), t);
  return at(n, e);
}
function at(F, e) {
  const t = new DataView(F.buffer, F.byteOffset, F.byteLength);
  let n = 0;
  const s = t.getInt32(n, true);
  n += 4;
  const r = e * 2 + 7 >> 3, i = n, a = n + r, l = new Int32Array(e);
  let u = 0, o = i, c = a;
  for (let f = 0; f < e; ) {
    const h = F[o++];
    for (let p = 0; p < 4 && f < e; p++, f++) {
      const d = h >> p * 2 & 3;
      let m = 0;
      switch (d) {
        case 0:
          m = s;
          break;
        case 1:
          m = t.getInt8(c), c += 1;
          break;
        case 2:
          m = t.getInt16(c, true), c += 2;
          break;
        case 3:
          m = t.getInt32(c, true), c += 4;
          break;
      }
      u += m, l[f] = u;
    }
  }
  return l;
}
class ot {
  constructor(e) {
    this.buffer = e, this.view = new DataView(e), this.offset = 0;
  }
  seek(e) {
    this.offset = e;
  }
  tell() {
    return this.offset;
  }
  readUint8() {
    const e = this.view.getUint8(this.offset);
    return this.offset += 1, e;
  }
  readInt8() {
    const e = this.view.getInt8(this.offset);
    return this.offset += 1, e;
  }
  readUint16() {
    const e = this.view.getUint16(this.offset, true);
    return this.offset += 2, e;
  }
  readInt16() {
    const e = this.view.getInt16(this.offset, true);
    return this.offset += 2, e;
  }
  readUint32() {
    const e = this.view.getUint32(this.offset, true);
    return this.offset += 4, e;
  }
  readInt32() {
    const e = this.view.getInt32(this.offset, true);
    return this.offset += 4, e;
  }
  readUint64() {
    const e = this.view.getUint32(this.offset, true), t = this.view.getUint32(this.offset + 4, true);
    return this.offset += 8, t * 4294967296 + e;
  }
  readInt64() {
    const e = this.view.getUint32(this.offset, true), t = this.view.getInt32(this.offset + 4, true);
    return this.offset += 8, t * 4294967296 + e;
  }
  readFloat32() {
    const e = this.view.getFloat32(this.offset, true);
    return this.offset += 4, e;
  }
  readFloat64() {
    const e = this.view.getFloat64(this.offset, true);
    return this.offset += 8, e;
  }
  readBytes(e) {
    const t = new Uint8Array(this.buffer, this.offset, e);
    return this.offset += e, t;
  }
  readString(e) {
    const t = this.readBytes(e);
    let n = 0;
    for (; n < e && t[n] !== 0; ) n++;
    return _e.decode(t.subarray(0, n));
  }
}
class le {
  constructor(e, t) {
    this.lo = e, this.hi = t;
  }
  get isArray() {
    return (this.hi & 2147483648) !== 0;
  }
  get isInlined() {
    return (this.hi & 1073741824) !== 0;
  }
  get isCompressed() {
    return (this.hi & 536870912) !== 0;
  }
  get typeEnum() {
    return this.hi >> 16 & 255;
  }
  get payload() {
    return this.lo + (this.hi & 65535) * 4294967296;
  }
  getInlinedValue() {
    return this.lo;
  }
}
class lt {
  parseData(e) {
    this.buffer = e instanceof ArrayBuffer ? e : e.buffer, this.reader = new ot(this.buffer), this.version = { major: 0, minor: 0, patch: 0 }, this._conversionBuffer = new ArrayBuffer(4), this._conversionView = new DataView(this._conversionBuffer), this._readBootstrap(), this._readTOC(), this._readTokens(), this._readStrings(), this._readFields(), this._readFieldSets(), this._readPaths(), this._readSpecs(), this.specsByPath = {};
    for (const t of this.specs) {
      const n = this.paths[t.pathIndex];
      if (!n) continue;
      const s = this._getFieldsForSpec(t);
      this.specsByPath[n] = { specType: t.specType, fields: s };
    }
    return { specsByPath: this.specsByPath };
  }
  _readBootstrap() {
    const e = this.reader;
    if (e.seek(0), e.readString(8) !== "PXR-USDC") throw new Error("THREE.USDCParser: Not a valid USDC file.");
    this.version.major = e.readUint8(), this.version.minor = e.readUint8(), this.version.patch = e.readUint8(), e.readBytes(5), this.tocOffset = e.readUint64();
  }
  _readTOC() {
    const e = this.reader;
    e.seek(this.tocOffset);
    const t = e.readUint64();
    this.sections = {};
    for (let n = 0; n < t; n++) {
      const s = e.readString(16), r = e.readUint64(), i = e.readUint64();
      this.sections[s] = { start: r, size: i };
    }
  }
  _readTokens() {
    const e = this.sections.TOKENS;
    if (!e) return;
    const t = this.reader;
    t.seek(e.start);
    const n = t.readUint64();
    if (this.tokens = [], this.version.major === 0 && this.version.minor < 4) {
      const s = t.readUint64(), r = t.readBytes(s);
      let i = 0;
      for (let a = 0; a < n; a++) {
        let l = i;
        for (; l < r.length && r[l] !== 0; ) l++;
        this.tokens.push(_e.decode(r.subarray(i, l))), i = l + 1;
      }
    } else {
      const s = t.readUint64(), r = t.readUint64(), i = t.readBytes(r), a = be(i, s);
      let l = 0;
      for (let u = 0; u < n; u++) {
        let o = l;
        for (; o < a.length && a[o] !== 0; ) o++;
        this.tokens.push(_e.decode(a.subarray(l, o))), l = o + 1;
      }
    }
  }
  _readStrings() {
    const e = this.sections.STRINGS;
    if (!e) {
      this.strings = [];
      return;
    }
    const t = this.reader;
    t.seek(e.start);
    const n = t.readUint64();
    this.strings = [];
    for (let s = 0; s < n; s++) this.strings.push(t.readUint32());
  }
  _readFields() {
    const e = this.sections.FIELDS;
    if (!e) return;
    const t = this.reader;
    if (t.seek(e.start), this.fields = [], this.version.major === 0 && this.version.minor < 4) {
      const n = Math.floor(e.size / 12);
      for (let s = 0; s < n; s++) {
        const r = t.readUint32(), i = t.readUint32(), a = t.readUint32();
        this.fields.push({ tokenIndex: r, valueRep: new le(i, a) });
      }
    } else {
      const n = t.readUint64(), s = t.readUint64(), r = t.readBytes(s), i = E(r.buffer.slice(r.byteOffset, r.byteOffset + s), n), a = t.readUint64(), l = t.readBytes(a), u = be(l, n * 8), o = new DataView(u.buffer, u.byteOffset, u.byteLength);
      for (let c = 0; c < n; c++) {
        const f = o.getUint32(c * 8, true), h = o.getUint32(c * 8 + 4, true);
        this.fields.push({ tokenIndex: i[c], valueRep: new le(f, h) });
      }
    }
  }
  _readFieldSets() {
    const e = this.sections.FIELDSETS;
    if (!e) return;
    const t = this.reader;
    if (t.seek(e.start), this.fieldSets = [], this.version.major === 0 && this.version.minor < 4) {
      const n = Math.floor(e.size / 4);
      for (let s = 0; s < n; s++) this.fieldSets.push(t.readUint32());
    } else {
      const n = t.readUint64(), s = t.readUint64(), r = t.readBytes(s), i = E(r.buffer.slice(r.byteOffset, r.byteOffset + s), n);
      for (let a = 0; a < n; a++) this.fieldSets.push(i[a]);
    }
  }
  _readPaths() {
    const e = this.sections.PATHS;
    if (!e) return;
    const t = this.reader;
    t.seek(e.start);
    const n = t.readUint64();
    if (this.paths = new Array(n).fill(""), this.version.major === 0 && this.version.minor < 4) this._readPathsRecursive("");
    else {
      t.readUint64();
      const s = t.readUint64(), r = t.readBytes(s), i = E(r.buffer.slice(r.byteOffset, r.byteOffset + s), n), a = t.readUint64(), l = t.readBytes(a), u = E(l.buffer.slice(l.byteOffset, l.byteOffset + a), n), o = t.readUint64(), c = t.readBytes(o), f = E(c.buffer.slice(c.byteOffset, c.byteOffset + o), n);
      this._buildPathsFromCompressed(i, u, f);
    }
  }
  _readPathsRecursive(e, t = 0) {
    const n = this.reader;
    if (t > 1e3) return;
    const s = n.readUint32(), r = n.readUint32(), i = n.readUint8(), a = (i & 1) !== 0, l = (i & 2) !== 0, u = (i & 4) !== 0;
    let o;
    if (e === "") o = "/";
    else {
      const c = this.tokens[r] || "";
      u ? o = e + "." + c : o = e === "/" ? "/" + c : e + "/" + c;
    }
    if (this.paths[s] = o, a && l) {
      const c = n.readUint64();
      this._readPathsRecursive(o, t + 1), n.seek(c), this._readPathsRecursive(e, t + 1);
    } else a ? this._readPathsRecursive(o, t + 1) : l && this._readPathsRecursive(e, t + 1);
  }
  _buildPathsFromCompressed(e, t, n) {
    const s = (r, i) => {
      let a = r;
      for (; a < e.length; ) {
        const l = a++, u = e[l], o = t[l], c = n[l];
        let f;
        if (i === "") f = "/", i = f;
        else {
          const d = this.tokens[Math.abs(o)] || "";
          o < 0 ? f = i + "." + d : f = i === "/" ? "/" + d : i + "/" + d;
        }
        this.paths[u] = f;
        const h = c > 0 || c === -1, p = c >= 0;
        if (h) {
          if (p) {
            const d = l + c;
            s(d, i);
          }
          i = f;
        } else if (!p) break;
      }
    };
    s(0, "");
  }
  _readSpecs() {
    const e = this.sections.SPECS;
    if (!e) return;
    const t = this.reader;
    if (t.seek(e.start), this.specs = [], this.version.major === 0 && this.version.minor < 4) {
      const n = this.version.minor === 0 && this.version.patch === 1 ? 16 : 12, s = Math.floor(e.size / n);
      for (let r = 0; r < s; r++) {
        const i = t.readUint32(), a = t.readUint32(), l = t.readUint32();
        n === 16 && t.readUint32(), this.specs.push({ pathIndex: i, fieldSetIndex: a, specType: l });
      }
    } else {
      const n = t.readUint64(), s = t.readUint64(), r = t.readBytes(s), i = E(r.buffer.slice(r.byteOffset, r.byteOffset + s), n), a = t.readUint64(), l = t.readBytes(a), u = E(l.buffer.slice(l.byteOffset, l.byteOffset + a), n), o = t.readUint64(), c = t.readBytes(o), f = E(c.buffer.slice(c.byteOffset, c.byteOffset + o), n);
      for (let h = 0; h < n; h++) this.specs.push({ pathIndex: i[h], fieldSetIndex: u[h], specType: f[h] });
    }
  }
  _readValue(e) {
    const t = e.typeEnum, n = e.isArray, s = e.isInlined;
    if (t === b.TimeSamples) return this._readTimeSamples(e);
    if (s) return this._readInlinedValue(e);
    const r = e.payload;
    if (r === 0 && n) return [];
    if (r < 0 || r >= this.buffer.byteLength) throw new RangeError("USDCParser: Invalid payload offset " + r + " for type " + t + ".");
    const i = this.reader.tell();
    this.reader.seek(r);
    let a;
    return n ? a = this._readArrayValue(e) : a = this._readScalarValue(t), this.reader.seek(i), a;
  }
  _readInlinedValue(e) {
    const t = e.typeEnum, n = e.getInlinedValue(), s = this._conversionView;
    switch (t) {
      case b.Bool:
        return n !== 0;
      case b.UChar:
        return n & 255;
      case b.Int:
      case b.UInt:
        return n;
      case b.Float:
        return s.setUint32(0, n, true), s.getFloat32(0, true);
      case b.Double:
        return s.setUint32(0, n, true), s.getFloat32(0, true);
      case b.Token:
        return this.tokens[n] || "";
      case b.String:
        return this.tokens[this.strings[n]] || "";
      case b.AssetPath:
        return this.tokens[n] || "";
      case b.Specifier:
        return n;
      case b.Permission:
      case b.Variability:
        return n;
      case b.Vec2h:
        return s.setUint32(0, n, true), [this._halfToFloat(s.getUint16(0, true)), this._halfToFloat(s.getUint16(2, true))];
      case b.Vec2f:
      case b.Vec2i:
        return s.setUint32(0, n, true), [s.getInt8(0), s.getInt8(1)];
      case b.Vec3f:
      case b.Vec3i:
        return s.setUint32(0, n, true), [s.getInt8(0), s.getInt8(1), s.getInt8(2)];
      case b.Vec4f:
      case b.Vec4i:
        return s.setUint32(0, n, true), [s.getInt8(0), s.getInt8(1), s.getInt8(2), s.getInt8(3)];
      case b.Matrix2d: {
        s.setUint32(0, n, true);
        const r = s.getInt8(0), i = s.getInt8(1);
        return [r, 0, 0, i];
      }
      case b.Matrix3d: {
        s.setUint32(0, n, true);
        const r = s.getInt8(0), i = s.getInt8(1), a = s.getInt8(2);
        return [r, 0, 0, 0, i, 0, 0, 0, a];
      }
      case b.Matrix4d: {
        s.setUint32(0, n, true);
        const r = s.getInt8(0), i = s.getInt8(1), a = s.getInt8(2), l = s.getInt8(3);
        return [r, 0, 0, 0, 0, i, 0, 0, 0, 0, a, 0, 0, 0, 0, l];
      }
      default:
        return n;
    }
  }
  _readTimeSamples(e) {
    const t = this.reader, n = e.payload, s = t.tell();
    t.seek(n);
    const r = t.tell(), i = t.readInt64();
    t.seek(r + i);
    const a = t.readUint32(), l = t.readUint32(), u = new le(a, l), o = this._readValue(u), c = r + i + 8;
    t.seek(c);
    const f = t.tell(), h = t.readInt64();
    t.seek(f + h);
    const p = t.readUint64(), d = [];
    for (let _ = 0; _ < p; _++) {
      const P = t.readUint32(), g = t.readUint32();
      d.push(new le(P, g));
    }
    const m = [];
    for (let _ = 0; _ < p; _++) m.push(this._readValue(d[_]));
    return t.seek(s), { times: o instanceof Float64Array ? Array.from(o) : Array.isArray(o) ? o : [o], values: m };
  }
  _readScalarValue(e) {
    const t = this.reader;
    switch (e) {
      case b.Invalid:
        return null;
      case b.Bool:
        return t.readUint8() !== 0;
      case b.UChar:
        return t.readUint8();
      case b.Int:
        return t.readInt32();
      case b.UInt:
        return t.readUint32();
      case b.Int64:
        return t.readInt64();
      case b.UInt64:
        return t.readUint64();
      case b.Half:
        return this._readHalf();
      case b.Float:
        return t.readFloat32();
      case b.Double:
        return t.readFloat64();
      case b.String:
      case b.Token: {
        const n = t.readUint32();
        return this.tokens[n] || "";
      }
      case b.AssetPath: {
        const n = t.readUint32();
        return this.tokens[n] || "";
      }
      case b.Vec2f:
        return [t.readFloat32(), t.readFloat32()];
      case b.Vec2d:
        return [t.readFloat64(), t.readFloat64()];
      case b.Vec2i:
        return [t.readInt32(), t.readInt32()];
      case b.Vec3f:
        return [t.readFloat32(), t.readFloat32(), t.readFloat32()];
      case b.Vec3d:
        return [t.readFloat64(), t.readFloat64(), t.readFloat64()];
      case b.Vec3i:
        return [t.readInt32(), t.readInt32(), t.readInt32()];
      case b.Vec4f:
        return [t.readFloat32(), t.readFloat32(), t.readFloat32(), t.readFloat32()];
      case b.Vec4d:
        return [t.readFloat64(), t.readFloat64(), t.readFloat64(), t.readFloat64()];
      case b.Quatf:
        return [t.readFloat32(), t.readFloat32(), t.readFloat32(), t.readFloat32()];
      case b.Quatd:
        return [t.readFloat64(), t.readFloat64(), t.readFloat64(), t.readFloat64()];
      case b.Matrix4d: {
        const n = [];
        for (let s = 0; s < 16; s++) n.push(t.readFloat64());
        return n;
      }
      case b.TokenVector: {
        const n = t.readUint64(), s = [];
        for (let r = 0; r < n; r++) {
          const i = t.readUint32();
          s.push(this.tokens[i] || "");
        }
        return s;
      }
      case b.PathVector: {
        const n = t.readUint64(), s = [];
        for (let r = 0; r < n; r++) {
          const i = t.readUint32();
          s.push(this.paths[i] || "");
        }
        return s;
      }
      case b.DoubleVector: {
        const n = t.readUint64(), s = new Float64Array(n);
        for (let r = 0; r < n; r++) s[r] = t.readFloat64();
        return s;
      }
      case b.Dictionary: {
        const n = t.readUint64(), s = {};
        for (let r = 0; r < n; r++) {
          const i = t.readUint32(), a = this.tokens[i], l = t.position, u = t.readInt64(), o = l + u, c = t.position;
          t.position = o;
          const f = t.readUint64(), h = new le(f);
          let p = null;
          h.isInlined ? p = this._readInlinedValue(h) : h.isArray ? (t.position = h.payload, p = this._readArrayValue(h)) : (t.position = h.payload, p = this._readScalarValue(h.typeEnum)), t.position = c, a !== void 0 && p !== null && (s[a] = p);
        }
        return s;
      }
      case b.TokenListOp:
      case b.StringListOp:
      case b.IntListOp:
      case b.Int64ListOp:
      case b.UIntListOp:
      case b.UInt64ListOp:
        return null;
      case b.PathListOp: {
        const n = t.readUint8(), s = (n & 2) !== 0, r = (n & 4) !== 0, i = (n & 8) !== 0, a = (n & 16) !== 0, l = (n & 32) !== 0, u = (n & 64) !== 0, o = () => {
          const d = t.readUint64(), m = [];
          for (let _ = 0; _ < d; _++) {
            const P = t.readUint32();
            m.push(this.paths[P]);
          }
          return m;
        };
        let c = null, f = null, h = null, p = null;
        return s && (c = o()), r && (f = o()), l && (h = o()), u && (p = o()), i && o(), a && o(), h && h.length > 0 ? h : c && c.length > 0 ? c : p && p.length > 0 ? p : f && f.length > 0 ? f : null;
      }
      case b.VariantSelectionMap: {
        const n = t.readUint64(), s = {};
        for (let r = 0; r < n; r++) {
          const i = t.readUint32(), a = t.readUint32(), l = this.tokens[this.strings[i]], u = this.tokens[this.strings[a]];
          l && u && (s[l] = u);
        }
        return s;
      }
      default:
        return console.warn("USDCParser: Unsupported scalar type", e), null;
    }
  }
  _readArrayValue(e) {
    const t = this.reader, n = e.typeEnum, s = e.isCompressed;
    let r;
    if (this.version.major === 0 && this.version.minor < 7 ? r = t.readUint32() : r = t.readUint64(), !Number.isSafeInteger(r) || r < 0) throw new RangeError("USDCParser: Invalid array size " + r + " for type " + n + ".");
    if (r > 2147483647) throw new RangeError("USDCParser: Array size " + r + " exceeds implementation limits.");
    if (r === 0) return [];
    if (s) return this._readCompressedArray(n, r);
    switch (n) {
      case b.Int: {
        const i = new Int32Array(r);
        for (let a = 0; a < r; a++) i[a] = t.readInt32();
        return i;
      }
      case b.UInt: {
        const i = new Uint32Array(r);
        for (let a = 0; a < r; a++) i[a] = t.readUint32();
        return i;
      }
      case b.Float: {
        const i = new Float32Array(r);
        for (let a = 0; a < r; a++) i[a] = t.readFloat32();
        return i;
      }
      case b.Double: {
        const i = new Float64Array(r);
        for (let a = 0; a < r; a++) i[a] = t.readFloat64();
        return i;
      }
      case b.Vec2f: {
        const i = new Float32Array(r * 2);
        for (let a = 0; a < r * 2; a++) i[a] = t.readFloat32();
        return i;
      }
      case b.Vec3f: {
        const i = new Float32Array(r * 3);
        for (let a = 0; a < r * 3; a++) i[a] = t.readFloat32();
        return i;
      }
      case b.Vec4f: {
        const i = new Float32Array(r * 4);
        for (let a = 0; a < r * 4; a++) i[a] = t.readFloat32();
        return i;
      }
      case b.Vec3h: {
        const i = new Float32Array(r * 3);
        for (let a = 0; a < r * 3; a++) i[a] = this._readHalf();
        return i;
      }
      case b.Quatf: {
        const i = new Float32Array(r * 4);
        for (let a = 0; a < r * 4; a++) i[a] = t.readFloat32();
        return i;
      }
      case b.Quath: {
        const i = new Float32Array(r * 4);
        for (let a = 0; a < r * 4; a++) i[a] = this._readHalf();
        return i;
      }
      case b.Matrix4d: {
        const i = new Float64Array(r * 16);
        for (let a = 0; a < r * 16; a++) i[a] = t.readFloat64();
        return i;
      }
      case b.Token: {
        const i = [];
        for (let a = 0; a < r; a++) {
          const l = t.readUint32();
          i.push(this.tokens[l] || "");
        }
        return i;
      }
      case b.Half: {
        const i = new Float32Array(r);
        for (let a = 0; a < r; a++) i[a] = this._readHalf();
        return i;
      }
      default:
        return console.warn("USDCParser: Unsupported array type", n), [];
    }
  }
  _readCompressedArray(e, t) {
    const n = this.reader;
    switch (e) {
      case b.Int:
      case b.UInt: {
        const s = n.readUint64(), r = n.readBytes(s);
        return E(r.buffer.slice(r.byteOffset, r.byteOffset + s), t);
      }
      case b.Float: {
        const s = n.readInt8();
        if (s === rt) {
          const r = n.readUint64(), i = n.readBytes(r), a = E(i.buffer.slice(i.byteOffset, i.byteOffset + r), t), l = new Float32Array(t);
          for (let u = 0; u < t; u++) l[u] = a[u];
          return l;
        } else if (s === it) {
          const r = n.readUint32(), i = new Float32Array(r);
          for (let c = 0; c < r; c++) i[c] = n.readFloat32();
          const a = n.readUint64(), l = n.readBytes(a), u = E(l.buffer.slice(l.byteOffset, l.byteOffset + a), t), o = new Float32Array(t);
          for (let c = 0; c < t; c++) o[c] = i[u[c]];
          return o;
        }
        return console.warn("USDCParser: Unknown float compression code", s), new Float32Array(t);
      }
      default:
        return console.warn("USDCParser: Unsupported compressed array type", e), [];
    }
  }
  _readHalf() {
    return this._halfToFloat(this.reader.readUint16());
  }
  _halfToFloat(e) {
    const t = (e & 32768) >> 15, n = (e & 31744) >> 10, s = e & 1023;
    return n === 0 ? s === 0 ? t ? -0 : 0 : (t ? -1 : 1) * st * (s / 1024) : n === 31 ? s ? NaN : t ? -1 / 0 : 1 / 0 : (t ? -1 : 1) * Oe[n] * (1 + s / 1024);
  }
  _getFieldsForSpec(e) {
    const t = {};
    let n = e.fieldSetIndex;
    const s = 1e4;
    let r = 0;
    for (; n < this.fieldSets.length && r < s; ) {
      const i = this.fieldSets[n];
      if (i === nt || i === -1) break;
      const a = this.fields[i];
      if (a) {
        const l = this.tokens[a.tokenIndex], u = this._readValue(a.valueRep);
        t[l] = u;
      }
      n++, r++;
    }
    return t;
  }
}
const ct = /^(.+?)\/\{(\w+)=(\w+)\}\/(.+)$/, ee = { Attribute: 1, Prim: 6, Relationship: 8 }, H = { projection: "perspective", clippingRange: [1, 1e6], horizontalAperture: 20.955, verticalAperture: 15.2908, horizontalApertureOffset: 0, verticalApertureOffset: 0, focalLength: 50, focusDistance: 0, fStop: 0 };
class ne {
  constructor(e) {
    this.textureCache = {}, this.skinnedMeshes = [], this.manager = e, this.imageLoader = new Ve(e), this.texturePromises = [];
  }
  compose(e, t = {}, n = {}, s = "") {
    this.specsByPath = e.specsByPath, this.assets = t, this.externalVariantSelections = n, this.basePath = s, this.skinnedMeshes = [], this.skeletons = {}, this.texturePromises = [], this._buildIndexes();
    const r = this.specsByPath["/"], i = r ? r.fields : {};
    this.fps = i.timeCodesPerSecond || i.framesPerSecond || 24;
    const a = new Pe();
    this._buildHierarchy(a, "/"), this._bindSkeletons();
    const l = Object.keys(this.skeletons);
    l.length === 1 && (a.skeleton = this.skeletons[l[0]].skeleton), a.animations = this._buildAnimations();
    const u = i.metersPerUnit;
    return u !== void 0 && u !== 1 && a.scale.setScalar(u), r && r.fields && r.fields.upAxis === "Z" && (a.rotation.x = -Math.PI / 2), a;
  }
  applyTransform(e, t, n = {}) {
    const s = { ...t, ...n }, r = s.xformOpOrder;
    if (r && r.length > 0) {
      const i = new J(), a = new J();
      let l = null;
      for (let u = 0; u < r.length; u++) {
        const o = r[u], c = o.startsWith("!invert!"), f = c ? o.slice(8) : o;
        if (f === "xformOp:transform") {
          const h = s["xformOp:transform"];
          h && h.length === 16 && (a.set(h[0], h[4], h[8], h[12], h[1], h[5], h[9], h[13], h[2], h[6], h[10], h[14], h[3], h[7], h[11], h[15]), c && a.invert(), i.multiply(a));
        } else if (f === "xformOp:translate") {
          const h = s["xformOp:translate"];
          h && (a.makeTranslation(h[0], h[1], h[2]), c && a.invert(), i.multiply(a));
        } else if (f === "xformOp:translate:pivot") {
          const h = s["xformOp:translate:pivot"];
          h && (a.makeTranslation(h[0], h[1], h[2]), c && a.invert(), i.multiply(a));
        } else if (f === "xformOp:scale") {
          const h = s["xformOp:scale"];
          h && (Array.isArray(h) ? (a.makeScale(h[0], h[1], h[2]), l = [h[0], h[1], h[2]]) : (a.makeScale(h, h, h), l = [h, h, h]), c && a.invert(), i.multiply(a));
        } else if (f === "xformOp:rotateXYZ") {
          const h = s["xformOp:rotateXYZ"];
          if (h) {
            const p = new ve(h[0] * Math.PI / 180, h[1] * Math.PI / 180, h[2] * Math.PI / 180, "ZYX");
            a.makeRotationFromEuler(p), c && a.invert(), i.multiply(a);
          }
        } else if (f === "xformOp:rotateX") {
          const h = s["xformOp:rotateX"];
          h !== void 0 && (a.makeRotationX(h * Math.PI / 180), c && a.invert(), i.multiply(a));
        } else if (f === "xformOp:rotateY") {
          const h = s["xformOp:rotateY"];
          h !== void 0 && (a.makeRotationY(h * Math.PI / 180), c && a.invert(), i.multiply(a));
        } else if (f === "xformOp:rotateZ") {
          const h = s["xformOp:rotateZ"];
          h !== void 0 && (a.makeRotationZ(h * Math.PI / 180), c && a.invert(), i.multiply(a));
        } else if (f === "xformOp:orient") {
          const h = s["xformOp:orient"];
          if (h && h.length === 4) {
            const p = new me(h[0], h[1], h[2], h[3]);
            a.makeRotationFromQuaternion(p), c && a.invert(), i.multiply(a);
          }
        }
      }
      if (e.matrix.copy(i), e.matrix.decompose(e.position, e.quaternion, e.scale), l) {
        const u = l[0] < 0, o = l[1] < 0, c = l[2] < 0;
        (u ? 1 : 0) + (o ? 1 : 0) + (c ? 1 : 0) == 3 && (e.scale.set(l[0], l[1], l[2]), e.quaternion.set(e.quaternion.x, -e.quaternion.y, e.quaternion.z, -e.quaternion.w));
      }
      return;
    }
    if (s["xformOp:translate"]) {
      const i = s["xformOp:translate"];
      e.position.set(i[0], i[1], i[2]);
    }
    if (s["xformOp:translate:pivot"]) {
      const i = s["xformOp:translate:pivot"];
      e.pivot = new L(i[0], i[1], i[2]);
    }
    if (s["xformOp:scale"]) {
      const i = s["xformOp:scale"];
      Array.isArray(i) ? e.scale.set(i[0], i[1], i[2]) : e.scale.set(i, i, i);
    }
    if (s["xformOp:rotateXYZ"]) {
      const i = s["xformOp:rotateXYZ"];
      e.rotation.set(i[0] * Math.PI / 180, i[1] * Math.PI / 180, i[2] * Math.PI / 180);
    }
    if (s["xformOp:orient"]) {
      const i = s["xformOp:orient"];
      i.length === 4 && e.quaternion.set(i[0], i[1], i[2], i[3]);
    }
  }
  _buildIndexes() {
    this.childrenByPath = /* @__PURE__ */ new Map(), this.attributesByPrimPath = /* @__PURE__ */ new Map(), this.materialsByRoot = /* @__PURE__ */ new Map(), this.shadersByMaterialPath = /* @__PURE__ */ new Map(), this.geomSubsetsByMeshPath = /* @__PURE__ */ new Map();
    for (const e in this.specsByPath) {
      const t = this.specsByPath[e];
      if (t.specType === ee.Prim) {
        const n = e.lastIndexOf("/");
        if (n > 0) {
          const r = e.slice(0, n), i = e.slice(n + 1);
          this.childrenByPath.has(r) || this.childrenByPath.set(r, []), this.childrenByPath.get(r).push({ name: i, path: e });
        } else if (n === 0 && e.length > 1) {
          const r = e.slice(1);
          this.childrenByPath.has("/") || this.childrenByPath.set("/", []), this.childrenByPath.get("/").push({ name: r, path: e });
        }
        const s = t.fields.typeName;
        if (s === "Material") {
          const r = e.split("/"), i = r.length > 1 ? "/" + r[1] : "/";
          this.materialsByRoot.has(i) || this.materialsByRoot.set(i, []), this.materialsByRoot.get(i).push(e);
        }
        if (s === "Shader" && n > 0) {
          let r = e.slice(0, n);
          for (; r.length > 0; ) {
            const i = this.specsByPath[r];
            if (i && i.specType === ee.Prim && i.fields.typeName === "Material") {
              this.shadersByMaterialPath.has(r) || this.shadersByMaterialPath.set(r, []), this.shadersByMaterialPath.get(r).push(e);
              break;
            }
            const a = r.lastIndexOf("/");
            if (a <= 0) break;
            r = r.slice(0, a);
          }
        }
        if (s === "GeomSubset" && n > 0) {
          const r = e.slice(0, n);
          this.geomSubsetsByMeshPath.has(r) || this.geomSubsetsByMeshPath.set(r, []), this.geomSubsetsByMeshPath.get(r).push(e);
        }
      } else if (t.specType === ee.Attribute || t.specType === ee.Relationship) {
        const n = e.lastIndexOf(".");
        if (n > 0) {
          const s = e.slice(0, n), r = e.slice(n + 1);
          this.attributesByPrimPath.has(s) || this.attributesByPrimPath.set(s, /* @__PURE__ */ new Map()), this.attributesByPrimPath.get(s).set(r, t);
        }
      }
    }
  }
  _isDirectChild(e, t, n) {
    if (!t.startsWith(n)) return false;
    const s = t.slice(n.length);
    return s.length === 0 || s.startsWith("{") ? false : !s.includes("/");
  }
  _buildHierarchy(e, t) {
    const n = [], s = /* @__PURE__ */ new Set(), r = this.childrenByPath.get(t);
    if (r) for (const a of r) s.has(a.path) || (s.add(a.path), n.push(a));
    const i = this._getVariantPaths(t);
    for (const a of i) {
      const l = this.childrenByPath.get(a);
      if (l) for (const u of l) s.has(u.path) || (s.add(u.path), n.push(u));
    }
    for (const { name: a, path: l } of n) {
      const u = this.specsByPath[l];
      if (!u || u.specType !== ee.Prim) continue;
      const o = u.fields.typeName, c = this._getReferences(u);
      if (c.length > 0) {
        const f = this._getLocalVariantSelections(u.fields), h = [];
        for (const p of c) {
          const d = this._resolveReference(p, f);
          d && h.push(d);
        }
        if (h.length > 0) {
          const p = this._getAttributes(l);
          if (h.length === 1) {
            const m = this._findSingleMesh(h[0]);
            if (m && (o === "Xform" || !o)) {
              m.name = a, this.applyTransform(m, u.fields, p), this._applyMaterialBinding(m, l), e.add(m), this._buildHierarchy(m, l);
              continue;
            }
          }
          const d = new ge();
          d.name = a, this.applyTransform(d, u.fields, p);
          for (const m of h) for (; m.children.length > 0; ) d.add(m.children[0]);
          e.add(d), this._buildHierarchy(d, l);
          continue;
        }
      }
      if (o === "SkelRoot") {
        const f = new ge();
        f.name = a, f.userData.isSkelRoot = true;
        const h = this._getAttributes(l);
        this.applyTransform(f, u.fields, h), e.add(f), this._buildHierarchy(f, l);
      } else if (o === "Skeleton") {
        const f = this._buildSkeleton(l);
        f && (this.skeletons[l] = f), this._buildHierarchy(e, l);
      } else if (o !== "SkelAnimation") {
        if (o === "Mesh") {
          const f = this._buildMesh(l, u);
          f && (e.add(f), this._buildHierarchy(f, l));
        } else if (o === "Camera") {
          const f = this._buildCamera(l);
          f.name = a;
          const h = this._getAttributes(l);
          this.applyTransform(f, u.fields, h), e.add(f), this._buildHierarchy(f, l);
        } else if (o === "DistantLight" || o === "SphereLight" || o === "RectLight" || o === "DiskLight") {
          const f = this._buildLight(l, o);
          f.name = a;
          const h = this._getAttributes(l);
          this.applyTransform(f, u.fields, h), e.add(f), this._buildHierarchy(f, l);
        } else if (o === "Cube" || o === "Sphere" || o === "Cylinder" || o === "Cone" || o === "Capsule") {
          const f = this._buildGeomPrimitive(l, u, o);
          f && (e.add(f), this._buildHierarchy(f, l));
        } else if (!(o === "Material" || o === "Shader" || o === "GeomSubset")) {
          const f = new ge();
          f.name = a;
          const h = this._getAttributes(l);
          this.applyTransform(f, u.fields, h), e.add(f), this._buildHierarchy(f, l);
        }
      }
    }
  }
  _getVariantPaths(e) {
    var t, n;
    const s = this.specsByPath[e], r = (t = s == null ? void 0 : s.fields) == null ? void 0 : t.variantSetChildren, i = [];
    if (!r || r.length === 0) return i;
    for (const a of r) {
      let l = this.externalVariantSelections[a] || null;
      if (!l) {
        const u = s.fields.variantSelection;
        l = u ? u[a] : null;
      }
      if (!l) {
        const u = e + "/{" + a + "=}", o = this.specsByPath[u];
        (n = o == null ? void 0 : o.fields) != null && n.variantChildren && (l = o.fields.variantChildren[0]);
      }
      if (l) {
        const u = e + "/{" + a + "=" + l + "}";
        i.push(u);
      }
    }
    return i;
  }
  _resolveFilePath(e) {
    let t = e;
    if (t.startsWith("./") && (t = t.slice(2)), !this.basePath) return t;
    const n = this.basePath.endsWith("/") ? this.basePath : this.basePath + "/";
    return Me.resolveURL(t, n);
  }
  _resolveReference(e, t = {}) {
    if (!e) return null;
    const n = e.match(/@([^@]+)@(?:<([^>]+)>)?/);
    if (!n) return null;
    const s = n[1], r = n[2], i = this._resolveFilePath(s), a = { ...t, ...this.externalVariantSelections }, l = this.assets[i];
    if (!l) return null;
    if (l.specsByPath) {
      const u = new ne(this.manager);
      u.imageLoader.setCrossOrigin(this.imageLoader.crossOrigin), u.imageLoader.setPriority(this.imageLoader.priority), u.imageLoader.setCache(this.imageLoader.cache);
      const o = this._getBasePath(i), c = u.compose(l, this.assets, a, o);
      if (r) {
        const f = r.split("/").pop();
        let h = null;
        for (const p of c.children) if (p.name === f) {
          h = p;
          break;
        }
        if (h) {
          c.remove(h);
          const p = new Pe();
          return p.add(h), p;
        }
      }
      return c;
    }
    return l.isGroup || l.isObject3D ? l.clone() : null;
  }
  _findSingleMesh(e) {
    for (const t of e.children) if (t.isMesh) return e.remove(t), t;
    if (e.children.length === 1) {
      const t = e.children[0];
      if (t.children && t.children.length === 1) {
        const n = t.children[0];
        if (n.isMesh && !this._hasNonIdentityTransform(t)) return t.remove(n), n;
      }
    }
    return null;
  }
  _hasNonIdentityTransform(e) {
    const t = e.position, n = e.rotation, s = e.scale, r = t.x !== 0 || t.y !== 0 || t.z !== 0, i = n.x !== 0 || n.y !== 0 || n.z !== 0, a = s.x !== 1 || s.y !== 1 || s.z !== 1;
    return r || i || a;
  }
  _getBasePath(e) {
    const t = e.lastIndexOf("/");
    return t >= 0 ? e.slice(0, t) : "";
  }
  _getLocalVariantSelections(e) {
    const t = {};
    if (e.variantSelection) for (const n in e.variantSelection) t[n] = e.variantSelection[n];
    return t;
  }
  _getReferences(e) {
    const t = [];
    if (e.fields.references && e.fields.references.length > 0) {
      const n = e.fields.references[0];
      if (typeof n == "string") {
        const s = n.matchAll(/@([^@]+)@(?:<([^>]+)>)?/g);
        for (const r of s) t.push(r[0]);
      } else n.assetPath && t.push("@" + n.assetPath + "@");
    }
    if (t.length === 0 && e.fields.payload) {
      const n = e.fields.payload;
      typeof n == "string" ? t.push(n) : n.assetPath && t.push("@" + n.assetPath + "@");
    }
    return t;
  }
  _resolveAttributeValue(e, t = /* @__PURE__ */ new Set()) {
    var n;
    const s = String(e).replace(/<|>/g, "");
    if (t.has(s)) return;
    const r = (n = this.specsByPath[s]) == null ? void 0 : n.fields;
    if (!r) return;
    const i = new Set(t);
    if (i.add(s), r.connectionPaths) for (const u of r.connectionPaths) {
      const o = this._resolveAttributeValue(u, i);
      if (o !== void 0) return o;
    }
    if (r.default !== void 0) return r.default;
    const { times: a, values: l } = r.timeSamples || {};
    if (a && l && a.length > 0) {
      const u = a.indexOf(0);
      return l[u >= 0 ? u : 0];
    }
  }
  _getAttributes(e) {
    const t = {};
    this._collectAttributesFromPath(e, t);
    const n = e.match(ct);
    if (n) {
      const s = n[1], r = n[4], i = this._getVariantPaths(s);
      for (const a of i) {
        if (e.startsWith(a)) continue;
        const l = a + "/" + r;
        this._collectAttributesFromPath(l, t);
      }
    } else {
      const s = e.split("/");
      for (let r = 1; r < s.length - 1; r++) {
        const i = s.slice(0, r + 1).join("/"), a = s.slice(r + 1).join("/"), l = this._getVariantPaths(i);
        for (const u of l) {
          const o = u + "/" + a;
          this._collectAttributesFromPath(o, t);
        }
      }
    }
    return t;
  }
  _collectAttributesFromPath(e, t) {
    var n, s;
    const r = this.attributesByPrimPath.get(e);
    if (r) for (const [i, a] of r) {
      const l = this._resolveAttributeValue(e + "." + i);
      l !== void 0 && (t[i] = l), ((n = a.fields) == null ? void 0 : n.elementSize) !== void 0 && (t[i + ":elementSize"] = a.fields.elementSize), i.startsWith("primvars:") && ((s = a.fields) == null ? void 0 : s.typeName) !== void 0 && (t[i + ":typeName"] = a.fields.typeName);
    }
  }
  _buildGeomPrimitive(e, t, n) {
    const s = this._getAttributes(e), r = e.split("/").pop();
    let i;
    switch (n) {
      case "Cube": {
        const o = s.size || 2;
        i = new We(o, o, o);
        break;
      }
      case "Sphere": {
        const o = s.radius || 1;
        i = new Ne(o, 32, 16);
        break;
      }
      case "Cylinder": {
        const o = s.height || 2, c = s.radius || 1;
        i = new Le(c, c, o, 32);
        break;
      }
      case "Cone": {
        const o = s.height || 2, c = s.radius || 1;
        i = new Re(c, o, 32);
        break;
      }
      case "Capsule": {
        const o = s.height || 1, c = s.radius || 0.5;
        i = new De(c, o, 16, 32);
        break;
      }
    }
    const a = s.axis || "Z";
    a === "X" ? i.rotateZ(-Math.PI / 2) : a === "Z" && i.rotateX(Math.PI / 2);
    const l = this._buildMaterial(e, t.fields), u = new we(i, l);
    return u.name = r, this.applyTransform(u, t.fields, s), u;
  }
  _buildMesh(e, t) {
    const n = this._getAttributes(e), s = n["primvars:skel:jointIndices"], r = n["primvars:skel:jointWeights"], i = s && r && s.length > 0 && r.length > 0, a = this._getGeomSubsets(e);
    let l, u;
    if (a.length > 0) {
      l = this._buildGeometryWithSubsets(n, a, i);
      const h = this._getMaterialPath(e, t.fields);
      u = a.map((p) => {
        const d = p.materialPath || h;
        return this._buildMaterialForPath(d);
      });
    } else l = this._buildGeometry(e, n, i), u = this._buildMaterial(e, t.fields);
    const o = n["primvars:displayColor"];
    if (o && o.length >= 3) {
      const h = (p) => {
        p.color && p.color.r === 1 && p.color.g === 1 && p.color.b === 1 && !p.map && p.color.setRGB(o[0], o[1], o[2], N);
      };
      Array.isArray(u) ? u.forEach(h) : h(u);
    }
    const c = n["primvars:displayOpacity"];
    if (c && c.length === 1 && a.length === 0) {
      const h = c[0], p = (d) => {
        h < 1 && d.opacity === 1 && d.transparent === false && (d.opacity = h, d.transparent = true);
      };
      Array.isArray(u) ? u.forEach(p) : p(u);
    }
    let f;
    if (i) {
      f = new je(l, u);
      let h = this.specsByPath[e + ".skel:skeleton"];
      h || (h = this.specsByPath[e + ".rel skel:skeleton"]);
      let p = null;
      h && (h.fields.targetPaths && h.fields.targetPaths.length > 0 ? p = h.fields.targetPaths[0] : h.fields.default && (p = h.fields.default.replace(/<|>/g, "")));
      const d = n["skel:joints"], m = n["primvars:skel:geomBindTransform"];
      this.skinnedMeshes.push({ mesh: f, skeletonPath: p, path: e, localJoints: d, geomBindTransform: m });
    } else f = new we(l, u);
    return f.name = e.split("/").pop(), this.applyTransform(f, t.fields, n), f;
  }
  _buildCamera(e) {
    const t = this._getAttributes(e), n = t.projection, s = typeof n == "string" ? n.toLowerCase() : H.projection, r = t.clippingRange || H.clippingRange, i = Math.max(Number.EPSILON, this._parseNumber(r[0], H.clippingRange[0])), a = Math.max(i + Number.EPSILON, this._parseNumber(r[1], H.clippingRange[1])), l = this._parseNumber(t.horizontalAperture, H.horizontalAperture), u = this._parseNumber(t.verticalAperture, H.verticalAperture), o = this._parseNumber(t.horizontalApertureOffset, H.horizontalApertureOffset), c = this._parseNumber(t.verticalApertureOffset, H.verticalApertureOffset), f = this._parseNumber(t.focalLength, H.focalLength), h = this._parseNumber(t.focusDistance, H.focusDistance), p = this._parseNumber(t.fStop, H.fStop);
    let d;
    if (s === "orthographic") {
      const m = l / 10, _ = u / 10, P = o / 10, g = c / 10;
      d = new ze(P - m * 0.5, P + m * 0.5, g + _ * 0.5, g - _ * 0.5, i, a);
    } else {
      const m = Math.max(Number.EPSILON, u), _ = Math.max(Number.EPSILON, f), P = l / m, g = 2 * Math.atan(m / (2 * _)) * 180 / Math.PI;
      d = new Ee(g, P, i, a), d.filmGauge = Math.max(l, u), d.filmOffset = o, d.focus = h, d.setFocalLength(_), c !== 0 && (d.userData.verticalApertureOffset = c);
    }
    return d.userData.fStop = p, d.userData.usdProjection = s, d;
  }
  _buildLight(e, t) {
    const n = this._getAttributes(e), s = this._parseNumber(n["inputs:intensity"], 1), r = n["inputs:color"] || [1, 1, 1], i = n["inputs:enableColorTemperature"] === true, a = this._parseNumber(n["inputs:colorTemperature"], 6500), l = new Ae(r[0], r[1], r[2]);
    if (i) {
      const o = this._colorTemperature(a);
      l.multiply(o);
    }
    let u;
    switch (t) {
      case "DistantLight":
        u = new qe(l, s);
        break;
      case "SphereLight": {
        const o = this._parseNumber(n["shaping:cone:angle"], 0);
        if (o > 0) {
          const c = o * Math.PI / 180, f = this._parseNumber(n["shaping:cone:softness"], 0);
          u = new He(l, s, 0, c, f);
        } else u = new Ge(l, s);
        break;
      }
      case "RectLight": {
        const o = this._parseNumber(n["inputs:width"], 1), c = this._parseNumber(n["inputs:height"], 1);
        u = new xe(l, s, o, c);
        break;
      }
      case "DiskLight": {
        const o = this._parseNumber(n["inputs:radius"], 0.5) * 2;
        u = new xe(l, s, o, o);
        break;
      }
    }
    return u;
  }
  _colorTemperature(e) {
    const t = e / 100;
    let n, s, r;
    return t <= 66 ? (n = 1, s = 0.3900815787690196 * Math.log(t) - 0.6318414437886275) : (n = 1.292936186062745 * Math.pow(t - 60, -0.1332047592), s = 1.1298908608952942 * Math.pow(t - 60, -0.0755148492)), t >= 66 ? r = 1 : t <= 19 ? r = 0 : r = 0.543206789110196 * Math.log(t - 10) - 1.19625408914, new Ae(Math.min(Math.max(n, 0), 1), Math.min(Math.max(s, 0), 1), Math.min(Math.max(r, 0), 1));
  }
  _parseNumber(e, t) {
    const n = Number(e);
    return Number.isFinite(n) ? n : t;
  }
  _getGeomSubsets(e) {
    const t = [], n = this.geomSubsetsByMeshPath.get(e);
    if (!n) return t;
    for (const s of n) {
      const r = this._getAttributes(s).indices;
      if (!r || r.length === 0) continue;
      const i = this._getMaterialBindingTarget(s);
      t.push({ name: s.split("/").pop(), indices: r, materialPath: i });
    }
    return t;
  }
  _getMaterialBindingSpec(e) {
    var t, n;
    const s = "material:binding", r = e + "." + s;
    let i = this.specsByPath[r] || null;
    const a = e.split("/");
    for (let l = 1; l < a.length; l++) {
      const u = a.slice(0, l + 1).join("/"), o = a.slice(l + 1).join("/"), c = this._getVariantPaths(u);
      for (const f of c) {
        const h = o ? f + "/" + o + "." + s : f + "." + s, p = this.specsByPath[h];
        ((n = (t = p == null ? void 0 : p.fields) == null ? void 0 : t.targetPaths) == null ? void 0 : n.length) > 0 && (i = p);
      }
    }
    return i;
  }
  _getMaterialBindingTarget(e) {
    var t, n, s;
    const r = e.split("/").filter(Boolean);
    let i = null;
    for (let a = 0; a < r.length; a++) {
      const l = "/" + r.slice(0, a + 1).join("/"), u = this._getMaterialBindingSpec(l);
      (n = (t = u == null ? void 0 : u.fields) == null ? void 0 : t.targetPaths) != null && n.length && (!i || ((s = i.fields) == null ? void 0 : s.bindMaterialAs) !== "strongerThanDescendants") && (i = u);
    }
    return (i == null ? void 0 : i.fields.targetPaths[0]) || null;
  }
  _buildGeometry(e, t, n = false) {
    const s = new Se(), r = t.points;
    if (!r || r.length === 0) return s;
    const i = t.faceVertexIndices, a = t.faceVertexCounts, l = t["primvars:arnold:polygon_holes"], u = this._buildHoleMap(l);
    let o = i, c = null;
    if (a && a.length > 0) {
      const y = this._triangulateIndicesWithPattern(i, a, r, u);
      o = y.indices, c = y.pattern;
    }
    let f = r;
    o && o.length > 0 && (f = this._expandAttribute(r, o, 3)), s.setAttribute("position", new V(new Float32Array(f), 3));
    const h = t.normals || t["primvars:normals"], p = t["normals:indices"] || t["primvars:normals:indices"];
    if (h && h.length > 0) {
      let y = h;
      if (p && p.length > 0 && c) {
        const w = this._applyTriangulationPattern(p, c);
        y = this._expandAttribute(h, w, 3);
      } else if (h.length === r.length) o && o.length > 0 && (y = this._expandAttribute(h, o, 3));
      else if (c) {
        const w = this._applyTriangulationPattern(Array.from({ length: h.length / 3 }, (v, x) => x), c);
        y = this._expandAttribute(h, w, 3);
      }
      s.setAttribute("normal", new V(new Float32Array(y), 3));
    } else {
      const y = this._computeVertexNormals(r, o);
      s.setAttribute("normal", new V(new Float32Array(this._expandAttribute(y, o, 3)), 3));
    }
    const { uvs: d, uvIndices: m } = this._findUVPrimvar(t), _ = i ? i.length : 0;
    if (d && d.length > 0) {
      let y = d;
      if (m && m.length > 0 && c) {
        const w = this._applyTriangulationPattern(m, c);
        y = this._expandAttribute(d, w, 2);
      } else if (o && d.length / 2 === r.length / 3) y = this._expandAttribute(d, o, 2);
      else if (c && d.length / 2 === _) {
        const w = this._applyTriangulationPattern(Array.from({ length: _ }, (v, x) => x), c);
        y = this._expandAttribute(d, w, 2);
      }
      s.setAttribute("uv", new V(new Float32Array(y), 2));
    }
    const { uvs2: P, uv2Indices: g } = this._findUV2Primvar(t);
    if (P && P.length > 0) {
      let y = P;
      if (g && g.length > 0 && c) {
        const w = this._applyTriangulationPattern(g, c);
        y = this._expandAttribute(P, w, 2);
      } else if (o && P.length / 2 === r.length / 3) y = this._expandAttribute(P, o, 2);
      else if (c && P.length / 2 === _) {
        const w = this._applyTriangulationPattern(Array.from({ length: _ }, (v, x) => x), c);
        y = this._expandAttribute(P, w, 2);
      }
      s.setAttribute("uv1", new V(new Float32Array(y), 2));
    }
    if (n) {
      const y = t["primvars:skel:jointIndices"], w = t["primvars:skel:jointWeights"], v = t["primvars:skel:jointIndices:elementSize"] || 4;
      if (y && w) {
        const x = f.length / 3;
        let A, U;
        o && o.length > 0 ? (A = this._expandAttribute(y, o, v), U = this._expandAttribute(w, o, v)) : (A = y, U = w);
        const k = new Uint16Array(x * 4), B = new Float32Array(x * 4);
        this._selectTopWeights(A, U, v, x, k, B), s.setAttribute("skinIndex", new V(k, 4)), s.setAttribute("skinWeight", new V(B, 4));
      }
    }
    return s;
  }
  _buildGeometryWithSubsets(e, t, n = false) {
    const s = new Se(), r = e.points;
    if (!r || r.length === 0) return s;
    const i = e.faceVertexIndices, a = e.faceVertexCounts;
    if (!a || a.length === 0) return s;
    const l = e["primvars:arnold:polygon_holes"], u = this._buildHoleMap(l), o = u.holeFaces, c = u.parentToHoles, { uvs: f, uvIndices: h } = this._findUVPrimvar(e), { uvs2: p, uv2Indices: d } = this._findUV2Primvar(e), m = e.normals || e["primvars:normals"], _ = e["normals:indices"] || e["primvars:normals:indices"], P = n ? e["primvars:skel:jointIndices"] : null, g = n ? e["primvars:skel:jointWeights"] : null, y = e["primvars:skel:jointIndices:elementSize"] || 4, w = [];
    let v = 0;
    for (let S = 0; S < a.length; S++) {
      if (w.push(v), o.has(S)) continue;
      const I = a[S], R = c.get(S);
      if (R && R.length > 0) {
        let z = I;
        for (const O of R) z += a[O];
        v += z - 2;
      } else I >= 3 && (v += I - 2);
    }
    const x = new Int32Array(v).fill(-1);
    for (let S = 0; S < t.length; S++) {
      const I = t[S];
      for (let R = 0; R < I.indices.length; R++) {
        const z = I.indices[R];
        if (z >= a.length) continue;
        const O = w[z], C = a[z] - 2;
        for (let T = 0; T < C; T++) x[O + T] = S;
      }
    }
    const A = [];
    for (let S = 0; S < v; S++) A.push({ original: S, subset: x[S] });
    A.sort((S, I) => S.subset - I.subset);
    const U = [];
    let k = A.length > 0 ? A[0].subset : -1, B = 0;
    for (let S = 0; S < A.length; S++) A[S].subset !== k && (k >= 0 && U.push({ start: B * 3, count: (S - B) * 3, materialIndex: k }), k = A[S].subset, B = S);
    k >= 0 && A.length > B && U.push({ start: B * 3, count: (A.length - B) * 3, materialIndex: k });
    for (const S of U) s.addGroup(S.start, S.count, S.materialIndex);
    const { indices: W, pattern: D } = this._triangulateIndicesWithPattern(i, a, r, u), G = a.reduce((S, I) => S + I, 0), re = f && !h && f.length / 2 === G || p && !d && p.length / 2 === G ? this._applyTriangulationPattern(Array.from({ length: G }, (S, I) => I), D) : null, ie = h ? this._applyTriangulationPattern(h, D) : f && f.length / 2 === G ? re : null, ae = d ? this._applyTriangulationPattern(d, D) : p && p.length / 2 === G ? re : null, te = m && _ && _.length > 0, Z = m && m.length / 3 === G, $ = te ? this._applyTriangulationPattern(_, D) : Z ? this._applyTriangulationPattern(Array.from({ length: G }, (S, I) => I), D) : null, q = !m && W.length > 0 ? this._computeVertexNormals(r, W) : null, M = v * 3, X = new Float32Array(M * 3), Q = f ? new Float32Array(M * 2) : null, Y = p ? new Float32Array(M * 2) : null, j = m || q ? new Float32Array(M * 3) : null, ce = P ? new Uint16Array(M * y) : null, he = g ? new Float32Array(M * y) : null;
    for (let S = 0; S < A.length; S++) {
      const I = A[S].original;
      for (let R = 0; R < 3; R++) {
        const z = I * 3 + R, O = S * 3 + R, C = W[z];
        if (X[O * 3] = r[C * 3], X[O * 3 + 1] = r[C * 3 + 1], X[O * 3 + 2] = r[C * 3 + 2], Q && f) if (ie) {
          const T = ie[z];
          Q[O * 2] = f[T * 2], Q[O * 2 + 1] = f[T * 2 + 1];
        } else f.length / 2 === r.length / 3 && (Q[O * 2] = f[C * 2], Q[O * 2 + 1] = f[C * 2 + 1]);
        if (Y && p) if (ae) {
          const T = ae[z];
          Y[O * 2] = p[T * 2], Y[O * 2 + 1] = p[T * 2 + 1];
        } else p.length / 2 === r.length / 3 && (Y[O * 2] = p[C * 2], Y[O * 2 + 1] = p[C * 2 + 1]);
        if (j) if (m && $) {
          const T = $[z];
          j[O * 3] = m[T * 3], j[O * 3 + 1] = m[T * 3 + 1], j[O * 3 + 2] = m[T * 3 + 2];
        } else m && m.length === r.length ? (j[O * 3] = m[C * 3], j[O * 3 + 1] = m[C * 3 + 1], j[O * 3 + 2] = m[C * 3 + 2]) : q && (j[O * 3] = q[C * 3], j[O * 3 + 1] = q[C * 3 + 1], j[O * 3 + 2] = q[C * 3 + 2]);
        if (ce && he && P && g) for (let T = 0; T < y; T++) ce[O * y + T] = P[C * y + T] || 0, he[O * y + T] = g[C * y + T] || 0;
      }
    }
    if (s.setAttribute("position", new V(X, 3)), Q && s.setAttribute("uv", new V(Q, 2)), Y && s.setAttribute("uv1", new V(Y, 2)), s.setAttribute("normal", new V(j, 3)), ce && he) {
      const S = new Uint16Array(M * 4), I = new Float32Array(M * 4);
      this._selectTopWeights(ce, he, y, M, S, I), s.setAttribute("skinIndex", new V(S, 4)), s.setAttribute("skinWeight", new V(I, 4));
    }
    return s;
  }
  _selectTopWeights(e, t, n, s, r, i) {
    if (n <= 4) {
      for (let l = 0; l < s; l++) for (let u = 0; u < 4; u++) u < n ? (r[l * 4 + u] = e[l * n + u] || 0, i[l * 4 + u] = t[l * n + u] || 0) : (r[l * 4 + u] = 0, i[l * 4 + u] = 0);
      return;
    }
    const a = new Uint32Array(n);
    for (let l = 0; l < s; l++) {
      const u = l * n;
      for (let c = 0; c < n; c++) a[c] = c;
      for (let c = 0; c < 4; c++) {
        let f = c, h = t[u + a[c]] || 0;
        for (let p = c + 1; p < n; p++) {
          const d = t[u + a[p]] || 0;
          d > h && (h = d, f = p);
        }
        if (f !== c) {
          const p = a[c];
          a[c] = a[f], a[f] = p;
        }
      }
      let o = 0;
      for (let c = 0; c < 4; c++) o += t[u + a[c]] || 0;
      for (let c = 0; c < 4; c++) {
        const f = a[c];
        o > 0 ? (r[l * 4 + c] = e[u + f] || 0, i[l * 4 + c] = (t[u + f] || 0) / o) : (r[l * 4 + c] = 0, i[l * 4 + c] = 0);
      }
    }
  }
  _findUVPrimvar(e) {
    for (const s in e) {
      if (!s.startsWith("primvars:") || s.endsWith(":typeName") || s.endsWith(":elementSize") || s.endsWith(":indices") || s.includes("skel:")) continue;
      const r = e[s + ":typeName"];
      if (r && r.includes("texCoord")) return { uvs: e[s], uvIndices: e[s + ":indices"] };
    }
    const t = e["primvars:st"] || e["primvars:UVMap"], n = e["primvars:st:indices"];
    return { uvs: t, uvIndices: n };
  }
  _findUV2Primvar(e) {
    const t = e["primvars:st1"], n = e["primvars:st1:indices"];
    return { uvs2: t, uv2Indices: n };
  }
  _buildHoleMap(e) {
    if (!e || e.length === 0) return { parentToHoles: /* @__PURE__ */ new Map(), holeFaces: /* @__PURE__ */ new Set() };
    const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
    for (let s = 0; s < e.length; s += 2) {
      const r = e[s], i = e[s + 1];
      n.add(r), t.has(i) || t.set(i, []), t.get(i).push(r);
    }
    return { parentToHoles: t, holeFaces: n };
  }
  _triangulateIndicesWithPattern(e, t, n = null, s = null) {
    const r = [], i = [], a = [];
    let l = 0;
    for (let f = 0; f < t.length; f++) a.push(l), l += t[f];
    const u = (s == null ? void 0 : s.parentToHoles) || /* @__PURE__ */ new Map(), o = (s == null ? void 0 : s.holeFaces) || /* @__PURE__ */ new Set();
    let c = 0;
    for (let f = 0; f < t.length; f++) {
      const h = t[f];
      if (o.has(f)) {
        c += h;
        continue;
      }
      const p = u.get(f);
      if (p && p.length > 0 && n && n.length > 0) {
        const d = /* @__PURE__ */ new Map(), m = [];
        for (let g = 0; g < h; g++) {
          const y = e[c + g];
          m.push(y), d.set(y, c + g);
        }
        const _ = [];
        for (const g of p) {
          const y = a[g], w = t[g], v = [];
          for (let x = 0; x < w; x++) {
            const A = e[y + x];
            v.push(A), d.set(A, y + x);
          }
          _.push(v);
        }
        const P = this._triangulateNGonWithHoles(m, _, n);
        for (const g of P) r.push(g[0], g[1], g[2]), i.push(d.get(g[0]), d.get(g[1]), d.get(g[2]));
      } else if (h === 3) r.push(e[c], e[c + 1], e[c + 2]), i.push(c, c + 1, c + 2);
      else if (h === 4) r.push(e[c], e[c + 1], e[c + 2], e[c], e[c + 2], e[c + 3]), i.push(c, c + 1, c + 2, c, c + 2, c + 3);
      else if (h > 4) if (n && n.length > 0) {
        const d = [];
        for (let _ = 0; _ < h; _++) d.push(e[c + _]);
        const m = this._triangulateNGon(d, n);
        for (const _ of m) r.push(_[0], _[1], _[2]), i.push(c + d.indexOf(_[0]), c + d.indexOf(_[1]), c + d.indexOf(_[2]));
      } else for (let d = 1; d < h - 1; d++) r.push(e[c], e[c + d], e[c + d + 1]), i.push(c, c + d, c + d + 1);
      c += h;
    }
    return { indices: r, pattern: i };
  }
  _applyTriangulationPattern(e, t) {
    const n = [];
    for (let s = 0; s < t.length; s++) n.push(e[t[s]]);
    return n;
  }
  _triangulateNGon(e, t) {
    const n = [], s = [];
    for (const o of e) s.push(new L(t[o * 3], t[o * 3 + 1], t[o * 3 + 2]));
    const r = new L();
    for (let o = 0; o < s.length; o++) {
      const c = s[o], f = s[(o + 1) % s.length];
      r.x += (c.y - f.y) * (c.z + f.z), r.y += (c.z - f.z) * (c.x + f.x), r.z += (c.x - f.x) * (c.y + f.y);
    }
    r.normalize();
    const i = new L(), a = new L();
    Math.abs(r.y) > 0.9 ? i.set(1, 0, 0) : i.set(0, 1, 0), a.crossVectors(r, i).normalize(), i.crossVectors(a, r).normalize();
    for (const o of s) n.push(new ue(o.dot(i), o.dot(a)));
    const l = Ue.triangulateShape(n, []), u = [];
    for (const o of l) u.push([e[o[0]], e[o[1]], e[o[2]]]);
    return u;
  }
  _triangulateNGonWithHoles(e, t, n) {
    const s = [];
    for (const h of e) s.push(new L(n[h * 3], n[h * 3 + 1], n[h * 3 + 2]));
    const r = new L();
    for (let h = 0; h < s.length; h++) {
      const p = s[h], d = s[(h + 1) % s.length];
      r.x += (p.y - d.y) * (p.z + d.z), r.y += (p.z - d.z) * (p.x + d.x), r.z += (p.x - d.x) * (p.y + d.y);
    }
    r.normalize();
    const i = new L(), a = new L();
    Math.abs(r.y) > 0.9 ? i.set(1, 0, 0) : i.set(0, 1, 0), a.crossVectors(r, i).normalize(), i.crossVectors(a, r).normalize();
    const l = [];
    for (const h of s) l.push(new ue(h.dot(i), h.dot(a)));
    const u = [];
    for (const h of t) {
      const p = [];
      for (const d of h) {
        const m = new L(n[d * 3], n[d * 3 + 1], n[d * 3 + 2]);
        p.push(new ue(m.dot(i), m.dot(a)));
      }
      u.push(p);
    }
    const o = [...e];
    for (const h of t) o.push(...h);
    const c = Ue.triangulateShape(l, u), f = [];
    for (const h of c) f.push([o[h[0]], o[h[1]], o[h[2]]]);
    return f;
  }
  _triangulateIndices(e, t) {
    const n = [];
    let s = 0;
    for (let r = 0; r < t.length; r++) {
      const i = t[r];
      if (i === 3) n.push(e[s], e[s + 1], e[s + 2]);
      else if (i === 4) n.push(e[s], e[s + 1], e[s + 2], e[s], e[s + 2], e[s + 3]);
      else if (i > 4) for (let a = 1; a < i - 1; a++) n.push(e[s], e[s + a], e[s + a + 1]);
      s += i;
    }
    return n;
  }
  _expandAttribute(e, t, n) {
    const s = new Array(t.length * n);
    for (let r = 0; r < t.length; r++) {
      const i = t[r];
      for (let a = 0; a < n; a++) s[r * n + a] = e[i * n + a];
    }
    return s;
  }
  _computeVertexNormals(e, t) {
    const n = e.length / 3, s = new Float32Array(n * 3);
    for (let r = 0; r < t.length; r += 3) {
      const i = t[r], a = t[r + 1], l = t[r + 2], u = e[i * 3], o = e[i * 3 + 1], c = e[i * 3 + 2], f = e[a * 3], h = e[a * 3 + 1], p = e[a * 3 + 2], d = e[l * 3], m = e[l * 3 + 1], _ = e[l * 3 + 2], P = f - u, g = h - o, y = p - c, w = d - u, v = m - o, x = _ - c, A = g * x - y * v, U = y * w - P * x, k = P * v - g * w;
      s[i * 3] += A, s[i * 3 + 1] += U, s[i * 3 + 2] += k, s[a * 3] += A, s[a * 3 + 1] += U, s[a * 3 + 2] += k, s[l * 3] += A, s[l * 3 + 1] += U, s[l * 3 + 2] += k;
    }
    for (let r = 0; r < n; r++) {
      const i = s[r * 3], a = s[r * 3 + 1], l = s[r * 3 + 2], u = Math.sqrt(i * i + a * a + l * l);
      u > 0 && (s[r * 3] /= u, s[r * 3 + 1] /= u, s[r * 3 + 2] /= u);
    }
    return s;
  }
  _getMaterialPath(e, t) {
    let n = null;
    const s = t["material:binding"];
    return s && (n = Array.isArray(s) ? s[0] : s), n || (n = this._getMaterialBindingTarget(e)), n;
  }
  _buildMaterial(e, t) {
    const n = new ye();
    let s = null;
    const r = t["material:binding"];
    if (r && (s = Array.isArray(r) ? r[0] : r), s || (s = this._getMaterialBindingTarget(e)), !s) {
      const i = [], a = e + "/";
      for (const l in this.specsByPath) {
        if (!l.startsWith(a) || !l.endsWith(".material:binding")) continue;
        const u = this.specsByPath[l];
        if (!u) continue;
        const o = u.fields.targetPaths;
        o && o.length > 0 && i.push(o[0]);
      }
      i.length > 0 && (s = this._pickBestMaterial(i));
    }
    if (!s) {
      const i = "/" + e.split("/")[1], a = this.materialsByRoot.get(i);
      if (a) {
        for (const l of a) if (l.startsWith(i + "/Looks/") || l.startsWith(i + "/Materials/")) {
          s = l;
          break;
        }
      }
    }
    return s && this._applyMaterial(n, s), n;
  }
  _buildMaterialForPath(e) {
    const t = new ye();
    return e && this._applyMaterial(t, e), t;
  }
  _applyMaterialBinding(e, t) {
    let n = this._getMaterialBindingTarget(t);
    if (!n) return;
    n = String(n).replace(/^<|>$/g, "");
    const s = new ye();
    this._applyMaterial(s, n), e.material = s;
  }
  _pickBestMaterial(e) {
    for (const t of e) {
      const n = this.shadersByMaterialPath.get(t);
      if (n) for (const s of n) {
        const r = this._getAttributes(s);
        if (r["info:id"] === "UsdUVTexture" && r["inputs:file"]) return t;
      }
    }
    return e[0];
  }
  _applyMaterial(e, t) {
    if (!this.specsByPath[t]) return;
    const n = this.shadersByMaterialPath.get(t);
    if (n) for (const s of n) {
      const r = this.specsByPath[s];
      if (!r) continue;
      const i = this._getAttributes(s)["info:id"] || r.fields["info:id"];
      i === "UsdPreviewSurface" || i === "ND_UsdPreviewSurface_surfaceshader" ? this._applyPreviewSurface(e, s) : i === "arnold:openpbr_surface" && this._applyOpenPBRSurface(e, s);
    }
  }
  _applyTextureOrValue(e, t, n, s, r, i, a, l) {
    const u = t + "." + s, o = this.specsByPath[u];
    if (o && o.fields.connectionPaths && o.fields.connectionPaths.length > 0) {
      const c = l === this._getTextureFromOpenPBRConnection ? o.fields.connectionPaths : [o.fields.connectionPaths[0]];
      for (const f of c) {
        const h = l.call(this, f);
        if (h) return h.colorSpace = i, e[r] = h, true;
      }
    }
    return n[s] !== void 0 && a && a(n[s]), false;
  }
  _applyPreviewSurface(e, t) {
    var n, s, r;
    const i = this._getAttributes(t), a = (o, c, f, h) => this._applyTextureOrValue(e, t, i, o, c, f, h, this._getTextureFromConnection), l = (o) => {
      const c = t + "." + o;
      return this.specsByPath[c];
    };
    if (a("inputs:diffuseColor", "map", oe, (o) => {
      Array.isArray(o) && o.length >= 3 && e.color.setRGB(o[0], o[1], o[2], N);
    }), e.map && e.map.userData.scale) {
      const o = e.map.userData.scale;
      Array.isArray(o) && o.length >= 3 && e.color.setRGB(o[0], o[1], o[2], N);
    }
    if (a("inputs:emissiveColor", "emissiveMap", oe, (o) => {
      Array.isArray(o) && o.length >= 3 && e.emissive.setRGB(o[0], o[1], o[2], N);
    }), e.emissiveMap) if (e.emissiveMap.userData.scale) {
      const o = e.emissiveMap.userData.scale;
      Array.isArray(o) && o.length >= 3 && e.emissive.setRGB(o[0], o[1], o[2], N);
    } else e.emissive.set(16777215);
    if (a("inputs:normal", "normalMap", K, null), e.normalMap && e.normalMap.userData.scale) {
      const o = e.normalMap.userData.scale;
      e.normalScale = new ue(o[0], o[1]);
    }
    if (a("inputs:roughness", "roughnessMap", K, (o) => {
      e.roughness = o;
    }) && (e.roughness = 1), a("inputs:metallic", "metalnessMap", K, (o) => {
      e.metalness = o;
    }) && (e.metalness = 1), a("inputs:occlusion", "aoMap", K, null), i["inputs:ior"] !== void 0 && (e.ior = i["inputs:ior"]), a("inputs:specularColor", "specularColorMap", oe, (o) => {
      Array.isArray(o) && o.length >= 3 && e.specularColor.setRGB(o[0], o[1], o[2], N);
    }), e.specularColorMap && e.specularColorMap.userData.scale) {
      const o = e.specularColorMap.userData.scale;
      Array.isArray(o) && o.length >= 3 && e.specularColor.setRGB(o[0], o[1], o[2], N);
    }
    i["inputs:clearcoat"] !== void 0 && (e.clearcoat = i["inputs:clearcoat"]), i["inputs:clearcoatRoughness"] !== void 0 && (e.clearcoatRoughness = i["inputs:clearcoatRoughness"]);
    const u = i["inputs:opacityThreshold"] !== void 0 ? i["inputs:opacityThreshold"] : 0;
    if (((r = (s = (n = l("inputs:opacity")) == null ? void 0 : n.fields) == null ? void 0 : s.connectionPaths) == null ? void 0 : r.length) > 0) u > 0 ? (e.alphaTest = u, e.transparent = false) : e.transparent = true;
    else {
      const o = i["inputs:opacity"] !== void 0 ? i["inputs:opacity"] : 1;
      o < 1 && (e.transparent = true, e.opacity = o);
    }
  }
  _applyOpenPBRSurface(e, t) {
    const n = this._getAttributes(t), s = (d, m, _, P) => this._applyTextureOrValue(e, t, n, d, m, _, P, this._getTextureFromOpenPBRConnection);
    if (s("inputs:base_color", "map", oe, (d) => {
      Array.isArray(d) && d.length >= 3 && e.color.setRGB(d[0], d[1], d[2], N);
    }), e.map && e.map.userData.scale) {
      const d = e.map.userData.scale;
      Array.isArray(d) && d.length >= 3 && e.color.setRGB(d[0], d[1], d[2], N);
    }
    s("inputs:base_metalness", "metalnessMap", K, (d) => {
      typeof d == "number" && (e.metalness = d);
    }), s("inputs:specular_roughness", "roughnessMap", K, (d) => {
      typeof d == "number" && (e.roughness = d);
    });
    const r = s("inputs:emission_color", "emissiveMap", oe, (d) => {
      Array.isArray(d) && d.length >= 3 && e.emissive.setRGB(d[0], d[1], d[2], N);
    }), i = n["inputs:emission_luminance"];
    i !== void 0 && i > 0 && (r ? e.emissiveIntensity = i : e.emissive.multiplyScalar(i));
    const a = n["inputs:transmission_weight"];
    if (a !== void 0 && a > 0) {
      e.transmission = a;
      const d = n["inputs:transmission_depth"];
      d !== void 0 && (e.thickness = d);
      const m = n["inputs:transmission_color"];
      m !== void 0 && Array.isArray(m) && (e.attenuationColor.setRGB(m[0], m[1], m[2], N), e.attenuationDistance = d || 1);
    }
    const l = n["inputs:geometry_opacity"];
    l !== void 0 && l < 1 && (e.opacity = l, e.transparent = true);
    const u = n["inputs:specular_ior"];
    u !== void 0 && (e.ior = u);
    const o = n["inputs:coat_weight"];
    if (o !== void 0 && o > 0) {
      e.clearcoat = o;
      const d = n["inputs:coat_roughness"];
      d !== void 0 && (e.clearcoatRoughness = d);
    }
    const c = n["inputs:thin_film_weight"];
    if (c !== void 0 && c > 0) {
      e.iridescence = c;
      const d = n["inputs:thin_film_ior"];
      d !== void 0 && (e.iridescenceIOR = d);
      const m = n["inputs:thin_film_thickness"];
      if (m !== void 0) {
        const _ = m * 1e3;
        e.iridescenceThicknessMinimum = _, e.iridescenceThicknessMaximum = _;
      }
    }
    const f = n["inputs:specular_weight"];
    f !== void 0 && (e.specularIntensity = f);
    const h = n["inputs:specular_color"];
    h !== void 0 && Array.isArray(h) && e.specularColor.setRGB(h[0], h[1], h[2], N);
    const p = n["inputs:specular_roughness_anisotropy"];
    p !== void 0 && p > 0 && (e.anisotropy = p), s("inputs:geometry_normal", "normalMap", K, null);
  }
  _getTextureFromOpenPBRConnection(e) {
    var t, n, s, r, i, a, l, u, o, c;
    const f = e.replace(/<|>/g, ""), h = f.split(".")[0], p = this.specsByPath[h];
    if (!p) return null;
    const d = this._getAttributes(h), m = d["info:id"] || p.fields["info:id"];
    if (p.fields.typeName === "NodeGraph") {
      const P = f.split(".")[1], g = h + "." + P, y = this.specsByPath[g];
      return ((n = (t = y == null ? void 0 : y.fields) == null ? void 0 : t.connectionPaths) == null ? void 0 : n.length) > 0 ? this._getTextureFromOpenPBRConnection(y.fields.connectionPaths[0]) : null;
    }
    if (m === "arnold:image") {
      const P = d["inputs:filename"];
      return P ? this._loadTextureFromPath(P) : null;
    }
    if (m && m.startsWith("ND_image_")) {
      const P = d["inputs:file"];
      return P ? this._loadTextureFromPath(P) : null;
    }
    if (m === "MayaND_fileTexture_color4") {
      const P = h + ".inputs:inColor", g = this.specsByPath[P];
      return ((r = (s = g == null ? void 0 : g.fields) == null ? void 0 : s.connectionPaths) == null ? void 0 : r.length) > 0 ? this._getTextureFromOpenPBRConnection(g.fields.connectionPaths[0]) : null;
    }
    if (m && m.startsWith("ND_convert_")) {
      const P = h + ".inputs:in", g = this.specsByPath[P];
      return ((a = (i = g == null ? void 0 : g.fields) == null ? void 0 : i.connectionPaths) == null ? void 0 : a.length) > 0 ? this._getTextureFromOpenPBRConnection(g.fields.connectionPaths[0]) : null;
    }
    if (m === "arnold:bump2d") {
      const P = h + ".inputs:bump_map", g = this.specsByPath[P];
      return ((u = (l = g == null ? void 0 : g.fields) == null ? void 0 : l.connectionPaths) == null ? void 0 : u.length) > 0 ? this._getTextureFromOpenPBRConnection(g.fields.connectionPaths[0]) : null;
    }
    if (m === "arnold:color_correct") {
      const P = h + ".inputs:input", g = this.specsByPath[P];
      return ((c = (o = g == null ? void 0 : g.fields) == null ? void 0 : o.connectionPaths) == null ? void 0 : c.length) > 0 ? this._getTextureFromOpenPBRConnection(g.fields.connectionPaths[0]) : null;
    }
    const _ = h.substring(0, h.lastIndexOf("/"));
    if (_) {
      const P = this.specsByPath[_];
      if (P) {
        const g = this._getAttributes(_);
        if ((g["info:id"] || P.fields["info:id"]) === "arnold:image") {
          const y = g["inputs:filename"];
          if (y) return this._loadTextureFromPath(y);
        }
      }
    }
    return null;
  }
  _loadTextureFromPath(e) {
    if (!e) return null;
    if (this.textureCache[e]) return this.textureCache[e];
    const t = this._loadTexture(e, null, null);
    return t && (this.textureCache[e] = t), t;
  }
  _getTextureFromConnection(e) {
    var t, n, s, r;
    const i = e.split(".")[0], a = this.specsByPath[i];
    if (!a) return null;
    const l = this._getAttributes(i);
    if ((l["info:id"] || a.fields["info:id"]) !== "UsdUVTexture") return null;
    const u = l["inputs:file"];
    if (!u) return null;
    let o = null, c = 0;
    const f = i + ".inputs:st", h = this.specsByPath[f];
    if (((n = (t = h == null ? void 0 : h.fields) == null ? void 0 : t.connectionPaths) == null ? void 0 : n.length) > 0) {
      const P = h.fields.connectionPaths[0].replace(/<|>/g, "").split(".")[0], g = this.specsByPath[P];
      if (g) {
        const y = this._getAttributes(P), w = y["info:id"] || g.fields["info:id"];
        if (w === "UsdTransform2d") {
          o = y;
          const v = P + ".inputs:in", x = this.specsByPath[v];
          if (((r = (s = x == null ? void 0 : x.fields) == null ? void 0 : s.connectionPaths) == null ? void 0 : r.length) > 0) {
            const A = x.fields.connectionPaths[0].replace(/<|>/g, "").split(".")[0], U = this._getAttributes(A)["inputs:varname"];
            U === "st1" ? c = 1 : U === "st2" && (c = 2);
          }
        } else if (w === "UsdPrimvarReader_float2") {
          const v = y["inputs:varname"];
          v === "st1" ? c = 1 : v === "st2" && (c = 2);
        }
      }
    }
    const p = l["inputs:scale"], d = l["inputs:bias"];
    let m = u;
    if (p && (m += ":s" + p.join(",")), d && (m += ":b" + d.join(",")), this.textureCache[m]) return this.textureCache[m];
    const _ = this._loadTexture(u, l, o);
    return _ && (p && (_.userData.scale = p), d && (_.userData.bias = d), c !== 0 && (_.channel = c), this.textureCache[m] = _), _;
  }
  _applyTextureTransforms(e, t) {
    if (!t) return;
    const n = t["inputs:scale"];
    n && Array.isArray(n) && n.length >= 2 && e.repeat.set(n[0], n[1]);
    const s = t["inputs:translation"];
    s && Array.isArray(s) && s.length >= 2 && e.offset.set(s[0], s[1]);
    const r = t["inputs:rotation"];
    typeof r == "number" && (e.rotation = r * Math.PI / 180);
  }
  _loadTexture(e, t, n) {
    let s = e;
    s.startsWith("@") && (s = s.slice(1)), s.endsWith("@") && (s = s.slice(0, -1));
    const r = this._resolveFilePath(s);
    let i = this.assets[r];
    if (i || (i = this.assets[s]), !i) {
      const a = s.split("/").pop();
      for (const l in this.assets) if (l.endsWith(a) || l.endsWith("/" + a)) return this._createTextureFromData(this.assets[l], t, n);
      return this.basePath ? this._createTextureFromData(r, t, n) : this.manager ? this._createTextureFromData(a, t, n) : (console.warn("USDLoader: Texture not found:", s), null);
    }
    return this._createTextureFromData(i, t, n);
  }
  _createTextureFromData(e, t, n) {
    if (!e) return null;
    const s = this, r = new Xe();
    let i;
    if (typeof e == "string") i = e;
    else if (e instanceof Uint8Array || e instanceof ArrayBuffer) {
      const a = new Blob([e]);
      i = URL.createObjectURL(a);
    } else return null;
    return this.texturePromises.push(new Promise((a) => {
      this.imageLoader.load(i, function(l) {
        r.image = l, t && (r.wrapS = s._getWrapMode(t["inputs:wrapS"]), r.wrapT = s._getWrapMode(t["inputs:wrapT"])), s._applyTextureTransforms(r, n), r.needsUpdate = true, typeof e != "string" && URL.revokeObjectURL(i), a();
      }, void 0, function() {
        console.warn("USDLoader: Failed to load texture:", i), typeof e != "string" && URL.revokeObjectURL(i), a();
      });
    })), r;
  }
  _getWrapMode(e) {
    return e === "repeat" ? ke : e === "mirror" ? Ze : e === "clamp" ? $e : ke;
  }
  _buildSkeleton(e) {
    const t = this._getAttributes(e), n = t.joints;
    if (!n || n.length === 0) return null;
    const s = t.bindTransforms, r = t.restTransforms, i = this._flattenMatrixArray(s, n.length), a = this._flattenMatrixArray(r, n.length), l = [], u = {}, o = [];
    for (let p = 0; p < n.length; p++) {
      const d = n[p], m = d.split("/").pop(), _ = new Qe();
      if (_.name = m, l.push(_), u[d] = { bone: _, index: p }, i && i.length >= (p + 1) * 16) {
        const P = new J(), g = i.slice(p * 16, (p + 1) * 16);
        P.set(g[0], g[4], g[8], g[12], g[1], g[5], g[9], g[13], g[2], g[6], g[10], g[14], g[3], g[7], g[11], g[15]);
        const y = P.clone().invert();
        o.push(y);
      } else o.push(new J());
    }
    for (let p = 0; p < n.length; p++) {
      const d = n[p].split("/");
      if (d.length > 1) {
        const m = d.slice(0, -1).join("/"), _ = u[m];
        _ && _.bone.add(l[p]);
      }
    }
    if (a && a.length >= n.length * 16) for (let p = 0; p < n.length; p++) {
      const d = new J(), m = a.slice(p * 16, (p + 1) * 16);
      d.set(m[0], m[4], m[8], m[12], m[1], m[5], m[9], m[13], m[2], m[6], m[10], m[14], m[3], m[7], m[11], m[15]), d.decompose(l[p].position, l[p].quaternion, l[p].scale);
    }
    const c = l.filter((p) => !p.parent || !p.parent.isBone), f = this.specsByPath[e + ".skel:animationSource"];
    let h = null;
    return f && f.fields.targetPaths && f.fields.targetPaths.length > 0 && (h = f.fields.targetPaths[0]), { skeleton: new Ye(l, o), joints: n, rootBones: c, animationPath: h, path: e };
  }
  _bindSkeletons() {
    for (const e of this.skinnedMeshes) {
      const { mesh: t, skeletonPath: n, localJoints: s, geomBindTransform: r } = e;
      let i = null;
      if (n && this.skeletons[n] && (i = this.skeletons[n]), !i) {
        for (const c in this.skeletons) if (n && (n.includes(c) || c.includes(n))) {
          i = this.skeletons[c];
          break;
        }
      }
      if (!i) {
        const c = Object.keys(this.skeletons);
        c.length > 0 && (i = this.skeletons[c[0]]);
      }
      if (!i) {
        console.warn("USDComposer: No skeleton found for skinned mesh", t.name);
        continue;
      }
      const { skeleton: a, rootBones: l, joints: u } = i;
      if (s && s.length > 0) {
        const c = t.geometry.attributes.skinIndex;
        if (c) {
          const f = [];
          for (let p = 0; p < s.length; p++) {
            const d = s[p], m = u.indexOf(d);
            f[p] = m >= 0 ? m : 0;
          }
          const h = c.array;
          for (let p = 0; p < h.length; p++) {
            const d = h[p];
            d < f.length && (h[p] = f[d]);
          }
        }
      }
      for (const c of l) t.add(c);
      const o = new J();
      if (r && r.length === 16) {
        const c = r;
        o.set(c[0], c[4], c[8], c[12], c[1], c[5], c[9], c[13], c[2], c[6], c[10], c[14], c[3], c[7], c[11], c[15]);
      }
      t.bind(a, o);
    }
  }
  _buildAnimations() {
    const e = [];
    for (const n in this.specsByPath) {
      const s = this.specsByPath[n];
      if (s.specType !== ee.Prim || s.fields.typeName !== "SkelAnimation") continue;
      const r = this._buildAnimationClip(n);
      r && e.push(r);
    }
    const t = this._buildTransformAnimations();
    return t.length > 0 && e.push(new Fe("TransformAnimation", -1, t)), e;
  }
  _buildTransformAnimations() {
    var e, t, n, s, r, i, a;
    const l = [];
    for (const u in this.specsByPath) {
      const o = this.specsByPath[u];
      if (o.specType !== ee.Prim) continue;
      const c = (e = o.fields) == null ? void 0 : e.typeName;
      if (c !== "Xform" && c !== "Scope" && c !== "Mesh") continue;
      const f = u.split("/").pop(), h = u + ".xformOp:orient", p = this.specsByPath[h];
      if ((t = p == null ? void 0 : p.fields) != null && t.timeSamples) {
        const { times: v, values: x } = p.fields.timeSamples, A = [], U = [];
        for (let k = 0; k < v.length; k++) {
          A.push(v[k] / this.fps);
          const B = x[k];
          U.push(B[0], B[1], B[2], B[3]);
        }
        A.length > 0 && l.push(new fe(f + ".quaternion", new Float32Array(A), new Float32Array(U)));
      }
      const d = u + ".xformOp:rotateXYZ", m = this.specsByPath[d];
      if ((n = m == null ? void 0 : m.fields) != null && n.timeSamples) {
        const { times: v, values: x } = m.fields.timeSamples, A = [], U = [], k = new ve(), B = new me();
        for (let W = 0; W < v.length; W++) {
          A.push(v[W] / this.fps);
          const D = x[W];
          k.set(D[0] * Math.PI / 180, D[1] * Math.PI / 180, D[2] * Math.PI / 180, "ZYX"), B.setFromEuler(k), U.push(B.x, B.y, B.z, B.w);
        }
        A.length > 0 && l.push(new fe(f + ".quaternion", new Float32Array(A), new Float32Array(U)));
      }
      const _ = u + ".xformOp:translate", P = this.specsByPath[_];
      if ((s = P == null ? void 0 : P.fields) != null && s.timeSamples) {
        const { times: v, values: x } = P.fields.timeSamples, A = [], U = [];
        for (let k = 0; k < v.length; k++) {
          A.push(v[k] / this.fps);
          const B = x[k];
          U.push(B[0], B[1], B[2]);
        }
        A.length > 0 && l.push(new se(f + ".position", new Float32Array(A), new Float32Array(U)));
      }
      const g = u + ".xformOp:scale", y = this.specsByPath[g];
      if ((r = y == null ? void 0 : y.fields) != null && r.timeSamples) {
        const { times: v, values: x } = y.fields.timeSamples, A = [], U = [];
        for (let k = 0; k < v.length; k++) {
          A.push(v[k] / this.fps);
          const B = x[k];
          U.push(B[0], B[1], B[2]);
        }
        A.length > 0 && l.push(new se(f + ".scale", new Float32Array(A), new Float32Array(U)));
      }
      const w = ((i = o.fields) == null ? void 0 : i.properties) || [];
      for (const v of w) {
        if (!v.startsWith("xformOp:transform")) continue;
        const x = u + "." + v, A = this.specsByPath[x];
        if (!((a = A == null ? void 0 : A.fields) != null && a.timeSamples)) continue;
        const { times: U, values: k } = A.fields.timeSamples, B = [], W = [], D = [], G = [], re = [], ie = [], ae = new J(), te = new L(), Z = new me(), $ = new L();
        for (let q = 0; q < U.length; q++) {
          const M = k[q];
          if (!M || M.length < 16) continue;
          const X = U[q] / this.fps;
          ae.set(M[0], M[4], M[8], M[12], M[1], M[5], M[9], M[13], M[2], M[6], M[10], M[14], M[3], M[7], M[11], M[15]), ae.decompose(te, Z, $), B.push(X), W.push(te.x, te.y, te.z), D.push(X), G.push(Z.x, Z.y, Z.z, Z.w), re.push(X), ie.push($.x, $.y, $.z);
        }
        B.length > 0 && (l.push(new se(f + ".position", new Float32Array(B), new Float32Array(W))), l.push(new fe(f + ".quaternion", new Float32Array(D), new Float32Array(G))), l.push(new se(f + ".scale", new Float32Array(re), new Float32Array(ie))));
        break;
      }
    }
    return l;
  }
  _buildAnimationClip(e) {
    const t = this._getAttributes(e).joints;
    if (!t || t.length === 0) return null;
    const n = [], s = this._getTimeSampledAttribute(e, "rotations");
    if (s && s.times && s.values) {
      const { times: l, values: u } = s;
      for (let o = 0; o < t.length; o++) {
        const c = t[o].split("/").pop(), f = [], h = [];
        for (let p = 0; p < l.length; p++) {
          const d = u[p];
          if (!d || d.length < (o + 1) * 4) continue;
          f.push(l[p] / this.fps);
          const m = d[o * 4 + 0], _ = d[o * 4 + 1], P = d[o * 4 + 2], g = d[o * 4 + 3];
          h.push(m, _, P, g);
        }
        f.length > 0 && n.push(new fe(c + ".quaternion", new Float32Array(f), new Float32Array(h)));
      }
    }
    const r = this._getTimeSampledAttribute(e, "translations");
    if (r && r.times && r.values) {
      const { times: l, values: u } = r;
      for (let o = 0; o < t.length; o++) {
        const c = t[o].split("/").pop(), f = [], h = [];
        for (let p = 0; p < l.length; p++) {
          const d = u[p];
          !d || d.length < (o + 1) * 3 || (f.push(l[p] / this.fps), h.push(d[o * 3 + 0], d[o * 3 + 1], d[o * 3 + 2]));
        }
        f.length > 0 && n.push(new se(c + ".position", new Float32Array(f), new Float32Array(h)));
      }
    }
    const i = this._getTimeSampledAttribute(e, "scales");
    if (i && i.times && i.values) {
      const { times: l, values: u } = i;
      for (let o = 0; o < t.length; o++) {
        const c = t[o].split("/").pop(), f = [], h = [];
        for (let p = 0; p < l.length; p++) {
          const d = u[p];
          !d || d.length < (o + 1) * 3 || (f.push(l[p] / this.fps), h.push(d[o * 3 + 0], d[o * 3 + 1], d[o * 3 + 2]));
        }
        f.length > 0 && n.push(new se(c + ".scale", new Float32Array(f), new Float32Array(h)));
      }
    }
    if (n.length === 0) return null;
    const a = e.split("/").pop();
    return new Fe(a, -1, n);
  }
  _getTimeSampledAttribute(e, t) {
    const n = e + "." + t, s = this.specsByPath[n];
    if (s && s.fields.timeSamples) {
      const r = s.fields.timeSamples;
      if (r.times && r.values) return r;
    }
    return null;
  }
  _flattenMatrixArray(e, t) {
    if (!e || e.length === 0) return null;
    if (typeof e[0] == "number") return e;
    const n = [];
    for (let s = 0; s < t; s++) for (let r = 0; r < 4; r++) {
      const i = e[s * 4 + r];
      i && i.length === 4 ? n.push(i[0], i[1], i[2], i[3]) : n.push(r === 0 ? 1 : 0, r === 1 ? 1 : 0, r === 2 ? 1 : 0, r === 3 ? 1 : 0);
    }
    return n;
  }
}
class ut extends Te {
  constructor(e) {
    super(e);
  }
  load(e, t, n, s) {
    const r = this, i = r.path === "" ? Me.extractUrlBase(e) : r.path, a = new Ie(r.manager);
    a.setPriority(r.priority), a.setCache(r.cache), a.setPath(r.path), a.setResponseType("arraybuffer"), a.setRequestHeader(r.requestHeader), a.setWithCredentials(r.withCredentials), a.load(e, function(l) {
      try {
        r.parse(l, i, t, s);
      } catch (u) {
        s ? s(u) : console.error(u), r.manager.itemError(e);
      }
    }, n, s);
  }
  parse(e, t = "", n, s) {
    const r = new tt(), i = new lt(), a = new TextDecoder();
    function l(g) {
      return g instanceof ArrayBuffer ? g : g.byteOffset === 0 && g.byteLength === g.buffer.byteLength ? g.buffer : g.buffer.slice(g.byteOffset, g.byteOffset + g.byteLength);
    }
    function u(g) {
      const y = g.lastIndexOf(".");
      return y < 0 || g.lastIndexOf("/") > y ? "" : g.slice(y + 1).toLowerCase();
    }
    function o(g) {
      const y = {};
      for (const w in g) {
        const v = g[w], x = u(w);
        if (x === "png" || x === "jpg" || x === "jpeg" || x === "avif") {
          y[w] = v;
          continue;
        }
        x !== "usd" && x !== "usda" && x !== "usdc" || (c(v) ? y[w] = i.parseData(l(v)) : y[w] = r.parseData(a.decode(v)));
      }
      return y;
    }
    function c(g) {
      const y = new Uint8Array([80, 88, 82, 45, 85, 83, 68, 67]), w = g instanceof Uint8Array ? g : new Uint8Array(g);
      if (w.byteLength < y.length) return false;
      for (let v = 0; v < y.length; v++) if (w[v] !== y[v]) return false;
      return true;
    }
    function f(g) {
      const y = Object.keys(g);
      if (y.length < 1) return { file: void 0, filename: "", basePath: "" };
      const w = y[0], v = u(w);
      let x = false;
      const A = w.lastIndexOf("/"), U = A >= 0 ? w.slice(0, A) : "";
      if (v === "usda") return { file: g[w], filename: w, basePath: U };
      if (v === "usdc") x = true;
      else if (v === "usd") if (c(g[w])) x = true;
      else return { file: g[w], filename: w, basePath: U };
      return x ? { file: g[w], filename: w, basePath: U } : { file: void 0, filename: "", basePath: "" };
    }
    const h = this, p = (g, y) => (n && Promise.all(g.texturePromises).then(() => n(y)).catch((w) => s ? s(w) : console.error(w)), y);
    if (typeof e == "string") {
      const g = new ne(h.manager);
      g.imageLoader.setCrossOrigin(h.crossOrigin), g.imageLoader.setPriority(h.priority), g.imageLoader.setCache(h.cache);
      const y = r.parseData(e);
      return p(g, g.compose(y, {}, {}, t));
    }
    if (c(e)) {
      const g = new ne(h.manager);
      g.imageLoader.setCrossOrigin(h.crossOrigin), g.imageLoader.setPriority(h.priority), g.imageLoader.setCache(h.cache);
      const y = i.parseData(l(e));
      return p(g, g.compose(y, {}, {}, t));
    }
    const d = new Uint8Array(e);
    if (d[0] === 80 && d[1] === 75) {
      const g = Ce(d), y = o(g), { file: w, filename: v, basePath: x } = f(g);
      if (!w) throw new Error("THREE.USDLoader: Invalid USDZ package. The first ZIP entry must be a USD layer (.usd/.usda/.usdc).");
      const A = new ne(h.manager);
      A.imageLoader.setCrossOrigin(h.crossOrigin), A.imageLoader.setPriority(h.priority), A.imageLoader.setCache(h.cache);
      const U = y[v];
      if (!U) throw new Error('THREE.USDLoader: Failed to parse root layer "' + v + '".');
      return p(A, A.compose(U, y, {}, x));
    }
    const m = new ne(h.manager);
    m.imageLoader.setCrossOrigin(h.crossOrigin), m.imageLoader.setPriority(h.priority), m.imageLoader.setCache(h.cache);
    const _ = a.decode(d), P = r.parseData(_);
    return p(m, m.compose(P, {}, {}, t));
  }
}
export {
  ut as USDLoader
};

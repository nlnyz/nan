import { a1 as q, ab as O, as as se, a2 as Z, aC as ve, a6 as ne, aD as H, ax as xe, a9 as Ae, bd as pe, a3 as Ie, aa as B, bc as fe, a4 as Re } from "./astral3d-C-LuXrgB.js";
const ie = 0, oe = 1, le = 2, ce = 3, he = 4, de = 5, X = 0, Ve = 1, Pe = 2, _e = 3, We = 4, Oe = 5, ue = 6, _ = "16", z = "24", $ = ve, j = new H(), Y = new H();
class He extends fe {
  constructor(e, t) {
    super(e, t), this.isConditionalLine = true;
  }
}
function Ue(N) {
  for (let e = 0, t = N.length; e < t; e++) {
    const r = N[e], s = r.vertices, c = s[0], m = s[1], n = s[2];
    j.subVectors(m, c), Y.subVectors(n, m), r.faceNormal = new H().crossVectors(j, Y).normalize();
  }
}
const ge = new pe();
function ze(N, e, t = false) {
  const r = 100.00000001000001;
  function s(i) {
    const L = ~~(i.x * r), C = ~~(i.y * r), h = ~~(i.z * r);
    return `${L},${C},${h}`;
  }
  function c(i, L) {
    return `${s(i)}_${s(L)}`;
  }
  function m(i, L, C) {
    C.direction.subVectors(L, i).normalize();
    const h = i.dot(C.direction);
    return C.origin.copy(i).addScaledVector(C.direction, -h), C;
  }
  function n(i) {
    return c(i.origin, i.direction);
  }
  const l = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), F = /* @__PURE__ */ new Map(), f = [];
  for (let i = 0, L = e.length; i < L; i++) {
    const C = e[i].vertices, h = C[0], u = C[1];
    if (l.add(c(h, u)), l.add(c(u, h)), t) {
      const w = m(h, u, new pe()), E = n(w);
      if (!o.has(E)) {
        m(u, h, w);
        const M = n(w), b = { ray: w, distances: [] };
        o.set(E, b), o.set(M, b);
      }
      const v = o.get(E);
      let y = v.ray.direction.dot(h), k = v.ray.direction.dot(u);
      y > k && ([y, k] = [k, y]), v.distances.push(y, k);
    }
  }
  for (let i = 0, L = N.length; i < L; i++) {
    const C = N[i], h = C.vertices, u = h.length;
    for (let w = 0; w < u; w++) {
      const E = w, v = (w + 1) % u, y = h[E], k = h[v], M = c(y, k);
      if (l.has(M)) continue;
      if (t) {
        m(y, k, ge);
        const S = n(ge);
        if (o.has(S)) {
          const T = o.get(S), { ray: D, distances: a } = T;
          let p = D.direction.dot(y), g = D.direction.dot(k);
          p > g && ([p, g] = [g, p]);
          let d = false;
          for (let x = 0, A = a.length; x < A; x += 2) if (p >= a[x] && g <= a[x + 1]) {
            d = true;
            break;
          }
          if (d) continue;
        }
      }
      const b = { index: E, tri: C };
      F.set(M, b);
    }
  }
  for (const i of F.values()) {
    const L = [i];
    for (; L.length > 0; ) {
      const C = L.pop().tri, h = C.vertices, u = C.normals, w = C.faceNormal, E = h.length;
      for (let v = 0; v < E; v++) {
        const y = v, k = (v + 1) % E, M = h[y], b = h[k], S = c(M, b);
        F.delete(S);
        const T = c(b, M), D = F.get(T);
        if (D) {
          const a = D.tri, p = D.index, g = a.normals, d = g.length, x = a.faceNormal;
          if (Math.abs(a.faceNormal.dot(C.faceNormal)) < 0.25) continue;
          F.has(T) && (L.push(D), F.delete(T));
          const A = (p + 1) % d;
          u[y] && g[A] && u[y] !== g[A] && (g[A].norm.add(u[y].norm), u[y].norm = g[A].norm);
          let R = u[y] || g[A];
          R === null && (R = { norm: new H() }, f.push(R.norm)), u[y] === null && (u[y] = R, R.norm.add(w)), g[A] === null && (g[A] = R, R.norm.add(x)), u[k] && g[p] && u[k] !== g[p] && (g[p].norm.add(u[k].norm), u[k].norm = g[p].norm);
          let I = u[k] || g[p];
          I === null && (I = { norm: new H() }, f.push(I.norm)), u[k] === null && (u[k] = I, I.norm.add(w)), g[p] === null && (g[p] = I, I.norm.add(x));
        }
      }
    }
  }
  for (let i = 0, L = f.length; i < L; i++) f[i].normalize();
}
function me(N) {
  return N === "Part" || N === "Unofficial_Part";
}
function Be(N) {
  return /primitive/i.test(N) || N === "Subpart";
}
class G {
  constructor(e, t) {
    this.line = e, this.lineLength = e.length, this.currentCharIndex = 0, this.currentChar = " ", this.lineNumber = t;
  }
  seekNonSpace() {
    for (; this.currentCharIndex < this.lineLength; ) {
      if (this.currentChar = this.line.charAt(this.currentCharIndex), this.currentChar !== " " && this.currentChar !== "	") return;
      this.currentCharIndex++;
    }
  }
  getToken() {
    const e = this.currentCharIndex++;
    for (; this.currentCharIndex < this.lineLength && (this.currentChar = this.line.charAt(this.currentCharIndex), !(this.currentChar === " " || this.currentChar === "	")); ) this.currentCharIndex++;
    const t = this.currentCharIndex;
    return this.seekNonSpace(), this.line.substring(e, t);
  }
  getVector() {
    return new H(parseFloat(this.getToken()), parseFloat(this.getToken()), parseFloat(this.getToken()));
  }
  getRemainingString() {
    return this.line.substring(this.currentCharIndex, this.lineLength);
  }
  isAtTheEnd() {
    return this.currentCharIndex >= this.lineLength;
  }
  setToEnd() {
    this.currentCharIndex = this.lineLength;
  }
  getLineNumberString() {
    return this.lineNumber >= 0 ? " at line " + this.lineNumber : "";
  }
}
class Ge {
  constructor(e) {
    this.loader = e, this._cache = {};
  }
  cloneResult(e) {
    const t = {};
    return t.faces = e.faces.map((r) => ({ colorCode: r.colorCode, material: r.material, vertices: r.vertices.map((s) => s.clone()), normals: r.normals.map(() => null), faceNormal: null })), t.conditionalSegments = e.conditionalSegments.map((r) => ({ colorCode: r.colorCode, material: r.material, vertices: r.vertices.map((s) => s.clone()), controlPoints: r.controlPoints.map((s) => s.clone()) })), t.lineSegments = e.lineSegments.map((r) => ({ colorCode: r.colorCode, material: r.material, vertices: r.vertices.map((s) => s.clone()) })), t.type = e.type, t.category = e.category, t.keywords = e.keywords, t.author = e.author, t.subobjects = e.subobjects, t.fileName = e.fileName, t.totalFaces = e.totalFaces, t.startingBuildingStep = e.startingBuildingStep, t.materials = e.materials, t.group = null, t;
  }
  async fetchData(e) {
    let t = false, r = X;
    for (; r !== ue; ) {
      let s = e;
      switch (r) {
        case _e:
          r = r + 1;
          break;
        case X:
          s = "parts/" + s, r = r + 1;
          break;
        case Ve:
          s = "p/" + s, r = r + 1;
          break;
        case Pe:
          s = "models/" + s, r = r + 1;
          break;
        case We:
          s = e.substring(0, e.lastIndexOf("/") + 1) + s, r = r + 1;
          break;
        case Oe:
          t ? r = ue : (e = e.toLowerCase(), s = e, t = true, r = X);
          break;
      }
      const c = this.loader, m = new Z(c.manager);
      m.setPriority(c.priority), m.setCache(c.cache), m.setPath(c.partsLibraryPath), m.setRequestHeader(c.requestHeader), m.setWithCredentials(c.withCredentials);
      try {
        return await m.loadAsync(s);
      } catch {
        continue;
      }
    }
    throw new Error('THREE.LDrawLoader: Subobject "' + e + '" could not be loaded.');
  }
  parse(e, t = null) {
    const r = this.loader, s = [], c = [], m = [], n = [], l = {}, o = (T) => l[T] || null;
    let F = "Model", f = null, i = null, L = null, C = 0;
    e.indexOf(`\r
`) !== -1 && (e = e.replace(/\r\n/g, `
`));
    const h = e.split(`
`), u = h.length;
    let w = false, E = null, v = null, y = false, k = true, M = false, b = true, S = false;
    for (let T = 0; T < u; T++) {
      const D = h[T];
      if (D.length === 0) continue;
      if (w) {
        D.startsWith("0 FILE ") ? (this.setData(E, v), E = D.substring(7), v = "") : v += D + `
`;
        continue;
      }
      const a = new G(D, T + 1);
      if (a.seekNonSpace(), a.isAtTheEnd()) continue;
      const p = a.getToken();
      let g, d, x, A, R, I, V, U, K, ee, te;
      switch (p) {
        case "0":
          const ae = a.getToken();
          if (ae) switch (ae) {
            case "!LDRAW_ORG":
              F = a.getToken();
              break;
            case "!COLOUR":
              g = r.parseColorMetaDirective(a), g ? l[g.userData.code] = g : console.warn("LDrawLoader: Error parsing material" + a.getLineNumberString());
              break;
            case "!CATEGORY":
              f = a.getToken();
              break;
            case "!KEYWORDS":
              const re = a.getRemainingString().split(",");
              re.length > 0 && (i || (i = []), re.forEach(function(W) {
                i.push(W.trim());
              }));
              break;
            case "FILE":
              T > 0 && (w = true, E = a.getRemainingString(), v = "", y = false, k = true);
              break;
            case "BFC":
              for (; !a.isAtTheEnd(); ) {
                const W = a.getToken();
                switch (W) {
                  case "CERTIFY":
                  case "NOCERTIFY":
                    y = W === "CERTIFY", k = true;
                    break;
                  case "CW":
                  case "CCW":
                    k = W === "CCW";
                    break;
                  case "INVERTNEXT":
                    M = true;
                    break;
                  case "CLIP":
                  case "NOCLIP":
                    b = W === "CLIP";
                    break;
                  default:
                    console.warn('THREE.LDrawLoader: BFC directive "' + W + '" is unknown.');
                    break;
                }
              }
              break;
            case "STEP":
              S = true;
              break;
            case "Author:":
              L = a.getToken();
              break;
          }
          break;
        case "1":
          d = a.getToken(), g = o(d);
          const Ce = parseFloat(a.getToken()), we = parseFloat(a.getToken()), Me = parseFloat(a.getToken()), be = parseFloat(a.getToken()), Ee = parseFloat(a.getToken()), Le = parseFloat(a.getToken()), ye = parseFloat(a.getToken()), ke = parseFloat(a.getToken()), Te = parseFloat(a.getToken()), De = parseFloat(a.getToken()), Se = parseFloat(a.getToken()), Ne = parseFloat(a.getToken()), Fe = new Ae().set(be, Ee, Le, Ce, ye, ke, Te, we, De, Se, Ne, Me, 0, 0, 0, 1);
          let P = a.getRemainingString().trim().replace(/\\/g, "/");
          r.fileMap[P] ? P = r.fileMap[P] : P.startsWith("s/") ? P = "parts/" + P : P.startsWith("48/") && (P = "p/" + P), n.push({ material: g, colorCode: d, matrix: Fe, fileName: P, inverted: M, startingBuildingStep: S }), S = false, M = false;
          break;
        case "2":
          d = a.getToken(), g = o(d), I = a.getVector(), V = a.getVector(), x = { material: g, colorCode: d, vertices: [I, V] }, c.push(x);
          break;
        case "5":
          d = a.getToken(), g = o(d), I = a.getVector(), V = a.getVector(), ee = a.getVector(), te = a.getVector(), x = { material: g, colorCode: d, vertices: [I, V], controlPoints: [ee, te] }, m.push(x);
          break;
        case "3":
          d = a.getToken(), g = o(d), A = k, R = !y || !b, A === true ? (I = a.getVector(), V = a.getVector(), U = a.getVector()) : (U = a.getVector(), V = a.getVector(), I = a.getVector()), s.push({ material: g, colorCode: d, faceNormal: null, vertices: [I, V, U], normals: [null, null, null], doubleSided: R }), C += R ? 2 : 1;
          break;
        case "4":
          d = a.getToken(), g = o(d), A = k, R = !y || !b, A === true ? (I = a.getVector(), V = a.getVector(), U = a.getVector(), K = a.getVector()) : (K = a.getVector(), U = a.getVector(), V = a.getVector(), I = a.getVector()), s.push({ material: g, colorCode: d, faceNormal: null, vertices: [I, V, U, K], normals: [null, null, null, null], doubleSided: R }), C += R ? 4 : 2;
          break;
        default:
          throw new Error('THREE.LDrawLoader: Unknown line type "' + p + '"' + a.getLineNumberString() + ".");
      }
    }
    return w && this.setData(E, v), { faces: s, conditionalSegments: m, lineSegments: c, type: F, category: f, keywords: i, author: L, subobjects: n, totalFaces: C, startingBuildingStep: S, materials: l, fileName: t, group: null };
  }
  getData(e, t = true) {
    const r = e.toLowerCase(), s = this._cache[r];
    return s === null || s instanceof Promise ? null : t ? this.cloneResult(s) : s;
  }
  async ensureDataLoaded(e) {
    const t = e.toLowerCase();
    t in this._cache || (this._cache[t] = this.fetchData(e).then((r) => {
      const s = this.parse(r, e);
      return this._cache[t] = s, s;
    })), await this._cache[t];
  }
  setData(e, t) {
    const r = e.toLowerCase();
    this._cache[r] = this.parse(t, e);
  }
}
function J(N, e, t, r) {
  return (!r && N === _ || r && N === z) && (N = e), t[N] || null;
}
class qe {
  constructor(e) {
    this.loader = e, this.parseCache = new Ge(e), this._cache = {};
  }
  async processIntoMesh(e) {
    const t = this.loader, r = this.parseCache, s = /* @__PURE__ */ new Set(), c = async (n, l = null) => {
      const o = n.subobjects, F = [];
      for (let L = 0, C = o.length; L < C; L++) {
        const h = o[L], u = r.ensureDataLoaded(h.fileName).then(() => {
          const w = r.getData(h.fileName, false);
          return Be(w.type) ? c(r.getData(h.fileName), h) : this.loadModel(h.fileName).catch((E) => (console.warn(E), null));
        });
        F.push(u);
      }
      const f = new xe();
      f.userData.category = n.category, f.userData.keywords = n.keywords, f.userData.author = n.author, f.userData.type = n.type, f.userData.fileName = n.fileName, n.group = f;
      const i = await Promise.all(F);
      for (let L = 0, C = i.length; L < C; L++) {
        const h = n.subobjects[L], u = i[L];
        if (u === null) continue;
        if (u.isGroup) {
          const p = u;
          h.matrix.decompose(p.position, p.quaternion, p.scale), p.userData.startingBuildingStep = h.startingBuildingStep, p.name = h.fileName, t.applyMaterialsToMesh(p, h.colorCode, n.materials), p.userData.colorCode = h.colorCode, f.add(p);
          continue;
        }
        u.group.children.length && f.add(u.group);
        const w = n.lineSegments, E = n.conditionalSegments, v = n.faces, y = u.lineSegments, k = u.conditionalSegments, M = u.faces, b = h.matrix, S = h.inverted, T = b.determinant() < 0, D = h.colorCode, a = D === _ ? z : D;
        for (let p = 0, g = y.length; p < g; p++) {
          const d = y[p], x = d.vertices;
          x[0].applyMatrix4(b), x[1].applyMatrix4(b), d.colorCode = d.colorCode === z ? a : d.colorCode, d.material = d.material || J(d.colorCode, d.colorCode, n.materials, true), w.push(d);
        }
        for (let p = 0, g = k.length; p < g; p++) {
          const d = k[p], x = d.vertices, A = d.controlPoints;
          x[0].applyMatrix4(b), x[1].applyMatrix4(b), A[0].applyMatrix4(b), A[1].applyMatrix4(b), d.colorCode = d.colorCode === z ? a : d.colorCode, d.material = d.material || J(d.colorCode, d.colorCode, n.materials, true), E.push(d);
        }
        for (let p = 0, g = M.length; p < g; p++) {
          const d = M[p], x = d.vertices;
          for (let A = 0, R = x.length; A < R; A++) x[A].applyMatrix4(b);
          d.colorCode = d.colorCode === _ ? D : d.colorCode, d.material = d.material || J(d.colorCode, D, n.materials, false), s.add(d.colorCode), T !== S && x.reverse(), v.push(d);
        }
        n.totalFaces += u.totalFaces;
      }
      return l && (t.applyMaterialsToMesh(f, l.colorCode, n.materials), f.userData.colorCode = l.colorCode), n;
    };
    for (let n = 0, l = e.faces; n < l; n++) s.add(e.faces[n].colorCode);
    if (await c(e), t.smoothNormals) {
      const n = s.size > 1;
      Ue(e.faces), ze(e.faces, e.lineSegments, n);
    }
    const m = e.group;
    return e.faces.length > 0 && m.add(Q(this.loader, e.faces, 3, false, e.totalFaces)), e.lineSegments.length > 0 && m.add(Q(this.loader, e.lineSegments, 2)), e.conditionalSegments.length > 0 && m.add(Q(this.loader, e.conditionalSegments, 2, true)), m;
  }
  hasCachedModel(e) {
    return e !== null && e.toLowerCase() in this._cache;
  }
  async getCachedModel(e) {
    if (e !== null && this.hasCachedModel(e)) {
      const t = e.toLowerCase();
      return (await this._cache[t]).clone();
    } else return null;
  }
  async loadModel(e) {
    const t = this.parseCache, r = e.toLowerCase();
    if (this.hasCachedModel(e)) return this.getCachedModel(e);
    {
      await t.ensureDataLoaded(e);
      const s = t.getData(e), c = this.processIntoMesh(s);
      return this.hasCachedModel(e) ? this.getCachedModel(e) : (me(s.type) && (this._cache[r] = c), (await c).clone());
    }
  }
  async parseModel(e) {
    const t = this.parseCache.parse(e);
    return me(t.type) && this.hasCachedModel(t.fileName) ? this.getCachedModel(t.fileName) : this.processIntoMesh(t);
  }
}
function $e(N, e) {
  return N.colorCode === e.colorCode ? 0 : N.colorCode < e.colorCode ? -1 : 1;
}
function Q(N, e, t, r = false, s = null) {
  e.sort($e), s === null && (s = e.length);
  const c = new Float32Array(t * s * 3), m = t === 3 ? new Float32Array(t * s * 3) : null, n = [], l = new Array(6), o = new Ie();
  let F = null, f = 0, i = 0, L = 0;
  for (let h = 0, u = e.length; h < u; h++) {
    const w = e[h];
    let E = w.vertices;
    E.length === 4 && (l[0] = E[0], l[1] = E[1], l[2] = E[2], l[3] = E[0], l[4] = E[2], l[5] = E[3], E = l);
    const v = t === 3 && w.doubleSided ? 2 : 1, y = E.length, k = y * v;
    for (let M = 0; M < v; M++) for (let b = 0; b < y; b++) {
      const S = E[M === 0 ? b : y - 1 - b], T = L + (M * y + b) * 3;
      c[T + 0] = S.x, c[T + 1] = S.y, c[T + 2] = S.z;
    }
    if (t === 3) {
      if (!w.faceNormal) {
        const S = E[0], T = E[1], D = E[2];
        j.subVectors(T, S), Y.subVectors(D, T), w.faceNormal = new H().crossVectors(j, Y).normalize();
      }
      let M = w.normals;
      M.length === 4 && (l[0] = M[0], l[1] = M[1], l[2] = M[2], l[3] = M[0], l[4] = M[2], l[5] = M[3], M = l);
      const b = M.length;
      for (let S = 0; S < v; S++) {
        const T = S === 0 ? 1 : -1;
        for (let D = 0; D < b; D++) {
          const a = S === 0 ? D : b - 1 - D;
          let p = w.faceNormal;
          M[a] && (p = M[a].norm);
          const g = L + (S * b + D) * 3;
          m[g + 0] = T * p.x, m[g + 1] = T * p.y, m[g + 2] = T * p.z;
        }
      }
    }
    if (F !== w.colorCode) {
      F !== null && o.addGroup(f, i, n.length - 1);
      const M = w.material;
      if (M !== null) {
        if (t === 3) n.push(M);
        else if (t === 2) if (r) {
          const b = N.edgeMaterialCache.get(M);
          n.push(N.conditionalEdgeMaterialCache.get(b));
        } else n.push(N.edgeMaterialCache.get(M));
      } else n.push(w.colorCode);
      F = w.colorCode, f = L / 3, i = k;
    } else i += k;
    L += 3 * k;
  }
  i > 0 && o.addGroup(f, i, n.length - 1), o.setAttribute("position", new B(c, 3)), m !== null && o.setAttribute("normal", new B(m, 3));
  let C = null;
  if (t === 2 ? r ? C = new He(o, n.length === 1 ? n[0] : n) : C = new fe(o, n.length === 1 ? n[0] : n) : t === 3 && (C = new Re(o, n.length === 1 ? n[0] : n)), r) {
    C.isConditionalLine = true;
    const h = new Float32Array(e.length * 3 * 2), u = new Float32Array(e.length * 3 * 2), w = new Float32Array(e.length * 3 * 2);
    for (let E = 0, v = e.length; E < v; E++) {
      const y = e[E], k = y.vertices, M = y.controlPoints, b = M[0], S = M[1], T = k[0], D = k[1], a = E * 3 * 2;
      h[a + 0] = b.x, h[a + 1] = b.y, h[a + 2] = b.z, h[a + 3] = b.x, h[a + 4] = b.y, h[a + 5] = b.z, u[a + 0] = S.x, u[a + 1] = S.y, u[a + 2] = S.z, u[a + 3] = S.x, u[a + 4] = S.y, u[a + 5] = S.z, w[a + 0] = D.x - T.x, w[a + 1] = D.y - T.y, w[a + 2] = D.z - T.z, w[a + 3] = D.x - T.x, w[a + 4] = D.y - T.y, w[a + 5] = D.z - T.z;
    }
    o.setAttribute("control0", new B(h, 3, false)), o.setAttribute("control1", new B(u, 3, false)), o.setAttribute("direction", new B(w, 3, false));
  }
  return C;
}
class Ye extends q {
  constructor(e) {
    super(e), this.materials = [], this.materialLibrary = {}, this.edgeMaterialCache = /* @__PURE__ */ new WeakMap(), this.conditionalEdgeMaterialCache = /* @__PURE__ */ new WeakMap(), this.partsCache = new qe(this), this.fileMap = {}, this.smoothNormals = true, this.partsLibraryPath = "", this.ConditionalLineMaterial = null, this.missingColorMaterial = new O({ name: q.DEFAULT_MATERIAL_NAME, color: 16711935, roughness: 0.3, metalness: 0 }), this.missingEdgeColorMaterial = new se({ name: q.DEFAULT_MATERIAL_NAME, color: 16711935 }), this.missingConditionalEdgeColorMaterial = null, this.edgeMaterialCache.set(this.missingColorMaterial, this.missingEdgeColorMaterial), this.conditionalEdgeMaterialCache.set(this.missingEdgeColorMaterial, this.missingConditionalEdgeColorMaterial);
  }
  setPartsLibraryPath(e) {
    return this.partsLibraryPath = e, this;
  }
  setConditionalLineMaterial(e) {
    return this.ConditionalLineMaterial = e, this.missingConditionalEdgeColorMaterial = new this.ConditionalLineMaterial({ name: q.DEFAULT_MATERIAL_NAME, fog: true, color: 16711935 }), this.conditionalEdgeMaterialCache.set(this.missingEdgeColorMaterial, this.missingConditionalEdgeColorMaterial), this;
  }
  async preloadMaterials(e) {
    const t = new Z(this.manager);
    t.setPriority(this.priority), t.setCache(this.cache), t.setPath(this.path), t.setRequestHeader(this.requestHeader), t.setWithCredentials(this.withCredentials);
    const r = await t.loadAsync(e), s = /^0 !COLOUR/, c = r.split(/[\n\r]/g), m = [];
    for (let n = 0, l = c.length; n < l; n++) {
      const o = c[n];
      if (s.test(o)) {
        const F = o.replace(s, ""), f = this.parseColorMetaDirective(new G(F));
        m.push(f);
      }
    }
    this.addMaterials(m);
  }
  load(e, t, r, s) {
    const c = new Z(this.manager);
    c.setPriority(this.priority), c.setCache(this.cache), c.setPath(this.path), c.setRequestHeader(this.requestHeader), c.setWithCredentials(this.withCredentials), c.load(e, (m) => {
      this.addDefaultMaterials(), this.partsCache.parseModel(m).then((n) => {
        this.applyMaterialsToMesh(n, _, this.materialLibrary, true), this.computeBuildingSteps(n), n.userData.fileName = e, t(n);
      }).catch(s);
    }, r, s);
  }
  parse(e, t, r) {
    this.partsCache.parseModel(e).then((s) => {
      this.applyMaterialsToMesh(s, _, this.materialLibrary, true), this.computeBuildingSteps(s), s.userData.fileName = "", t(s);
    }).catch(r);
  }
  setMaterials(e) {
    return this.clearMaterials(), this.addMaterials(e), this;
  }
  clearMaterials() {
    return this.materialLibrary = {}, this.materials = [], this;
  }
  addMaterials(e) {
    for (let t = 0, r = e.length; t < r; t++) this.addMaterial(e[t]);
    return this;
  }
  addDefaultMaterials() {
    return this.addMaterial(this.parseColorMetaDirective(new G("Main_Colour CODE 16 VALUE #FF8080 EDGE #333333"))), this.addMaterial(this.parseColorMetaDirective(new G("Edge_Colour CODE 24 VALUE #A0A0A0 EDGE #333333"))), this;
  }
  setFileMap(e) {
    return this.fileMap = e, this;
  }
  addMaterial(e) {
    const t = this.materialLibrary;
    return t[e.userData.code] || (this.materials.push(e), t[e.userData.code] = e), this;
  }
  getMaterial(e) {
    if (e.startsWith("0x2")) {
      const t = e.substring(3);
      return this.parseColorMetaDirective(new G("Direct_Color_" + t + " CODE -1 VALUE #" + t + " EDGE #" + t));
    }
    return this.materialLibrary[e] || null;
  }
  applyMaterialsToMesh(e, t, r, s = false) {
    const c = this, m = t === _;
    e.traverse((l) => {
      if (l.isMesh || l.isLineSegments) if (Array.isArray(l.material)) for (let o = 0, F = l.material.length; o < F; o++) l.material[o].isMaterial || (l.material[o] = n(l, l.material[o]));
      else l.material.isMaterial || (l.material = n(l, l.material));
    });
    function n(l, o) {
      if (m && !(o in r) && !s) return o;
      const F = l.isLineSegments || l.isConditionalLine;
      (!F && o === _ || F && o === z) && (o = t);
      let f = null;
      if (o in r) f = r[o];
      else if (s) f = c.getMaterial(o), f === null && (console.warn(`LDrawLoader: Material properties for code ${o} not available.`), f = c.missingColorMaterial);
      else return o;
      return l.isLineSegments && (f = c.edgeMaterialCache.get(f), l.isConditionalLine && (f = c.conditionalEdgeMaterialCache.get(f))), f;
    }
  }
  getMainMaterial() {
    return this.getMaterial(_);
  }
  getMainEdgeMaterial() {
    const e = this.getMaterial(z);
    return e ? this.edgeMaterialCache.get(e) : null;
  }
  parseColorMetaDirective(e) {
    let t = null, r = "#FF00FF", s = "#FF00FF", c = 1, m = false, n = 0, l = ie, o = null;
    const F = e.getToken();
    if (!F) throw new Error('THREE.LDrawLoader: Material name was expected after "!COLOUR tag' + e.getLineNumberString() + ".");
    let f = null;
    for (; f = e.getToken(), !!f; ) if (!L(f)) switch (f.toUpperCase()) {
      case "CODE":
        t = e.getToken();
        break;
      case "VALUE":
        if (r = e.getToken(), r.startsWith("0x")) r = "#" + r.substring(2);
        else if (!r.startsWith("#")) throw new Error("THREE.LDrawLoader: Invalid color while parsing material" + e.getLineNumberString() + ".");
        break;
      case "EDGE":
        if (s = e.getToken(), s.startsWith("0x")) s = "#" + s.substring(2);
        else if (!s.startsWith("#")) {
          if (o = this.getMaterial(s), !o) throw new Error("THREE.LDrawLoader: Invalid edge color while parsing material" + e.getLineNumberString() + ".");
          o = this.edgeMaterialCache.get(o);
        }
        break;
      case "ALPHA":
        if (c = parseInt(e.getToken()), isNaN(c)) throw new Error("THREE.LDrawLoader: Invalid alpha value in material definition" + e.getLineNumberString() + ".");
        c = Math.max(0, Math.min(1, c / 255)), c < 1 && (m = true);
        break;
      case "LUMINANCE":
        if (!L(e.getToken())) throw new Error("THREE.LDrawLoader: Invalid luminance value in material definition" + e.getLineNumberString() + ".");
        break;
      case "CHROME":
        l = oe;
        break;
      case "PEARLESCENT":
        l = le;
        break;
      case "RUBBER":
        l = ce;
        break;
      case "MATTE_METALLIC":
        l = he;
        break;
      case "METAL":
        l = de;
        break;
      case "MATERIAL":
        e.setToEnd();
        break;
      default:
        throw new Error('THREE.LDrawLoader: Unknown token "' + f + '" while parsing material' + e.getLineNumberString() + ".");
    }
    let i = null;
    switch (l) {
      case ie:
        i = new O({ roughness: 0.3, metalness: 0 });
        break;
      case le:
        i = new O({ roughness: 0.3, metalness: 0.25 });
        break;
      case oe:
        i = new O({ roughness: 0, metalness: 1 });
        break;
      case ce:
        i = new O({ roughness: 0.9, metalness: 0 });
        break;
      case he:
        i = new O({ roughness: 0.8, metalness: 0.4 });
        break;
      case de:
        i = new O({ roughness: 0.2, metalness: 0.85 });
        break;
    }
    if (i.color.setStyle(r, $), i.transparent = m, i.opacity = c, i.depthWrite = !m, i.polygonOffset = true, i.polygonOffsetFactor = 1, n !== 0 && i.emissive.setStyle(r, $).multiplyScalar(n), !o) {
      if (o = new se({ color: new ne().setStyle(s, $), transparent: m, opacity: c, depthWrite: !m }), o.color, o.userData.code = t, o.name = F + " - Edge", this.ConditionalLineMaterial === null) throw new Error("THREE.LDrawLoader: ConditionalLineMaterial type must be specified via .setConditionalLineMaterial().");
      const C = new this.ConditionalLineMaterial({ fog: true, transparent: m, depthWrite: !m, color: new ne().setStyle(s, $), opacity: c });
      C.userData.code = t, C.name = F + " - Conditional Edge", this.conditionalEdgeMaterialCache.set(o, C);
    }
    return i.userData.code = t, i.name = F, this.edgeMaterialCache.set(i, o), this.addMaterial(i), i;
    function L(C) {
      let h;
      return C.startsWith("LUMINANCE") ? h = parseInt(C.substring(9)) : h = parseInt(C), isNaN(h) ? false : (n = Math.max(0, Math.min(1, h / 255)), true);
    }
  }
  computeBuildingSteps(e) {
    let t = 0;
    e.traverse((r) => {
      r.isGroup && (r.userData.startingBuildingStep && t++, r.userData.buildingStep = t);
    }), e.userData.numBuildingSteps = t + 1;
  }
}
export {
  Ye as LDrawLoader
};

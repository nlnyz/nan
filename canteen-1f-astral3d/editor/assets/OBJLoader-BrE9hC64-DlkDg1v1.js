import { a1 as D, a2 as R, a6 as B, aC as H, ax as J, a3 as M, aA as j, as as C, bh as O, au as V, ay as T, bc as P, av as U, a4 as _, aD as w } from "./astral3d-C-LuXrgB.js";
const k = /^[og]\s*(.+)?/, W = /^mtllib /, q = /^usemtl /, Q = /^usemap /, I = /\s+/, N = new w(), F = new w(), S = new w(), G = new w(), b = new w(), L = new B();
function K() {
  const z = { objects: [], object: {}, vertices: [], normals: [], colors: [], uvs: [], materials: {}, materialLibraries: [], startObject: function(s, t) {
    if (this.object && this.object.fromDeclaration === false) {
      this.object.name = s, this.object.fromDeclaration = t !== false;
      return;
    }
    const o = this.object && typeof this.object.currentMaterial == "function" ? this.object.currentMaterial() : void 0;
    if (this.object && typeof this.object._finalize == "function" && this.object._finalize(true), this.object = { name: s || "", fromDeclaration: t !== false, geometry: { vertices: [], normals: [], colors: [], uvs: [], hasUVIndices: false }, materials: [], smooth: true, startMaterial: function(e, i) {
      const r = this._finalize(false);
      r && (r.inherited || r.groupCount <= 0) && this.materials.splice(r.index, 1);
      const f = { index: this.materials.length, name: e || "", mtllib: Array.isArray(i) && i.length > 0 ? i[i.length - 1] : "", smooth: r !== void 0 ? r.smooth : this.smooth, groupStart: r !== void 0 ? r.groupEnd : 0, groupEnd: -1, groupCount: -1, inherited: false, clone: function(a) {
        const u = { index: typeof a == "number" ? a : this.index, name: this.name, mtllib: this.mtllib, smooth: this.smooth, groupStart: 0, groupEnd: -1, groupCount: -1, inherited: false };
        return u.clone = this.clone.bind(u), u;
      } };
      return this.materials.push(f), f;
    }, currentMaterial: function() {
      if (this.materials.length > 0) return this.materials[this.materials.length - 1];
    }, _finalize: function(e) {
      const i = this.currentMaterial();
      if (i && i.groupEnd === -1 && (i.groupEnd = this.geometry.vertices.length / 3, i.groupCount = i.groupEnd - i.groupStart, i.inherited = false), e && this.materials.length > 1) for (let r = this.materials.length - 1; r >= 0; r--) this.materials[r].groupCount <= 0 && this.materials.splice(r, 1);
      return e && this.materials.length === 0 && this.materials.push({ name: "", smooth: this.smooth }), i;
    } }, o && o.name && typeof o.clone == "function") {
      const e = o.clone(0);
      e.inherited = true, this.object.materials.push(e);
    }
    this.objects.push(this.object);
  }, finalize: function() {
    this.object && typeof this.object._finalize == "function" && this.object._finalize(true);
  }, parseVertexIndex: function(s, t) {
    const o = parseInt(s, 10);
    return (o >= 0 ? o - 1 : o + t / 3) * 3;
  }, parseNormalIndex: function(s, t) {
    const o = parseInt(s, 10);
    return (o >= 0 ? o - 1 : o + t / 3) * 3;
  }, parseUVIndex: function(s, t) {
    const o = parseInt(s, 10);
    return (o >= 0 ? o - 1 : o + t / 2) * 2;
  }, addVertex: function(s, t, o) {
    const e = this.vertices, i = this.object.geometry.vertices;
    i.push(e[s + 0], e[s + 1], e[s + 2]), i.push(e[t + 0], e[t + 1], e[t + 2]), i.push(e[o + 0], e[o + 1], e[o + 2]);
  }, addVertexPoint: function(s) {
    const t = this.vertices;
    this.object.geometry.vertices.push(t[s + 0], t[s + 1], t[s + 2]);
  }, addVertexLine: function(s) {
    const t = this.vertices;
    this.object.geometry.vertices.push(t[s + 0], t[s + 1], t[s + 2]);
  }, addNormal: function(s, t, o) {
    const e = this.normals, i = this.object.geometry.normals;
    i.push(e[s + 0], e[s + 1], e[s + 2]), i.push(e[t + 0], e[t + 1], e[t + 2]), i.push(e[o + 0], e[o + 1], e[o + 2]);
  }, addFaceNormal: function(s, t, o) {
    const e = this.vertices, i = this.object.geometry.normals;
    N.fromArray(e, s), F.fromArray(e, t), S.fromArray(e, o), b.subVectors(S, F), G.subVectors(N, F), b.cross(G), b.normalize(), i.push(b.x, b.y, b.z), i.push(b.x, b.y, b.z), i.push(b.x, b.y, b.z);
  }, addColor: function(s, t, o) {
    const e = this.colors, i = this.object.geometry.colors;
    e[s] !== void 0 && i.push(e[s + 0], e[s + 1], e[s + 2]), e[t] !== void 0 && i.push(e[t + 0], e[t + 1], e[t + 2]), e[o] !== void 0 && i.push(e[o + 0], e[o + 1], e[o + 2]);
  }, addUV: function(s, t, o) {
    const e = this.uvs, i = this.object.geometry.uvs;
    i.push(e[s + 0], e[s + 1]), i.push(e[t + 0], e[t + 1]), i.push(e[o + 0], e[o + 1]);
  }, addDefaultUV: function() {
    const s = this.object.geometry.uvs;
    s.push(0, 0), s.push(0, 0), s.push(0, 0);
  }, addUVLine: function(s) {
    const t = this.uvs;
    this.object.geometry.uvs.push(t[s + 0], t[s + 1]);
  }, addFace: function(s, t, o, e, i, r, f, a, u) {
    const n = this.vertices.length;
    let l = this.parseVertexIndex(s, n), m = this.parseVertexIndex(t, n), h = this.parseVertexIndex(o, n);
    if (this.addVertex(l, m, h), this.addColor(l, m, h), f !== void 0 && f !== "") {
      const c = this.normals.length;
      l = this.parseNormalIndex(f, c), m = this.parseNormalIndex(a, c), h = this.parseNormalIndex(u, c), this.addNormal(l, m, h);
    } else this.addFaceNormal(l, m, h);
    if (e !== void 0 && e !== "") {
      const c = this.uvs.length;
      l = this.parseUVIndex(e, c), m = this.parseUVIndex(i, c), h = this.parseUVIndex(r, c), this.addUV(l, m, h), this.object.geometry.hasUVIndices = true;
    } else this.addDefaultUV();
  }, addPointGeometry: function(s) {
    this.object.geometry.type = "Points";
    const t = this.vertices.length;
    for (let o = 0, e = s.length; o < e; o++) {
      const i = this.parseVertexIndex(s[o], t);
      this.addVertexPoint(i), this.addColor(i);
    }
  }, addLineGeometry: function(s, t) {
    this.object.geometry.type = "Line";
    const o = this.vertices.length, e = this.uvs.length;
    for (let i = 0, r = s.length - 1; i < r; i++) this.addVertexLine(this.parseVertexIndex(s[i], o)), this.addVertexLine(this.parseVertexIndex(s[i + 1], o));
    for (let i = 0, r = t.length - 1; i < r; i++) this.addUVLine(this.parseUVIndex(t[i], e)), this.addUVLine(this.parseUVIndex(t[i + 1], e));
  } };
  return z.startObject("", false), z;
}
class Y extends D {
  constructor(s) {
    super(s), this.materials = null;
  }
  load(s, t, o, e) {
    const i = this, r = new R(this.manager);
    r.setPriority(this.priority), r.setCache(this.cache), r.setPath(this.path), r.setRequestHeader(this.requestHeader), r.setWithCredentials(this.withCredentials), r.load(s, function(f) {
      try {
        t(i.parse(f));
      } catch (a) {
        e ? e(a) : console.error(a), i.manager.itemError(s);
      }
    }, o, e);
  }
  setMaterials(s) {
    return this.materials = s, this;
  }
  parse(s) {
    const t = new K();
    s.indexOf(`\r
`) !== -1 && (s = s.replace(/\r\n/g, `
`)), s.indexOf(`\\
`) !== -1 && (s = s.replace(/\\\n/g, ""));
    const o = s.split(`
`);
    let e = [];
    for (let r = 0, f = o.length; r < f; r++) {
      const a = o[r].trimStart();
      if (a.length === 0) continue;
      const u = a.charAt(0);
      if (u !== "#") if (u === "v") {
        const n = a.split(I);
        switch (n[0]) {
          case "v":
            t.vertices.push(parseFloat(n[1]), parseFloat(n[2]), parseFloat(n[3])), n.length >= 7 ? (L.setRGB(parseFloat(n[4]), parseFloat(n[5]), parseFloat(n[6]), H), t.colors.push(L.r, L.g, L.b)) : t.colors.push(void 0, void 0, void 0);
            break;
          case "vn":
            t.normals.push(parseFloat(n[1]), parseFloat(n[2]), parseFloat(n[3]));
            break;
          case "vt":
            t.uvs.push(parseFloat(n[1]), parseFloat(n[2]));
            break;
        }
      } else if (u === "f") {
        const n = a.slice(1).trim().split(I), l = [];
        for (let h = 0, c = n.length; h < c; h++) {
          const d = n[h];
          if (d.length > 0) {
            const g = d.split("/");
            l.push(g);
          }
        }
        const m = l[0];
        for (let h = 1, c = l.length - 1; h < c; h++) {
          const d = l[h], g = l[h + 1];
          t.addFace(m[0], d[0], g[0], m[1], d[1], g[1], m[2], d[2], g[2]);
        }
      } else if (u === "l") {
        const n = a.substring(1).trim().split(I);
        let l = [];
        const m = [];
        if (a.indexOf("/") === -1) l = n;
        else for (let h = 0, c = n.length; h < c; h++) {
          const d = n[h].split("/");
          d[0] !== "" && l.push(d[0]), d[1] !== "" && m.push(d[1]);
        }
        t.addLineGeometry(l, m);
      } else if (u === "p") {
        const n = a.slice(1).trim().split(I);
        t.addPointGeometry(n);
      } else if ((e = k.exec(a)) !== null) {
        const n = (" " + e[0].slice(1).trim()).slice(1);
        t.startObject(n);
      } else if (q.test(a)) t.object.startMaterial(a.substring(7).trim(), t.materialLibraries);
      else if (W.test(a)) t.materialLibraries.push(a.substring(7).trim());
      else if (Q.test(a)) console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');
      else if (u === "s") {
        if (e = a.split(" "), e.length > 1) {
          const l = e[1].trim().toLowerCase();
          t.object.smooth = l !== "0" && l !== "off";
        } else t.object.smooth = true;
        const n = t.object.currentMaterial();
        n && (n.smooth = t.object.smooth);
      } else {
        if (a === "\0") continue;
        console.warn('THREE.OBJLoader: Unexpected line: "' + a + '"');
      }
    }
    t.finalize();
    const i = new J();
    if (i.materialLibraries = [].concat(t.materialLibraries), !(t.objects.length === 1 && t.objects[0].geometry.vertices.length === 0)) for (let r = 0, f = t.objects.length; r < f; r++) {
      const a = t.objects[r], u = a.geometry, n = a.materials, l = u.type === "Line", m = u.type === "Points";
      let h = false;
      if (u.vertices.length === 0) continue;
      const c = new M();
      c.setAttribute("position", new j(u.vertices, 3)), u.normals.length > 0 && c.setAttribute("normal", new j(u.normals, 3)), u.colors.length > 0 && (h = true, c.setAttribute("color", new j(u.colors, 3))), u.hasUVIndices === true && c.setAttribute("uv", new j(u.uvs, 2));
      const d = [];
      for (let v = 0, A = n.length; v < A; v++) {
        const x = n[v], E = x.name + "_" + x.smooth + "_" + h;
        let p = t.materials[E];
        if (this.materials !== null) {
          if (p = this.materials.create(x.name), l && p && !(p instanceof C)) {
            const y = new C();
            O.prototype.copy.call(y, p), y.color.copy(p.color), p = y;
          } else if (m && p && !(p instanceof V)) {
            const y = new V({ size: 10, sizeAttenuation: false });
            O.prototype.copy.call(y, p), y.color.copy(p.color), y.map = p.map, p = y;
          }
        }
        p === void 0 && (l ? p = new C() : m ? p = new V({ size: 1, sizeAttenuation: false }) : p = new T(), p.name = x.name, p.flatShading = !x.smooth, p.vertexColors = h, t.materials[E] = p), d.push(p);
      }
      let g;
      if (d.length > 1) {
        for (let v = 0, A = n.length; v < A; v++) {
          const x = n[v];
          c.addGroup(x.groupStart, x.groupCount, v);
        }
        l ? g = new P(c, d) : m ? g = new U(c, d) : g = new _(c, d);
      } else l ? g = new P(c, d[0]) : m ? g = new U(c, d[0]) : g = new _(c, d[0]);
      g.name = a.name, i.add(g);
    }
    else if (t.vertices.length > 0) {
      const r = new V({ size: 1, sizeAttenuation: false }), f = new M();
      f.setAttribute("position", new j(t.vertices, 3)), t.colors.length > 0 && t.colors[0] !== void 0 && (f.setAttribute("color", new j(t.colors, 3)), r.vertexColors = true);
      const a = new U(f, r);
      i.add(a);
    }
    return i;
  }
}
export {
  Y as OBJLoader
};

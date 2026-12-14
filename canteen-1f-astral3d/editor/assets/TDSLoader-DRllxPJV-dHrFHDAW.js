import { a1 as p, aw as M, a2 as f, ax as m, ay as g, a8 as b, az as k, a3 as y, a4 as C, aA as l, a9 as c, ad as D, a6 as w } from "./astral3d-C-LuXrgB.js";
class le extends p {
  constructor(t) {
    super(t), this.debug = false, this.group = null, this.materials = [], this.meshes = [];
  }
  load(t, s, e, a) {
    const r = this, n = this.path === "" ? M.extractUrlBase(t) : this.path, i = new f(this.manager);
    i.setPriority(this.priority), i.setCache(this.cache), i.setPath(this.path), i.setResponseType("arraybuffer"), i.setRequestHeader(this.requestHeader), i.setWithCredentials(this.withCredentials), i.load(t, function(d) {
      try {
        s(r.parse(d, n));
      } catch (o) {
        a ? a(o) : console.error(o), r.manager.itemError(t);
      }
    }, e, a);
  }
  parse(t, s) {
    this.group = new m(), this.materials = [], this.meshes = [], this.readFile(t, s);
    for (let e = 0; e < this.meshes.length; e++) this.group.add(this.meshes[e]);
    return this.group;
  }
  readFile(t, s) {
    const e = new DataView(t), a = new h(e, 0, this.debugMessage);
    if (a.id === F || a.id === W || a.id === x) {
      let r = a.readChunk();
      for (; r; ) {
        if (r.id === S) {
          const n = r.readDWord();
          this.debugMessage("3DS file version: " + n);
        } else r.id === E ? this.readMeshData(r, s) : this.debugMessage("Unknown main chunk: " + r.hexId);
        r = a.readChunk();
      }
    }
    this.debugMessage("Parsed " + this.meshes.length + " meshes");
  }
  readMeshData(t, s) {
    let e = t.readChunk();
    for (; e; ) {
      if (e.id === R) {
        const a = +e.readDWord();
        this.debugMessage("Mesh Version: " + a);
      } else if (e.id === T) {
        const a = e.readFloat();
        this.debugMessage("Master scale: " + a), this.group.scale.set(a, a, a);
      } else e.id === ae ? (this.debugMessage("Named Object"), this.readNamedObject(e)) : e.id === G ? (this.debugMessage("Material"), this.readMaterialEntry(e, s)) : this.debugMessage("Unknown MDATA chunk: " + e.hexId);
      e = t.readChunk();
    }
  }
  readNamedObject(t) {
    const s = t.readString();
    let e = t.readChunk();
    for (; e; ) {
      if (e.id === ie) {
        const a = this.readMesh(e);
        a.name = s, this.meshes.push(a);
      } else this.debugMessage("Unknown named object chunk: " + e.hexId);
      e = t.readChunk();
    }
  }
  readMaterialEntry(t, s) {
    let e = t.readChunk();
    const a = new g();
    for (; e; ) {
      if (e.id === L) a.name = e.readString(), this.debugMessage("   Name: " + a.name);
      else if (e.id === H) this.debugMessage("   Wireframe"), a.wireframe = true;
      else if (e.id === X) {
        const r = e.readByte();
        a.wireframeLinewidth = r, this.debugMessage("   Wireframe Thickness: " + r);
      } else if (e.id === q) a.side = b, this.debugMessage("   DoubleSided");
      else if (e.id === Y) this.debugMessage("   Additive Blending"), a.blending = k;
      else if (e.id === V) this.debugMessage("   Diffuse Color"), a.color = this.readColor(e);
      else if (e.id === j) this.debugMessage("   Specular Color"), a.specular = this.readColor(e);
      else if (e.id === N) this.debugMessage("   Ambient color"), a.color = this.readColor(e);
      else if (e.id === v) {
        const r = this.readPercentage(e);
        a.shininess = r * 100, this.debugMessage("   Shininess : " + r);
      } else if (e.id === z) {
        const r = this.readPercentage(e);
        a.opacity = 1 - r, this.debugMessage("  Transparency : " + r), a.transparent = a.opacity < 1;
      } else e.id === J ? (this.debugMessage("   ColorMap"), a.map = this.readMap(e, s)) : e.id === K ? (this.debugMessage("   BumpMap"), a.bumpMap = this.readMap(e, s)) : e.id === Q ? (this.debugMessage("   OpacityMap"), a.alphaMap = this.readMap(e, s)) : e.id === Z ? (this.debugMessage("   SpecularMap"), a.specularMap = this.readMap(e, s)) : this.debugMessage("   Unknown material chunk: " + e.hexId);
      e = t.readChunk();
    }
    this.materials[a.name] = a;
  }
  readMesh(t) {
    let s = t.readChunk();
    const e = new y(), a = new g(), r = new C(e, a);
    for (r.name = "mesh"; s; ) {
      if (s.id === re) {
        const n = s.readWord();
        this.debugMessage("   Vertex: " + n);
        const i = [];
        for (let d = 0; d < n; d++) i.push(s.readFloat()), i.push(s.readFloat()), i.push(s.readFloat());
        e.setAttribute("position", new l(i, 3));
      } else if (s.id === ne) this.readFaceArray(s, r);
      else if (s.id === oe) {
        const n = s.readWord();
        this.debugMessage("   UV: " + n);
        const i = [];
        for (let d = 0; d < n; d++) i.push(s.readFloat()), i.push(s.readFloat());
        e.setAttribute("uv", new l(i, 2));
      } else if (s.id === he) {
        this.debugMessage("   Transformation Matrix (TODO)");
        const n = [];
        for (let o = 0; o < 12; o++) n[o] = s.readFloat();
        const i = new c();
        i.elements[0] = n[0], i.elements[1] = n[6], i.elements[2] = n[3], i.elements[3] = n[9], i.elements[4] = n[2], i.elements[5] = n[8], i.elements[6] = n[5], i.elements[7] = n[11], i.elements[8] = n[1], i.elements[9] = n[7], i.elements[10] = n[4], i.elements[11] = n[10], i.elements[12] = 0, i.elements[13] = 0, i.elements[14] = 0, i.elements[15] = 1, i.transpose();
        const d = new c();
        d.copy(i).invert(), e.applyMatrix4(d), i.decompose(r.position, r.quaternion, r.scale);
      } else this.debugMessage("   Unknown mesh chunk: " + s.hexId);
      s = t.readChunk();
    }
    return e.computeVertexNormals(), r;
  }
  readFaceArray(t, s) {
    const e = t.readWord();
    this.debugMessage("   Faces: " + e);
    const a = [];
    for (let i = 0; i < e; ++i) a.push(t.readWord(), t.readWord(), t.readWord()), t.readWord();
    s.geometry.setIndex(a);
    let r = 0, n = 0;
    for (; !t.endOfChunk; ) {
      const i = t.readChunk();
      if (i.id === de) {
        this.debugMessage("      Material Group");
        const d = this.readMaterialGroup(i), o = d.index.length * 3;
        s.geometry.addGroup(n, o, r), n += o, r++;
        const u = this.materials[d.name];
        Array.isArray(s.material) === false && (s.material = []), u !== void 0 && s.material.push(u);
      } else this.debugMessage("      Unknown face array chunk: " + i.hexId);
    }
    s.material.length === 1 && (s.material = s.material[0]);
  }
  readMap(t, s) {
    let e = t.readChunk(), a = {};
    const r = new D(this.manager);
    for (r.setPriority(this.priority), r.setCache(this.cache), r.setPath(this.resourcePath || s).setCrossOrigin(this.crossOrigin); e; ) {
      if (e.id === $) {
        const n = e.readString();
        a = r.load(n), this.debugMessage("      File: " + s + n);
      } else e.id === se ? (a.offset.x = e.readFloat(), this.debugMessage("      OffsetX: " + a.offset.x)) : e.id === te ? (a.offset.y = e.readFloat(), this.debugMessage("      OffsetY: " + a.offset.y)) : e.id === _ ? (a.repeat.x = e.readFloat(), this.debugMessage("      RepeatX: " + a.repeat.x)) : e.id === ee ? (a.repeat.y = e.readFloat(), this.debugMessage("      RepeatY: " + a.repeat.y)) : this.debugMessage("      Unknown map chunk: " + e.hexId);
      e = t.readChunk();
    }
    return a;
  }
  readMaterialGroup(t) {
    const s = t.readString(), e = t.readWord();
    this.debugMessage("         Name: " + s), this.debugMessage("         Faces: " + e);
    const a = [];
    for (let r = 0; r < e; ++r) a.push(t.readWord());
    return { name: s, index: a };
  }
  readColor(t) {
    const s = t.readChunk(), e = new w();
    if (s.id === U || s.id === I) {
      const a = s.readByte(), r = s.readByte(), n = s.readByte();
      e.setRGB(a / 255, r / 255, n / 255), this.debugMessage("      Color: " + e.r + ", " + e.g + ", " + e.b);
    } else if (s.id === B || s.id === O) {
      const a = s.readFloat(), r = s.readFloat(), n = s.readFloat();
      e.setRGB(a, r, n), this.debugMessage("      Color: " + e.r + ", " + e.g + ", " + e.b);
    } else this.debugMessage("      Unknown color chunk: " + s.hexId);
    return e;
  }
  readPercentage(t) {
    const s = t.readChunk();
    switch (s.id) {
      case A:
        return s.readShort() / 100;
      case P:
        return s.readFloat();
      default:
        return this.debugMessage("      Unknown percentage chunk: " + s.hexId), 0;
    }
  }
  debugMessage(t) {
    this.debug && console.log(`\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680} ~ \x1B[32mTDSLoader-DRllxPJV.js:\x1B[34m292\x1B[0m
`, "t =", t);
  }
}
class h {
  constructor(t, s, e) {
    this.data = t, this.offset = s, this.position = s, this.debugMessage = e, this.debugMessage instanceof Function && (this.debugMessage = function() {
    }), this.id = this.readWord(), this.size = this.readDWord(), this.end = this.offset + this.size, this.end > t.byteLength && this.debugMessage("Bad chunk size for chunk at " + s);
  }
  readChunk() {
    if (this.endOfChunk) return null;
    try {
      const t = new h(this.data, this.position, this.debugMessage);
      return this.position += t.size, t;
    } catch {
      return this.debugMessage("Unable to read chunk at " + this.position), null;
    }
  }
  get hexId() {
    return this.id.toString(16);
  }
  get endOfChunk() {
    return this.position >= this.end;
  }
  readByte() {
    const t = this.data.getUint8(this.position, true);
    return this.position += 1, t;
  }
  readFloat() {
    try {
      const t = this.data.getFloat32(this.position, true);
      return this.position += 4, t;
    } catch (t) {
      return this.debugMessage(t + " " + this.position + " " + this.data.byteLength), 0;
    }
  }
  readInt() {
    const t = this.data.getInt32(this.position, true);
    return this.position += 4, t;
  }
  readShort() {
    const t = this.data.getInt16(this.position, true);
    return this.position += 2, t;
  }
  readDWord() {
    const t = this.data.getUint32(this.position, true);
    return this.position += 4, t;
  }
  readWord() {
    const t = this.data.getUint16(this.position, true);
    return this.position += 2, t;
  }
  readString() {
    let t = "", s = this.readByte();
    for (; s; ) t += String.fromCharCode(s), s = this.readByte();
    return t;
  }
}
const x = 19789, F = 15786, W = 49725, S = 2, B = 16, U = 17, I = 18, O = 19, A = 48, P = 49, E = 15677, R = 15678, T = 256, G = 45055, L = 40960, N = 40976, V = 40992, j = 41008, v = 41024, z = 41040, q = 41089, Y = 41091, H = 41093, X = 41095, J = 41472, Q = 41488, K = 41520, Z = 41476, $ = 41728, _ = 41812, ee = 41814, se = 41816, te = 41818, ae = 16384, ie = 16640, re = 16656, ne = 16672, de = 16688, oe = 16704, he = 16736;
export {
  le as TDSLoader
};

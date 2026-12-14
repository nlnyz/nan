import { a1 as K, a2 as O, a3 as Y, aA as j, a6 as q, aC as I, bj as G, bi as H, aU as J, bk as Q, bl as W, bm as $, aa as X } from "./astral3d-C-LuXrgB.js";
const v = new q();
class se extends K {
  constructor(f) {
    super(f), this.propertyNameMapping = {}, this.customPropertyMapping = {};
  }
  load(f, b, g, w) {
    const V = this, h = new O(this.manager);
    h.setPriority(this.priority), h.setCache(this.cache), h.setPath(this.path), h.setResponseType("arraybuffer"), h.setRequestHeader(this.requestHeader), h.setWithCredentials(this.withCredentials), h.load(f, function(U) {
      try {
        b(V.parse(U));
      } catch (D) {
        w ? w(D) : console.error(D), V.manager.itemError(f);
      }
    }, g, w);
  }
  setPropertyNameMapping(f) {
    this.propertyNameMapping = f;
  }
  setCustomPropertyNameMapping(f) {
    this.customPropertyMapping = f;
  }
  parse(f) {
    function b(e, n = 0) {
      const r = /^ply([\s\S]*)end_header(\r\n|\r|\n)/;
      let o = "";
      const t = r.exec(e);
      t !== null && (o = t[1]);
      const s = { comments: [], elements: [], headerLength: n, objInfo: "" }, c = o.split(/\r\n|\r|\n/);
      let a;
      function i(u, p) {
        const l = { type: u[0] };
        return l.type === "list" ? (l.name = u[3], l.countType = u[1], l.itemType = u[2]) : l.name = u[1], l.name in p && (l.name = p[l.name]), l;
      }
      for (let u = 0; u < c.length; u++) {
        let p = c[u];
        if (p = p.trim(), p === "") continue;
        const l = p.split(/\s+/), y = l.shift();
        switch (p = l.join(" "), y) {
          case "format":
            s.format = l[0], s.version = l[1];
            break;
          case "comment":
            s.comments.push(p);
            break;
          case "element":
            a !== void 0 && s.elements.push(a), a = {}, a.name = l[0], a.count = parseInt(l[1]), a.properties = [];
            break;
          case "property":
            a.properties.push(i(l, d.propertyNameMapping));
            break;
          case "obj_info":
            s.objInfo = p;
            break;
          default:
            console.log(`\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680} ~ \x1B[32mPLYLoader-C4RyJbJ5.js:\x1B[34m110\x1B[0m
`, "unhandled", `
`, "d =", y, `
`, "p =", l);
        }
      }
      return a !== void 0 && s.elements.push(a), s;
    }
    function g(e, n) {
      switch (n) {
        case "char":
        case "uchar":
        case "short":
        case "ushort":
        case "int":
        case "uint":
        case "int8":
        case "uint8":
        case "int16":
        case "uint16":
        case "int32":
        case "uint32":
          return parseInt(e);
        case "float":
        case "double":
        case "float32":
        case "float64":
          return parseFloat(e);
      }
    }
    function w(e, n) {
      const r = {};
      for (let o = 0; o < e.length; o++) {
        if (n.empty()) return null;
        if (e[o].type === "list") {
          const t = [], s = g(n.next(), e[o].countType);
          for (let c = 0; c < s; c++) {
            if (n.empty()) return null;
            t.push(g(n.next(), e[o].itemType));
          }
          r[e[o].name] = t;
        } else r[e[o].name] = g(n.next(), e[o].type);
      }
      return r;
    }
    function V() {
      const e = { indices: [], vertices: [], normals: [], uvs: [], faceVertexUvs: [], colors: [], faceVertexColors: [], descriptors: {} };
      for (const n of Object.keys(d.customPropertyMapping)) e[n] = [];
      return e;
    }
    function h(e) {
      switch (e) {
        case "int8":
        case "char":
          return $;
        case "uint8":
        case "uchar":
          return W;
        case "int16":
        case "short":
          return Q;
        case "uint16":
        case "ushort":
          return J;
        case "int32":
        case "int":
          return H;
        case "uint32":
        case "uint":
          return G;
        case "float32":
        case "float":
          return j;
        case "float64":
        case "double":
          return Z;
      }
    }
    function U(e) {
      switch (e) {
        case "uchar":
        case "uint8":
          return 1 / 255;
        case "ushort":
        case "uint16":
          return 1 / 65535;
        case "float":
        case "float32":
        case "double":
        case "float64":
          return 1;
        default:
          return 1 / 255;
      }
    }
    function D(e) {
      function n(C) {
        for (const P of C) {
          const x = e.find((M) => M.name === P);
          if (x) return x;
        }
        return null;
      }
      const r = n(["x", "px", "posx"]), o = n(["y", "py", "posy"]), t = n(["z", "pz", "posz"]), s = n(["nx", "normalx"]), c = n(["ny", "normaly"]), a = n(["nz", "normalz"]), i = n(["s", "u", "texture_u", "tx"]), u = n(["t", "v", "texture_v", "ty"]), p = n(["red", "diffuse_red", "r", "diffuse_r"]), l = n(["green", "diffuse_green", "g", "diffuse_g"]), y = n(["blue", "diffuse_blue", "b", "diffuse_b"]), _ = n(["texcoord"]), B = {};
      for (const C of Object.keys(d.customPropertyMapping)) {
        const P = d.customPropertyMapping[C].map((m) => e.find((F) => F.name === m)), x = P.filter((m) => m).map((m) => m.type), M = x.length > 0 && x.every((m) => m === x[0]);
        B[C] = { type: M ? x[0] : "float32", usage: P.every((m) => m !== void 0) };
      }
      return { position: { names: [r ? r.name : "x", o ? o.name : "y", t ? t.name : "z"], type: r ? r.type : "float32", usage: !!(r && o && t) }, normal: { names: [s ? s.name : "nx", c ? c.name : "ny", a ? a.name : "nz"], type: s ? s.type : "float32", usage: !!(s && c && a) }, uv: { names: [i ? i.name : "s", u ? u.name : "t"], type: i ? i.type : "float32", usage: !!(i && u) }, texcoord: { type: _ ? _.itemType : "float32", usage: !!_ }, color: { names: [p ? p.name : "red", l ? l.name : "green", y ? y.name : "blue"], type: p ? p.type : "uchar", usage: !!(p && l && y) }, custom: B };
    }
    function T(e, n) {
      const r = V(), o = /end_header\s+(\S[\s\S]*\S|\S)\s*$/;
      let t, s;
      (s = o.exec(e)) !== null ? t = s[1].split(/\s+/) : t = [];
      const c = new ee(t);
      e: for (let a = 0; a < n.elements.length; a++) {
        const i = n.elements[a], u = D(i.properties);
        r.descriptors[i.name] = u;
        for (let p = 0; p < i.count; p++) {
          const l = w(i.properties, c);
          if (!l) break e;
          R(r, i.name, l, u);
        }
      }
      return A(r);
    }
    function A(e) {
      let n = new Y();
      const r = e.descriptors.vertex;
      e.indices.length > 0 && n.setIndex(e.indices);
      const o = h(r ? r.position.type : "float32");
      if (n.setAttribute("position", new o(e.vertices, 3)), e.normals.length > 0) {
        const t = h(r.normal.type);
        n.setAttribute("normal", new t(e.normals, 3));
      }
      if (e.uvs.length > 0) {
        const t = h(r.uv.type);
        n.setAttribute("uv", new t(e.uvs, 2));
      }
      e.colors.length > 0 && n.setAttribute("color", new j(e.colors, 3));
      for (const t of Object.keys(d.customPropertyMapping)) if (e[t].length > 0) {
        const s = h(r.custom[t].type);
        n.setAttribute(t, new s(e[t], d.customPropertyMapping[t].length));
      }
      if (e.faceVertexUvs.length > 0 || e.faceVertexColors.length > 0) {
        if (n = n.toNonIndexed(), e.faceVertexUvs.length > 0) {
          const t = h(e.descriptors.face.texcoord.type);
          n.setAttribute("uv", new t(e.faceVertexUvs, 2));
        }
        e.faceVertexColors.length > 0 && n.setAttribute("color", new j(e.faceVertexColors, 3));
      }
      return n.computeBoundingSphere(), n;
    }
    function R(e, n, r, o) {
      if (n === "vertex") {
        const { position: t, normal: s, uv: c, color: a } = o;
        if (t.usage && e.vertices.push(r[t.names[0]], r[t.names[1]], r[t.names[2]]), s.usage && e.normals.push(r[s.names[0]], r[s.names[1]], r[s.names[2]]), c.usage && e.uvs.push(r[c.names[0]], r[c.names[1]]), a.usage) {
          const i = U(a.type);
          v.setRGB(r[a.names[0]] * i, r[a.names[1]] * i, r[a.names[2]] * i, I), e.colors.push(v.r, v.g, v.b);
        }
        for (const i of Object.keys(d.customPropertyMapping)) for (const u of d.customPropertyMapping[i]) e[i].push(r[u]);
      } else if (n === "face") {
        const t = r.vertex_indices || r.vertex_index, s = r.texcoord;
        t.length === 3 ? (e.indices.push(t[0], t[1], t[2]), s && s.length === 6 && (e.faceVertexUvs.push(s[0], s[1]), e.faceVertexUvs.push(s[2], s[3]), e.faceVertexUvs.push(s[4], s[5]))) : t.length === 4 && (e.indices.push(t[0], t[1], t[2]), e.indices.push(t[0], t[2], t[3]), s && s.length === 8 && (e.faceVertexUvs.push(s[0], s[1]), e.faceVertexUvs.push(s[2], s[3]), e.faceVertexUvs.push(s[4], s[5]), e.faceVertexUvs.push(s[0], s[1]), e.faceVertexUvs.push(s[4], s[5]), e.faceVertexUvs.push(s[6], s[7])));
        const { color: c } = o;
        if (c.usage) {
          const a = U(c.type);
          v.setRGB(r[c.names[0]] * a, r[c.names[1]] * a, r[c.names[2]] * a, I);
          const { r: i, g: u, b: p } = v;
          e.faceVertexColors.push(i, u, p), e.faceVertexColors.push(i, u, p), e.faceVertexColors.push(i, u, p), t.length === 4 && (e.faceVertexColors.push(i, u, p), e.faceVertexColors.push(i, u, p), e.faceVertexColors.push(i, u, p));
        }
      }
    }
    function L(e, n) {
      const r = {};
      let o = 0;
      for (let t = 0; t < n.length; t++) {
        const s = n[t], c = s.valueReader;
        if (s.type === "list") {
          const a = [], i = s.countReader.read(e + o);
          o += s.countReader.size;
          for (let u = 0; u < i; u++) a.push(c.read(e + o)), o += c.size;
          r[s.name] = a;
        } else r[s.name] = c.read(e + o), o += c.size;
      }
      return [r, o];
    }
    function E(e, n, r) {
      function o(t, s, c) {
        switch (s) {
          case "int8":
          case "char":
            return { read: (a) => t.getInt8(a), size: 1 };
          case "uint8":
          case "uchar":
            return { read: (a) => t.getUint8(a), size: 1 };
          case "int16":
          case "short":
            return { read: (a) => t.getInt16(a, c), size: 2 };
          case "uint16":
          case "ushort":
            return { read: (a) => t.getUint16(a, c), size: 2 };
          case "int32":
          case "int":
            return { read: (a) => t.getInt32(a, c), size: 4 };
          case "uint32":
          case "uint":
            return { read: (a) => t.getUint32(a, c), size: 4 };
          case "float32":
          case "float":
            return { read: (a) => t.getFloat32(a, c), size: 4 };
          case "float64":
          case "double":
            return { read: (a) => t.getFloat64(a, c), size: 8 };
        }
      }
      for (let t = 0, s = e.length; t < s; t++) {
        const c = e[t];
        c.type === "list" ? (c.countReader = o(n, c.countType, r), c.valueReader = o(n, c.itemType, r)) : c.valueReader = o(n, c.type, r);
      }
    }
    function S(e, n) {
      const r = V(), o = n.format === "binary_little_endian", t = new DataView(e, n.headerLength);
      let s, c = 0;
      for (let a = 0; a < n.elements.length; a++) {
        const i = n.elements[a], u = i.properties, p = D(u);
        r.descriptors[i.name] = p, E(u, t, o);
        for (let l = 0; l < i.count; l++) {
          s = L(c, u), c += s[1];
          const y = s[0];
          R(r, i.name, y, p);
        }
      }
      return A(r);
    }
    function N(e) {
      let n = 0, r = true, o = "";
      const t = [], s = new TextDecoder().decode(e.subarray(0, 5)), c = /^ply\r\n/.test(s);
      do {
        const a = String.fromCharCode(e[n++]);
        a !== `
` && a !== "\r" ? o += a : (o === "end_header" && (r = false), o !== "" && (t.push(o), o = ""));
      } while (r && n < e.length);
      return c === true && n++, { headerText: t.join("\r") + "\r", headerLength: n };
    }
    let z;
    const d = this;
    if (f instanceof ArrayBuffer) {
      const e = new Uint8Array(f), { headerText: n, headerLength: r } = N(e), o = b(n, r);
      if (o.format === "ascii") {
        const t = new TextDecoder().decode(e);
        z = T(t, o);
      } else z = S(f, o);
    } else z = T(f, b(f));
    return z;
  }
}
class Z extends X {
  constructor(f, b, g) {
    super(new Float64Array(f), b, g);
  }
}
class ee {
  constructor(f) {
    this.arr = f, this.i = 0;
  }
  empty() {
    return this.i >= this.arr.length;
  }
  next() {
    return this.arr[this.i++];
  }
}
export {
  se as PLYLoader
};

import { a1 as V, a2 as L, a6 as A, aC as I, a3 as C, aA as D, bi as T, au as F, av as U } from "./astral3d-C-LuXrgB.js";
class H extends V {
  constructor(h) {
    super(h), this.littleEndian = true;
  }
  load(h, c, _, e) {
    const p = this, f = new L(p.manager);
    f.setPriority(p.priority), f.setCache(p.cache), f.setPath(p.path), f.setResponseType("arraybuffer"), f.setRequestHeader(p.requestHeader), f.setWithCredentials(p.withCredentials), f.load(h, function(y) {
      try {
        c(p.parse(y));
      } catch (m) {
        e ? e(m) : console.error(m), p.manager.itemError(h);
      }
    }, _, e);
  }
  _getDataView(h, c, _, e) {
    switch (_) {
      case "F":
        return e === 8 ? h.getFloat64(c, this.littleEndian) : h.getFloat32(c, this.littleEndian);
      case "I":
        return e === 1 ? h.getInt8(c) : e === 2 ? h.getInt16(c, this.littleEndian) : h.getInt32(c, this.littleEndian);
      case "U":
        return e === 1 ? h.getUint8(c) : e === 2 ? h.getUint16(c, this.littleEndian) : h.getUint32(c, this.littleEndian);
    }
  }
  parse(h) {
    function c(s, t) {
      const u = s.length, o = new Uint8Array(t);
      let i = 0, n = 0, r, a, d;
      do
        if (r = s[i++], r < 32) {
          if (r++, n + r > t) throw new Error("THREE.PCDLoader: Output buffer is not large enough");
          if (i + r > u) throw new Error("THREE.PCDLoader: Invalid compressed data");
          do
            o[n++] = s[i++];
          while (--r);
        } else {
          if (a = r >> 5, d = n - ((r & 31) << 8) - 1, i >= u) throw new Error("THREE.PCDLoader: Invalid compressed data");
          if (a === 7 && (a += s[i++], i >= u)) throw new Error("THREE.PCDLoader: Invalid compressed data");
          if (d -= s[i++], n + a + 2 > t) throw new Error("THREE.PCDLoader: Output buffer is not large enough");
          if (d < 0) throw new Error("THREE.PCDLoader: Invalid compressed data");
          if (d >= n) throw new Error("THREE.PCDLoader: Invalid compressed data");
          do
            o[n++] = o[d++];
          while (--a + 2);
        }
      while (i < u);
      return o;
    }
    function _(s) {
      const t = {}, u = new Uint8Array(s);
      let o = "", i = "", n = 0, r = false;
      const a = u.length;
      for (; n < a && r === false; ) {
        const l = String.fromCharCode(u[n++]);
        l === `
` || l === "\r" ? (i.trim().toLowerCase().startsWith("data") && (r = true), i = "") : i += l, o += l;
      }
      const d = o.search(/[\r\n]DATA\s(\S*)\s/i), w = /[\r\n]DATA\s(\S*)\s/i.exec(o.slice(d - 1));
      if (t.data = w[1], t.headerLen = w[0].length + d, t.str = o.slice(0, t.headerLen), t.str = t.str.replace(/^#.*/gm, ""), t.version = /^VERSION (.*)/im.exec(t.str), t.fields = /^FIELDS (.*)/im.exec(t.str), t.size = /^SIZE (.*)/im.exec(t.str), t.type = /^TYPE (.*)/im.exec(t.str), t.count = /^COUNT (.*)/im.exec(t.str), t.width = /^WIDTH (.*)/im.exec(t.str), t.height = /^HEIGHT (.*)/im.exec(t.str), t.viewpoint = /^VIEWPOINT (.*)/im.exec(t.str), t.points = /^POINTS (.*)/im.exec(t.str), t.version !== null && (t.version = parseFloat(t.version[1])), t.fields = t.fields !== null ? t.fields[1].split(" ") : [], t.type !== null && (t.type = t.type[1].split(" ")), t.width !== null && (t.width = parseInt(t.width[1])), t.height !== null && (t.height = parseInt(t.height[1])), t.viewpoint !== null && (t.viewpoint = t.viewpoint[1]), t.points !== null && (t.points = parseInt(t.points[1], 10)), t.points === null && (t.points = t.width * t.height), t.size !== null && (t.size = t.size[1].split(" ").map(function(l) {
        return parseInt(l, 10);
      })), t.count !== null) t.count = t.count[1].split(" ").map(function(l) {
        return parseInt(l, 10);
      });
      else {
        t.count = [];
        for (let l = 0, v = t.fields.length; l < v; l++) t.count.push(1);
      }
      t.offset = {};
      let z = 0, E = 0;
      for (let l = 0, v = t.fields.length; l < v; l++) t.data === "ascii" ? (t.offset[t.fields[l]] = E, E += t.count[l]) : (t.offset[t.fields[l]] = z, z += t.size[l] * t.count[l]);
      return t.rowSize = z, t;
    }
    const e = _(h), p = [], f = [], y = [], m = [], b = [], g = new A();
    if (e.data === "ascii") {
      const s = e.offset, t = new TextDecoder().decode(h).slice(e.headerLen).split(`
`);
      for (let u = 0, o = t.length; u < o; u++) {
        if (t[u] === "") continue;
        const i = t[u].trim().split(/\s+/);
        if (s.x !== void 0 && (p.push(parseFloat(i[s.x])), p.push(parseFloat(i[s.y])), p.push(parseFloat(i[s.z]))), s.rgb !== void 0) {
          const n = e.fields.findIndex((l) => l === "rgb"), r = e.type[n], a = parseFloat(i[s.rgb]);
          let d = a;
          if (r === "F") {
            const l = new Float32Array(1);
            l[0] = a, d = new Int32Array(l.buffer)[0];
          }
          const w = (d >> 16 & 255) / 255, z = (d >> 8 & 255) / 255, E = (d >> 0 & 255) / 255;
          g.setRGB(w, z, E, I), y.push(g.r, g.g, g.b);
        }
        s.normal_x !== void 0 && (f.push(parseFloat(i[s.normal_x])), f.push(parseFloat(i[s.normal_y])), f.push(parseFloat(i[s.normal_z]))), s.intensity !== void 0 && m.push(parseFloat(i[s.intensity])), s.label !== void 0 && b.push(parseInt(i[s.label]));
      }
    }
    if (e.data === "binary_compressed") {
      const s = new Uint32Array(h.slice(e.headerLen, e.headerLen + 8)), t = s[0], u = s[1], o = c(new Uint8Array(h, e.headerLen + 8, t), u), i = new DataView(o.buffer), n = e.offset;
      for (let r = 0; r < e.points; r++) {
        if (n.x !== void 0) {
          const a = e.fields.indexOf("x"), d = e.fields.indexOf("y"), w = e.fields.indexOf("z");
          p.push(this._getDataView(i, e.points * n.x + e.size[a] * r, e.type[a], e.size[a])), p.push(this._getDataView(i, e.points * n.y + e.size[d] * r, e.type[d], e.size[d])), p.push(this._getDataView(i, e.points * n.z + e.size[w] * r, e.type[w], e.size[w]));
        }
        if (n.rgb !== void 0) {
          const a = e.fields.indexOf("rgb"), d = i.getUint8(e.points * n.rgb + e.size[a] * r + 2) / 255, w = i.getUint8(e.points * n.rgb + e.size[a] * r + 1) / 255, z = i.getUint8(e.points * n.rgb + e.size[a] * r + 0) / 255;
          g.setRGB(d, w, z, I), y.push(g.r, g.g, g.b);
        }
        if (n.normal_x !== void 0) {
          const a = e.fields.indexOf("normal_x"), d = e.fields.indexOf("normal_y"), w = e.fields.indexOf("normal_z");
          f.push(this._getDataView(i, e.points * n.normal_x + e.size[a] * r, e.type[a], e.size[a])), f.push(this._getDataView(i, e.points * n.normal_y + e.size[d] * r, e.type[d], e.size[d])), f.push(this._getDataView(i, e.points * n.normal_z + e.size[w] * r, e.type[w], e.size[w]));
        }
        if (n.intensity !== void 0) {
          const a = e.fields.indexOf("intensity");
          m.push(this._getDataView(i, e.points * n.intensity + e.size[a] * r, e.type[a], e.size[a]));
        }
        if (n.label !== void 0) {
          const a = e.fields.indexOf("label");
          b.push(this._getDataView(i, e.points * n.label + e.size[a] * r, e.type[a], e.size[a]));
        }
      }
    }
    if (e.data === "binary") {
      const s = new DataView(h, e.headerLen), t = e.offset;
      for (let u = 0, o = 0; u < e.points; u++, o += e.rowSize) {
        if (t.x !== void 0) {
          const i = e.fields.indexOf("x"), n = e.fields.indexOf("y"), r = e.fields.indexOf("z");
          p.push(this._getDataView(s, o + t.x, e.type[i], e.size[i])), p.push(this._getDataView(s, o + t.y, e.type[n], e.size[n])), p.push(this._getDataView(s, o + t.z, e.type[r], e.size[r]));
        }
        if (t.rgb !== void 0) {
          const i = s.getUint8(o + t.rgb + 2) / 255, n = s.getUint8(o + t.rgb + 1) / 255, r = s.getUint8(o + t.rgb + 0) / 255;
          g.setRGB(i, n, r, I), y.push(g.r, g.g, g.b);
        }
        if (t.normal_x !== void 0) {
          const i = e.fields.indexOf("normal_x"), n = e.fields.indexOf("normal_y"), r = e.fields.indexOf("normal_z");
          f.push(this._getDataView(s, o + t.normal_x, e.type[i], e.size[i])), f.push(this._getDataView(s, o + t.normal_y, e.type[n], e.size[n])), f.push(this._getDataView(s, o + t.normal_z, e.type[r], e.size[r]));
        }
        if (t.intensity !== void 0) {
          const i = e.fields.indexOf("intensity");
          m.push(this._getDataView(s, o + t.intensity, e.type[i], e.size[i]));
        }
        if (t.label !== void 0) {
          const i = e.fields.indexOf("label");
          b.push(this._getDataView(s, o + t.label, e.type[i], e.size[i]));
        }
      }
    }
    const x = new C();
    p.length > 0 && x.setAttribute("position", new D(p, 3)), f.length > 0 && x.setAttribute("normal", new D(f, 3)), y.length > 0 && x.setAttribute("color", new D(y, 3)), m.length > 0 && x.setAttribute("intensity", new D(m, 1)), b.length > 0 && x.setAttribute("label", new T(b, 1)), x.computeBoundingSphere();
    const O = new F({ size: 5e-3 });
    return y.length > 0 && (O.vertexColors = true), new U(x, O);
  }
}
export {
  H as PCDLoader
};

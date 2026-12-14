import { a1 as z, a2 as P, a3 as V, a6 as W, aC as N, aa as G, aD as Q, aA as q } from "./astral3d-C-LuXrgB.js";
class k extends z {
  constructor(w) {
    super(w);
  }
  load(w, C, D, A) {
    const E = this, u = new P(this.manager);
    u.setPriority(this.priority), u.setCache(this.cache), u.setPath(this.path), u.setResponseType("arraybuffer"), u.setRequestHeader(this.requestHeader), u.setWithCredentials(this.withCredentials), u.load(w, function(H) {
      try {
        C(E.parse(H));
      } catch (U) {
        A ? A(U) : console.error(U), E.manager.itemError(w);
      }
    }, D, A);
  }
  parse(w) {
    function C(e) {
      const t = new DataView(e), o = 32 / 8 * 3 + 32 / 8 * 3 * 3 + 16 / 8, s = t.getUint32(80, true);
      if (80 + 32 / 8 + s * o === t.byteLength) return true;
      const c = [115, 111, 108, 105, 100];
      for (let i = 0; i < 5; i++) if (D(c, t, i)) return false;
      return true;
    }
    function D(e, t, o) {
      for (let s = 0, c = e.length; s < c; s++) if (e[s] !== t.getUint8(o + s)) return false;
      return true;
    }
    function A(e) {
      const t = new DataView(e), o = t.getUint32(80, true);
      let s, c, i, l = false, F, R, b, x, L;
      for (let n = 0; n <= 70; n++) t.getUint32(n, false) == 1129270351 && t.getUint8(n + 4) == 82 && t.getUint8(n + 5) == 61 && (l = true, F = new Float32Array(o * 3 * 3), R = t.getUint8(n + 6) / 255, b = t.getUint8(n + 7) / 255, x = t.getUint8(n + 8) / 255, L = t.getUint8(n + 9) / 255);
      const h = 84, r = 50, f = new V(), p = new Float32Array(o * 3 * 3), d = new Float32Array(o * 3 * 3), m = new W();
      for (let n = 0; n < o; n++) {
        const y = h + n * r, v = t.getFloat32(y, true), S = t.getFloat32(y + 4, true), T = t.getFloat32(y + 8, true);
        if (l) {
          const a = t.getUint16(y + 48, true);
          (a & 32768) === 0 ? (s = (a & 31) / 31, c = (a >> 5 & 31) / 31, i = (a >> 10 & 31) / 31) : (s = R, c = b, i = x);
        }
        for (let a = 1; a <= 3; a++) {
          const B = y + a * 12, g = n * 3 * 3 + (a - 1) * 3;
          p[g] = t.getFloat32(B, true), p[g + 1] = t.getFloat32(B + 4, true), p[g + 2] = t.getFloat32(B + 8, true), d[g] = v, d[g + 1] = S, d[g + 2] = T, l && (m.setRGB(s, c, i, N), F[g] = m.r, F[g + 1] = m.g, F[g + 2] = m.b);
        }
      }
      return f.setAttribute("position", new G(p, 3)), f.setAttribute("normal", new G(d, 3)), l && (f.setAttribute("color", new G(F, 3)), f.hasColors = true, f.alpha = L), f;
    }
    function E(e) {
      const t = new V(), o = /solid([\s\S]*?)endsolid/g, s = /facet([\s\S]*?)endfacet/g, c = /solid\s(.+)/;
      let i = 0;
      const l = /[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source, F = new RegExp("vertex" + l + l + l, "g"), R = new RegExp("normal" + l + l + l, "g"), b = [], x = [], L = [], h = new Q();
      let r, f = 0, p = 0, d = 0;
      for (; (r = o.exec(e)) !== null; ) {
        p = d;
        const m = r[0], n = (r = c.exec(m)) !== null ? r[1] : "";
        for (L.push(n); (r = s.exec(m)) !== null; ) {
          let S = 0, T = 0;
          const a = r[0];
          for (; (r = R.exec(a)) !== null; ) h.x = parseFloat(r[1]), h.y = parseFloat(r[2]), h.z = parseFloat(r[3]), T++;
          for (; (r = F.exec(a)) !== null; ) b.push(parseFloat(r[1]), parseFloat(r[2]), parseFloat(r[3])), x.push(h.x, h.y, h.z), S++, d++;
          T !== 1 && console.error("THREE.STLLoader: Something isn't right with the normal of face number " + i), S !== 3 && console.error("THREE.STLLoader: Something isn't right with the vertices of face number " + i), i++;
        }
        const y = p, v = d - p;
        t.userData.groupNames = L, t.addGroup(y, v, f), f++;
      }
      return t.setAttribute("position", new q(b, 3)), t.setAttribute("normal", new q(x, 3)), t;
    }
    function u(e) {
      return typeof e != "string" ? new TextDecoder().decode(e) : e;
    }
    function H(e) {
      if (typeof e == "string") {
        const t = new Uint8Array(e.length);
        for (let o = 0; o < e.length; o++) t[o] = e.charCodeAt(o) & 255;
        return t.buffer || t;
      } else return e;
    }
    const U = H(w);
    return C(U) ? A(U) : E(u(w));
  }
}
export {
  k as STLLoader
};

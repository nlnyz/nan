import { aD as u } from "./astral3d-C-LuXrgB.js";
class j {
  parse(h, x = {}) {
    x = Object.assign({ binary: false }, x);
    const f = x.binary, y = [];
    let d = 0;
    h.traverse(function(e) {
      if (e.isMesh) {
        const o = e.geometry, a = o.index, i = o.getAttribute("position");
        d += a !== null ? a.count / 3 : i.count / 3, y.push({ object3d: e, geometry: o });
      }
    });
    let t, r = 80;
    if (f === true) {
      const e = d * 2 + d * 3 * 4 * 4 + 80 + 4, o = new ArrayBuffer(e);
      t = new DataView(o), t.setUint32(r, d, true), r += 4;
    } else t = "", t += `solid exported
`;
    const c = new u(), p = new u(), m = new u(), b = new u(), z = new u(), l = new u();
    for (let e = 0, o = y.length; e < o; e++) {
      const a = y[e].object3d, i = y[e].geometry, n = i.index, w = i.getAttribute("position");
      if (n !== null) for (let s = 0; s < n.count; s += 3) {
        const B = n.getX(s + 0), A = n.getX(s + 1), F = n.getX(s + 2);
        M(B, A, F, w, a);
      }
      else for (let s = 0; s < w.count; s += 3) {
        const B = s + 0, A = s + 1, F = s + 2;
        M(B, A, F, w, a);
      }
    }
    return f === false && (t += `endsolid exported
`), t;
    function M(e, o, a, i, n) {
      c.fromBufferAttribute(i, e), p.fromBufferAttribute(i, o), m.fromBufferAttribute(i, a), n.isSkinnedMesh === true && (n.applyBoneTransform(e, c), n.applyBoneTransform(o, p), n.applyBoneTransform(a, m)), c.applyMatrix4(n.matrixWorld), p.applyMatrix4(n.matrixWorld), m.applyMatrix4(n.matrixWorld), T(c, p, m), g(c), g(p), g(m), f === true ? (t.setUint16(r, 0, true), r += 2) : (t += `		endloop
`, t += `	endfacet
`);
    }
    function T(e, o, a) {
      b.subVectors(a, o), z.subVectors(e, o), b.cross(z).normalize(), l.copy(b).normalize(), f === true ? (t.setFloat32(r, l.x, true), r += 4, t.setFloat32(r, l.y, true), r += 4, t.setFloat32(r, l.z, true), r += 4) : (t += "	facet normal " + l.x + " " + l.y + " " + l.z + `
`, t += `		outer loop
`);
    }
    function g(e) {
      f === true ? (t.setFloat32(r, e.x, true), r += 4, t.setFloat32(r, e.y, true), r += 4, t.setFloat32(r, e.z, true), r += 4) : t += "			vertex " + e.x + " " + e.y + " " + e.z + `
`;
    }
  }
}
export {
  j as STLExporter
};

import { aD as W, a6 as L, aW as T, aV as I, aM as z, aC as X } from "./astral3d-C-LuXrgB.js";
class E {
  parse(S) {
    let e = "", a = 0, y = 0, B = 0;
    const f = new W(), s = new L(), A = new W(), M = new T(), v = [];
    function j(r) {
      let p = 0, x = 0, m = 0;
      const l = r.geometry, i = new I(), t = l.getAttribute("position"), n = l.getAttribute("normal"), u = l.getAttribute("uv"), d = l.getAttribute("color"), w = l.getIndex();
      if (e += "o " + r.name + `
`, r.material && r.material.name && (e += "usemtl " + r.material.name + `
`), t !== void 0) for (let o = 0, c = t.count; o < c; o++, p++) f.fromBufferAttribute(t, o), f.applyMatrix4(r.matrixWorld), e += "v " + f.x + " " + f.y + " " + f.z, d !== void 0 && (s.fromBufferAttribute(d, o), z.workingToColorSpace(s, X), e += " " + s.r + " " + s.g + " " + s.b), e += `
`;
      if (u !== void 0) for (let o = 0, c = u.count; o < c; o++, m++) M.fromBufferAttribute(u, o), e += "vt " + M.x + " " + M.y + `
`;
      if (n !== void 0) {
        i.getNormalMatrix(r.matrixWorld);
        for (let o = 0, c = n.count; o < c; o++, x++) A.fromBufferAttribute(n, o), A.applyMatrix3(i).normalize(), e += "vn " + A.x + " " + A.y + " " + A.z + `
`;
      }
      if (w !== null) for (let o = 0, c = w.count; o < c; o += 3) {
        for (let g = 0; g < 3; g++) {
          const b = w.getX(o + g) + 1;
          v[g] = a + b + (n || u ? "/" + (u ? y + b : "") + (n ? "/" + (B + b) : "") : "");
        }
        e += "f " + v.join(" ") + `
`;
      }
      else for (let o = 0, c = t.count; o < c; o += 3) {
        for (let g = 0; g < 3; g++) {
          const b = o + g + 1;
          v[g] = a + b + (n || u ? "/" + (u ? y + b : "") + (n ? "/" + (B + b) : "") : "");
        }
        e += "f " + v.join(" ") + `
`;
      }
      a += p, y += m, B += x;
    }
    function k(r) {
      let p = 0;
      const x = r.geometry, m = r.type, l = x.getAttribute("position"), i = x.getIndex();
      if (e += "o " + r.name + `
`, l !== void 0) for (let t = 0, n = l.count; t < n; t++, p++) f.fromBufferAttribute(l, t), f.applyMatrix4(r.matrixWorld), e += "v " + f.x + " " + f.y + " " + f.z + `
`;
      if (m === "Line") {
        if (e += "l ", i !== null) for (let t = 0, n = i.count; t < n; t++) {
          const u = i.getX(t) + 1;
          e += a + u + " ";
        }
        else for (let t = 1, n = l.count; t <= n; t++) e += a + t + " ";
        e += `
`;
      }
      if (m === "LineSegments") if (i !== null) for (let t = 0, n = i.count - 1; t < n; t += 2) {
        const u = i.getX(t) + 1, d = i.getX(t + 1) + 1;
        e += "l " + (a + u) + " " + (a + d) + `
`;
      }
      else for (let t = 1, n = t + 1, u = l.count; t < u; t += 2, n = t + 1) e += "l " + (a + t) + " " + (a + n) + `
`;
      a += p;
    }
    function C(r) {
      let p = 0;
      const x = r.geometry, m = x.getAttribute("position"), l = x.getAttribute("color");
      if (e += "o " + r.name + `
`, m !== void 0) {
        for (let i = 0, t = m.count; i < t; i++, p++) f.fromBufferAttribute(m, i), f.applyMatrix4(r.matrixWorld), e += "v " + f.x + " " + f.y + " " + f.z, l !== void 0 && (s.fromBufferAttribute(l, i), z.workingToColorSpace(s, X), e += " " + s.r + " " + s.g + " " + s.b), e += `
`;
        e += "p ";
        for (let i = 1, t = m.count; i <= t; i++) e += a + i + " ";
        e += `
`;
      }
      a += p;
    }
    return S.traverse(function(r) {
      r.isMesh === true && j(r), r.isLine === true && k(r), r.isPoints === true && C(r);
    }), e;
  }
}
export {
  E as OBJExporter
};

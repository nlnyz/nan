import { a6 as ct, aD as ft, aV as dt, aM as ot, aC as lt } from "./astral3d-C-LuXrgB.js";
class bt {
  parse(n, u, t = {}) {
    function w(s) {
      n.traverse(function(l) {
        if (l.isMesh === true || l.isPoints) {
          const i = l, c = i.geometry;
          c.hasAttribute("position") === true && s(i, c);
        }
      });
    }
    t = Object.assign({ binary: false, excludeAttributes: [], littleEndian: false, customPropertyMapping: {} }, t);
    const Z = t.excludeAttributes, q = t.customPropertyMapping, _ = Object.keys(q);
    let B = true, P = false, Y = false, C = false, V = "float", G = "float", H = "float", v = "uchar";
    const D = {};
    for (const s of _) D[s] = "float";
    let J = 0, N = 0;
    n.traverse(function(s) {
      if (s.isMesh === true) {
        const l = s.geometry, i = l.getAttribute("position"), c = l.getAttribute("normal"), a = l.getAttribute("uv"), A = l.getAttribute("color"), y = l.getIndex();
        if (i === void 0) return;
        J += i.count, N += y ? y.count / 3 : i.count / 3, V = T(i), c !== void 0 && (P = true, G = T(c)), a !== void 0 && (C = true, H = T(a)), A !== void 0 && (Y = true, v = T(A));
        for (const U of _) {
          const k = l.getAttribute(U);
          k !== void 0 && (D[U] = T(k));
        }
      } else if (s.isPoints) {
        const l = s.geometry, i = l.getAttribute("position"), c = l.getAttribute("normal"), a = l.getAttribute("color");
        if (i === void 0) return;
        J += i.count, V = T(i), c !== void 0 && (P = true, G = T(c)), a !== void 0 && (Y = true, v = T(a));
        for (const A of _) {
          const y = l.getAttribute(A);
          y !== void 0 && (D[A] = T(y));
        }
        B = false;
      }
    });
    const b = new ct();
    if (B = B && Z.indexOf("index") === -1, P = P && Z.indexOf("normal") === -1, Y = Y && Z.indexOf("color") === -1, C = C && Z.indexOf("uv") === -1, B && N !== Math.floor(N)) return console.error("PLYExporter: Failed to generate a valid PLY file with triangle indices because the number of indices is not divisible by 3."), null;
    const L = 4;
    let W = `ply
format ${t.binary ? t.littleEndian ? "binary_little_endian" : "binary_big_endian" : "ascii"} 1.0
element vertex ${J}
property ${V} x
property ${V} y
property ${V} z
`;
    P === true && (W += `property ${G} nx
property ${G} ny
property ${G} nz
`), C === true && (W += `property ${H} s
property ${H} t
`), Y === true && (W += `property ${v} red
property ${v} green
property ${v} blue
`);
    for (const s of _) {
      const l = D[s];
      for (const i of q[s]) W += `property ${l} ${i}
`;
    }
    B === true && (W += `element face ${N}
property list uchar int vertex_index
`), W += `end_header
`;
    const d = new ft(), K = new dt();
    let R = null;
    if (t.binary === true) {
      const s = new TextEncoder().encode(W), l = Q(V), i = P ? Q(G) : null, c = C ? Q(H) : null, a = Y ? Q(v) : null, A = j(v), y = at(v), U = {}, k = {};
      let $ = 0;
      for (const p of _) {
        const o = D[p], h = Q(o);
        U[p] = h, k[p] = j(o), $ += q[p].length * h.size;
      }
      const E = J * (3 * l.size + (P ? 3 * i.size : 0) + (C ? 2 * c.size : 0) + (Y ? 3 * a.size : 0) + $), I = B ? N * (L * 3 + 1) : 0, r = new DataView(new ArrayBuffer(s.length + E + I));
      new Uint8Array(r.buffer).set(s, 0);
      let e = s.length, g = s.length + E, X = 0;
      w(function(p, o) {
        const h = o.getAttribute("position"), M = o.getAttribute("normal"), x = o.getAttribute("uv"), S = o.getAttribute("color"), F = o.getIndex();
        K.getNormalMatrix(p.matrixWorld);
        for (let f = 0, O = h.count; f < O; f++) {
          if (d.fromBufferAttribute(h, f), d.applyMatrix4(p.matrixWorld), l.write(r, e, d.x, t.littleEndian), e += l.size, l.write(r, e, d.y, t.littleEndian), e += l.size, l.write(r, e, d.z, t.littleEndian), e += l.size, P === true && (M != null ? (d.fromBufferAttribute(M, f), d.applyMatrix3(K).normalize(), i.write(r, e, d.x, t.littleEndian), e += i.size, i.write(r, e, d.y, t.littleEndian), e += i.size, i.write(r, e, d.z, t.littleEndian), e += i.size) : (i.write(r, e, 0, t.littleEndian), e += i.size, i.write(r, e, 0, t.littleEndian), e += i.size, i.write(r, e, 0, t.littleEndian), e += i.size)), C === true && (x != null ? (c.write(r, e, x.getX(f), t.littleEndian), e += c.size, c.write(r, e, x.getY(f), t.littleEndian), e += c.size) : (c.write(r, e, 0, t.littleEndian), e += c.size, c.write(r, e, 0, t.littleEndian), e += c.size)), Y === true) if (S != null) {
            b.fromBufferAttribute(S, f), ot.workingToColorSpace(b, lt);
            const m = A ? b.r : Math.round(b.r * y), tt = A ? b.g : Math.round(b.g * y), et = A ? b.b : Math.round(b.b * y);
            a.write(r, e, m, t.littleEndian), e += a.size, a.write(r, e, tt, t.littleEndian), e += a.size, a.write(r, e, et, t.littleEndian), e += a.size;
          } else {
            const m = A ? 1 : y;
            a.write(r, e, m, t.littleEndian), e += a.size, a.write(r, e, m, t.littleEndian), e += a.size, a.write(r, e, m, t.littleEndian), e += a.size;
          }
          for (const m of _) {
            const tt = U[m], et = q[m].length, nt = o.getAttribute(m), ut = k[m];
            for (let rt = 0; rt < et; rt++) {
              const it = nt != null ? st(nt, f, rt) : 0;
              tt.write(r, e, ut ? it : Math.round(it), t.littleEndian), e += tt.size;
            }
          }
        }
        if (B === true) if (F !== null) for (let f = 0, O = F.count; f < O; f += 3) r.setUint8(g, 3), g += 1, r.setUint32(g, F.getX(f + 0) + X, t.littleEndian), g += L, r.setUint32(g, F.getX(f + 1) + X, t.littleEndian), g += L, r.setUint32(g, F.getX(f + 2) + X, t.littleEndian), g += L;
        else for (let f = 0, O = h.count; f < O; f += 3) r.setUint8(g, 3), g += 1, r.setUint32(g, X + f, t.littleEndian), g += L, r.setUint32(g, X + f + 1, t.littleEndian), g += L, r.setUint32(g, X + f + 2, t.littleEndian), g += L;
        X += h.count;
      }), R = r.buffer;
    } else {
      let s = 0, l = "", i = "";
      const c = j(V), a = j(G), A = j(H), y = j(v), U = at(v), k = {};
      for (const E of _) k[E] = j(D[E]);
      const $ = (E, I) => I ? E : Math.round(E);
      w(function(E, I) {
        const r = I.getAttribute("position"), e = I.getAttribute("normal"), g = I.getAttribute("uv"), X = I.getAttribute("color"), p = I.getIndex();
        K.getNormalMatrix(E.matrixWorld);
        for (let o = 0, h = r.count; o < h; o++) {
          d.fromBufferAttribute(r, o), d.applyMatrix4(E.matrixWorld);
          let M = $(d.x, c) + " " + $(d.y, c) + " " + $(d.z, c);
          if (P === true && (e != null ? (d.fromBufferAttribute(e, o), d.applyMatrix3(K).normalize(), M += " " + $(d.x, a) + " " + $(d.y, a) + " " + $(d.z, a)) : M += " 0 0 0"), C === true && (g != null ? M += " " + $(g.getX(o), A) + " " + $(g.getY(o), A) : M += " 0 0"), Y === true) if (X != null) {
            b.fromBufferAttribute(X, o), ot.workingToColorSpace(b, lt);
            const x = y ? b.r : Math.round(b.r * U), S = y ? b.g : Math.round(b.g * U), F = y ? b.b : Math.round(b.b * U);
            M += ` ${x} ${S} ${F}`;
          } else {
            const x = y ? 1 : U;
            M += ` ${x} ${x} ${x}`;
          }
          for (const x of _) {
            const S = q[x].length, F = I.getAttribute(x), f = k[x];
            for (let O = 0; O < S; O++) {
              const m = F != null ? st(F, o, O) : 0;
              M += " " + $(m, f);
            }
          }
          l += M + `
`;
        }
        if (B === true) {
          if (p !== null) for (let o = 0, h = p.count; o < h; o += 3) i += `3 ${p.getX(o + 0) + s}`, i += ` ${p.getX(o + 1) + s}`, i += ` ${p.getX(o + 2) + s}
`;
          else for (let o = 0, h = r.count; o < h; o += 3) i += `3 ${s + o} ${s + o + 1} ${s + o + 2}
`;
          N += p ? p.count / 3 : r.count / 3;
        }
        s += r.count;
      }), R = `${W}${l}${B ? `${i}
` : `
`}`;
    }
    return typeof u == "function" && requestAnimationFrame(() => u(R)), R;
  }
}
function T(z) {
  const { array: n, normalized: u } = z;
  return u === true ? "float" : n instanceof Int8Array ? "char" : n instanceof Uint8Array || n instanceof Uint8ClampedArray ? "uchar" : n instanceof Int16Array ? "short" : n instanceof Uint16Array ? "ushort" : n instanceof Int32Array ? "int" : n instanceof Uint32Array ? "uint" : n instanceof Float32Array ? "float" : n instanceof Float64Array ? "double" : "float";
}
function Q(z) {
  switch (z) {
    case "char":
      return { write: (n, u, t) => n.setInt8(u, t), size: 1 };
    case "uchar":
      return { write: (n, u, t) => n.setUint8(u, t), size: 1 };
    case "short":
      return { write: (n, u, t, w) => n.setInt16(u, t, w), size: 2 };
    case "ushort":
      return { write: (n, u, t, w) => n.setUint16(u, t, w), size: 2 };
    case "int":
      return { write: (n, u, t, w) => n.setInt32(u, t, w), size: 4 };
    case "uint":
      return { write: (n, u, t, w) => n.setUint32(u, t, w), size: 4 };
    case "float":
      return { write: (n, u, t, w) => n.setFloat32(u, t, w), size: 4 };
    case "double":
      return { write: (n, u, t, w) => n.setFloat64(u, t, w), size: 8 };
  }
}
function j(z) {
  return z === "float" || z === "double";
}
function st(z, n, u) {
  switch (u) {
    case 0:
      return z.getX(n);
    case 1:
      return z.getY(n);
    case 2:
      return z.getZ(n);
    case 3:
      return z.getW(n);
  }
}
function at(z) {
  switch (z) {
    case "uchar":
      return 255;
    case "ushort":
      return 65535;
    default:
      return 1;
  }
}
export {
  bt as PLYExporter
};

import { a1 as z, a2 as Q, a6 as W, a3 as q, aA as v, aC as B, aa as V, aK as J } from "./astral3d-C-LuXrgB.js";
class $ extends z {
  constructor(R) {
    super(R), console.warn("THREE.VTKLoader: The loader has been deprecated and will be removed with r194. Export your VTK files to glTF before using them on the web.");
  }
  load(R, j, H, _) {
    const L = this, G = new Q(L.manager);
    G.setPriority(L.priority), G.setCache(L.cache), G.setPath(L.path), G.setResponseType("arraybuffer"), G.setRequestHeader(L.requestHeader), G.setWithCredentials(L.withCredentials), G.load(R, function(Y) {
      try {
        j(L.parse(Y));
      } catch (k) {
        _ ? _(k) : console.error(k), L.manager.itemError(R);
      }
    }, H, _);
  }
  parse(R) {
    function j(F) {
      const P = [], I = [], g = [], N = [];
      let b;
      const C = /^[^\d.\s-]+/;
      function E(m) {
        const c = [], i = m.split(/\s+/);
        for (let l = 0; l < i.length; l++) i[l] !== "" && c.push(parseFloat(i[l]));
        return c;
      }
      const p = /^(\d+)\s+([\s\d]*)/, t = /^POINTS /, x = /^POLYGONS /, r = /^TRIANGLE_STRIPS /, s = /^POINT_DATA[ ]+(\d+)/, n = /^CELL_DATA[ ]+(\d+)/, e = /^COLOR_SCALARS[ ]+(\w+)[ ]+3/, a = /^NORMALS[ ]+(\w+)[ ]+(\w+)/;
      let u = false, A = false, f = false, o = false, y = false, w = false, S = false;
      const h = new W(), d = F.split(`
`);
      for (const m in d) {
        const c = d[m].trim();
        if (c.indexOf("DATASET") === 0) {
          const i = c.split(" ")[1];
          if (i !== "POLYDATA") throw new Error("Unsupported DATASET type: " + i);
        } else if (u) {
          if (C.exec(c) === null) {
            const i = E(c);
            for (let l = 0; l + 2 < i.length; l += 3) I.push(i[l], i[l + 1], i[l + 2]);
          }
        } else if (A) {
          if ((b = p.exec(c)) !== null) {
            const i = parseInt(b[1]), l = b[2].split(/\s+/);
            if (i >= 3) {
              const T = parseInt(l[0]);
              let O = 1;
              for (let U = 0; U < i - 2; ++U) {
                const K = parseInt(l[O]), M = parseInt(l[O + 1]);
                P.push(T, K, M), O++;
              }
            }
          }
        } else if (f) {
          if ((b = p.exec(c)) !== null) {
            const i = parseInt(b[1]), l = b[2].split(/\s+/);
            if (i >= 3) for (let T = 0; T < i - 2; T++) if (T % 2 === 1) {
              const O = parseInt(l[T]), U = parseInt(l[T + 2]), K = parseInt(l[T + 1]);
              P.push(O, U, K);
            } else {
              const O = parseInt(l[T]), U = parseInt(l[T + 1]), K = parseInt(l[T + 2]);
              P.push(O, U, K);
            }
          }
        } else if (o || y) {
          if (w) {
            if (C.exec(c) === null) {
              const i = E(c);
              for (let l = 0; l + 2 < i.length; l += 3) h.setRGB(i[l], i[l + 1], i[l + 2], B), g.push(h.r, h.g, h.b);
            }
          } else if (S && C.exec(c) === null) {
            const i = E(c);
            for (let l = 0; l + 2 < i.length; l += 3) N.push(i[l], i[l + 1], i[l + 2]);
          }
        }
        x.exec(c) !== null ? (A = true, u = false, f = false) : t.exec(c) !== null ? (A = false, u = true, f = false) : r.exec(c) !== null ? (A = false, u = false, f = true) : s.exec(c) !== null ? (o = true, u = false, A = false, f = false) : n.exec(c) !== null ? (y = true, u = false, A = false, f = false) : e.exec(c) !== null ? (w = true, S = false, u = false, A = false, f = false) : a.exec(c) !== null && (S = true, w = false, u = false, A = false, f = false);
      }
      let D = new q();
      if (D.setIndex(P), D.setAttribute("position", new v(I, 3)), N.length === I.length && D.setAttribute("normal", new v(N, 3)), g.length !== P.length) g.length === I.length && D.setAttribute("color", new v(g, 3));
      else {
        D = D.toNonIndexed();
        const m = D.attributes.position.count / 3;
        if (g.length === m * 3) {
          const c = [];
          for (let i = 0; i < m; i++) {
            const l = g[3 * i + 0], T = g[3 * i + 1], O = g[3 * i + 2];
            h.setRGB(l, T, O, B), c.push(h.r, h.g, h.b), c.push(h.r, h.g, h.b), c.push(h.r, h.g, h.b);
          }
          D.setAttribute("color", new v(c, 3));
        }
      }
      return D;
    }
    function H(F) {
      const P = new Uint8Array(F), I = new DataView(F);
      let g = [], N = [], b = [], C = 0;
      function E(r, s) {
        let n = s, e = r[n];
        const a = [];
        for (; e !== 10 && n < r.length; ) a.push(String.fromCharCode(e)), n++, e = r[n];
        return { start: s, end: n, next: n + 1, parsedString: a.join("") };
      }
      let p, t;
      for (; ; ) {
        if (p = E(P, C), t = p.parsedString, t.indexOf("DATASET") === 0) {
          const r = t.split(" ")[1];
          if (r !== "POLYDATA") throw new Error("Unsupported DATASET type: " + r);
        } else if (t.indexOf("POINTS") === 0) {
          const r = parseInt(t.split(" ")[1], 10), s = r * 4 * 3;
          g = new Float32Array(r * 3);
          let n = p.next;
          for (let e = 0; e < r; e++) g[3 * e] = I.getFloat32(n, false), g[3 * e + 1] = I.getFloat32(n + 4, false), g[3 * e + 2] = I.getFloat32(n + 8, false), n = n + 12;
          p.next = p.next + s + 1;
        } else if (t.indexOf("TRIANGLE_STRIPS") === 0) {
          const r = parseInt(t.split(" ")[1], 10), s = parseInt(t.split(" ")[2], 10), n = s * 4;
          b = new Uint32Array(3 * s - 9 * r);
          let e = 0, a = p.next;
          for (let u = 0; u < r; u++) {
            const A = I.getInt32(a, false), f = [];
            a += 4;
            for (let o = 0; o < A; o++) f.push(I.getInt32(a, false)), a += 4;
            for (let o = 0; o < A - 2; o++) o % 2 ? (b[e++] = f[o], b[e++] = f[o + 2], b[e++] = f[o + 1]) : (b[e++] = f[o], b[e++] = f[o + 1], b[e++] = f[o + 2]);
          }
          p.next = p.next + n + 1;
        } else if (t.indexOf("POLYGONS") === 0) {
          const r = parseInt(t.split(" ")[1], 10), s = parseInt(t.split(" ")[2], 10), n = s * 4;
          b = new Uint32Array(3 * s - 9 * r);
          let e = 0, a = p.next;
          for (let u = 0; u < r; u++) {
            const A = I.getInt32(a, false), f = [];
            a += 4;
            for (let o = 0; o < A; o++) f.push(I.getInt32(a, false)), a += 4;
            for (let o = 1; o < A - 1; o++) b[e++] = f[0], b[e++] = f[o], b[e++] = f[o + 1];
          }
          p.next = p.next + n + 1;
        } else if (t.indexOf("POINT_DATA") === 0) {
          const r = parseInt(t.split(" ")[1], 10);
          p = E(P, p.next);
          const s = r * 4 * 3;
          N = new Float32Array(r * 3);
          let n = p.next;
          for (let e = 0; e < r; e++) N[3 * e] = I.getFloat32(n, false), N[3 * e + 1] = I.getFloat32(n + 4, false), N[3 * e + 2] = I.getFloat32(n + 8, false), n += 12;
          p.next = p.next + s;
        }
        if (C = p.next, C >= P.byteLength) break;
      }
      const x = new q();
      return x.setIndex(new V(b, 1)), x.setAttribute("position", new V(g, 3)), N.length === g.length && x.setAttribute("normal", new V(N, 3)), x;
    }
    function _(F, P) {
      const I = F.length, g = new Float32Array(I + P.length);
      return g.set(F), g.set(P, I), g;
    }
    function L(F, P) {
      const I = F.length, g = new Int32Array(I + P.length);
      return g.set(F), g.set(P, I), g;
    }
    function G(F) {
      function P(t) {
        let x = {};
        if (t.nodeType === 1) {
          if (t.attributes && t.attributes.length > 0) {
            x.attributes = {};
            for (let r = 0; r < t.attributes.length; r++) {
              const s = t.attributes.item(r);
              x.attributes[s.nodeName] = s.nodeValue.trim();
            }
          }
        } else t.nodeType === 3 && (x = t.nodeValue.trim());
        if (t.hasChildNodes()) for (let r = 0; r < t.childNodes.length; r++) {
          const s = t.childNodes.item(r), n = s.nodeName;
          if (typeof x[n] > "u") {
            const e = P(s);
            e !== "" && (Array.isArray(e["#text"]) && (e["#text"] = e["#text"][0]), x[n] = e);
          } else {
            if (typeof x[n].push > "u") {
              const a = x[n];
              x[n] = [a];
            }
            const e = P(s);
            e !== "" && (Array.isArray(e["#text"]) && (e["#text"] = e["#text"][0]), x[n].push(e));
          }
        }
        return x;
      }
      function I(t) {
        const x = typeof Uint8Array < "u" ? Uint8Array : Array, r = [], s = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        for (let y = 0, w = s.length; y < w; ++y) r[s.charCodeAt(y)] = y;
        r[45] = 62, r[95] = 63;
        const n = t.length;
        if (n % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
        const e = t[n - 2] === "=" ? 2 : t[n - 1] === "=" ? 1 : 0, a = new x(n * 3 / 4 - e), u = e > 0 ? n - 4 : n;
        let A = 0, f, o;
        for (f = 0, o = 0; f < u; f += 4, o += 3) {
          const y = r[t.charCodeAt(f)] << 18 | r[t.charCodeAt(f + 1)] << 12 | r[t.charCodeAt(f + 2)] << 6 | r[t.charCodeAt(f + 3)];
          a[A++] = (y & 16711680) >> 16, a[A++] = (y & 65280) >> 8, a[A++] = y & 255;
        }
        if (e === 2) {
          const y = r[t.charCodeAt(f)] << 2 | r[t.charCodeAt(f + 1)] >> 4;
          a[A++] = y & 255;
        } else if (e === 1) {
          const y = r[t.charCodeAt(f)] << 10 | r[t.charCodeAt(f + 1)] << 4 | r[t.charCodeAt(f + 2)] >> 2;
          a[A++] = y >> 8 & 255, a[A++] = y & 255;
        }
        return a;
      }
      function g(t, x) {
        let r = 0;
        b.attributes.header_type === "UInt64" ? r = 8 : b.attributes.header_type === "UInt32" && (r = 4);
        let s, n;
        if (t.attributes.format === "binary" && x) {
          t.attributes.type === "Float32" ? s = new Float32Array() : (t.attributes.type === "Int32" || t.attributes.type === "Int64") && (s = new Int32Array());
          const e = t["#text"], a = Array.isArray(e) ? e[0] : e, u = I(a), A = 8;
          let f = u[0];
          for (let d = 1; d < r - 1; d++) f = f | u[d] << d * A;
          let o = (f + 3) * r;
          const y = o % 3 > 0 ? 3 - o % 3 : 0;
          o = o + y;
          const w = [];
          let S = o;
          w.push(S);
          const h = 3 * r;
          for (let d = 0; d < f; d++) {
            let D = u[d * r + h];
            for (let m = 1; m < r - 1; m++) D = D | u[d * r + h + m] << m * A;
            S = S + D, w.push(S);
          }
          for (let d = 0; d < w.length - 1; d++) n = J(u.slice(w[d], w[d + 1])).buffer, t.attributes.type === "Float32" ? (n = new Float32Array(n), s = _(s, n)) : (t.attributes.type === "Int32" || t.attributes.type === "Int64") && (n = new Int32Array(n), s = L(s, n));
          delete t["#text"], t.attributes.type === "Int64" && t.attributes.format === "binary" && (s = s.filter(function(d, D) {
            if (D % 2 !== 1) return true;
          }));
        } else t.attributes.format === "binary" && !x ? (n = I(t["#text"]), n = n.slice(r).buffer) : t["#text"] ? n = t["#text"].split(/\s+/).filter(function(e) {
          if (e !== "") return e;
        }) : n = new Int32Array(0).buffer, delete t["#text"], t.attributes.type === "Float32" ? s = new Float32Array(n) : t.attributes.type === "Int32" ? s = new Int32Array(n) : t.attributes.type === "Int64" && (s = new Int32Array(n), t.attributes.format === "binary" && (s = s.filter(function(e, a) {
          if (a % 2 !== 1) return true;
        })));
        return s;
      }
      const N = new DOMParser().parseFromString(F, "application/xml").documentElement, b = P(N);
      let C = [], E = [], p = [];
      if (b.AppendedData) {
        const t = b.AppendedData["#text"].slice(1), x = b.PolyData.Piece, r = ["PointData", "CellData", "Points", "Verts", "Lines", "Strips", "Polys"];
        let s = 0;
        const n = r.map((e) => {
          const a = x[e];
          return a && a.DataArray ? (Array.isArray(a.DataArray) ? a.DataArray : [a.DataArray]).map((u) => u.attributes.offset) : [];
        }).flat();
        for (const e of r) {
          const a = x[e];
          if (a && a.DataArray) if (Array.isArray(a.DataArray)) for (const u of a.DataArray) u["#text"] = t.slice(n[s], n[s + 1]), u.attributes.format = "binary", s++;
          else a.DataArray["#text"] = t.slice(n[s], n[s + 1]), a.DataArray.attributes.format = "binary", s++;
        }
      }
      if (b.PolyData) {
        const t = b.PolyData.Piece, x = b.attributes.hasOwnProperty("compressor"), r = ["PointData", "Points", "Strips", "Polys"];
        let s = 0;
        const n = r.length;
        for (; s < n; ) {
          const a = t[r[s]];
          if (a && a.DataArray) {
            let u;
            Array.isArray(a.DataArray) ? u = a.DataArray : u = [a.DataArray];
            let A = 0;
            const f = u.length;
            for (; A < f; ) "#text" in u[A] && u[A]["#text"].length > 0 && (u[A].text = g(u[A], x)), A++;
            switch (r[s]) {
              case "PointData":
                {
                  const o = parseInt(t.attributes.NumberOfPoints), y = a.attributes.Normals;
                  if (o > 0) {
                    for (let w = 0, S = u.length; w < S; w++) if (y === u[w].attributes.Name) {
                      const h = u[w].attributes.NumberOfComponents;
                      E = new Float32Array(o * h), E.set(u[w].text, 0);
                    }
                  }
                }
                break;
              case "Points":
                {
                  const o = parseInt(t.attributes.NumberOfPoints);
                  if (o > 0) {
                    const y = a.DataArray.attributes.NumberOfComponents;
                    C = new Float32Array(o * y), C.set(a.DataArray.text, 0);
                  }
                }
                break;
              case "Strips":
                {
                  const o = parseInt(t.attributes.NumberOfStrips);
                  if (o > 0) {
                    const y = new Int32Array(a.DataArray[0].text.length), w = new Int32Array(a.DataArray[1].text.length);
                    y.set(a.DataArray[0].text, 0), w.set(a.DataArray[1].text, 0);
                    const S = o + y.length;
                    p = new Uint32Array(3 * S - 9 * o);
                    let h = 0;
                    for (let d = 0, D = o; d < D; d++) {
                      const m = [];
                      for (let c = 0, i = w[d], l = 0; c < i - l; c++) m.push(y[c]), d > 0 && (l = w[d - 1]);
                      for (let c = 0, i = w[d], l = 0; c < i - l - 2; c++) c % 2 ? (p[h++] = m[c], p[h++] = m[c + 2], p[h++] = m[c + 1]) : (p[h++] = m[c], p[h++] = m[c + 1], p[h++] = m[c + 2]), d > 0 && (l = w[d - 1]);
                    }
                  }
                }
                break;
              case "Polys":
                {
                  const o = parseInt(t.attributes.NumberOfPolys);
                  if (o > 0) {
                    const y = new Int32Array(a.DataArray[0].text.length), w = new Int32Array(a.DataArray[1].text.length);
                    y.set(a.DataArray[0].text, 0), w.set(a.DataArray[1].text, 0);
                    const S = o + y.length;
                    p = new Uint32Array(3 * S - 9 * o);
                    let h = 0, d = 0, D = 0, m = 0;
                    const c = o;
                    for (; D < c; ) {
                      const i = [];
                      let l = 0;
                      const T = w[D];
                      for (; l < T - m; ) i.push(y[d++]), l++;
                      let O = 1;
                      for (; O < T - m - 1; ) p[h++] = i[0], p[h++] = i[O], p[h++] = i[O + 1], O++;
                      D++, m = w[D - 1];
                    }
                  }
                }
                break;
            }
          }
          s++;
        }
        const e = new q();
        return e.setIndex(new V(p, 1)), e.setAttribute("position", new V(C, 3)), E.length === C.length && e.setAttribute("normal", new V(E, 3)), e;
      } else throw new Error("Unsupported DATASET type");
    }
    const Y = new TextDecoder(), k = Y.decode(new Uint8Array(R, 0, 250)).split(`
`);
    return k[0].indexOf("xml") !== -1 ? G(Y.decode(R)) : k[2].includes("ASCII") ? j(Y.decode(R)) : H(R);
  }
}
export {
  $ as VTKLoader
};

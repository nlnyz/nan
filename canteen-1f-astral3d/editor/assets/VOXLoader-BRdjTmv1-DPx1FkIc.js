import { a6 as e2, aC as n2, a3 as s2, aA as F, ab as r2, a4 as o2, a1 as a2, a2 as i2, a9 as l2, ax as q } from "./astral3d-C-LuXrgB.js";
function K(d, n) {
  const e = d.getUint32(n, true);
  n += 4;
  let l = "";
  for (let r = 0; r < e; r++) l += String.fromCharCode(d.getUint8(n++));
  return { value: l, size: 4 + e };
}
function T(d, n) {
  const e = {}, l = d.getUint32(n, true);
  n += 4;
  let r = 4;
  for (let o = 0; o < l; o++) {
    const t = K(d, n);
    n += t.size, r += t.size;
    const s = K(d, n);
    n += s.size, r += s.size, e[t.value] = s.value;
  }
  return { value: e, size: r };
}
function u2(d) {
  const n = d & 3, e = d >> 2 & 3, l = d >> 4 & 1 ? -1 : 1, r = d >> 5 & 1 ? -1 : 1, o = d >> 6 & 1 ? -1 : 1, t = 3 - n - e, s = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  s[0][n] = l, s[1][e] = r, s[2][t] = o;
  const i = new l2();
  return i.set(s[0][0], s[0][2], -s[0][1], 0, s[2][0], s[2][2], -s[2][1], 0, -s[1][0], -s[1][2], s[1][1], 0, 0, 0, 0, 1), i;
}
function J(d, n) {
  if (n.attributes._name && (d.name = n.attributes._name), n.frames.length > 0) {
    const e = n.frames[0];
    e.rotation && d.applyMatrix4(e.rotation), e.translation && d.position.set(e.translation.x, e.translation.z, -e.translation.y);
  }
}
function N(d, n, e) {
  const l = n[d];
  if (l.type === "transform") {
    const r = n[l.childNodeId], o = l.frames[0], t = o && (o.rotation || o.translation);
    if (r.type === "shape" && r.models.length === 1) {
      const f = e[r.models[0].modelId], I = B(f);
      return J(I, l), I;
    }
    if (!t) {
      const f = N(l.childNodeId, n, e);
      return f && l.attributes._name && (f.name = l.attributes._name), f;
    }
    const s = new q();
    J(s, l);
    const i = N(l.childNodeId, n, e);
    return i && s.add(i), s;
  } else if (l.type === "group") {
    const r = new q();
    for (const o of l.childIds) {
      const t = N(o, n, e);
      t && r.add(t);
    }
    return r;
  } else if (l.type === "shape") {
    if (l.models.length === 1) {
      const o = e[l.models[0].modelId];
      return B(o);
    }
    const r = new q();
    for (const o of l.models) {
      const t = e[o.modelId];
      r.add(B(t));
    }
    return r;
  }
  return null;
}
class d2 extends a2 {
  load(n, e, l, r) {
    const o = this, t = new i2(o.manager);
    t.setPriority(o.priority), t.setCache(o.cache), t.setPath(o.path), t.setResponseType("arraybuffer"), t.setRequestHeader(o.requestHeader), t.setWithCredentials(o.withCredentials), t.load(n, function(s) {
      try {
        e(o.parse(s));
      } catch (i) {
        r ? r(i) : console.error(i), o.manager.itemError(n);
      }
    }, l, r);
  }
  parse(n) {
    const e = new DataView(n), l = e.getUint32(0, true), r = e.getUint32(4, true);
    if (l !== 542658390) {
      console.error("THREE.VOXLoader: Invalid VOX file.");
      return;
    }
    if (r !== 150 && r !== 200) {
      console.error("THREE.VOXLoader: Invalid VOX file. Unsupported version:", r);
      return;
    }
    const o = [0, 4294967295, 4291624959, 4288282623, 4284940287, 4281597951, 4278255615, 4294954239, 4291611903, 4288269567, 4284927231, 4281584895, 4278242559, 4294941183, 4291598847, 4288256511, 4284914175, 4281571839, 4278229503, 4294928127, 4291585791, 4288243455, 4284901119, 4281558783, 4278216447, 4294915071, 4291572735, 4288230399, 4284888063, 4281545727, 4278203391, 4294902015, 4291559679, 4288217343, 4284875007, 4281532671, 4278190335, 4294967244, 4291624908, 4288282572, 4284940236, 4281597900, 4278255564, 4294954188, 4291611852, 4288269516, 4284927180, 4281584844, 4278242508, 4294941132, 4291598796, 4288256460, 4284914124, 4281571788, 4278229452, 4294928076, 4291585740, 4288243404, 4284901068, 4281558732, 4278216396, 4294915020, 4291572684, 4288230348, 4284888012, 4281545676, 4278203340, 4294901964, 4291559628, 4288217292, 4284874956, 4281532620, 4278190284, 4294967193, 4291624857, 4288282521, 4284940185, 4281597849, 4278255513, 4294954137, 4291611801, 4288269465, 4284927129, 4281584793, 4278242457, 4294941081, 4291598745, 4288256409, 4284914073, 4281571737, 4278229401, 4294928025, 4291585689, 4288243353, 4284901017, 4281558681, 4278216345, 4294914969, 4291572633, 4288230297, 4284887961, 4281545625, 4278203289, 4294901913, 4291559577, 4288217241, 4284874905, 4281532569, 4278190233, 4294967142, 4291624806, 4288282470, 4284940134, 4281597798, 4278255462, 4294954086, 4291611750, 4288269414, 4284927078, 4281584742, 4278242406, 4294941030, 4291598694, 4288256358, 4284914022, 4281571686, 4278229350, 4294927974, 4291585638, 4288243302, 4284900966, 4281558630, 4278216294, 4294914918, 4291572582, 4288230246, 4284887910, 4281545574, 4278203238, 4294901862, 4291559526, 4288217190, 4284874854, 4281532518, 4278190182, 4294967091, 4291624755, 4288282419, 4284940083, 4281597747, 4278255411, 4294954035, 4291611699, 4288269363, 4284927027, 4281584691, 4278242355, 4294940979, 4291598643, 4288256307, 4284913971, 4281571635, 4278229299, 4294927923, 4291585587, 4288243251, 4284900915, 4281558579, 4278216243, 4294914867, 4291572531, 4288230195, 4284887859, 4281545523, 4278203187, 4294901811, 4291559475, 4288217139, 4284874803, 4281532467, 4278190131, 4294967040, 4291624704, 4288282368, 4284940032, 4281597696, 4278255360, 4294953984, 4291611648, 4288269312, 4284926976, 4281584640, 4278242304, 4294940928, 4291598592, 4288256256, 4284913920, 4281571584, 4278229248, 4294927872, 4291585536, 4288243200, 4284900864, 4281558528, 4278216192, 4294914816, 4291572480, 4288230144, 4284887808, 4281545472, 4278203136, 4294901760, 4291559424, 4288217088, 4284874752, 4281532416, 4278190318, 4278190301, 4278190267, 4278190250, 4278190216, 4278190199, 4278190165, 4278190148, 4278190114, 4278190097, 4278251008, 4278246656, 4278237952, 4278233600, 4278224896, 4278220544, 4278211840, 4278207488, 4278198784, 4278194432, 4293787648, 4292673536, 4290445312, 4289331200, 4287102976, 4285988864, 4283760640, 4282646528, 4280418304, 4279304192, 4293848814, 4292730333, 4290493371, 4289374890, 4287137928, 4286019447, 4283782485, 4282664004, 4280427042, 4279308561];
    let t = 8, s;
    const i = [], f = {};
    let I = o;
    for (; t < e.byteLength; ) {
      let a = "";
      for (let u = 0; u < 4; u++) a += String.fromCharCode(e.getUint8(t++));
      const w = e.getUint32(t, true);
      if (t += 4, t += 4, a === "SIZE") {
        const u = e.getUint32(t, true);
        t += 4;
        const y = e.getUint32(t, true);
        t += 4;
        const c = e.getUint32(t, true);
        t += 4, s = { palette: o, size: { x: u, y, z: c } }, i.push(s), t += w - 12;
      } else if (a === "XYZI") {
        const u = e.getUint32(t, true);
        t += 4, s.data = new Uint8Array(n, t, u * 4), t += u * 4;
      } else if (a === "RGBA") {
        I = [0];
        for (let u = 0; u < 256; u++) I[u + 1] = e.getUint32(t, true), t += 4;
        s.palette = I;
      } else if (a === "nTRN") {
        const u = e.getUint32(t, true);
        t += 4;
        const y = T(e, t);
        t += y.size;
        const c = e.getUint32(t, true);
        t += 4, t += 4;
        const h = e.getInt32(t, true);
        t += 4;
        const p = e.getUint32(t, true);
        t += 4;
        const g = [];
        for (let b = 0; b < p; b++) {
          const U = T(e, t);
          t += U.size;
          const A = { rotation: null, translation: null };
          if (U.value._r !== void 0 && (A.rotation = u2(parseInt(U.value._r))), U.value._t !== void 0) {
            const m = U.value._t.split(" ").map(Number);
            A.translation = { x: m[0], y: m[1], z: m[2] };
          }
          g.push(A);
        }
        f[u] = { type: "transform", id: u, attributes: y.value, childNodeId: c, layerId: h, frames: g };
      } else if (a === "nGRP") {
        const u = e.getUint32(t, true);
        t += 4;
        const y = T(e, t);
        t += y.size;
        const c = e.getUint32(t, true);
        t += 4;
        const h = [];
        for (let p = 0; p < c; p++) h.push(e.getUint32(t, true)), t += 4;
        f[u] = { type: "group", id: u, attributes: y.value, childIds: h };
      } else if (a === "nSHP") {
        const u = e.getUint32(t, true);
        t += 4;
        const y = T(e, t);
        t += y.size;
        const c = e.getUint32(t, true);
        t += 4;
        const h = [];
        for (let p = 0; p < c; p++) {
          const g = e.getUint32(t, true);
          t += 4;
          const b = T(e, t);
          t += b.size, h.push({ modelId: g, attributes: b.value });
        }
        f[u] = { type: "shape", id: u, attributes: y.value, models: h };
      } else t += w;
    }
    for (let a = 0; a < i.length; a++) i[a].palette = I;
    let V = null;
    Object.keys(f).length > 0 && (V = N(0, f, i));
    const H = { chunks: i, scene: V };
    let R = false;
    return new Proxy(H, { get(a, w) {
      return typeof w == "string" && /^\d+$/.test(w) ? (R || (console.warn("THREE.VOXLoader: Accessing result as an array is deprecated. Use result.chunks[] instead."), R = true), a.chunks[parseInt(w)]) : w === "length" ? (R || (console.warn("THREE.VOXLoader: Accessing result as an array is deprecated. Use result.chunks instead."), R = true), a.chunks.length) : w === Symbol.iterator ? (R || (console.warn("THREE.VOXLoader: Iterating result as an array is deprecated. Use result.chunks instead."), R = true), a.chunks[Symbol.iterator].bind(a.chunks)) : a[w];
    } });
  }
}
function B(d) {
  const n = d.data, e = d.size, l = d.palette, r = e.x, o = e.y, t = e.z, s = [1, r, r * o], i = [r, o, t], f = [-1, -1, -1], I = new Uint8Array(r * o * t);
  for (let c = 0; c < n.length; c += 4) {
    const h = n[c + 0], p = n[c + 1], g = n[c + 2], b = n[c + 3];
    I[h + p * s[1] + g * s[2]] = b, b !== 0 && (i[0] = Math.min(i[0], h), i[1] = Math.min(i[1], p), i[2] = Math.min(i[2], g), f[0] = Math.max(f[0], h), f[1] = Math.max(f[1], p), f[2] = Math.max(f[2], g));
  }
  const V = [], H = [], R = [], a = new e2();
  let w = false;
  for (let c = 0; c < 3; c++) {
    const h = (c + 1) % 3, p = (c + 2) % 3, g = Math.max(0, f[h] - i[h] + 1), b = Math.max(0, f[p] - i[p] + 1), U = new Int16Array(g * b);
    for (let A = i[c]; A <= f[c] + 1; A++) {
      let m = 0;
      for (let C = 0; C < b; C++) for (let k = 0; k < g; k++) {
        const M = A * s[c] + (i[h] + k) * s[h] + (i[p] + C) * s[p], z = A > i[c] ? I[M - s[c]] : 0, O = A <= f[c] ? I[M] : 0;
        z > 0 && O === 0 ? U[m] = z : O > 0 && z === 0 ? U[m] = -O : U[m] = 0, m++;
      }
      m = 0;
      for (let C = 0; C < b; C++) for (let k = 0; k < g; ) {
        const M = U[m];
        if (M !== 0) {
          let z = 1;
          for (; k + z < g && U[m + z] === M; ) z++;
          let O = 1, S = false;
          for (; C + O < b && !S; ) {
            for (let E = 0; E < z; E++) if (U[m + E + O * g] !== M) {
              S = true;
              break;
            }
            S || O++;
          }
          const x = [0, 0, 0];
          x[c] = A, x[h] = i[h] + k, x[p] = i[p] + C;
          const L = [0, 0, 0], X = [0, 0, 0];
          L[h] = z, X[p] = O;
          const t2 = Math.abs(M), P = l[t2], Y = (P >> 0 & 255) / 255, Z = (P >> 8 & 255) / 255, j = (P >> 16 & 255) / 255;
          (Y > 0 || Z > 0 || j > 0) && (w = true), a.setRGB(Y, Z, j, n2);
          const _ = (E) => [E[0] - r / 2, E[2] - t / 2, -E[1] + o / 2], D = _(x), Q = _([x[0] + L[0], x[1] + L[1], x[2] + L[2]]), W = _([x[0] + L[0] + X[0], x[1] + L[1] + X[1], x[2] + L[2] + X[2]]), $ = _([x[0] + X[0], x[1] + X[1], x[2] + X[2]]), v = V.length / 3;
          M > 0 ? (V.push(...D, ...Q, ...W, ...$), H.push(v, v + 1, v + 2, v, v + 2, v + 3)) : (V.push(...D, ...$, ...W, ...Q), H.push(v, v + 1, v + 2, v, v + 2, v + 3)), R.push(a.r, a.g, a.b, a.r, a.g, a.b, a.r, a.g, a.b, a.r, a.g, a.b);
          for (let E = 0; E < O; E++) for (let G = 0; G < z; G++) U[m + G + E * g] = 0;
          k += z, m += z;
        } else k++, m++;
      }
    }
  }
  const u = new s2();
  u.setAttribute("position", new F(V, 3)), u.setIndex(H), u.computeVertexNormals();
  const y = new r2();
  return w && (u.setAttribute("color", new F(R, 3)), y.vertexColors = true), new o2(u, y);
}
export {
  d2 as VOXLoader,
  B as buildMesh
};

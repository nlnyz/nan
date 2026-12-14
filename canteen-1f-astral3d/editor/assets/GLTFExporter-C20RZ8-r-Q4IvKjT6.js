import { a6 as tt, a9 as Z, aD as z, aE as et, aa as _, by as st, bz as F, bA as Y, bv as nt, aT as V, bB as rt, bC as it, a8 as at, aO as D, b6 as ot, b4 as K, aC as ct, aJ as lt, bD as ut, bE as ht, ap as pt, bF as mt, aI as ft, af as dt, ae as gt, aH as yt, bG as xt } from "./astral3d-C-LuXrgB.js";
const X = { POSITION: ["byte", "byte normalized", "unsigned byte", "unsigned byte normalized", "short", "short normalized", "unsigned short", "unsigned short normalized"], NORMAL: ["byte normalized", "short normalized"], TANGENT: ["byte normalized", "short normalized"], TEXCOORD: ["byte", "byte normalized", "unsigned byte", "short", "short normalized", "unsigned short"] };
class k {
  constructor() {
    this.textureUtils = null, this.pluginCallbacks = [], this.register(function(t) {
      return new _t(t);
    }), this.register(function(t) {
      return new Lt(t);
    }), this.register(function(t) {
      return new Ot(t);
    }), this.register(function(t) {
      return new Ft(t);
    }), this.register(function(t) {
      return new kt(t);
    }), this.register(function(t) {
      return new zt(t);
    }), this.register(function(t) {
      return new vt(t);
    }), this.register(function(t) {
      return new Ut(t);
    }), this.register(function(t) {
      return new Ct(t);
    }), this.register(function(t) {
      return new Dt(t);
    }), this.register(function(t) {
      return new Pt(t);
    }), this.register(function(t) {
      return new Bt(t);
    }), this.register(function(t) {
      return new Gt(t);
    }), this.register(function(t) {
      return new Ht(t);
    });
  }
  register(t) {
    return this.pluginCallbacks.indexOf(t) === -1 && this.pluginCallbacks.push(t), this;
  }
  unregister(t) {
    return this.pluginCallbacks.indexOf(t) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t), 1), this;
  }
  setTextureUtils(t) {
    return this.textureUtils = t, this;
  }
  parse(t, e, s, r) {
    const i = new St(), n = [];
    for (let a = 0, u = this.pluginCallbacks.length; a < u; a++) n.push(this.pluginCallbacks[a](i));
    i.setPlugins(n), i.setTextureUtils(this.textureUtils), i.writeAsync(t, e, r).catch(s);
  }
  parseAsync(t, e) {
    const s = this;
    return new Promise(function(r, i) {
      s.parse(t, r, i, e);
    });
  }
}
const y = { POINTS: 0, LINES: 1, LINE_LOOP: 2, LINE_STRIP: 3, TRIANGLES: 4, BYTE: 5120, UNSIGNED_BYTE: 5121, SHORT: 5122, UNSIGNED_SHORT: 5123, INT: 5124, UNSIGNED_INT: 5125, FLOAT: 5126, ARRAY_BUFFER: 34962, ELEMENT_ARRAY_BUFFER: 34963, NEAREST: 9728, LINEAR: 9729, NEAREST_MIPMAP_NEAREST: 9984, LINEAR_MIPMAP_NEAREST: 9985, NEAREST_MIPMAP_LINEAR: 9986, LINEAR_MIPMAP_LINEAR: 9987, CLAMP_TO_EDGE: 33071, MIRRORED_REPEAT: 33648, REPEAT: 10497 }, B = "KHR_mesh_quantization", I = {};
I[lt] = y.NEAREST;
I[ut] = y.NEAREST_MIPMAP_NEAREST;
I[ht] = y.NEAREST_MIPMAP_LINEAR;
I[pt] = y.LINEAR;
I[mt] = y.LINEAR_MIPMAP_NEAREST;
I[ft] = y.LINEAR_MIPMAP_LINEAR;
I[dt] = y.CLAMP_TO_EDGE;
I[gt] = y.REPEAT;
I[yt] = y.MIRRORED_REPEAT;
const q = { scale: "scale", position: "translation", quaternion: "rotation", morphTargetInfluences: "weights" }, Tt = new tt(), W = 12, wt = 1179937895, At = 2, J = 8, Mt = 1313821514, bt = 5130562;
function S(o, t) {
  return o.length === t.length && o.every(function(e, s) {
    return e === t[s];
  });
}
function Et(o) {
  return new TextEncoder().encode(o).buffer;
}
function It(o) {
  return S(o.elements, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
}
function Rt(o, t, e) {
  const s = { min: new Array(o.itemSize).fill(Number.POSITIVE_INFINITY), max: new Array(o.itemSize).fill(Number.NEGATIVE_INFINITY) };
  for (let r = t; r < t + e; r++) for (let i = 0; i < o.itemSize; i++) {
    let n;
    o.itemSize > 4 ? n = o.array[r * o.itemSize + i] : (i === 0 ? n = o.getX(r) : i === 1 ? n = o.getY(r) : i === 2 ? n = o.getZ(r) : i === 3 && (n = o.getW(r)), o.normalized === true && (n = V.normalize(n, o.array))), s.min[i] = Math.min(s.min[i], n), s.max[i] = Math.max(s.max[i], n);
  }
  return s;
}
function $(o) {
  return Math.ceil(o / 4) * 4;
}
function G(o, t = 0) {
  const e = $(o.byteLength);
  if (e !== o.byteLength) {
    const s = new Uint8Array(e);
    if (s.set(new Uint8Array(o)), t !== 0) for (let r = o.byteLength; r < e; r++) s[r] = t;
    return s.buffer;
  }
  return o;
}
function H() {
  return typeof document > "u" && typeof OffscreenCanvas < "u" ? new OffscreenCanvas(1, 1) : document.createElement("canvas");
}
function Nt(o, t) {
  if (typeof OffscreenCanvas < "u" && o instanceof OffscreenCanvas) {
    let e;
    return t === "image/jpeg" ? e = 0.92 : t === "image/webp" && (e = 0.8), o.convertToBlob({ type: t, quality: e });
  } else return new Promise((e) => o.toBlob(e, t));
}
class St {
  constructor() {
    this.plugins = [], this.options = {}, this.pending = [], this.buffers = [], this.byteOffset = 0, this.buffers = [], this.nodeMap = /* @__PURE__ */ new Map(), this.skins = [], this.extensionsUsed = {}, this.extensionsRequired = {}, this.uids = /* @__PURE__ */ new Map(), this.uid = 0, this.json = { asset: { version: "2.0", generator: "THREE.GLTFExporter r" + st } }, this.cache = { meshes: /* @__PURE__ */ new Map(), attributes: /* @__PURE__ */ new Map(), attributesNormalized: /* @__PURE__ */ new Map(), materials: /* @__PURE__ */ new Map(), textures: /* @__PURE__ */ new Map(), images: /* @__PURE__ */ new Map(), normalMaps: /* @__PURE__ */ new Map() }, this.textureUtils = null;
  }
  setPlugins(t) {
    this.plugins = t;
  }
  setTextureUtils(t) {
    this.textureUtils = t;
  }
  async writeAsync(t, e, s = {}) {
    this.options = Object.assign({ binary: false, trs: false, onlyVisible: true, maxTextureSize: 1 / 0, animations: [], includeCustomExtensions: false, copyright: null }, s), this.options.animations.length > 0 && (this.options.trs = true), await this.processInputAsync(t), await Promise.all(this.pending);
    const r = this, i = r.buffers, n = r.json;
    s = r.options;
    const a = r.extensionsUsed, u = r.extensionsRequired, p = new Blob(i, { type: "application/octet-stream" }), c = Object.keys(a), l = Object.keys(u);
    if (c.length > 0 && (n.extensionsUsed = c), l.length > 0 && (n.extensionsRequired = l), n.buffers && n.buffers.length > 0 && (n.buffers[0].byteLength = p.size), s.copyright && (n.asset.copyright = s.copyright), s.binary === true) {
      const f = new FileReader();
      f.readAsArrayBuffer(p), f.onloadend = function() {
        const h = G(f.result), m = new DataView(new ArrayBuffer(J));
        m.setUint32(0, h.byteLength, true), m.setUint32(4, bt, true);
        const g = G(Et(JSON.stringify(n)), 32), x = new DataView(new ArrayBuffer(J));
        x.setUint32(0, g.byteLength, true), x.setUint32(4, Mt, true);
        const A = new ArrayBuffer(W), M = new DataView(A);
        M.setUint32(0, wt, true), M.setUint32(4, At, true);
        const O = W + x.byteLength + g.byteLength + m.byteLength + h.byteLength;
        M.setUint32(8, O, true);
        const d = new Blob([A, x, g, m, h], { type: "application/octet-stream" }), T = new FileReader();
        T.readAsArrayBuffer(d), T.onloadend = function() {
          e(T.result);
        };
      };
    } else if (n.buffers && n.buffers.length > 0) {
      const f = new FileReader();
      f.readAsDataURL(p), f.onloadend = function() {
        const h = f.result;
        n.buffers[0].uri = h, e(n);
      };
    } else e(n);
  }
  serializeUserData(t, e) {
    if (Object.keys(t.userData).length === 0) return;
    const s = this.options, r = this.extensionsUsed;
    try {
      const i = JSON.parse(JSON.stringify(t.userData));
      if (s.includeCustomExtensions && i.gltfExtensions) {
        e.extensions === void 0 && (e.extensions = {});
        for (const n in i.gltfExtensions) e.extensions[n] = i.gltfExtensions[n], r[n] = true;
        delete i.gltfExtensions;
      }
      Object.keys(i).length > 0 && (e.extras = i);
    } catch (i) {
      console.warn("THREE.GLTFExporter: userData of '" + t.name + "' won't be serialized because of JSON.stringify error - " + i.message);
    }
  }
  getUID(t, e = false) {
    if (this.uids.has(t) === false) {
      const s = /* @__PURE__ */ new Map();
      s.set(true, this.uid++), s.set(false, this.uid++), this.uids.set(t, s);
    }
    return this.uids.get(t).get(e);
  }
  isNormalizedNormalAttribute(t) {
    if (this.cache.attributesNormalized.has(t)) return false;
    const e = new z();
    for (let s = 0, r = t.count; s < r; s++) if (Math.abs(e.fromBufferAttribute(t, s).length() - 1) > 5e-4) return false;
    return true;
  }
  createNormalizedNormalAttribute(t) {
    const e = this.cache;
    if (e.attributesNormalized.has(t)) return e.attributesNormalized.get(t);
    const s = t.clone(), r = new z();
    for (let i = 0, n = s.count; i < n; i++) r.fromBufferAttribute(s, i), r.x === 0 && r.y === 0 && r.z === 0 ? r.setX(1) : r.normalize(), s.setXYZ(i, r.x, r.y, r.z);
    return e.attributesNormalized.set(t, s), s;
  }
  applyTextureTransform(t, e) {
    let s = false;
    const r = {};
    (e.offset.x !== 0 || e.offset.y !== 0) && (r.offset = e.offset.toArray(), s = true), e.rotation !== 0 && (r.rotation = e.rotation, s = true), (e.repeat.x !== 1 || e.repeat.y !== 1) && (r.scale = e.repeat.toArray(), s = true), s && (t.extensions = t.extensions || {}, t.extensions.KHR_texture_transform = r, this.extensionsUsed.KHR_texture_transform = true);
  }
  async buildMetalRoughTextureAsync(t, e) {
    if (t === e) return t;
    function s(f) {
      return f.colorSpace === ct ? function(h) {
        return h < 0.04045 ? h * 0.0773993808 : Math.pow(h * 0.9478672986 + 0.0521327014, 2.4);
      } : function(h) {
        return h;
      };
    }
    t instanceof F && (t = await this.decompressTextureAsync(t)), e instanceof F && (e = await this.decompressTextureAsync(e));
    const r = t ? t.image : null, i = e ? e.image : null, n = Math.max(r ? r.width : 0, i ? i.width : 0), a = Math.max(r ? r.height : 0, i ? i.height : 0), u = H();
    u.width = n, u.height = a;
    const p = u.getContext("2d", { willReadFrequently: true });
    p.fillStyle = "#00ffff", p.fillRect(0, 0, n, a);
    const c = p.getImageData(0, 0, n, a);
    if (r) {
      p.drawImage(r, 0, 0, n, a);
      const f = s(t), h = p.getImageData(0, 0, n, a).data;
      for (let m = 2; m < h.length; m += 4) c.data[m] = f(h[m] / 256) * 256;
    }
    if (i) {
      p.drawImage(i, 0, 0, n, a);
      const f = s(e), h = p.getImageData(0, 0, n, a).data;
      for (let m = 1; m < h.length; m += 4) c.data[m] = f(h[m] / 256) * 256;
    }
    p.putImageData(c, 0, 0);
    const l = (t || e).clone();
    return l.source = new Y(u), l.colorSpace = nt, l.channel = (t || e).channel, t && e && t.channel !== e.channel && console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."), console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."), l;
  }
  async buildNormalMapTextureAsync(t, e, s) {
    t instanceof F && (t = await this.decompressTextureAsync(t));
    const r = t.image, i = H();
    i.width = r.width, i.height = r.height;
    const n = i.getContext("2d", { willReadFrequently: true });
    n.drawImage(r, 0, 0, i.width, i.height);
    const a = n.getImageData(0, 0, i.width, i.height), u = a.data;
    for (let c = 0; c < u.length; c += 4) e && (u[c + 0] = 255 - u[c + 0]), s && (u[c + 1] = 255 - u[c + 1]);
    n.putImageData(a, 0, 0);
    const p = t.clone();
    return p.source = new Y(i), p;
  }
  async decompressTextureAsync(t, e = 1 / 0) {
    if (this.textureUtils === null) throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");
    return await this.textureUtils.decompress(t, e);
  }
  processBuffer(t) {
    const e = this.json, s = this.buffers;
    return e.buffers || (e.buffers = [{ byteLength: 0 }]), s.push(t), 0;
  }
  processBufferView(t, e, s, r, i) {
    const n = this.json;
    n.bufferViews || (n.bufferViews = []);
    let a;
    switch (e) {
      case y.BYTE:
      case y.UNSIGNED_BYTE:
        a = 1;
        break;
      case y.SHORT:
      case y.UNSIGNED_SHORT:
        a = 2;
        break;
      default:
        a = 4;
    }
    let u = t.itemSize * a;
    i === y.ARRAY_BUFFER && (u = Math.ceil(u / 4) * 4);
    const p = $(r * u), c = new DataView(new ArrayBuffer(p));
    let l = 0;
    for (let h = s; h < s + r; h++) {
      for (let m = 0; m < t.itemSize; m++) {
        let g;
        t.itemSize > 4 ? g = t.array[h * t.itemSize + m] : (m === 0 ? g = t.getX(h) : m === 1 ? g = t.getY(h) : m === 2 ? g = t.getZ(h) : m === 3 && (g = t.getW(h)), t.normalized === true && (g = V.normalize(g, t.array))), e === y.FLOAT ? c.setFloat32(l, g, true) : e === y.INT ? c.setInt32(l, g, true) : e === y.UNSIGNED_INT ? c.setUint32(l, g, true) : e === y.SHORT ? c.setInt16(l, g, true) : e === y.UNSIGNED_SHORT ? c.setUint16(l, g, true) : e === y.BYTE ? c.setInt8(l, g) : e === y.UNSIGNED_BYTE && c.setUint8(l, g), l += a;
      }
      l % u !== 0 && (l += u - l % u);
    }
    const f = { buffer: this.processBuffer(c.buffer), byteOffset: this.byteOffset, byteLength: p };
    return i !== void 0 && (f.target = i), i === y.ARRAY_BUFFER && (f.byteStride = u), this.byteOffset += p, n.bufferViews.push(f), { id: n.bufferViews.length - 1, byteLength: 0 };
  }
  processBufferViewImage(t) {
    const e = this, s = e.json;
    return s.bufferViews || (s.bufferViews = []), new Promise(function(r) {
      const i = new FileReader();
      i.readAsArrayBuffer(t), i.onloadend = function() {
        const n = G(i.result), a = { buffer: e.processBuffer(n), byteOffset: e.byteOffset, byteLength: n.byteLength };
        e.byteOffset += n.byteLength, r(s.bufferViews.push(a) - 1);
      };
    });
  }
  processAccessor(t, e, s, r) {
    const i = this.json, n = { 1: "SCALAR", 2: "VEC2", 3: "VEC3", 4: "VEC4", 9: "MAT3", 16: "MAT4" };
    let a;
    if (t.array.constructor === Float32Array) a = y.FLOAT;
    else if (t.array.constructor === Int32Array) a = y.INT;
    else if (t.array.constructor === Uint32Array) a = y.UNSIGNED_INT;
    else if (t.array.constructor === Int16Array) a = y.SHORT;
    else if (t.array.constructor === Uint16Array) a = y.UNSIGNED_SHORT;
    else if (t.array.constructor === Int8Array) a = y.BYTE;
    else if (t.array.constructor === Uint8Array) a = y.UNSIGNED_BYTE;
    else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: " + t.array.constructor.name);
    if (s === void 0 && (s = 0), (r === void 0 || r === 1 / 0) && (r = t.count), r === 0) return null;
    const u = Rt(t, s, r);
    let p;
    e !== void 0 && (p = t === e.index ? y.ELEMENT_ARRAY_BUFFER : y.ARRAY_BUFFER);
    const c = this.processBufferView(t, a, s, r, p), l = { bufferView: c.id, byteOffset: c.byteOffset, componentType: a, count: r, max: u.max, min: u.min, type: n[t.itemSize] };
    return t.normalized === true && (l.normalized = true), i.accessors || (i.accessors = []), i.accessors.push(l) - 1;
  }
  processImage(t, e, s, r = "image/png") {
    if (t !== null) {
      const i = this, n = i.cache, a = i.json, u = i.options, p = i.pending;
      n.images.has(t) || n.images.set(t, {});
      const c = n.images.get(t), l = r + ":flipY/" + s.toString();
      if (c[l] !== void 0) return c[l];
      a.images || (a.images = []);
      const f = { mimeType: r }, h = H();
      h.width = Math.min(t.width, u.maxTextureSize), h.height = Math.min(t.height, u.maxTextureSize);
      const m = h.getContext("2d", { willReadFrequently: true });
      if (s === true && (m.translate(0, h.height), m.scale(1, -1)), t.data !== void 0) {
        e !== rt && console.error("GLTFExporter: Only RGBAFormat is supported.", e), (t.width > u.maxTextureSize || t.height > u.maxTextureSize) && console.warn("GLTFExporter: Image size is bigger than maxTextureSize", t);
        const x = new Uint8ClampedArray(t.height * t.width * 4);
        for (let A = 0; A < x.length; A += 4) x[A + 0] = t.data[A + 0], x[A + 1] = t.data[A + 1], x[A + 2] = t.data[A + 2], x[A + 3] = t.data[A + 3];
        m.putImageData(new ImageData(x, t.width, t.height), 0, 0);
      } else if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap || typeof OffscreenCanvas < "u" && t instanceof OffscreenCanvas) m.drawImage(t, 0, 0, h.width, h.height);
      else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");
      u.binary === true ? p.push(Nt(h, r).then((x) => i.processBufferViewImage(x)).then((x) => {
        f.bufferView = x;
      })) : f.uri = it.getDataURL(h, r);
      const g = a.images.push(f) - 1;
      return c[l] = g, g;
    } else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.");
  }
  processSampler(t) {
    const e = this.json;
    e.samplers || (e.samplers = []);
    const s = { magFilter: I[t.magFilter], minFilter: I[t.minFilter], wrapS: I[t.wrapS], wrapT: I[t.wrapT] };
    return e.samplers.push(s) - 1;
  }
  async processTextureAsync(t) {
    const e = this.options, s = this.cache, r = this.json;
    if (s.textures.has(t)) return s.textures.get(t);
    r.textures || (r.textures = []), t instanceof F && (t = await this.decompressTextureAsync(t, e.maxTextureSize));
    const i = t.userData.mimeType, n = this.processImage(t.image, t.format, t.flipY, i), a = { sampler: this.processSampler(t) };
    i === "image/webp" ? (a.extensions = a.extensions || {}, a.extensions.EXT_texture_webp = { source: n }, this.extensionsUsed.EXT_texture_webp = true, this.extensionsRequired.EXT_texture_webp = true) : a.source = n, t.name && (a.name = t.name), await this._invokeAllAsync(async function(p) {
      p.writeTexture && await p.writeTexture(t, a);
    });
    const u = r.textures.push(a) - 1;
    return s.textures.set(t, u), u;
  }
  async processMaterialAsync(t, e) {
    const s = this.cache, r = this.json, i = e !== void 0 && e.hasAttribute("tangent"), n = t.normalMap ? t.uuid + ":" + i : t.uuid;
    if (s.materials.has(n)) return s.materials.get(n);
    if (t.isShaderMaterial) return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."), null;
    r.materials || (r.materials = []);
    const a = { pbrMetallicRoughness: {} };
    t.isMeshStandardMaterial !== true && t.isMeshBasicMaterial !== true && console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");
    const u = t.color.toArray().concat([t.opacity]);
    if (S(u, [1, 1, 1, 1]) || (a.pbrMetallicRoughness.baseColorFactor = u), t.isMeshStandardMaterial ? (a.pbrMetallicRoughness.metallicFactor = t.metalness, a.pbrMetallicRoughness.roughnessFactor = t.roughness) : (a.pbrMetallicRoughness.metallicFactor = 0, a.pbrMetallicRoughness.roughnessFactor = 1), t.metalnessMap || t.roughnessMap) {
      const c = await this.buildMetalRoughTextureAsync(t.metalnessMap, t.roughnessMap), l = { index: await this.processTextureAsync(c), texCoord: c.channel };
      this.applyTextureTransform(l, c), a.pbrMetallicRoughness.metallicRoughnessTexture = l;
    }
    if (t.map) {
      const c = { index: await this.processTextureAsync(t.map), texCoord: t.map.channel };
      this.applyTextureTransform(c, t.map), a.pbrMetallicRoughness.baseColorTexture = c;
    }
    if (t.emissive) {
      const c = t.emissive;
      if (Math.max(c.r, c.g, c.b) > 0 && (a.emissiveFactor = t.emissive.toArray()), t.emissiveMap) {
        const l = { index: await this.processTextureAsync(t.emissiveMap), texCoord: t.emissiveMap.channel };
        this.applyTextureTransform(l, t.emissiveMap), a.emissiveTexture = l;
      }
    }
    if (t.normalMap) {
      const c = t.normalScale, l = c.x < 0, f = i ? c.y < 0 : c.y > 0;
      let h = t.normalMap;
      if (l || f) {
        s.normalMaps.has(t.normalMap) === false && s.normalMaps.set(t.normalMap, {});
        const g = s.normalMaps.get(t.normalMap), x = `${l}:${f}`;
        g[x] === void 0 && (g[x] = await this.buildNormalMapTextureAsync(t.normalMap, l, f)), h = g[x];
      }
      const m = { index: await this.processTextureAsync(h), texCoord: t.normalMap.channel };
      Math.abs(c.x) !== 1 && (m.scale = Math.abs(c.x)), this.applyTextureTransform(m, t.normalMap), a.normalTexture = m;
    }
    if (t.aoMap) {
      const c = { index: await this.processTextureAsync(t.aoMap), texCoord: t.aoMap.channel };
      t.aoMapIntensity !== 1 && (c.strength = t.aoMapIntensity), this.applyTextureTransform(c, t.aoMap), a.occlusionTexture = c;
    }
    t.transparent ? a.alphaMode = "BLEND" : t.alphaTest > 0 && (a.alphaMode = "MASK", a.alphaCutoff = t.alphaTest), t.side === at && (a.doubleSided = true), t.name !== "" && (a.name = t.name), this.serializeUserData(t, a), await this._invokeAllAsync(async function(c) {
      c.writeMaterialAsync && await c.writeMaterialAsync(t, a);
    });
    const p = r.materials.push(a) - 1;
    return s.materials.set(n, p), p;
  }
  async processMeshAsync(t) {
    const e = this.cache, s = this.json, r = [t.geometry.uuid];
    if (Array.isArray(t.material)) for (let d = 0, T = t.material.length; d < T; d++) r.push(t.material[d].uuid);
    else r.push(t.material.uuid);
    const i = r.join(":");
    if (e.meshes.has(i)) return e.meshes.get(i);
    const n = t.geometry;
    let a;
    t.isLineSegments ? a = y.LINES : t.isLineLoop ? a = y.LINE_LOOP : t.isLine ? a = y.LINE_STRIP : t.isPoints ? a = y.POINTS : a = t.material.wireframe ? y.LINES : y.TRIANGLES;
    const u = {}, p = {}, c = [], l = [], f = { uv: "TEXCOORD_0", uv1: "TEXCOORD_1", uv2: "TEXCOORD_2", uv3: "TEXCOORD_3", color: "COLOR_0", skinWeight: "WEIGHTS_0", skinIndex: "JOINTS_0" }, h = n.getAttribute("normal");
    h !== void 0 && !this.isNormalizedNormalAttribute(h) && (console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."), n.setAttribute("normal", this.createNormalizedNormalAttribute(h)));
    let m = null;
    for (let d in n.attributes) {
      if (d.slice(0, 5) === "morph") continue;
      const T = n.attributes[d];
      if (d = f[d] || d.toUpperCase(), !/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(d) && !d.startsWith("_") && (d = "_" + d), e.attributes.has(this.getUID(T))) {
        p[d] = e.attributes.get(this.getUID(T));
        continue;
      }
      m = null;
      const w = T.array;
      d === "JOINTS_0" && !(w instanceof Uint16Array) && !(w instanceof Uint8Array) ? (console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'), m = k.Utils.toTypedBufferAttribute(T, Uint16Array)) : (w instanceof Uint32Array || w instanceof Int32Array) && !d.startsWith("_") && (console.warn(`GLTFExporter: Attribute "${d}" converted to type FLOAT.`), m = k.Utils.toTypedBufferAttribute(T, Float32Array));
      const b = this.processAccessor(m || T, n);
      b !== null && (d.startsWith("_") || this.detectMeshQuantization(d, T), p[d] = b, e.attributes.set(this.getUID(T), b));
    }
    if (h !== void 0 && n.setAttribute("normal", h), Object.keys(p).length === 0) return null;
    if (t.morphTargetInfluences !== void 0 && t.morphTargetInfluences.length > 0) {
      const d = [], T = [], w = {};
      if (t.morphTargetDictionary !== void 0) for (const b in t.morphTargetDictionary) w[t.morphTargetDictionary[b]] = b;
      for (let b = 0; b < t.morphTargetInfluences.length; ++b) {
        const R = {};
        let j = false;
        for (const v in n.morphAttributes) {
          if (v !== "position" && v !== "normal") {
            j || (console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."), j = true);
            continue;
          }
          const N = n.morphAttributes[v][b], P = v.toUpperCase(), U = n.attributes[v];
          if (e.attributes.has(this.getUID(N, true))) {
            R[P] = e.attributes.get(this.getUID(N, true));
            continue;
          }
          const C = N.clone();
          if (!n.morphTargetsRelative) for (let E = 0, Q = N.count; E < Q; E++) for (let L = 0; L < N.itemSize; L++) L === 0 && C.setX(E, N.getX(E) - U.getX(E)), L === 1 && C.setY(E, N.getY(E) - U.getY(E)), L === 2 && C.setZ(E, N.getZ(E) - U.getZ(E)), L === 3 && C.setW(E, N.getW(E) - U.getW(E));
          R[P] = this.processAccessor(C, n), e.attributes.set(this.getUID(U, true), R[P]);
        }
        l.push(R), d.push(t.morphTargetInfluences[b]), t.morphTargetDictionary !== void 0 && T.push(w[b]);
      }
      u.weights = d, T.length > 0 && (u.extras = {}, u.extras.targetNames = T);
    }
    const g = Array.isArray(t.material);
    if (g && n.groups.length === 0) return null;
    let x = false;
    if (g && n.index === null) {
      const d = [];
      for (let T = 0, w = n.attributes.position.count; T < w; T++) d[T] = T;
      n.setIndex(d), x = true;
    }
    const A = g ? t.material : [t.material], M = g ? n.groups : [{ materialIndex: 0, start: void 0, count: void 0 }];
    for (let d = 0, T = M.length; d < T; d++) {
      const w = { mode: a, attributes: p };
      if (this.serializeUserData(n, w), l.length > 0 && (w.targets = l), n.index !== null) {
        let R = this.getUID(n.index);
        (M[d].start !== void 0 || M[d].count !== void 0) && (R += ":" + M[d].start + ":" + M[d].count), e.attributes.has(R) ? w.indices = e.attributes.get(R) : (w.indices = this.processAccessor(n.index, n, M[d].start, M[d].count), e.attributes.set(R, w.indices)), w.indices === null && delete w.indices;
      }
      const b = await this.processMaterialAsync(A[M[d].materialIndex], n);
      b !== null && (w.material = b), c.push(w);
    }
    x === true && n.setIndex(null), u.primitives = c, s.meshes || (s.meshes = []), await this._invokeAllAsync(function(d) {
      d.writeMesh && d.writeMesh(t, u);
    });
    const O = s.meshes.push(u) - 1;
    return e.meshes.set(i, O), O;
  }
  detectMeshQuantization(t, e) {
    if (this.extensionsUsed[B]) return;
    let s;
    switch (e.array.constructor) {
      case Int8Array:
        s = "byte";
        break;
      case Uint8Array:
        s = "unsigned byte";
        break;
      case Int16Array:
        s = "short";
        break;
      case Uint16Array:
        s = "unsigned short";
        break;
      default:
        return;
    }
    e.normalized && (s += " normalized");
    const r = t.split("_", 1)[0];
    X[r] && X[r].includes(s) && (this.extensionsUsed[B] = true, this.extensionsRequired[B] = true);
  }
  processCamera(t) {
    const e = this.json;
    e.cameras || (e.cameras = []);
    const s = t.isOrthographicCamera, r = { type: s ? "orthographic" : "perspective" };
    return s ? r.orthographic = { xmag: t.right, ymag: t.top, zfar: t.far <= 0 ? 1e-3 : t.far, znear: t.near < 0 ? 0 : t.near } : r.perspective = { aspectRatio: t.aspect, yfov: V.degToRad(t.fov), zfar: t.far <= 0 ? 1e-3 : t.far, znear: t.near < 0 ? 0 : t.near }, t.name !== "" && (r.name = t.type), e.cameras.push(r) - 1;
  }
  processAnimation(t, e) {
    const s = this.json, r = this.nodeMap;
    s.animations || (s.animations = []), t = k.Utils.mergeMorphTargetTracks(t.clone(), e);
    const i = t.tracks, n = [], a = [];
    for (let p = 0; p < i.length; ++p) {
      const c = i[p], l = D.parseTrackName(c.name);
      let f = D.findNode(e, l.nodeName);
      const h = q[l.propertyName];
      if (l.objectName === "bones" && (f.isSkinnedMesh === true ? f = f.skeleton.getBoneByName(l.objectIndex) : f = void 0), !f || !h) {
        console.warn('THREE.GLTFExporter: Could not export animation track "%s".', c.name);
        continue;
      }
      const m = 1;
      let g = c.values.length / c.times.length;
      h === q.morphTargetInfluences && (g /= f.morphTargetInfluences.length);
      let x;
      c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline === true ? (x = "CUBICSPLINE", g /= 3) : c.getInterpolation() === ot ? x = "STEP" : x = "LINEAR", a.push({ input: this.processAccessor(new _(c.times, m)), output: this.processAccessor(new _(c.values, g)), interpolation: x }), n.push({ sampler: a.length - 1, target: { node: r.get(f), path: h } });
    }
    const u = { name: t.name || "clip_" + s.animations.length, samplers: a, channels: n };
    return this.serializeUserData(t, u), s.animations.push(u), s.animations.length - 1;
  }
  processSkin(t) {
    const e = this.json, s = this.nodeMap, r = e.nodes[s.get(t)], i = t.skeleton;
    if (i === void 0) return null;
    const n = t.skeleton.bones[0];
    if (n === void 0) return null;
    const a = [], u = new Float32Array(i.bones.length * 16), p = new Z();
    for (let c = 0; c < i.bones.length; ++c) a.push(s.get(i.bones[c])), p.copy(i.boneInverses[c]), p.multiply(t.bindMatrix).toArray(u, c * 16);
    return e.skins === void 0 && (e.skins = []), e.skins.push({ inverseBindMatrices: this.processAccessor(new _(u, 16)), joints: a, skeleton: s.get(n) }), r.skin = e.skins.length - 1;
  }
  async processNodeAsync(t) {
    const e = this.json, s = this.options, r = this.nodeMap;
    if (e.nodes || (e.nodes = []), t.pivot !== null) return await this._processNodeWithPivotAsync(t);
    const i = {};
    if (s.trs) {
      const a = t.quaternion.toArray(), u = t.position.toArray(), p = t.scale.toArray();
      S(a, [0, 0, 0, 1]) || (i.rotation = a), S(u, [0, 0, 0]) || (i.translation = u), S(p, [1, 1, 1]) || (i.scale = p);
    } else t.matrixAutoUpdate && t.updateMatrix(), It(t.matrix) === false && (i.matrix = t.matrix.elements);
    if (t.name !== "" && (i.name = String(t.name)), this.serializeUserData(t, i), t.isMesh || t.isLine || t.isPoints) {
      const a = await this.processMeshAsync(t);
      a !== null && (i.mesh = a);
    } else t.isCamera && (i.camera = this.processCamera(t));
    t.isSkinnedMesh && this.skins.push(t);
    const n = e.nodes.push(i) - 1;
    if (r.set(t, n), t.children.length > 0) {
      const a = [];
      for (let u = 0, p = t.children.length; u < p; u++) {
        const c = t.children[u];
        if (c.visible || s.onlyVisible === false) {
          const l = await this.processNodeAsync(c);
          l !== null && a.push(l);
        }
      }
      a.length > 0 && (i.children = a);
    }
    return await this._invokeAllAsync(function(a) {
      a.writeNode && a.writeNode(t, i);
    }), n;
  }
  async _processNodeWithPivotAsync(t) {
    const e = this.json, s = this.options, r = this.nodeMap, i = t.pivot, n = {}, a = t.quaternion.toArray(), u = [t.position.x + i.x, t.position.y + i.y, t.position.z + i.z], p = t.scale.toArray();
    S(a, [0, 0, 0, 1]) || (n.rotation = a), S(u, [0, 0, 0]) || (n.translation = u), S(p, [1, 1, 1]) || (n.scale = p), n.extras = { pivot: i.toArray() }, t.name !== "" && (n.name = String(t.name)), this.serializeUserData(t, n);
    const c = e.nodes.push(n) - 1;
    r.set(t, c);
    const l = {}, f = [-i.x, -i.y, -i.z];
    if (S(f, [0, 0, 0]) || (l.translation = f), t.isMesh || t.isLine || t.isPoints) {
      const m = await this.processMeshAsync(t);
      m !== null && (l.mesh = m);
    } else t.isCamera && (l.camera = this.processCamera(t));
    t.isSkinnedMesh && this.skins.push(t);
    const h = [e.nodes.push(l) - 1];
    if (t.children.length > 0) {
      const m = [];
      for (let g = 0, x = t.children.length; g < x; g++) {
        const A = t.children[g];
        if (A.visible || s.onlyVisible === false) {
          const M = await this.processNodeAsync(A);
          M !== null && m.push(M);
        }
      }
      m.length > 0 && (l.children = m);
    }
    return n.children = h, await this._invokeAllAsync(function(m) {
      m.writeNode && m.writeNode(t, n);
    }), c;
  }
  async processSceneAsync(t) {
    const e = this.json, s = this.options;
    e.scenes || (e.scenes = [], e.scene = 0);
    const r = {};
    t.name !== "" && (r.name = t.name), e.scenes.push(r);
    const i = [];
    for (let n = 0, a = t.children.length; n < a; n++) {
      const u = t.children[n];
      if (u.visible || s.onlyVisible === false) {
        const p = await this.processNodeAsync(u);
        p !== null && i.push(p);
      }
    }
    i.length > 0 && (r.nodes = i), this.serializeUserData(t, r);
  }
  async processObjectsAsync(t) {
    const e = new K();
    e.name = "AuxScene";
    for (let s = 0; s < t.length; s++) e.children.push(t[s]);
    await this.processSceneAsync(e);
  }
  async processInputAsync(t) {
    const e = this.options;
    t = t instanceof Array ? t : [t], await this._invokeAllAsync(function(r) {
      r.beforeParse && r.beforeParse(t);
    });
    const s = [];
    for (let r = 0; r < t.length; r++) t[r] instanceof K ? await this.processSceneAsync(t[r]) : s.push(t[r]);
    s.length > 0 && await this.processObjectsAsync(s);
    for (let r = 0; r < this.skins.length; ++r) this.processSkin(this.skins[r]);
    if (t.length === 1) for (let r = 0; r < e.animations.length; ++r) this.processAnimation(e.animations[r], t[0]);
    else for (let r = 0; r < t.length; r++) {
      const i = e.animations[r] || [];
      for (let n = 0; n < i.length; ++n) this.processAnimation(i[n], t[r]);
    }
    await this._invokeAllAsync(function(r) {
      r.afterParse && r.afterParse(t);
    });
  }
  async _invokeAllAsync(t) {
    for (let e = 0, s = this.plugins.length; e < s; e++) await t(this.plugins[e]);
  }
}
class _t {
  constructor(t) {
    this.writer = t, this.name = "KHR_lights_punctual";
  }
  writeNode(t, e) {
    if (!t.isLight) return;
    if (!t.isDirectionalLight && !t.isPointLight && !t.isSpotLight) {
      console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.", t);
      return;
    }
    const s = this.writer, r = s.json, i = s.extensionsUsed, n = {};
    t.name && (n.name = t.name), n.color = t.color.toArray(), n.intensity = t.intensity, t.isDirectionalLight ? n.type = "directional" : t.isPointLight ? (n.type = "point", t.distance > 0 && (n.range = t.distance)) : t.isSpotLight && (n.type = "spot", t.distance > 0 && (n.range = t.distance), n.spot = {}, n.spot.innerConeAngle = (1 - t.penumbra) * t.angle, n.spot.outerConeAngle = t.angle), t.decay !== void 0 && t.decay !== 2 && console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."), t.target && (t.target.parent !== t || t.target.position.x !== 0 || t.target.position.y !== 0 || t.target.position.z !== -1) && console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."), i[this.name] || (r.extensions = r.extensions || {}, r.extensions[this.name] = { lights: [] }, i[this.name] = true);
    const a = r.extensions[this.name].lights;
    a.push(n), e.extensions = e.extensions || {}, e.extensions[this.name] = { light: a.length - 1 };
  }
}
class Lt {
  constructor(t) {
    this.writer = t, this.name = "KHR_materials_unlit";
  }
  async writeMaterialAsync(t, e) {
    if (!t.isMeshBasicMaterial) return;
    const s = this.writer.extensionsUsed;
    e.extensions = e.extensions || {}, e.extensions[this.name] = {}, s[this.name] = true, e.pbrMetallicRoughness.metallicFactor = 0, e.pbrMetallicRoughness.roughnessFactor = 0.9;
  }
}
class vt {
  constructor(t) {
    this.writer = t, this.name = "KHR_materials_clearcoat";
  }
  async writeMaterialAsync(t, e) {
    if (!t.isMeshPhysicalMaterial || t.clearcoat === 0) return;
    const s = this.writer, r = s.extensionsUsed, i = {};
    if (i.clearcoatFactor = t.clearcoat, t.clearcoatMap) {
      const n = { index: await s.processTextureAsync(t.clearcoatMap), texCoord: t.clearcoatMap.channel };
      s.applyTextureTransform(n, t.clearcoatMap), i.clearcoatTexture = n;
    }
    if (i.clearcoatRoughnessFactor = t.clearcoatRoughness, t.clearcoatRoughnessMap) {
      const n = { index: await s.processTextureAsync(t.clearcoatRoughnessMap), texCoord: t.clearcoatRoughnessMap.channel };
      s.applyTextureTransform(n, t.clearcoatRoughnessMap), i.clearcoatRoughnessTexture = n;
    }
    if (t.clearcoatNormalMap) {
      const n = { index: await s.processTextureAsync(t.clearcoatNormalMap), texCoord: t.clearcoatNormalMap.channel };
      t.clearcoatNormalScale.x !== 1 && (n.scale = t.clearcoatNormalScale.x), s.applyTextureTransform(n, t.clearcoatNormalMap), i.clearcoatNormalTexture = n;
    }
    e.extensions = e.extensions || {}, e.extensions[this.name] = i, r[this.name] = true;
  }
}
class Ut {
  constructor(t) {
    this.writer = t, this.name = "KHR_materials_dispersion";
  }
  async writeMaterialAsync(t, e) {
    if (!t.isMeshPhysicalMaterial || t.dispersion === 0) return;
    const s = this.writer.extensionsUsed, r = {};
    r.dispersion = t.dispersion, e.extensions = e.extensions || {}, e.extensions[this.name] = r, s[this.name] = true;
  }
}
class Ct {
  constructor(t) {
    this.writer = t, this.name = "KHR_materials_iridescence";
  }
  async writeMaterialAsync(t, e) {
    if (!t.isMeshPhysicalMaterial || t.iridescence === 0) return;
    const s = this.writer, r = s.extensionsUsed, i = {};
    if (i.iridescenceFactor = t.iridescence, t.iridescenceMap) {
      const n = { index: await s.processTextureAsync(t.iridescenceMap), texCoord: t.iridescenceMap.channel };
      s.applyTextureTransform(n, t.iridescenceMap), i.iridescenceTexture = n;
    }
    if (i.iridescenceIor = t.iridescenceIOR, i.iridescenceThicknessMinimum = t.iridescenceThicknessMinimum, i.iridescenceThicknessMaximum = t.iridescenceThicknessMaximum, t.iridescenceThicknessMap) {
      const n = { index: await s.processTextureAsync(t.iridescenceThicknessMap), texCoord: t.iridescenceThicknessMap.channel };
      s.applyTextureTransform(n, t.iridescenceThicknessMap), i.iridescenceThicknessTexture = n;
    }
    e.extensions = e.extensions || {}, e.extensions[this.name] = i, r[this.name] = true;
  }
}
class Ot {
  constructor(t) {
    this.writer = t, this.name = "KHR_materials_transmission";
  }
  async writeMaterialAsync(t, e) {
    if (!t.isMeshPhysicalMaterial || t.transmission === 0) return;
    const s = this.writer, r = s.extensionsUsed, i = {};
    if (i.transmissionFactor = t.transmission, t.transmissionMap) {
      const n = { index: await s.processTextureAsync(t.transmissionMap), texCoord: t.transmissionMap.channel };
      s.applyTextureTransform(n, t.transmissionMap), i.transmissionTexture = n;
    }
    e.extensions = e.extensions || {}, e.extensions[this.name] = i, r[this.name] = true;
  }
}
class Ft {
  constructor(t) {
    this.writer = t, this.name = "KHR_materials_volume";
  }
  async writeMaterialAsync(t, e) {
    if (!t.isMeshPhysicalMaterial || t.transmission === 0) return;
    const s = this.writer, r = s.extensionsUsed, i = {};
    if (i.thicknessFactor = t.thickness, t.thicknessMap) {
      const n = { index: await s.processTextureAsync(t.thicknessMap), texCoord: t.thicknessMap.channel };
      s.applyTextureTransform(n, t.thicknessMap), i.thicknessTexture = n;
    }
    t.attenuationDistance !== 1 / 0 && (i.attenuationDistance = t.attenuationDistance), i.attenuationColor = t.attenuationColor.toArray(), e.extensions = e.extensions || {}, e.extensions[this.name] = i, r[this.name] = true;
  }
}
class kt {
  constructor(t) {
    this.writer = t, this.name = "KHR_materials_ior";
  }
  async writeMaterialAsync(t, e) {
    if (!t.isMeshPhysicalMaterial || t.ior === 1.5) return;
    const s = this.writer.extensionsUsed, r = {};
    r.ior = t.ior, e.extensions = e.extensions || {}, e.extensions[this.name] = r, s[this.name] = true;
  }
}
class zt {
  constructor(t) {
    this.writer = t, this.name = "KHR_materials_specular";
  }
  async writeMaterialAsync(t, e) {
    if (!t.isMeshPhysicalMaterial || t.specularIntensity === 1 && t.specularColor.equals(Tt) && !t.specularIntensityMap && !t.specularColorMap) return;
    const s = this.writer, r = s.extensionsUsed, i = {};
    if (t.specularIntensityMap) {
      const n = { index: await s.processTextureAsync(t.specularIntensityMap), texCoord: t.specularIntensityMap.channel };
      s.applyTextureTransform(n, t.specularIntensityMap), i.specularTexture = n;
    }
    if (t.specularColorMap) {
      const n = { index: await s.processTextureAsync(t.specularColorMap), texCoord: t.specularColorMap.channel };
      s.applyTextureTransform(n, t.specularColorMap), i.specularColorTexture = n;
    }
    i.specularFactor = t.specularIntensity, i.specularColorFactor = t.specularColor.toArray(), e.extensions = e.extensions || {}, e.extensions[this.name] = i, r[this.name] = true;
  }
}
class Dt {
  constructor(t) {
    this.writer = t, this.name = "KHR_materials_sheen";
  }
  async writeMaterialAsync(t, e) {
    if (!t.isMeshPhysicalMaterial || t.sheen == 0) return;
    const s = this.writer, r = s.extensionsUsed, i = {};
    if (t.sheenRoughnessMap) {
      const n = { index: await s.processTextureAsync(t.sheenRoughnessMap), texCoord: t.sheenRoughnessMap.channel };
      s.applyTextureTransform(n, t.sheenRoughnessMap), i.sheenRoughnessTexture = n;
    }
    if (t.sheenColorMap) {
      const n = { index: await s.processTextureAsync(t.sheenColorMap), texCoord: t.sheenColorMap.channel };
      s.applyTextureTransform(n, t.sheenColorMap), i.sheenColorTexture = n;
    }
    i.sheenRoughnessFactor = t.sheenRoughness, i.sheenColorFactor = t.sheenColor.toArray(), e.extensions = e.extensions || {}, e.extensions[this.name] = i, r[this.name] = true;
  }
}
class Pt {
  constructor(t) {
    this.writer = t, this.name = "KHR_materials_anisotropy";
  }
  async writeMaterialAsync(t, e) {
    if (!t.isMeshPhysicalMaterial || t.anisotropy == 0) return;
    const s = this.writer, r = s.extensionsUsed, i = {};
    if (t.anisotropyMap) {
      const n = { index: await s.processTextureAsync(t.anisotropyMap) };
      s.applyTextureTransform(n, t.anisotropyMap), i.anisotropyTexture = n;
    }
    i.anisotropyStrength = t.anisotropy, i.anisotropyRotation = t.anisotropyRotation, e.extensions = e.extensions || {}, e.extensions[this.name] = i, r[this.name] = true;
  }
}
class Bt {
  constructor(t) {
    this.writer = t, this.name = "KHR_materials_emissive_strength";
  }
  async writeMaterialAsync(t, e) {
    if (!t.isMeshStandardMaterial || t.emissiveIntensity === 1) return;
    const s = this.writer.extensionsUsed, r = {};
    r.emissiveStrength = t.emissiveIntensity, e.extensions = e.extensions || {}, e.extensions[this.name] = r, s[this.name] = true;
  }
}
class Gt {
  constructor(t) {
    this.writer = t, this.name = "EXT_materials_bump";
  }
  async writeMaterialAsync(t, e) {
    if (!t.isMeshStandardMaterial || t.bumpScale === 1 && !t.bumpMap) return;
    const s = this.writer, r = s.extensionsUsed, i = {};
    if (t.bumpMap) {
      const n = { index: await s.processTextureAsync(t.bumpMap), texCoord: t.bumpMap.channel };
      s.applyTextureTransform(n, t.bumpMap), i.bumpTexture = n;
    }
    i.bumpFactor = t.bumpScale, e.extensions = e.extensions || {}, e.extensions[this.name] = i, r[this.name] = true;
  }
}
class Ht {
  constructor(t) {
    this.writer = t, this.name = "EXT_mesh_gpu_instancing";
  }
  writeNode(t, e) {
    if (!t.isInstancedMesh) return;
    const s = this.writer, r = t, i = new Float32Array(r.count * 3), n = new Float32Array(r.count * 4), a = new Float32Array(r.count * 3), u = new Z(), p = new z(), c = new et(), l = new z();
    for (let h = 0; h < r.count; h++) r.getMatrixAt(h, u), u.decompose(p, c, l), p.toArray(i, h * 3), c.toArray(n, h * 4), l.toArray(a, h * 3);
    const f = { TRANSLATION: s.processAccessor(new _(i, 3)), ROTATION: s.processAccessor(new _(n, 4)), SCALE: s.processAccessor(new _(a, 3)) };
    r.instanceColor && (f._COLOR_0 = s.processAccessor(r.instanceColor)), e.extensions = e.extensions || {}, e.extensions[this.name] = { attributes: f }, s.extensionsUsed[this.name] = true, s.extensionsRequired[this.name] = true;
  }
}
k.Utils = { insertKeyframe: function(o, t) {
  const e = o.getValueSize(), s = new o.TimeBufferType(o.times.length + 1), r = new o.ValueBufferType(o.values.length + e), i = o.createInterpolant(new o.ValueBufferType(e));
  let n;
  if (o.times.length === 0) {
    s[0] = t;
    for (let a = 0; a < e; a++) r[a] = 0;
    n = 0;
  } else if (t < o.times[0]) {
    if (Math.abs(o.times[0] - t) < 1e-3) return 0;
    s[0] = t, s.set(o.times, 1), r.set(i.evaluate(t), 0), r.set(o.values, e), n = 0;
  } else if (t > o.times[o.times.length - 1]) {
    if (Math.abs(o.times[o.times.length - 1] - t) < 1e-3) return o.times.length - 1;
    s[s.length - 1] = t, s.set(o.times, 0), r.set(o.values, 0), r.set(i.evaluate(t), o.values.length), n = s.length - 1;
  } else for (let a = 0; a < o.times.length; a++) {
    if (Math.abs(o.times[a] - t) < 1e-3) return a;
    if (o.times[a] < t && o.times[a + 1] > t) {
      s.set(o.times.slice(0, a + 1), 0), s[a + 1] = t, s.set(o.times.slice(a + 1), a + 2), r.set(o.values.slice(0, (a + 1) * e), 0), r.set(i.evaluate(t), (a + 1) * e), r.set(o.values.slice((a + 1) * e), (a + 2) * e), n = a + 1;
      break;
    }
  }
  return o.times = s, o.values = r, n;
}, mergeMorphTargetTracks: function(o, t) {
  const e = [], s = {}, r = o.tracks;
  for (let i = 0; i < r.length; ++i) {
    let n = r[i];
    const a = D.parseTrackName(n.name), u = D.findNode(t, a.nodeName);
    if (a.propertyName !== "morphTargetInfluences" || a.propertyIndex === void 0) {
      e.push(n);
      continue;
    }
    if (n.createInterpolant !== n.InterpolantFactoryMethodDiscrete && n.createInterpolant !== n.InterpolantFactoryMethodLinear) {
      if (n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline) throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");
      console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."), n = n.clone(), n.setInterpolation(xt);
    }
    const p = u.morphTargetInfluences.length, c = u.morphTargetDictionary[a.propertyIndex];
    if (c === void 0) throw new Error("THREE.GLTFExporter: Morph target name not found: " + a.propertyIndex);
    let l;
    if (s[u.uuid] === void 0) {
      l = n.clone();
      const h = new l.ValueBufferType(p * l.times.length);
      for (let m = 0; m < l.times.length; m++) h[m * p + c] = l.values[m];
      l.name = (a.nodeName || "") + ".morphTargetInfluences", l.values = h, s[u.uuid] = l, e.push(l);
      continue;
    }
    const f = n.createInterpolant(new n.ValueBufferType(1));
    l = s[u.uuid];
    for (let h = 0; h < l.times.length; h++) l.values[h * p + c] = f.evaluate(l.times[h]);
    for (let h = 0; h < n.times.length; h++) {
      const m = this.insertKeyframe(l, n.times[h]);
      l.values[m * p + c] = n.values[h];
    }
  }
  return o.tracks = e, o;
}, toTypedBufferAttribute: function(o, t) {
  const e = new _(new t(o.count * o.itemSize), o.itemSize, false);
  if (!o.normalized && !o.isInterleavedBufferAttribute) return e.array.set(o.array), e;
  for (let s = 0, r = o.count; s < r; s++) for (let i = 0; i < o.itemSize; i++) e.setComponent(s, i, o.getComponent(s, i));
  return e;
} };
export {
  k as GLTFExporter
};

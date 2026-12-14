import { a1 as J, aw as ue, a2 as pe, ad as he, aK as de, ae as Q, af as ee, aL as me, ay as X, a7 as fe, aM as R, a6 as L, aC as E, ah as ge, a9 as T, ax as te, aN as re, aO as H, ai as G, aP as ve, a4 as ye, as as we, at as Ie, aD as S, aQ as Te, aR as xe, aS as be, an as ne, aT as k, am as Ae, ak as Ne, a3 as $, aA as B, aU as ke, aV as De, aW as Ee, aX as Pe, aY as z, aZ as O, a_ as Se, aE as F, a$ as Ce, b0 as Le, b1 as Fe, b2 as Re } from "./astral3d-C-LuXrgB.js";
function ae(d, e, t) {
  const r = t.length - d - 1;
  if (e >= t[r]) return r - 1;
  if (e <= t[d]) return d;
  let n = d, s = r, o = Math.floor((n + s) / 2);
  for (; e < t[o] || e >= t[o + 1]; ) e < t[o] ? s = o : n = o, o = Math.floor((n + s) / 2);
  return o;
}
function Me(d, e, t, r) {
  const n = [], s = [], o = [];
  n[0] = 1;
  for (let a = 1; a <= t; ++a) {
    s[a] = e - r[d + 1 - a], o[a] = r[d + a] - e;
    let i = 0;
    for (let u = 0; u < a; ++u) {
      const c = o[u + 1], l = s[a - u], p = n[u] / (c + l);
      n[u] = i + c * p, i = l * p;
    }
    n[a] = i;
  }
  return n;
}
function Oe(d, e, t, r) {
  const n = ae(d, r, e), s = Me(n, r, d, e), o = new z(0, 0, 0, 0);
  for (let a = 0; a <= d; ++a) {
    const i = t[n - d + a], u = s[a], c = i.w * u;
    o.x += i.x * c, o.y += i.y * c, o.z += i.z * c, o.w += i.w * u;
  }
  return o;
}
function Be(d, e, t, r, n) {
  const s = [];
  for (let l = 0; l <= t; ++l) s[l] = 0;
  const o = [];
  for (let l = 0; l <= r; ++l) o[l] = s.slice(0);
  const a = [];
  for (let l = 0; l <= t; ++l) a[l] = s.slice(0);
  a[0][0] = 1;
  const i = s.slice(0), u = s.slice(0);
  for (let l = 1; l <= t; ++l) {
    i[l] = e - n[d + 1 - l], u[l] = n[d + l] - e;
    let p = 0;
    for (let h = 0; h < l; ++h) {
      const m = u[h + 1], g = i[l - h];
      a[l][h] = m + g;
      const f = a[h][l - 1] / a[l][h];
      a[h][l] = p + m * f, p = g * f;
    }
    a[l][l] = p;
  }
  for (let l = 0; l <= t; ++l) o[0][l] = a[l][t];
  for (let l = 0; l <= t; ++l) {
    let p = 0, h = 1;
    const m = [];
    for (let g = 0; g <= t; ++g) m[g] = s.slice(0);
    m[0][0] = 1;
    for (let g = 1; g <= r; ++g) {
      let f = 0;
      const y = l - g, I = t - g;
      l >= g && (m[h][0] = m[p][0] / a[I + 1][y], f = m[h][0] * a[y][I]);
      const w = y >= -1 ? 1 : -y, N = l - 1 <= I ? g - 1 : t - l;
      for (let A = w; A <= N; ++A) m[h][A] = (m[p][A] - m[p][A - 1]) / a[I + 1][y + A], f += m[h][A] * a[y + A][I];
      l <= I && (m[h][g] = -m[p][g - 1] / a[I + 1][l], f += m[h][g] * a[l][I]), o[g][l] = f;
      const D = p;
      p = h, h = D;
    }
  }
  let c = t;
  for (let l = 1; l <= r; ++l) {
    for (let p = 0; p <= t; ++p) o[l][p] *= c;
    c *= t - l;
  }
  return o;
}
function Ue(d, e, t, r, n) {
  const s = n < d ? n : d, o = [], a = ae(d, r, e), i = Be(a, r, d, s, e), u = [];
  for (let c = 0; c < t.length; ++c) {
    const l = t[c].clone(), p = l.w;
    l.x *= p, l.y *= p, l.z *= p, u[c] = l;
  }
  for (let c = 0; c <= s; ++c) {
    const l = u[a - d].clone().multiplyScalar(i[c][0]);
    for (let p = 1; p <= d; ++p) l.add(u[a - d + p].clone().multiplyScalar(i[c][p]));
    o[c] = l;
  }
  for (let c = s + 1; c <= n + 1; ++c) o[c] = new z(0, 0, 0);
  return o;
}
function Ve(d, e) {
  let t = 1;
  for (let n = 2; n <= d; ++n) t *= n;
  let r = 1;
  for (let n = 2; n <= e; ++n) r *= n;
  for (let n = 2; n <= d - e; ++n) r *= n;
  return t / r;
}
function ze(d) {
  const e = d.length, t = [], r = [];
  for (let s = 0; s < e; ++s) {
    const o = d[s];
    t[s] = new S(o.x, o.y, o.z), r[s] = o.w;
  }
  const n = [];
  for (let s = 0; s < e; ++s) {
    const o = t[s].clone();
    for (let a = 1; a <= s; ++a) o.sub(n[s - a].clone().multiplyScalar(Ve(s, a) * r[a]));
    n[s] = o.divideScalar(r[0]);
  }
  return n;
}
function je(d, e, t, r, n) {
  const s = Ue(d, e, t, r, n);
  return ze(s);
}
class We extends Re {
  constructor(e, t, r, n, s) {
    super();
    const o = t ? t.length - 1 : 0, a = r ? r.length : 0;
    this.degree = e, this.knots = t, this.controlPoints = [], this.startKnot = n || 0, this.endKnot = s || o;
    for (let i = 0; i < a; ++i) {
      const u = r[i];
      this.controlPoints[i] = new z(u.x, u.y, u.z, u.w);
    }
  }
  getPoint(e, t = new S()) {
    const r = t, n = this.knots[this.startKnot] + e * (this.knots[this.endKnot] - this.knots[this.startKnot]), s = Oe(this.degree, this.knots, this.controlPoints, n);
    return s.w !== 1 && s.divideScalar(s.w), r.set(s.x, s.y, s.z);
  }
  getTangent(e, t = new S()) {
    const r = t, n = this.knots[0] + e * (this.knots[this.knots.length - 1] - this.knots[0]), s = je(this.degree, this.knots, this.controlPoints, n, 1);
    return r.copy(s[1]).normalize(), r;
  }
  copy(e) {
    return super.copy(e), this.degree = e.degree, this.knots = [...e.knots], this.controlPoints = e.controlPoints.map((t) => t.clone()), this.startKnot = e.startKnot, this.endKnot = e.endKnot, this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.degree = this.degree, e.knots = [...this.knots], e.controlPoints = this.controlPoints.map((t) => t.toArray()), e.startKnot = this.startKnot, e.endKnot = this.endKnot, e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.degree = e.degree, this.knots = [...e.knots], this.controlPoints = e.controlPoints.map((t) => new z(t[0], t[1], t[2], t[3])), this.startKnot = e.startKnot, this.endKnot = e.endKnot, this;
  }
}
let v, x, b;
class et extends J {
  constructor(e) {
    super(e), this.trimAnimationClips = false;
  }
  load(e, t, r, n) {
    const s = this, o = s.path === "" ? ue.extractUrlBase(e) : s.path, a = new pe(this.manager);
    a.setPriority(this.priority), a.setCache(this.cache), a.setPath(s.path), a.setResponseType("arraybuffer"), a.setRequestHeader(s.requestHeader), a.setWithCredentials(s.withCredentials), a.load(e, function(i) {
      try {
        t(s.parse(i, o));
      } catch (u) {
        n ? n(u) : console.error(u), s.manager.itemError(e);
      }
    }, r, n);
  }
  parse(e, t) {
    if ($e(e)) v = new Ke().parse(e);
    else {
      const n = ce(e);
      if (!Ye(n)) throw new Error("THREE.FBXLoader: Unknown format.");
      if (oe(n) < 7e3) throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: " + oe(n));
      v = new He().parse(n);
    }
    const r = new he(this.manager).setPath(this.resourcePath || t).setCrossOrigin(this.crossOrigin);
    return r.setPriority(this.priority), r.setCache(this.cache), new Xe(r, this.manager, this.trimAnimationClips).parse(v);
  }
}
class Xe {
  constructor(e, t, r) {
    this.textureLoader = e, this.manager = t, this.trimAnimationClips = r;
  }
  parse() {
    x = this.parseConnections();
    const e = this.parseImages(), t = this.parseTextures(e), r = this.parseMaterials(t), n = this.parseDeformers(), s = new Ge().parse(n);
    return this.parseScene(n, s, r), b;
  }
  parseConnections() {
    const e = /* @__PURE__ */ new Map();
    return "Connections" in v && v.Connections.connections.forEach(function(t) {
      const r = t[0], n = t[1], s = t[2];
      e.has(r) || e.set(r, { parents: [], children: [] });
      const o = { ID: n, relationship: s };
      e.get(r).parents.push(o), e.has(n) || e.set(n, { parents: [], children: [] });
      const a = { ID: r, relationship: s };
      e.get(n).children.push(a);
    }), e;
  }
  parseImages() {
    const e = {}, t = {};
    if ("Video" in v.Objects) {
      const r = v.Objects.Video;
      for (const n in r) {
        const s = r[n], o = parseInt(n);
        if (e[o] = s.RelativeFilename || s.Filename, "Content" in s) {
          const a = s.Content instanceof ArrayBuffer && s.Content.byteLength > 0, i = typeof s.Content == "string" && s.Content !== "";
          if (a || i) {
            const u = this.parseImage(r[n]);
            t[s.RelativeFilename || s.Filename] = u;
          }
        }
      }
    }
    for (const r in e) {
      const n = e[r];
      t[n] !== void 0 ? e[r] = t[n] : e[r] = e[r].split("\\").pop();
    }
    return e;
  }
  parseImage(e) {
    const t = e.Content, r = e.RelativeFilename || e.Filename, n = r.slice(r.lastIndexOf(".") + 1).toLowerCase();
    let s;
    switch (n) {
      case "bmp":
        s = "image/bmp";
        break;
      case "jpg":
      case "jpeg":
        s = "image/jpeg";
        break;
      case "png":
        s = "image/png";
        break;
      case "tif":
        s = "image/tiff";
        break;
      case "tga":
        this.manager.getHandler(".tga") === null && console.warn("FBXLoader: TGA loader not found, skipping ", r), s = "image/tga";
        break;
      case "webp":
        s = "image/webp";
        break;
      default:
        console.warn('FBXLoader: Image type "' + n + '" is not supported.');
        return;
    }
    if (typeof t == "string") return "data:" + s + ";base64," + t;
    {
      const o = new Uint8Array(t);
      return URL.createObjectURL(new Blob([o], { type: s }));
    }
  }
  parseTextures(e) {
    const t = /* @__PURE__ */ new Map();
    if ("Texture" in v.Objects) {
      const r = v.Objects.Texture;
      for (const n in r) {
        const s = this.parseTexture(r[n], e);
        t.set(parseInt(n), s);
      }
    }
    return t;
  }
  parseTexture(e, t) {
    const r = this.loadTexture(e, t);
    r.ID = e.id, r.name = e.attrName;
    const n = e.WrapModeU, s = e.WrapModeV, o = n !== void 0 ? n.value : 0, a = s !== void 0 ? s.value : 0;
    if (r.wrapS = o === 0 ? Q : ee, r.wrapT = a === 0 ? Q : ee, "Scaling" in e) {
      const i = e.Scaling.value;
      r.repeat.x = i[0], r.repeat.y = i[1];
    }
    if ("Translation" in e) {
      const i = e.Translation.value;
      r.offset.x = i[0], r.offset.y = i[1];
    }
    return r;
  }
  loadTexture(e, t) {
    const r = e.FileName.split(".").pop().toLowerCase();
    let n = this.manager.getHandler(`.${r}`);
    n === null && (n = this.textureLoader);
    const s = n.path;
    s || n.setPath(this.textureLoader.path);
    const o = x.get(e.id).children;
    let a;
    if (o !== void 0 && o.length > 0 && t[o[0].ID] !== void 0 && (a = t[o[0].ID], (a.indexOf("blob:") === 0 || a.indexOf("data:") === 0) && n.setPath(void 0)), a === void 0) return console.warn("FBXLoader: Undefined filename, creating placeholder texture."), new me();
    const i = n.load(a);
    return n.setPath(s), i;
  }
  parseMaterials(e) {
    const t = /* @__PURE__ */ new Map();
    if ("Material" in v.Objects) {
      const r = v.Objects.Material;
      for (const n in r) {
        const s = this.parseMaterial(r[n], e);
        s !== null && t.set(parseInt(n), s);
      }
    }
    return t;
  }
  parseMaterial(e, t) {
    const r = e.id, n = e.attrName;
    let s = e.ShadingModel;
    if (typeof s == "object" && (s = s.value), !x.has(r)) return null;
    const o = this.parseParameters(e, t, r);
    let a;
    switch (s.toLowerCase()) {
      case "phong":
        a = new X();
        break;
      case "lambert":
        a = new fe();
        break;
      default:
        console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.', s), a = new X();
        break;
    }
    return a.setValues(o), a.name = n, a;
  }
  parseParameters(e, t, r) {
    const n = {};
    e.BumpFactor && (n.bumpScale = e.BumpFactor.value), e.Diffuse ? n.color = R.colorSpaceToWorking(new L().fromArray(e.Diffuse.value), E) : e.DiffuseColor && (e.DiffuseColor.type === "Color" || e.DiffuseColor.type === "ColorRGB") && (n.color = R.colorSpaceToWorking(new L().fromArray(e.DiffuseColor.value), E)), e.DisplacementFactor && (n.displacementScale = e.DisplacementFactor.value), e.Emissive ? n.emissive = R.colorSpaceToWorking(new L().fromArray(e.Emissive.value), E) : e.EmissiveColor && (e.EmissiveColor.type === "Color" || e.EmissiveColor.type === "ColorRGB") && (n.emissive = R.colorSpaceToWorking(new L().fromArray(e.EmissiveColor.value), E)), e.EmissiveFactor && (n.emissiveIntensity = parseFloat(e.EmissiveFactor.value)), n.opacity = 1 - (e.TransparencyFactor ? parseFloat(e.TransparencyFactor.value) : 0), (n.opacity === 1 || n.opacity === 0) && (n.opacity = e.Opacity ? parseFloat(e.Opacity.value) : null, n.opacity === null && (n.opacity = 1)), n.opacity < 1 && (n.transparent = true), e.ReflectionFactor && (n.reflectivity = e.ReflectionFactor.value), e.Shininess && (n.shininess = e.Shininess.value), e.Specular ? n.specular = R.colorSpaceToWorking(new L().fromArray(e.Specular.value), E) : e.SpecularColor && e.SpecularColor.type === "Color" && (n.specular = R.colorSpaceToWorking(new L().fromArray(e.SpecularColor.value), E));
    const s = this;
    return x.get(r).children.forEach(function(o) {
      const a = o.relationship;
      switch (a) {
        case "Bump":
          n.bumpMap = s.getTexture(t, o.ID);
          break;
        case "Maya|TEX_ao_map":
          n.aoMap = s.getTexture(t, o.ID);
          break;
        case "DiffuseColor":
        case "Maya|TEX_color_map":
          n.map = s.getTexture(t, o.ID), n.map !== void 0 && (n.map.colorSpace = E);
          break;
        case "DisplacementColor":
          n.displacementMap = s.getTexture(t, o.ID);
          break;
        case "EmissiveColor":
          n.emissiveMap = s.getTexture(t, o.ID), n.emissiveMap !== void 0 && (n.emissiveMap.colorSpace = E);
          break;
        case "NormalMap":
        case "Maya|TEX_normal_map":
          n.normalMap = s.getTexture(t, o.ID);
          break;
        case "ReflectionColor":
          n.envMap = s.getTexture(t, o.ID), n.envMap !== void 0 && (n.envMap.mapping = ge, n.envMap.colorSpace = E);
          break;
        case "SpecularColor":
          n.specularMap = s.getTexture(t, o.ID), n.specularMap !== void 0 && (n.specularMap.colorSpace = E);
          break;
        case "TransparentColor":
        case "TransparencyFactor":
          n.alphaMap = s.getTexture(t, o.ID), n.transparent = true;
          break;
        case "AmbientColor":
        case "ShininessExponent":
        case "SpecularFactor":
        case "VectorDisplacementColor":
        default:
          console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.", a);
          break;
      }
    }), n;
  }
  getTexture(e, t) {
    return "LayeredTexture" in v.Objects && t in v.Objects.LayeredTexture && (console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."), t = x.get(t).children[0].ID), e.get(t);
  }
  parseDeformers() {
    const e = {}, t = {};
    if ("Deformer" in v.Objects) {
      const r = v.Objects.Deformer;
      for (const n in r) {
        const s = r[n], o = x.get(parseInt(n));
        if (s.attrType === "Skin") {
          const a = this.parseSkeleton(o, r);
          a.ID = n, o.parents.length > 1 && console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."), a.geometryID = o.parents[0].ID, e[n] = a;
        } else if (s.attrType === "BlendShape") {
          const a = { id: n };
          a.rawTargets = this.parseMorphTargets(o, r), a.id = n, o.parents.length > 1 && console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."), t[n] = a;
        }
      }
    }
    return { skeletons: e, morphTargets: t };
  }
  parseSkeleton(e, t) {
    const r = [];
    return e.children.forEach(function(n) {
      const s = t[n.ID];
      if (s.attrType !== "Cluster") return;
      const o = { ID: n.ID, indices: [], weights: [], transformLink: new T().fromArray(s.TransformLink.a) };
      "Indexes" in s && (o.indices = s.Indexes.a, o.weights = s.Weights.a), r.push(o);
    }), { rawBones: r, bones: [] };
  }
  parseMorphTargets(e, t) {
    const r = [];
    for (let n = 0; n < e.children.length; n++) {
      const s = e.children[n], o = t[s.ID], a = { name: o.attrName, initialWeight: o.DeformPercent, id: o.id, fullWeights: o.FullWeights.a };
      if (o.attrType !== "BlendShapeChannel") return;
      a.geoID = x.get(parseInt(s.ID)).children.filter(function(i) {
        return i.relationship === void 0;
      })[0].ID, r.push(a);
    }
    return r;
  }
  parseScene(e, t, r) {
    b = new te();
    const n = this.parseModels(e.skeletons, t, r), s = v.Objects.Model, o = this;
    n.forEach(function(l) {
      const p = s[l.ID];
      o.setLookAtProperties(l, p), x.get(l.ID).parents.forEach(function(h) {
        const m = n.get(h.ID);
        m !== void 0 && m.add(l);
      }), l.parent === null && b.add(l);
    }), this.addGlobalSceneSettings(), b.traverse(function(l) {
      if (l.userData.transformData) {
        l.parent && (l.userData.transformData.parentMatrix = l.parent.matrix, l.userData.transformData.parentMatrixWorld = l.parent.matrixWorld);
        const p = le(l.userData.transformData);
        l.applyMatrix4(p), l.updateWorldMatrix();
      }
    });
    const a = this.parsePoseNodes(), i = /* @__PURE__ */ new Set();
    for (const l in e.skeletons) e.skeletons[l].rawBones.forEach(function(p, h) {
      const m = e.skeletons[l].bones[h];
      m && i.add(m.ID);
    });
    const u = new T();
    b.traverse(function(l) {
      if (l.isBone && l.ID !== void 0 && !i.has(l.ID)) {
        const p = a[l.ID];
        p !== void 0 && (l.parent ? (u.copy(l.parent.matrixWorld).invert(), u.multiply(p)) : u.copy(p), u.decompose(l.position, l.quaternion, l.scale), l.updateMatrix(), l.matrixWorld.copy(p));
      }
    }), this.bindSkeleton(e.skeletons, t, n);
    const c = new _e(this.trimAnimationClips).parse();
    b.children.length === 1 && b.children[0].isGroup && (b.children[0].animations = c, Object.assign(b.children[0].userData, b.userData), b = b.children[0]), b.animations = c, "GlobalSettings" in v && "UpAxis" in v.GlobalSettings && v.GlobalSettings.UpAxis.value === 2 && (console.warn("THREE.FBXLoader: You are loading an asset with a Z-UP coordinate system. The loader just rotates the asset to transform it into Y-UP. The vertex data are not converted."), b.rotation.set(-Math.PI / 2, 0, 0));
  }
  parseModels(e, t, r) {
    const n = /* @__PURE__ */ new Map(), s = v.Objects.Model;
    for (const o in s) {
      const a = parseInt(o), i = s[o], u = x.get(a);
      let c = this.buildSkeleton(u, e, a, i.attrName);
      if (!c) {
        switch (i.attrType) {
          case "Camera":
            c = this.createCamera(u);
            break;
          case "Light":
            c = this.createLight(u);
            break;
          case "Mesh":
            c = this.createMesh(u, t, r);
            break;
          case "NurbsCurve":
            c = this.createCurve(u, t);
            break;
          case "LimbNode":
          case "Root":
            c = new re();
            break;
          case "Null":
          default:
            c = new te();
            break;
        }
        c.name = i.attrName ? H.sanitizeNodeName(i.attrName) : "", c.userData.originalName = i.attrName, c.ID = a;
      }
      this.getTransformData(c, i), n.set(a, c);
    }
    return n;
  }
  buildSkeleton(e, t, r, n) {
    let s = null;
    return e.parents.forEach(function(o) {
      for (const a in t) {
        const i = t[a];
        i.rawBones.forEach(function(u, c) {
          if (u.ID === o.ID) {
            const l = s;
            s = new re(), s.matrixWorld.copy(u.transformLink), s.name = n ? H.sanitizeNodeName(n) : "", s.userData.originalName = n, s.ID = r, i.bones[c] = s, l !== null && s.add(l);
          }
        });
      }
    }), s;
  }
  createCamera(e) {
    let t, r;
    if (e.children.forEach(function(n) {
      const s = v.Objects.NodeAttribute[n.ID];
      s !== void 0 && (r = s);
    }), r === void 0) t = new G();
    else {
      let n = 0;
      r.CameraProjectionType !== void 0 && r.CameraProjectionType.value === 1 && (n = 1);
      let s = 1;
      r.NearPlane !== void 0 && (s = r.NearPlane.value / 1e3);
      let o = 1e3;
      r.FarPlane !== void 0 && (o = r.FarPlane.value / 1e3);
      let a = window.innerWidth, i = window.innerHeight;
      r.AspectWidth !== void 0 && r.AspectHeight !== void 0 && (a = r.AspectWidth.value, i = r.AspectHeight.value);
      const u = a / i;
      let c = 45;
      r.FieldOfView !== void 0 && (c = r.FieldOfView.value);
      const l = r.FocalLength ? r.FocalLength.value : null;
      switch (n) {
        case 0:
          t = new be(c, u, s, o), l !== null && t.setFocalLength(l);
          break;
        case 1:
          console.warn("THREE.FBXLoader: Orthographic cameras not supported yet."), t = new G();
          break;
        default:
          console.warn("THREE.FBXLoader: Unknown camera type " + n + "."), t = new G();
          break;
      }
    }
    return t;
  }
  createLight(e) {
    let t, r;
    if (e.children.forEach(function(n) {
      const s = v.Objects.NodeAttribute[n.ID];
      s !== void 0 && (r = s);
    }), r === void 0) t = new G();
    else {
      let n;
      r.LightType === void 0 ? n = 0 : n = r.LightType.value;
      let s = 16777215;
      r.Color !== void 0 && (s = R.colorSpaceToWorking(new L().fromArray(r.Color.value), E));
      let o = r.Intensity === void 0 ? 1 : r.Intensity.value / 100;
      r.CastLightOnObject !== void 0 && r.CastLightOnObject.value === 0 && (o = 0);
      let a = 0;
      r.FarAttenuationEnd !== void 0 && (r.EnableFarAttenuation !== void 0 && r.EnableFarAttenuation.value === 0 ? a = 0 : a = r.FarAttenuationEnd.value);
      const i = 1;
      switch (n) {
        case 0:
          t = new ne(s, o, a, i);
          break;
        case 1:
          t = new Ne(s, o);
          break;
        case 2:
          let u = Math.PI / 3, c = 0;
          r.OuterAngle !== void 0 ? (u = k.degToRad(r.OuterAngle.value), r.InnerAngle !== void 0 && (c = 1 - r.InnerAngle.value / r.OuterAngle.value, c = Math.max(0, c))) : r.InnerAngle !== void 0 && (u = k.degToRad(r.InnerAngle.value)), t = new Ae(s, o, a, u, c, i);
          break;
        default:
          console.warn("THREE.FBXLoader: Unknown light type " + r.LightType.value + ", defaulting to a PointLight."), t = new ne(s, o);
          break;
      }
      r.CastShadows !== void 0 && r.CastShadows.value === 1 && (t.castShadow = true);
    }
    return t;
  }
  createMesh(e, t, r) {
    let n, s = null, o = null;
    const a = [];
    if (e.children.forEach(function(i) {
      t.has(i.ID) && (s = t.get(i.ID)), r.has(i.ID) && a.push(r.get(i.ID));
    }), a.length > 1 ? o = a : a.length > 0 ? o = a[0] : (o = new X({ name: J.DEFAULT_MATERIAL_NAME, color: 13421772 }), a.push(o)), "color" in s.attributes && a.forEach(function(i) {
      i.vertexColors = true;
    }), s.groups.length > 0) {
      let i = false;
      for (let u = 0, c = s.groups.length; u < c; u++) {
        const l = s.groups[u];
        (l.materialIndex < 0 || l.materialIndex >= a.length) && (l.materialIndex = a.length, i = true);
      }
      if (i) {
        const u = new X();
        a.push(u);
      }
    }
    return s.FBX_Deformer ? (n = new ve(s, o), n.normalizeSkinWeights()) : n = new ye(s, o), n;
  }
  createCurve(e, t) {
    const r = e.children.reduce(function(s, o) {
      return t.has(o.ID) && (s = t.get(o.ID)), s;
    }, null), n = new we({ name: J.DEFAULT_MATERIAL_NAME, color: 3342591, linewidth: 1 });
    return new Ie(r, n);
  }
  getTransformData(e, t) {
    const r = {};
    "InheritType" in t && (r.inheritType = parseInt(t.InheritType.value)), "RotationOrder" in t ? r.eulerOrder = j(t.RotationOrder.value) : r.eulerOrder = j(0), "Lcl_Translation" in t && (r.translation = t.Lcl_Translation.value), "PreRotation" in t && (r.preRotation = t.PreRotation.value), "Lcl_Rotation" in t && (r.rotation = t.Lcl_Rotation.value), "PostRotation" in t && (r.postRotation = t.PostRotation.value), "Lcl_Scaling" in t && (r.scale = t.Lcl_Scaling.value), "ScalingOffset" in t && (r.scalingOffset = t.ScalingOffset.value), "ScalingPivot" in t && (r.scalingPivot = t.ScalingPivot.value), "RotationOffset" in t && (r.rotationOffset = t.RotationOffset.value), "RotationPivot" in t && (r.rotationPivot = t.RotationPivot.value), e.userData.transformData = r;
  }
  setLookAtProperties(e, t) {
    "LookAtProperty" in t && x.get(e.ID).children.forEach(function(r) {
      if (r.relationship === "LookAtProperty") {
        const n = v.Objects.Model[r.ID];
        if ("Lcl_Translation" in n) {
          const s = n.Lcl_Translation.value;
          e.target !== void 0 ? (e.target.position.fromArray(s), b.add(e.target)) : e.lookAt(new S().fromArray(s));
        }
      }
    });
  }
  bindSkeleton(e, t, r) {
    for (const n in e) {
      const s = e[n], o = [];
      for (let a = 0, i = s.bones.length; a < i; a++) {
        const u = new T();
        s.bones[a] && s.rawBones[a] && u.copy(s.rawBones[a].transformLink).invert(), o.push(u);
      }
      x.get(parseInt(s.ID)).parents.forEach(function(a) {
        if (t.has(a.ID)) {
          const i = a.ID;
          x.get(i).parents.forEach(function(u) {
            if (r.has(u.ID)) {
              const c = r.get(u.ID);
              c.updateMatrixWorld(true), c.bind(new Te(s.bones, o), c.matrixWorld);
            }
          });
        }
      });
    }
  }
  parsePoseNodes() {
    const e = {};
    if ("Pose" in v.Objects) {
      const t = v.Objects.Pose;
      for (const r in t) if (t[r].attrType === "BindPose" && t[r].NbPoseNodes > 0) {
        const n = t[r].PoseNode;
        Array.isArray(n) ? n.forEach(function(s) {
          e[s.Node] = new T().fromArray(s.Matrix.a);
        }) : e[n.Node] = new T().fromArray(n.Matrix.a);
      }
    }
    return e;
  }
  addGlobalSceneSettings() {
    if ("GlobalSettings" in v) {
      if ("AmbientColor" in v.GlobalSettings) {
        const e = v.GlobalSettings.AmbientColor.value, t = e[0], r = e[1], n = e[2];
        if (t !== 0 || r !== 0 || n !== 0) {
          const s = new L().setRGB(t, r, n, E);
          b.add(new xe(s, 1));
        }
      }
      "UnitScaleFactor" in v.GlobalSettings && (b.userData.unitScaleFactor = v.GlobalSettings.UnitScaleFactor.value);
    }
  }
}
class Ge {
  constructor() {
    this.negativeMaterialIndices = false;
  }
  parse(e) {
    const t = /* @__PURE__ */ new Map();
    if ("Geometry" in v.Objects) {
      const r = v.Objects.Geometry;
      for (const n in r) {
        const s = x.get(parseInt(n)), o = this.parseGeometry(s, r[n], e);
        t.set(parseInt(n), o);
      }
    }
    return this.negativeMaterialIndices === true && console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."), t;
  }
  parseGeometry(e, t, r) {
    switch (t.attrType) {
      case "Mesh":
        return this.parseMeshGeometry(e, t, r);
      case "NurbsCurve":
        return this.parseNurbsGeometry(t);
    }
  }
  parseMeshGeometry(e, t, r) {
    const n = r.skeletons, s = [], o = e.parents.map(function(l) {
      return v.Objects.Model[l.ID];
    });
    if (o.length === 0) return;
    const a = e.children.reduce(function(l, p) {
      return n[p.ID] !== void 0 && (l = n[p.ID]), l;
    }, null);
    e.children.forEach(function(l) {
      r.morphTargets[l.ID] !== void 0 && s.push(r.morphTargets[l.ID]);
    });
    const i = o[0], u = {};
    "RotationOrder" in i && (u.eulerOrder = j(i.RotationOrder.value)), "InheritType" in i && (u.inheritType = parseInt(i.InheritType.value)), "GeometricTranslation" in i && (u.translation = i.GeometricTranslation.value), "GeometricRotation" in i && (u.rotation = i.GeometricRotation.value), "GeometricScaling" in i && (u.scale = i.GeometricScaling.value);
    const c = le(u);
    return this.genGeometry(t, a, s, c);
  }
  genGeometry(e, t, r, n) {
    const s = new $();
    e.attrName && (s.name = e.attrName);
    const o = this.parseGeoNode(e, t), a = this.genBuffers(o), i = new B(a.vertex, 3);
    if (i.applyMatrix4(n), s.setAttribute("position", i), a.colors.length > 0 && s.setAttribute("color", new B(a.colors, 3)), t && (s.setAttribute("skinIndex", new ke(a.weightsIndices, 4)), s.setAttribute("skinWeight", new B(a.vertexWeights, 4)), s.FBX_Deformer = t), a.normal.length > 0) {
      const u = new De().getNormalMatrix(n), c = new B(a.normal, 3);
      c.applyNormalMatrix(u), s.setAttribute("normal", c);
    }
    if (a.uvs.forEach(function(u, c) {
      const l = c === 0 ? "uv" : `uv${c}`;
      s.setAttribute(l, new B(a.uvs[c], 2));
    }), o.material && o.material.mappingType !== "AllSame") {
      let u = a.materialIndex[0], c = 0;
      if (a.materialIndex.forEach(function(l, p) {
        l !== u && (s.addGroup(c, p - c, u), u = l, c = p);
      }), s.groups.length > 0) {
        const l = s.groups[s.groups.length - 1], p = l.start + l.count;
        p !== a.materialIndex.length && s.addGroup(p, a.materialIndex.length - p, u);
      }
      s.groups.length === 0 && s.addGroup(0, a.materialIndex.length, a.materialIndex[0]);
    }
    return this.addMorphTargets(s, e, r, n), s;
  }
  parseGeoNode(e, t) {
    const r = {};
    if (r.vertexPositions = e.Vertices !== void 0 ? e.Vertices.a : [], r.vertexIndices = e.PolygonVertexIndex !== void 0 ? e.PolygonVertexIndex.a : [], e.LayerElementColor && e.LayerElementColor[0].Colors && (r.color = this.parseVertexColors(e.LayerElementColor[0])), e.LayerElementMaterial && (r.material = this.parseMaterialIndices(e.LayerElementMaterial[0])), e.LayerElementNormal && (r.normal = this.parseNormals(e.LayerElementNormal[0])), e.LayerElementUV) {
      r.uv = [];
      let n = 0;
      for (; e.LayerElementUV[n]; ) e.LayerElementUV[n].UV && r.uv.push(this.parseUVs(e.LayerElementUV[n])), n++;
    }
    return r.weightTable = {}, t !== null && (r.skeleton = t, t.rawBones.forEach(function(n, s) {
      n.indices.forEach(function(o, a) {
        r.weightTable[o] === void 0 && (r.weightTable[o] = []), r.weightTable[o].push({ id: s, weight: n.weights[a] });
      });
    })), r;
  }
  genBuffers(e) {
    const t = { vertex: [], normal: [], colors: [], uvs: [], materialIndex: [], vertexWeights: [], weightsIndices: [] };
    let r = 0, n = 0, s = false, o = [], a = [], i = [], u = [], c = [], l = [];
    const p = this;
    return e.vertexIndices.forEach(function(h, m) {
      let g, f = false;
      h < 0 && (h = h ^ -1, f = true);
      let y = [], I = [];
      if (o.push(h * 3, h * 3 + 1, h * 3 + 2), e.color) {
        const w = _(m, r, h, e.color);
        i.push(w[0], w[1], w[2]);
      }
      if (e.skeleton) {
        if (e.weightTable[h] !== void 0 && e.weightTable[h].forEach(function(w) {
          I.push(w.weight), y.push(w.id);
        }), I.length > 4) {
          s || (console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."), s = true);
          const w = [0, 0, 0, 0], N = [0, 0, 0, 0];
          I.forEach(function(D, A) {
            let C = D, M = y[A];
            N.forEach(function(W, V, P) {
              if (C > W) {
                P[V] = C, C = W;
                const K = w[V];
                w[V] = M, M = K;
              }
            });
          }), y = w, I = N;
        }
        for (; I.length < 4; ) I.push(0), y.push(0);
        for (let w = 0; w < 4; ++w) c.push(I[w]), l.push(y[w]);
      }
      if (e.normal) {
        const w = _(m, r, h, e.normal);
        a.push(w[0], w[1], w[2]);
      }
      e.material && e.material.mappingType !== "AllSame" && (g = _(m, r, h, e.material)[0], g < 0 && (p.negativeMaterialIndices = true, g = 0)), e.uv && e.uv.forEach(function(w, N) {
        const D = _(m, r, h, w);
        u[N] === void 0 && (u[N] = []), u[N].push(D[0]), u[N].push(D[1]);
      }), n++, f && (p.genFace(t, e, o, g, a, i, u, c, l, n), r++, n = 0, o = [], a = [], i = [], u = [], c = [], l = []);
    }), t;
  }
  getNormalNewell(e) {
    const t = new S(0, 0, 0);
    for (let r = 0; r < e.length; r++) {
      const n = e[r], s = e[(r + 1) % e.length];
      t.x += (n.y - s.y) * (n.z + s.z), t.y += (n.z - s.z) * (n.x + s.x), t.z += (n.x - s.x) * (n.y + s.y);
    }
    return t.normalize(), t;
  }
  getNormalTangentAndBitangent(e) {
    const t = this.getNormalNewell(e), r = (Math.abs(t.z) > 0.5 ? new S(0, 1, 0) : new S(0, 0, 1)).cross(t).normalize(), n = t.clone().cross(r).normalize();
    return { normal: t, tangent: r, bitangent: n };
  }
  flattenVertex(e, t, r) {
    return new Ee(e.dot(t), e.dot(r));
  }
  genFace(e, t, r, n, s, o, a, i, u, c) {
    let l;
    if (c > 3) {
      const p = [], h = t.baseVertexPositions || t.vertexPositions;
      for (let y = 0; y < r.length; y += 3) p.push(new S(h[r[y]], h[r[y + 1]], h[r[y + 2]]));
      const { tangent: m, bitangent: g } = this.getNormalTangentAndBitangent(p), f = [];
      for (const y of p) f.push(this.flattenVertex(y, m, g));
      l = Pe.triangulateShape(f, []);
    } else l = [[0, 1, 2]];
    for (const [p, h, m] of l) e.vertex.push(t.vertexPositions[r[p * 3]]), e.vertex.push(t.vertexPositions[r[p * 3 + 1]]), e.vertex.push(t.vertexPositions[r[p * 3 + 2]]), e.vertex.push(t.vertexPositions[r[h * 3]]), e.vertex.push(t.vertexPositions[r[h * 3 + 1]]), e.vertex.push(t.vertexPositions[r[h * 3 + 2]]), e.vertex.push(t.vertexPositions[r[m * 3]]), e.vertex.push(t.vertexPositions[r[m * 3 + 1]]), e.vertex.push(t.vertexPositions[r[m * 3 + 2]]), t.skeleton && (e.vertexWeights.push(i[p * 4]), e.vertexWeights.push(i[p * 4 + 1]), e.vertexWeights.push(i[p * 4 + 2]), e.vertexWeights.push(i[p * 4 + 3]), e.vertexWeights.push(i[h * 4]), e.vertexWeights.push(i[h * 4 + 1]), e.vertexWeights.push(i[h * 4 + 2]), e.vertexWeights.push(i[h * 4 + 3]), e.vertexWeights.push(i[m * 4]), e.vertexWeights.push(i[m * 4 + 1]), e.vertexWeights.push(i[m * 4 + 2]), e.vertexWeights.push(i[m * 4 + 3]), e.weightsIndices.push(u[p * 4]), e.weightsIndices.push(u[p * 4 + 1]), e.weightsIndices.push(u[p * 4 + 2]), e.weightsIndices.push(u[p * 4 + 3]), e.weightsIndices.push(u[h * 4]), e.weightsIndices.push(u[h * 4 + 1]), e.weightsIndices.push(u[h * 4 + 2]), e.weightsIndices.push(u[h * 4 + 3]), e.weightsIndices.push(u[m * 4]), e.weightsIndices.push(u[m * 4 + 1]), e.weightsIndices.push(u[m * 4 + 2]), e.weightsIndices.push(u[m * 4 + 3])), t.color && (e.colors.push(o[p * 3]), e.colors.push(o[p * 3 + 1]), e.colors.push(o[p * 3 + 2]), e.colors.push(o[h * 3]), e.colors.push(o[h * 3 + 1]), e.colors.push(o[h * 3 + 2]), e.colors.push(o[m * 3]), e.colors.push(o[m * 3 + 1]), e.colors.push(o[m * 3 + 2])), t.material && t.material.mappingType !== "AllSame" && (e.materialIndex.push(n), e.materialIndex.push(n), e.materialIndex.push(n)), t.normal && (e.normal.push(s[p * 3]), e.normal.push(s[p * 3 + 1]), e.normal.push(s[p * 3 + 2]), e.normal.push(s[h * 3]), e.normal.push(s[h * 3 + 1]), e.normal.push(s[h * 3 + 2]), e.normal.push(s[m * 3]), e.normal.push(s[m * 3 + 1]), e.normal.push(s[m * 3 + 2])), t.uv && t.uv.forEach(function(g, f) {
      e.uvs[f] === void 0 && (e.uvs[f] = []), e.uvs[f].push(a[f][p * 2]), e.uvs[f].push(a[f][p * 2 + 1]), e.uvs[f].push(a[f][h * 2]), e.uvs[f].push(a[f][h * 2 + 1]), e.uvs[f].push(a[f][m * 2]), e.uvs[f].push(a[f][m * 2 + 1]);
    });
  }
  addMorphTargets(e, t, r, n) {
    if (r.length === 0) return;
    e.morphTargetsRelative = true, e.morphAttributes.position = [];
    const s = n.clone().setPosition(0, 0, 0), o = this;
    r.forEach(function(a) {
      a.rawTargets.forEach(function(i) {
        const u = v.Objects.Geometry[i.geoID];
        u !== void 0 && o.genMorphGeometry(e, t, u, s, i.name);
      });
    });
  }
  genMorphGeometry(e, t, r, n, s) {
    const o = t.Vertices !== void 0 ? t.Vertices.a : [], a = t.PolygonVertexIndex !== void 0 ? t.PolygonVertexIndex.a : [], i = r.Vertices !== void 0 ? r.Vertices.a : [], u = r.Indexes !== void 0 ? r.Indexes.a : [], c = e.attributes.position.count * 3, l = new Float32Array(c);
    for (let g = 0; g < u.length; g++) {
      const f = u[g] * 3;
      l[f] = i[g * 3], l[f + 1] = i[g * 3 + 1], l[f + 2] = i[g * 3 + 2];
    }
    const p = { vertexIndices: a, vertexPositions: l, baseVertexPositions: o }, h = this.genBuffers(p), m = new B(h.vertex, 3);
    m.name = s || r.attrName, m.applyMatrix4(n), e.morphAttributes.position.push(m);
  }
  parseNormals(e) {
    const t = e.MappingInformationType, r = e.ReferenceInformationType, n = e.Normals.a;
    let s = [];
    return r === "IndexToDirect" && ("NormalIndex" in e ? s = e.NormalIndex.a : "NormalsIndex" in e && (s = e.NormalsIndex.a)), { dataSize: 3, buffer: n, indices: s, mappingType: t, referenceType: r };
  }
  parseUVs(e) {
    const t = e.MappingInformationType, r = e.ReferenceInformationType, n = e.UV.a;
    let s = [];
    return r === "IndexToDirect" && (s = e.UVIndex.a), { dataSize: 2, buffer: n, indices: s, mappingType: t, referenceType: r };
  }
  parseVertexColors(e) {
    const t = e.MappingInformationType, r = e.ReferenceInformationType, n = e.Colors.a;
    let s = [];
    r === "IndexToDirect" && (s = e.ColorIndex.a);
    for (let o = 0, a = new L(); o < n.length; o += 4) a.fromArray(n, o), R.colorSpaceToWorking(a, E), a.toArray(n, o);
    return { dataSize: 4, buffer: n, indices: s, mappingType: t, referenceType: r };
  }
  parseMaterialIndices(e) {
    const t = e.MappingInformationType, r = e.ReferenceInformationType;
    if (t === "NoMappingInformation") return { dataSize: 1, buffer: [0], indices: [0], mappingType: "AllSame", referenceType: r };
    const n = e.Materials.a, s = [];
    for (let o = 0; o < n.length; ++o) s.push(o);
    return { dataSize: 1, buffer: n, indices: s, mappingType: t, referenceType: r };
  }
  parseNurbsGeometry(e) {
    const t = parseInt(e.Order);
    if (isNaN(t)) return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s", e.Order, e.id), new $();
    const r = t - 1, n = e.KnotVector.a, s = [], o = e.Points.a;
    for (let c = 0, l = o.length; c < l; c += 4) s.push(new z().fromArray(o, c));
    let a, i;
    if (e.Form === "Closed") s.push(s[0]);
    else if (e.Form === "Periodic") {
      a = r, i = n.length - 1 - a;
      for (let c = 0; c < r; ++c) s.push(s[c]);
    }
    const u = new We(r, n, s, a, i).getPoints(s.length * 12);
    return new $().setFromPoints(u);
  }
}
class _e {
  constructor(e) {
    this.trimAnimationClips = e;
  }
  parse() {
    const e = [], t = this.parseClips();
    if (t !== void 0) for (const r in t) {
      const n = t[r], s = this.addClip(n);
      e.push(s);
    }
    return e;
  }
  parseClips() {
    if (v.Objects.AnimationCurve === void 0) return;
    const e = this.parseAnimationCurveNodes();
    this.parseAnimationCurves(e);
    const t = this.parseAnimationLayers(e);
    return this.parseAnimStacks(t);
  }
  parseAnimationCurveNodes() {
    const e = v.Objects.AnimationCurveNode, t = /* @__PURE__ */ new Map();
    for (const r in e) {
      const n = e[r];
      if (n.attrName.match(/S|R|T|DeformPercent/) !== null) {
        const s = { id: n.id, attr: n.attrName, curves: {} };
        t.set(s.id, s);
      }
    }
    return t;
  }
  parseAnimationCurves(e) {
    const t = v.Objects.AnimationCurve;
    for (const r in t) {
      const n = { id: t[r].id, times: t[r].KeyTime.a.map(Y), values: t[r].KeyValueFloat.a }, s = x.get(n.id);
      if (s !== void 0) {
        const o = s.parents[0].ID, a = s.parents[0].relationship;
        a.match(/X/) ? e.get(o).curves.x = n : a.match(/Y/) ? e.get(o).curves.y = n : a.match(/Z/) ? e.get(o).curves.z = n : a.match(/DeformPercent/) && e.has(o) && (e.get(o).curves.morph = n);
      }
    }
  }
  parseAnimationLayers(e) {
    const t = v.Objects.AnimationLayer, r = /* @__PURE__ */ new Map();
    for (const n in t) {
      const s = [], o = x.get(parseInt(n));
      o !== void 0 && (o.children.forEach(function(a, i) {
        if (e.has(a.ID)) {
          const u = e.get(a.ID);
          if (u.curves.x !== void 0 || u.curves.y !== void 0 || u.curves.z !== void 0) {
            if (s[i] === void 0) {
              const c = x.get(a.ID).parents.filter(function(p) {
                return p.relationship !== void 0;
              });
              if (c.length === 0) return;
              const l = c[0].ID;
              if (l !== void 0) {
                const p = v.Objects.Model[l.toString()];
                if (p === void 0) {
                  console.warn("THREE.FBXLoader: Encountered a unused curve.", a);
                  return;
                }
                const h = { modelName: p.attrName ? H.sanitizeNodeName(p.attrName) : "", ID: p.id, initialPosition: [0, 0, 0], initialRotation: [0, 0, 0], initialScale: [1, 1, 1] };
                b.traverse(function(m) {
                  m.ID === p.id && (h.transform = m.matrix, m.userData.transformData && (h.eulerOrder = m.userData.transformData.eulerOrder, m.userData.transformData.rotation && (h.initialRotation = m.userData.transformData.rotation)));
                }), h.transform || (h.transform = new T()), "PreRotation" in p && (h.preRotation = p.PreRotation.value), "PostRotation" in p && (h.postRotation = p.PostRotation.value), s[i] = h;
              }
            }
            s[i] && (s[i][u.attr] = u);
          } else if (u.curves.morph !== void 0) {
            if (s[i] === void 0) {
              const c = x.get(a.ID).parents.filter(function(y) {
                return y.relationship !== void 0;
              });
              if (c.length === 0) return;
              const l = c[0].ID, p = x.get(l).parents[0].ID, h = x.get(p).parents[0].ID, m = x.get(h).parents[0].ID, g = v.Objects.Model[m], f = { modelName: g.attrName ? H.sanitizeNodeName(g.attrName) : "", morphName: v.Objects.Deformer[l].attrName };
              s[i] = f;
            }
            s[i][u.attr] = u;
          }
        }
      }), r.set(parseInt(n), s));
    }
    return r;
  }
  parseAnimStacks(e) {
    const t = v.Objects.AnimationStack, r = {};
    for (const n in t) {
      const s = x.get(parseInt(n)).children;
      s.length > 1 && console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");
      const o = e.get(s[0].ID), a = t[n];
      r[n] = { name: a.attrName, layer: o, localStart: a.LocalStart !== void 0 ? Y(Number(a.LocalStart.value)) : 0, localStop: a.LocalStop !== void 0 ? Y(Number(a.LocalStop.value)) : 0 };
    }
    return r;
  }
  addClip(e) {
    let t = [];
    const r = this;
    return e.layer.forEach(function(n) {
      t = t.concat(r.generateTracks(n));
    }), this.trimAnimationClips === true && e.localStop > e.localStart && (t = this.trimTracks(t, e.localStart, e.localStop)), new Se(e.name, -1, t);
  }
  trimTracks(e, t, r) {
    const n = Math.fround(t), s = Math.fround(r), o = [];
    for (let a = 0; a < e.length; a++) {
      const i = e[a], u = i.getValueSize(), c = [], l = [];
      for (let p = 0; p < i.times.length; p++) {
        const h = i.times[p];
        if (!(h < n || h > s)) {
          c.push(h - n);
          for (let m = 0; m < u; m++) l.push(i.values[p * u + m]);
        }
      }
      c.length !== 0 && (i.times = new Float32Array(c), i.values = new Float32Array(l), o.push(i));
    }
    return o;
  }
  generateTracks(e) {
    const t = [];
    let r = new S(), n = new S();
    if (e.transform && e.transform.decompose(r, new F(), n), r = r.toArray(), n = n.toArray(), e.T !== void 0 && Object.keys(e.T.curves).length > 0) {
      const s = this.generateVectorTrack(e.modelName, e.T.curves, r, "position");
      s !== void 0 && t.push(s);
    }
    if (e.R !== void 0 && Object.keys(e.R.curves).length > 0) {
      const s = this.generateRotationTrack(e.modelName, e.R.curves, e.preRotation, e.postRotation, e.eulerOrder, e.initialRotation);
      s !== void 0 && t.push(s);
    }
    if (e.S !== void 0 && Object.keys(e.S.curves).length > 0) {
      const s = this.generateVectorTrack(e.modelName, e.S.curves, n, "scale");
      s !== void 0 && t.push(s);
    }
    if (e.DeformPercent !== void 0) {
      const s = this.generateMorphTrack(e);
      s !== void 0 && t.push(s);
    }
    return t;
  }
  generateVectorTrack(e, t, r, n) {
    const s = this.getTimesForAllAxes(t), o = this.getKeyframeTrackValues(s, t, r);
    return new Ce(e + "." + n, s, o);
  }
  generateRotationTrack(e, t, r, n, s, o) {
    let a, i;
    if (t.x !== void 0 || t.y !== void 0 || t.z !== void 0) {
      const h = this.getTimesForAllAxes(t);
      if (h.length > 0) {
        const m = o || [0, 0, 0], g = this.synchronizeCurve(t.x, h, m[0]), f = this.synchronizeCurve(t.y, h, m[1]), y = this.synchronizeCurve(t.z, h, m[2]), I = this.interpolateRotations(g, f, y, s);
        a = I[0], i = I[1];
      }
    }
    const u = j(0);
    r !== void 0 && (r = r.map(k.degToRad), r.push(u), r = new O().fromArray(r), r = new F().setFromEuler(r)), n !== void 0 && (n = n.map(k.degToRad), n.push(u), n = new O().fromArray(n), n = new F().setFromEuler(n).invert());
    const c = new F(), l = new O(), p = [];
    if (!(!i || !a)) {
      for (let h = 0; h < i.length; h += 3) l.set(i[h], i[h + 1], i[h + 2], s), c.setFromEuler(l), r !== void 0 && c.premultiply(r), n !== void 0 && c.multiply(n), h > 2 && new F().fromArray(p, (h - 3) / 3 * 4).dot(c) < 0 && c.set(-c.x, -c.y, -c.z, -c.w), c.toArray(p, h / 3 * 4);
      return new Le(e + ".quaternion", a, p);
    }
  }
  generateMorphTrack(e) {
    const t = e.DeformPercent.curves.morph, r = t.values.map(function(s) {
      return s / 100;
    }), n = b.getObjectByName(e.modelName).morphTargetDictionary[e.morphName];
    return new Fe(e.modelName + ".morphTargetInfluences[" + n + "]", t.times, r);
  }
  getTimesForAllAxes(e) {
    let t = [];
    if (e.x !== void 0 && (t = t.concat(e.x.times)), e.y !== void 0 && (t = t.concat(e.y.times)), e.z !== void 0 && (t = t.concat(e.z.times)), t = t.sort(function(r, n) {
      return r - n;
    }), t.length > 1) {
      let r = 1, n = t[0];
      for (let s = 1; s < t.length; s++) {
        const o = t[s];
        o !== n && (t[r] = o, n = o, r++);
      }
      t = t.slice(0, r);
    }
    return t;
  }
  getKeyframeTrackValues(e, t, r) {
    const n = r, s = [];
    let o = -1, a = -1, i = -1;
    return e.forEach(function(u) {
      if (t.x && (o = t.x.times.indexOf(u)), t.y && (a = t.y.times.indexOf(u)), t.z && (i = t.z.times.indexOf(u)), o !== -1) {
        const c = t.x.values[o];
        s.push(c), n[0] = c;
      } else s.push(n[0]);
      if (a !== -1) {
        const c = t.y.values[a];
        s.push(c), n[1] = c;
      } else s.push(n[1]);
      if (i !== -1) {
        const c = t.z.values[i];
        s.push(c), n[2] = c;
      } else s.push(n[2]);
    }), s;
  }
  synchronizeCurve(e, t, r) {
    if (e === void 0) return { times: t, values: t.map(() => r) };
    if (e.times.length === t.length) return e;
    const n = [];
    for (let s = 0; s < t.length; s++) n.push(this.sampleCurveValue(e, t[s], r));
    return { times: t, values: n };
  }
  sampleCurveValue(e, t, r) {
    const n = e.times, s = e.values;
    if (t <= n[0]) return s[0];
    if (t >= n[n.length - 1]) return s[s.length - 1];
    for (let o = 0; o < n.length - 1; o++) if (t >= n[o] && t <= n[o + 1]) {
      if (n[o] === t) return s[o];
      const a = (t - n[o]) / (n[o + 1] - n[o]);
      return s[o] * (1 - a) + s[o + 1] * a;
    }
    return r;
  }
  interpolateRotations(e, t, r, n) {
    const s = [], o = [];
    s.push(e.times[0]), o.push(k.degToRad(e.values[0])), o.push(k.degToRad(t.values[0])), o.push(k.degToRad(r.values[0]));
    for (let a = 1; a < e.values.length; a++) {
      const i = [e.values[a - 1], t.values[a - 1], r.values[a - 1]];
      if (isNaN(i[0]) || isNaN(i[1]) || isNaN(i[2])) continue;
      const u = i.map(k.degToRad), c = [e.values[a], t.values[a], r.values[a]];
      if (isNaN(c[0]) || isNaN(c[1]) || isNaN(c[2])) continue;
      const l = c.map(k.degToRad), p = [c[0] - i[0], c[1] - i[1], c[2] - i[2]], h = [Math.abs(p[0]), Math.abs(p[1]), Math.abs(p[2])];
      if (h[0] >= 180 || h[1] >= 180 || h[2] >= 180) {
        const m = Math.max(...h) / 180, g = new O(...u, n), f = new O(...l, n), y = new F().setFromEuler(g), I = new F().setFromEuler(f);
        y.dot(I) < 0 && I.set(-I.x, -I.y, -I.z, -I.w);
        const w = e.times[a - 1], N = e.times[a] - w, D = new F(), A = new O();
        for (let C = 0; C < 1; C += 1 / m) D.copy(y.clone().slerp(I.clone(), C)), s.push(w + C * N), A.setFromQuaternion(D, n), o.push(A.x), o.push(A.y), o.push(A.z);
      } else s.push(e.times[a]), o.push(k.degToRad(e.values[a])), o.push(k.degToRad(t.values[a])), o.push(k.degToRad(r.values[a]));
    }
    return [s, o];
  }
}
class He {
  getPrevNode() {
    return this.nodeStack[this.currentIndent - 2];
  }
  getCurrentNode() {
    return this.nodeStack[this.currentIndent - 1];
  }
  getCurrentProp() {
    return this.currentProp;
  }
  pushStack(e) {
    this.nodeStack.push(e), this.currentIndent += 1;
  }
  popStack() {
    this.nodeStack.pop(), this.currentIndent -= 1;
  }
  setCurrentProp(e, t) {
    this.currentProp = e, this.currentPropName = t;
  }
  parse(e) {
    this.currentIndent = 0, this.allNodes = new ie(), this.nodeStack = [], this.currentProp = [], this.currentPropName = "";
    const t = this, r = e.split(/[\r\n]+/);
    return r.forEach(function(n, s) {
      const o = n.match(/^[\s\t]*;/), a = n.match(/^[\s\t]*$/);
      if (o || a) return;
      const i = n.match("^\\t{" + t.currentIndent + "}(\\w+):(.*){", ""), u = n.match("^\\t{" + t.currentIndent + "}(\\w+):[\\s\\t\\r\\n](.*)"), c = n.match("^\\t{" + (t.currentIndent - 1) + "}}");
      i ? t.parseNodeBegin(n, i) : u ? t.parseNodeProperty(n, u, r[++s]) : c ? t.popStack() : n.match(/^[^\s\t}]/) && t.parseNodePropertyContinued(n);
    }), this.allNodes;
  }
  parseNodeBegin(e, t) {
    const r = t[1].trim().replace(/^"/, "").replace(/"$/, ""), n = t[2].split(",").map(function(i) {
      return i.trim().replace(/^"/, "").replace(/"$/, "");
    }), s = { name: r }, o = this.parseNodeAttr(n), a = this.getCurrentNode();
    this.currentIndent === 0 ? this.allNodes.add(r, s) : r in a ? (r === "PoseNode" ? a.PoseNode.push(s) : a[r].id !== void 0 && (a[r] = {}, a[r][a[r].id] = a[r]), o.id !== "" && (a[r][o.id] = s)) : typeof o.id == "number" ? (a[r] = {}, a[r][o.id] = s) : r !== "Properties70" && (r === "PoseNode" ? a[r] = [s] : a[r] = s), typeof o.id == "number" && (s.id = o.id), o.name !== "" && (s.attrName = o.name), o.type !== "" && (s.attrType = o.type), this.pushStack(s);
  }
  parseNodeAttr(e) {
    let t = e[0];
    e[0] !== "" && (t = parseInt(e[0]), isNaN(t) && (t = e[0]));
    let r = "", n = "";
    return e.length > 1 && (r = e[1].replace(/^(\w+)::/, ""), n = e[2]), { id: t, name: r, type: n };
  }
  parseNodeProperty(e, t, r) {
    let n = t[1].replace(/^"/, "").replace(/"$/, "").trim(), s = t[2].replace(/^"/, "").replace(/"$/, "").trim();
    n === "Content" && s === "," && (s = r.replace(/"/g, "").replace(/,$/, "").trim());
    const o = this.getCurrentNode();
    if (o.name === "Properties70") {
      this.parseNodeSpecialProperty(e, n, s);
      return;
    }
    if (n === "C") {
      const a = s.split(",").slice(1), i = parseInt(a[0]), u = parseInt(a[1]);
      let c = s.split(",").slice(3);
      c = c.map(function(l) {
        return l.trim().replace(/^"/, "");
      }), n = "connections", s = [i, u], qe(s, c), o[n] === void 0 && (o[n] = []);
    }
    n === "Node" && (o.id = s), n in o && Array.isArray(o[n]) ? o[n].push(s) : n !== "a" ? o[n] = s : o.a = s, this.setCurrentProp(o, n), n === "a" && s.slice(-1) !== "," && (o.a = q(s));
  }
  parseNodePropertyContinued(e) {
    const t = this.getCurrentNode();
    t.a += e, e.slice(-1) !== "," && (t.a = q(t.a));
  }
  parseNodeSpecialProperty(e, t, r) {
    const n = r.split('",').map(function(c) {
      return c.trim().replace(/^\"/, "").replace(/\s/, "_");
    }), s = n[0], o = n[1], a = n[2], i = n[3];
    let u = n[4];
    switch (o) {
      case "int":
      case "enum":
      case "bool":
      case "ULongLong":
      case "double":
      case "Number":
      case "FieldOfView":
        u = parseFloat(u);
        break;
      case "Color":
      case "ColorRGB":
      case "Vector3D":
      case "Lcl_Translation":
      case "Lcl_Rotation":
      case "Lcl_Scaling":
        u = q(u);
        break;
    }
    this.getPrevNode()[s] = { type: o, type2: a, flag: i, value: u }, this.setCurrentProp(this.getPrevNode(), s);
  }
}
class Ke {
  parse(e) {
    const t = new se(e);
    t.skip(23);
    const r = t.getUint32();
    if (r < 6400) throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: " + r);
    const n = new ie();
    for (; !this.endOfContent(t); ) {
      const s = this.parseNode(t, r);
      s !== null && n.add(s.name, s);
    }
    return n;
  }
  endOfContent(e) {
    return e.size() % 16 === 0 ? (e.getOffset() + 160 + 16 & -16) >= e.size() : e.getOffset() + 160 + 16 >= e.size();
  }
  parseNode(e, t) {
    const r = {}, n = t >= 7500 ? e.getUint64() : e.getUint32(), s = t >= 7500 ? e.getUint64() : e.getUint32();
    t >= 7500 ? e.getUint64() : e.getUint32();
    const o = e.getUint8(), a = e.getString(o);
    if (n === 0) return null;
    const i = [];
    for (let p = 0; p < s; p++) i.push(this.parseProperty(e));
    const u = i.length > 0 ? i[0] : "", c = i.length > 1 ? i[1] : "", l = i.length > 2 ? i[2] : "";
    for (r.singleProperty = s === 1 && e.getOffset() === n; n > e.getOffset(); ) {
      const p = this.parseNode(e, t);
      p !== null && this.parseSubNode(a, r, p);
    }
    return r.propertyList = i, typeof u == "number" && (r.id = u), c !== "" && (r.attrName = c), l !== "" && (r.attrType = l), a !== "" && (r.name = a), r;
  }
  parseSubNode(e, t, r) {
    if (r.singleProperty === true) {
      const n = r.propertyList[0];
      Array.isArray(n) ? (t[r.name] = r, r.a = n) : t[r.name] = n;
    } else if (e === "Connections" && r.name === "C") {
      const n = [];
      r.propertyList.forEach(function(s, o) {
        o !== 0 && n.push(s);
      }), t.connections === void 0 && (t.connections = []), t.connections.push(n);
    } else if (r.name === "Properties70") Object.keys(r).forEach(function(n) {
      t[n] = r[n];
    });
    else if (e === "Properties70" && r.name === "P") {
      let n = r.propertyList[0], s = r.propertyList[1];
      const o = r.propertyList[2], a = r.propertyList[3];
      let i;
      n.indexOf("Lcl ") === 0 && (n = n.replace("Lcl ", "Lcl_")), s.indexOf("Lcl ") === 0 && (s = s.replace("Lcl ", "Lcl_")), s === "Color" || s === "ColorRGB" || s === "Vector" || s === "Vector3D" || s.indexOf("Lcl_") === 0 ? i = [r.propertyList[4], r.propertyList[5], r.propertyList[6]] : i = r.propertyList[4], t[n] = { type: s, type2: o, flag: a, value: i };
    } else t[r.name] === void 0 ? typeof r.id == "number" ? (t[r.name] = {}, t[r.name][r.id] = r) : t[r.name] = r : r.name === "PoseNode" ? (Array.isArray(t[r.name]) || (t[r.name] = [t[r.name]]), t[r.name].push(r)) : t[r.name][r.id] === void 0 && (t[r.name][r.id] = r);
  }
  parseProperty(e) {
    const t = e.getString(1);
    let r;
    switch (t) {
      case "C":
        return e.getBoolean();
      case "D":
        return e.getFloat64();
      case "F":
        return e.getFloat32();
      case "I":
        return e.getInt32();
      case "L":
        return e.getInt64();
      case "R":
        return r = e.getUint32(), e.getArrayBuffer(r);
      case "S":
        return r = e.getUint32(), e.getString(r);
      case "Y":
        return e.getInt16();
      case "b":
      case "c":
      case "d":
      case "f":
      case "i":
      case "l":
        const n = e.getUint32(), s = e.getUint32(), o = e.getUint32();
        if (s === 0) switch (t) {
          case "b":
          case "c":
            return e.getBooleanArray(n);
          case "d":
            return e.getFloat64Array(n);
          case "f":
            return e.getFloat32Array(n);
          case "i":
            return e.getInt32Array(n);
          case "l":
            return e.getInt64Array(n);
        }
        const a = de(new Uint8Array(e.getArrayBuffer(o))), i = new se(a.buffer);
        switch (t) {
          case "b":
          case "c":
            return i.getBooleanArray(n);
          case "d":
            return i.getFloat64Array(n);
          case "f":
            return i.getFloat32Array(n);
          case "i":
            return i.getInt32Array(n);
          case "l":
            return i.getInt64Array(n);
        }
        break;
      default:
        throw new Error("THREE.FBXLoader: Unknown property type " + t);
    }
  }
}
class se {
  constructor(e, t) {
    this.dv = new DataView(e), this.offset = 0, this.littleEndian = t !== void 0 ? t : true, this._textDecoder = new TextDecoder();
  }
  getOffset() {
    return this.offset;
  }
  size() {
    return this.dv.buffer.byteLength;
  }
  skip(e) {
    this.offset += e;
  }
  getBoolean() {
    return (this.getUint8() & 1) === 1;
  }
  getBooleanArray(e) {
    const t = [];
    for (let r = 0; r < e; r++) t.push(this.getBoolean());
    return t;
  }
  getUint8() {
    const e = this.dv.getUint8(this.offset);
    return this.offset += 1, e;
  }
  getInt16() {
    const e = this.dv.getInt16(this.offset, this.littleEndian);
    return this.offset += 2, e;
  }
  getInt32() {
    const e = this.dv.getInt32(this.offset, this.littleEndian);
    return this.offset += 4, e;
  }
  getInt32Array(e) {
    const t = [];
    for (let r = 0; r < e; r++) t.push(this.getInt32());
    return t;
  }
  getUint32() {
    const e = this.dv.getUint32(this.offset, this.littleEndian);
    return this.offset += 4, e;
  }
  getInt64() {
    let e, t;
    return this.littleEndian ? (e = this.getUint32(), t = this.getUint32()) : (t = this.getUint32(), e = this.getUint32()), t & 2147483648 ? (t = ~t & 4294967295, e = ~e & 4294967295, e === 4294967295 && (t = t + 1 & 4294967295), e = e + 1 & 4294967295, -(t * 4294967296 + e)) : t * 4294967296 + e;
  }
  getInt64Array(e) {
    const t = [];
    for (let r = 0; r < e; r++) t.push(this.getInt64());
    return t;
  }
  getUint64() {
    let e, t;
    return this.littleEndian ? (e = this.getUint32(), t = this.getUint32()) : (t = this.getUint32(), e = this.getUint32()), t * 4294967296 + e;
  }
  getFloat32() {
    const e = this.dv.getFloat32(this.offset, this.littleEndian);
    return this.offset += 4, e;
  }
  getFloat32Array(e) {
    const t = [];
    for (let r = 0; r < e; r++) t.push(this.getFloat32());
    return t;
  }
  getFloat64() {
    const e = this.dv.getFloat64(this.offset, this.littleEndian);
    return this.offset += 8, e;
  }
  getFloat64Array(e) {
    const t = [];
    for (let r = 0; r < e; r++) t.push(this.getFloat64());
    return t;
  }
  getArrayBuffer(e) {
    const t = this.dv.buffer.slice(this.offset, this.offset + e);
    return this.offset += e, t;
  }
  getString(e) {
    const t = this.offset;
    let r = new Uint8Array(this.dv.buffer, t, e);
    this.skip(e);
    const n = r.indexOf(0);
    return n >= 0 && (r = new Uint8Array(this.dv.buffer, t, n)), this._textDecoder.decode(r);
  }
}
class ie {
  add(e, t) {
    this[e] = t;
  }
}
function $e(d) {
  const e = "Kaydara FBX Binary  \0";
  return d.byteLength >= e.length && e === ce(d, 0, e.length);
}
function Ye(d) {
  const e = ["K", "a", "y", "d", "a", "r", "a", "\\", "F", "B", "X", "\\", "B", "i", "n", "a", "r", "y", "\\", "\\"];
  let t = 0;
  function r(n) {
    const s = d[n - 1];
    return d = d.slice(t + n), t++, s;
  }
  for (let n = 0; n < e.length; ++n) if (r(1) === e[n]) return false;
  return true;
}
function oe(d) {
  const e = /FBXVersion: (\d+)/, t = d.match(e);
  if (t) return parseInt(t[1]);
  throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.");
}
function Y(d) {
  return d / 46186158e3;
}
const Ze = [];
function _(d, e, t, r) {
  let n;
  switch (r.mappingType) {
    case "ByPolygonVertex":
      n = d;
      break;
    case "ByPolygon":
      n = e;
      break;
    case "ByVertice":
      n = t;
      break;
    case "AllSame":
      n = r.indices[0];
      break;
    default:
      console.warn("THREE.FBXLoader: unknown attribute mapping type " + r.mappingType);
  }
  r.referenceType === "IndexToDirect" && (n = r.indices[n]);
  const s = n * r.dataSize, o = s + r.dataSize;
  return Je(Ze, r.buffer, s, o);
}
const Z = new O(), U = new S();
function le(d) {
  const e = new T(), t = new T(), r = new T(), n = new T(), s = new T(), o = new T(), a = new T(), i = new T(), u = new T(), c = new T(), l = new T(), p = new T(), h = d.inheritType ? d.inheritType : 0;
  d.translation && e.setPosition(U.fromArray(d.translation));
  const m = j(0);
  if (d.preRotation) {
    const P = d.preRotation.map(k.degToRad);
    P.push(m), t.makeRotationFromEuler(Z.fromArray(P));
  }
  if (d.rotation) {
    const P = d.rotation.map(k.degToRad);
    P.push(d.eulerOrder || m), r.makeRotationFromEuler(Z.fromArray(P));
  }
  if (d.postRotation) {
    const P = d.postRotation.map(k.degToRad);
    P.push(m), n.makeRotationFromEuler(Z.fromArray(P)), n.invert();
  }
  d.scale && s.scale(U.fromArray(d.scale)), d.scalingOffset && a.setPosition(U.fromArray(d.scalingOffset)), d.scalingPivot && o.setPosition(U.fromArray(d.scalingPivot)), d.rotationOffset && i.setPosition(U.fromArray(d.rotationOffset)), d.rotationPivot && u.setPosition(U.fromArray(d.rotationPivot)), d.parentMatrixWorld && (l.copy(d.parentMatrix), c.copy(d.parentMatrixWorld));
  const g = t.clone().multiply(r).multiply(n), f = new T();
  f.extractRotation(c);
  const y = new T();
  y.copyPosition(c);
  const I = y.clone().invert().multiply(c), w = f.clone().invert().multiply(I), N = s, D = new T();
  if (h === 0) D.copy(f).multiply(g).multiply(w).multiply(N);
  else if (h === 1) D.copy(f).multiply(w).multiply(g).multiply(N);
  else {
    const P = new T().scale(new S().setFromMatrixScale(l)).clone().invert(), K = w.clone().multiply(P);
    D.copy(f).multiply(g).multiply(K).multiply(N);
  }
  const A = u.clone().invert(), C = o.clone().invert();
  let M = e.clone().multiply(i).multiply(u).multiply(t).multiply(r).multiply(n).multiply(A).multiply(a).multiply(o).multiply(s).multiply(C);
  const W = new T().copyPosition(M), V = c.clone().multiply(W);
  return p.copyPosition(V), M = p.clone().multiply(D), M.premultiply(c.invert()), M;
}
function j(d) {
  d = d || 0;
  const e = ["ZYX", "YZX", "XZY", "ZXY", "YXZ", "XYZ"];
  return d === 6 ? (console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."), e[0]) : e[d];
}
function q(d) {
  return d.split(",").map(function(e) {
    return parseFloat(e);
  });
}
function ce(d, e, t) {
  return e === void 0 && (e = 0), t === void 0 && (t = d.byteLength), new TextDecoder().decode(new Uint8Array(d, e, t));
}
function qe(d, e) {
  for (let t = 0, r = d.length, n = e.length; t < n; t++, r++) d[r] = e[t];
}
function Je(d, e, t, r) {
  for (let n = t, s = 0; n < r; n++, s++) d[s] = e[n];
  return d;
}
export {
  et as FBXLoader
};

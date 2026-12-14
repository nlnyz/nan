import { a1 as H, a2 as F, ab as K, a8 as U, a6 as D, ac as Q, ad as X, ae as $, af as O, ag as Y, ah as Z, ai as z, a9 as ee, a3 as te, aa as A, aj as se, ak as re, al as ae, am as ne, an as oe, ao as ie, ap as ce, aq as le, ar as ue, as as de, at as pe, a4 as ge, au as G, av as he } from "./astral3d-C-LuXrgB.js";
const W = /* @__PURE__ */ new WeakMap(), me = new se();
class fe extends H {
  constructor(e) {
    super(e), this.libraryPath = "", this.libraryPending = null, this.libraryBinary = null, this.libraryConfig = {}, this.url = "", this.workerLimit = 4, this.workerPool = [], this.workerNextTaskID = 1, this.workerSourceURL = "", this.workerConfig = {}, this.subdivisionLevel = 3, this.materials = [], this.warnings = [];
  }
  setLibraryPath(e) {
    return this.libraryPath = e, this;
  }
  setWorkerLimit(e) {
    return this.workerLimit = e, this;
  }
  setSubdivisionLevel(e) {
    return this.subdivisionLevel = e, this;
  }
  load(e, a, t, n) {
    const o = new F(this.manager);
    o.setPriority(this.priority), o.setCache(this.cache), o.setPath(this.path), o.setResponseType("arraybuffer"), o.setRequestHeader(this.requestHeader), o.setWithCredentials(this.withCredentials), this.url = e, o.load(e, (l) => {
      if (W.has(l)) return W.get(l).promise.then(a).catch(n);
      this.decodeObjects(l, e).then((u) => {
        u.userData.warnings = this.warnings, a(u);
      }).catch((u) => n(u));
    }, t, n);
  }
  debug() {
    console.log(`\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680} ~ \x1B[32m3DMLoader-LSATGbK0.js:\x1B[34m66\x1B[0m
`, "Task load: ", `
`, "this.workerPool.map(e => e._taskLoad) =", this.workerPool.map((e) => e._taskLoad));
  }
  decodeObjects(e, a) {
    let t, n;
    const o = e.byteLength, l = this._getWorker(o).then((u) => (t = u, n = this.workerNextTaskID++, new Promise((v, x) => {
      t._callbacks[n] = { resolve: v, reject: x }, t.postMessage({ type: "decode", id: n, buffer: e, subdivisionLevel: this.subdivisionLevel }, [e]);
    }))).then((u) => this._createGeometry(u.data)).catch((u) => {
      throw u;
    });
    return l.catch(() => true).then(() => {
      t && n && this._releaseTask(t, n);
    }), W.set(e, { url: a, promise: l }), l;
  }
  parse(e, a, t) {
    this.parseAsync(e).then(a).catch(t);
  }
  parseAsync(e) {
    return this.decodeObjects(e, "").then((a) => (a.userData.warnings = this.warnings, a));
  }
  _compareMaterials(e) {
    const a = {};
    a.name = e.name, a.color = {}, a.color.r = e.color.r, a.color.g = e.color.g, a.color.b = e.color.b, a.type = e.type, a.vertexColors = e.vertexColors;
    const t = JSON.stringify(a);
    for (let n = 0; n < this.materials.length; n++) {
      const o = this.materials[n], l = {};
      if (l.name = o.name, l.color = {}, l.color.r = o.color.r, l.color.g = o.color.g, l.color.b = o.color.b, l.type = o.type, l.vertexColors = o.vertexColors, JSON.stringify(l) === t) return o;
    }
    return this.materials.push(e), e;
  }
  _createMaterial(e, a) {
    if (e === void 0) return new K({ color: new D(1, 1, 1), metalness: 0.8, name: H.DEFAULT_MATERIAL_NAME, side: U });
    const t = new Q({ color: new D(e.diffuseColor.r / 255, e.diffuseColor.g / 255, e.diffuseColor.b / 255), emissive: new D(e.emissionColor.r / 255, e.emissionColor.g / 255, e.emissionColor.b / 255), flatShading: e.disableLighting, ior: e.indexOfRefraction, name: e.name, reflectivity: e.reflectivity, opacity: 1 - e.transparency, side: U, specularColor: new D(e.specularColor.r / 255, e.specularColor.g / 255, e.specularColor.b / 255), transparent: e.transparency > 0 });
    if (t.userData.id = e.id, e.pbrSupported) {
      const o = e.pbr;
      t.anisotropy = o.anisotropic, t.anisotropyRotation = o.anisotropicRotation, t.color = new D(o.baseColor.r, o.baseColor.g, o.baseColor.b), t.clearcoat = o.clearcoat, t.clearcoatRoughness = o.clearcoatRoughness, t.metalness = o.metallic, t.roughness = o.roughness, t.sheen = o.sheen, t.specularIntensity = o.specular, t.thickness = o.subsurface, t.opacity = o.opacity, t.transparent = o.opacity < 1;
    }
    const n = new X();
    n.setPriority(this.priority), n.setCache(this.cache);
    for (let o = 0; o < e.textures.length; o++) {
      const l = e.textures[o];
      if (l.image !== null) {
        const u = n.load(l.image);
        switch (l.type) {
          case "Bump":
            t.bumpMap = u;
            break;
          case "Diffuse":
            t.map = u;
            break;
          case "Emap":
            t.envMap = u;
            break;
          case "Opacity":
            t.transmissionMap = u;
            break;
          case "Transparency":
            t.alphaMap = u, t.transparent = true;
            break;
          case "PBR_Alpha":
            t.alphaMap = u, t.transparent = true;
            break;
          case "PBR_AmbientOcclusion":
            t.aoMap = u;
            break;
          case "PBR_Anisotropic":
            t.anisotropyMap = u;
            break;
          case "PBR_BaseColor":
            t.map = u;
            break;
          case "PBR_Clearcoat":
            t.clearcoatMap = u;
            break;
          case "PBR_ClearcoatBump":
            t.clearcoatNormalMap = u;
            break;
          case "PBR_ClearcoatRoughness":
            t.clearcoatRoughnessMap = u;
            break;
          case "PBR_Displacement":
            t.displacementMap = u;
            break;
          case "PBR_Emission":
            t.emissiveMap = u;
            break;
          case "PBR_Metallic":
            t.metalnessMap = u;
            break;
          case "PBR_Roughness":
            t.roughnessMap = u;
            break;
          case "PBR_Sheen":
            t.sheenColorMap = u;
            break;
          case "PBR_Specular":
            t.specularColorMap = u;
            break;
          case "PBR_Subsurface":
            t.thicknessMap = u;
            break;
          default:
            this.warnings.push({ message: `THREE.3DMLoader: No conversion exists for 3dm ${l.type}.`, type: "no conversion" });
            break;
        }
        u.wrapS = l.wrapU === 0 ? $ : O, u.wrapT = l.wrapV === 0 ? $ : O, l.repeat && u.repeat.set(l.repeat[0], l.repeat[1]);
      }
    }
    return a && new Y().setPriority(this.priority).setCache(this.cache).load(a.image, function(o) {
      o.mapping = Z, t.envMap = o;
    }), t;
  }
  _createGeometry(e) {
    const a = new z(), t = [], n = [], o = [];
    a.userData.layers = e.layers, a.userData.views = e.views, a.userData.namedViews = e.namedViews, a.userData.groups = e.groups, a.userData.strings = e.strings, a.userData.settings = e.settings, a.userData.settings.renderSettings = e.renderSettings, a.userData.objectType = "File3dm", a.name = this.url;
    let l = e.objects;
    const u = e.materials;
    for (let v = 0; v < l.length; v++) {
      const x = l[v], p = x.attributes;
      switch (x.objectType) {
        case "InstanceDefinition":
          n.push(x);
          break;
        case "InstanceReference":
          o.push(x);
          break;
        default:
          let w = null;
          switch (p.materialSource.name) {
            case "ObjectMaterialSource_MaterialFromLayer":
              p.layerIndex >= 0 && (w = e.layers[p.layerIndex].renderMaterialIndex);
              break;
            case "ObjectMaterialSource_MaterialFromObject":
              p.materialIndex >= 0 && (w = p.materialIndex);
              break;
          }
          let r = null;
          if (w >= 0) {
            const i = u[w];
            r = this._createMaterial(i, e.renderEnvironment);
          }
          const d = this._createObject(x, r);
          if (d === void 0) continue;
          const g = e.layers[p.layerIndex];
          d.visible = g ? e.layers[p.layerIndex].visible : true, p.isInstanceDefinitionObject ? t.push(d) : a.add(d);
          break;
      }
    }
    for (let v = 0; v < n.length; v++) {
      const x = n[v];
      l = [];
      for (let p = 0; p < x.attributes.objectIds.length; p++) {
        const w = x.attributes.objectIds[p];
        for (let r = 0; r < t.length; r++) {
          const d = t[r].userData.attributes.id;
          w === d && l.push(t[r]);
        }
      }
      for (let p = 0; p < o.length; p++) {
        const w = o[p];
        if (w.geometry.parentIdefId === x.attributes.id) {
          const r = new z(), d = w.geometry.xform.array, g = new ee();
          g.set(...d), r.applyMatrix4(g);
          for (let i = 0; i < l.length; i++) r.add(l[i].clone(true));
          a.add(r);
        }
      }
    }
    return a.name = "", a;
  }
  _geometryFromData(e) {
    if (e && e.format === "buffers") {
      const a = new te();
      return e.position && e.position.length && a.setAttribute("position", new A(e.position, 3)), e.normal && e.normal.length && a.setAttribute("normal", new A(e.normal, 3)), e.uv && e.uv.length && a.setAttribute("uv", new A(e.uv, 2)), e.color && e.color.length && a.setAttribute("color", new A(e.color, 3)), e.index && e.index.length && a.setIndex(new A(e.index, 1)), a;
    }
    return me.parse(e);
  }
  _createObject(e, a) {
    const t = e.attributes;
    let n, o, l, u;
    switch (e.objectType) {
      case "Point":
      case "PointSet":
        n = this._geometryFromData(e.geometry), n.hasAttribute("color") ? o = new G({ vertexColors: true, sizeAttenuation: false, size: 2 }) : (l = t.drawColor, u = new D(l.r / 255, l.g / 255, l.b / 255), o = new G({ color: u, sizeAttenuation: false, size: 2 })), o = this._compareMaterials(o);
        const v = new he(n, o);
        return v.userData.attributes = t, v.userData.objectType = e.objectType, t.name && (v.name = t.name), v;
      case "Mesh":
      case "Extrusion":
      case "SubD":
      case "Brep":
        if (e.geometry === null) return;
        n = this._geometryFromData(e.geometry), a === null && (a = this._createMaterial()), n.hasAttribute("color") && (a.vertexColors = true), a = this._compareMaterials(a);
        const x = new ge(n, a);
        return x.castShadow = t.castsShadows, x.receiveShadow = t.receivesShadows, x.userData.attributes = t, x.userData.objectType = e.objectType, t.name && (x.name = t.name), x;
      case "Curve":
        n = this._geometryFromData(e.geometry), l = t.drawColor, u = new D(l.r / 255, l.g / 255, l.b / 255), o = new de({ color: u }), o = this._compareMaterials(o);
        const p = new pe(n, o);
        return p.userData.attributes = t, p.userData.objectType = e.objectType, t.name && (p.name = t.name), p;
      case "TextDot":
        n = e.geometry;
        const w = document.createElement("canvas").getContext("2d"), r = `${n.fontHeight}px ${n.fontFace}`;
        w.font = r;
        const d = w.measureText(n.text).width + 10, g = n.fontHeight + 10, i = window.devicePixelRatio;
        w.canvas.width = d * i, w.canvas.height = g * i, w.canvas.style.width = d + "px", w.canvas.style.height = g + "px", w.setTransform(i, 0, 0, i, 0, 0), w.font = r, w.textBaseline = "middle", w.textAlign = "center", u = t.drawColor, w.fillStyle = `rgba(${u.r},${u.g},${u.b},${u.a})`, w.fillRect(0, 0, d, g), w.fillStyle = "white", w.fillText(n.text, d / 2, g / 2);
        const s = new ie(w.canvas);
        s.minFilter = ce, s.generateMipmaps = false, s.wrapS = O, s.wrapT = O, o = new le({ map: s, depthTest: false });
        const m = new ue(o);
        return m.position.set(n.point[0], n.point[1], n.point[2]), m.scale.set(d / 10, g / 10, 1), m.userData.attributes = t, m.userData.objectType = e.objectType, t.name && (m.name = t.name), m;
      case "Light":
        n = e.geometry;
        let c;
        switch (n.lightStyle.name) {
          case "LightStyle_WorldPoint":
            c = new oe(), c.castShadow = t.castsShadows, c.position.set(n.location[0], n.location[1], n.location[2]), c.shadow.normalBias = 0.1;
            break;
          case "LightStyle_WorldSpot":
            c = new ne(), c.castShadow = t.castsShadows, c.position.set(n.location[0], n.location[1], n.location[2]), c.target.position.set(n.direction[0], n.direction[1], n.direction[2]), c.angle = n.spotAngleRadians, c.shadow.normalBias = 0.1;
            break;
          case "LightStyle_WorldRectangular":
            c = new ae();
            const h = Math.abs(n.width[2]), b = Math.abs(n.length[0]);
            c.position.set(n.location[0] - b / 2, n.location[1], n.location[2] - h / 2), c.height = b, c.width = h, c.lookAt(n.direction[0], n.direction[1], n.direction[2]);
            break;
          case "LightStyle_WorldDirectional":
            c = new re(), c.castShadow = t.castsShadows, c.position.set(n.location[0], n.location[1], n.location[2]), c.target.position.set(n.direction[0], n.direction[1], n.direction[2]), c.shadow.normalBias = 0.1;
            break;
        }
        return c && (c.intensity = n.intensity, l = n.diffuse, u = new D(l.r / 255, l.g / 255, l.b / 255), c.color = u, c.userData.attributes = t, c.userData.objectType = e.objectType), c;
    }
  }
  _initLibrary() {
    if (!this.libraryPending) {
      const e = new F(this.manager);
      e.setPriority(this.priority), e.setCache(this.cache), e.setPath(this.libraryPath);
      const a = new Promise((o, l) => {
        e.load("rhino3dm.js", o, void 0, l);
      }), t = new F(this.manager);
      t.setPriority(this.priority), t.setCache(this.cache), t.setPath(this.libraryPath), t.setResponseType("arraybuffer");
      const n = new Promise((o, l) => {
        t.load("rhino3dm.wasm", o, void 0, l);
      });
      this.libraryPending = Promise.all([a, n]).then(([o, l]) => {
        this.libraryConfig.wasmBinary = l;
        const u = ye.toString(), v = ["/* rhino3dm.js */", o, "/* worker */", u.substring(u.indexOf("{") + 1, u.lastIndexOf("}"))].join(`
`);
        this.workerSourceURL = URL.createObjectURL(new Blob([v]));
      });
    }
    return this.libraryPending;
  }
  _getWorker(e) {
    return this._initLibrary().then(() => {
      if (this.workerPool.length < this.workerLimit) {
        const t = new Worker(this.workerSourceURL);
        t._callbacks = {}, t._taskCosts = {}, t._taskLoad = 0, t.postMessage({ type: "init", libraryConfig: this.libraryConfig }), t.onmessage = (n) => {
          const o = n.data;
          switch (o.type) {
            case "warning":
              this.warnings.push(o.data), console.warn(o.data);
              break;
            case "decode":
              t._callbacks[o.id].resolve(o);
              break;
            case "error":
              t._callbacks[o.id].reject(o);
              break;
            default:
              console.error('THREE.Rhino3dmLoader: Unexpected message, "' + o.type + '"');
          }
        }, this.workerPool.push(t);
      } else this.workerPool.sort(function(t, n) {
        return t._taskLoad > n._taskLoad ? -1 : 1;
      });
      const a = this.workerPool[this.workerPool.length - 1];
      return a._taskLoad += e, a;
    });
  }
  _releaseTask(e, a) {
    e._taskLoad -= e._taskCosts[a], delete e._callbacks[a], delete e._taskCosts[a];
  }
  dispose() {
    for (let e = 0; e < this.workerPool.length; ++e) this.workerPool[e].terminate();
    this.workerPool.length = 0;
  }
}
function ye() {
  let I, e, a, t;
  onmessage = function(r) {
    const d = r.data;
    switch (d.type) {
      case "init":
        e = d.libraryConfig;
        const g = e.wasmBinary;
        let i;
        I = new Promise(function(c) {
          i = { wasmBinary: g, onRuntimeInitialized: c }, rhino3dm(i);
        }).then(() => {
          a = i;
        });
        break;
      case "decode":
        t = d.id;
        const s = d.buffer, m = d.subdivisionLevel;
        I.then(() => {
          try {
            const c = l(a, s, m);
            self.postMessage({ type: "decode", id: d.id, data: c }, o(c));
          } catch (c) {
            self.postMessage({ type: "error", id: d.id, error: { message: c.message, stack: c.stack } });
          }
        });
        break;
    }
  };
  function n(r) {
    if (typeof r.toThreejsBuffers == "function") {
      const d = r.toThreejsBuffers(false), g = { format: "buffers", position: d.position };
      return d.normal && (g.normal = d.normal), d.index && (g.index = d.index), d.uv && (g.uv = d.uv), d.color && (g.color = d.color), g;
    }
    return r.toThreejsJSON();
  }
  function o(r) {
    const d = /* @__PURE__ */ new Set();
    if (r && r.objects) for (const g of r.objects) {
      const i = g.geometry;
      if (i && i.format === "buffers") for (const s of ["position", "normal", "uv", "color", "index"]) i[s] && i[s].buffer && d.add(i[s].buffer);
    }
    return Array.from(d);
  }
  function l(r, d, g) {
    const i = new Uint8Array(d), s = r.File3dm.fromByteArray(i), m = [], c = [], h = [], b = [], S = [], f = [], _ = [], R = s.objects(), C = R.count;
    for (let y = 0; y < C; y++) {
      const T = R.get(y), k = x(T, s, g);
      T.delete(), k && m.push(k);
    }
    for (let y = 0; y < s.instanceDefinitions().count; y++) {
      const T = s.instanceDefinitions().get(y), k = p(T);
      k.objectIds = T.getObjectIds(), m.push({ geometry: null, attributes: k, objectType: "InstanceDefinition" });
    }
    const M = [r.TextureType.Diffuse, r.TextureType.Bump, r.TextureType.Transparency, r.TextureType.Opacity, r.TextureType.Emap], B = [r.TextureType.PBR_BaseColor, r.TextureType.PBR_Subsurface, r.TextureType.PBR_SubsurfaceScattering, r.TextureType.PBR_SubsurfaceScatteringRadius, r.TextureType.PBR_Metallic, r.TextureType.PBR_Specular, r.TextureType.PBR_SpecularTint, r.TextureType.PBR_Roughness, r.TextureType.PBR_Anisotropic, r.TextureType.PBR_Anisotropic_Rotation, r.TextureType.PBR_Sheen, r.TextureType.PBR_SheenTint, r.TextureType.PBR_Clearcoat, r.TextureType.PBR_ClearcoatBump, r.TextureType.PBR_ClearcoatRoughness, r.TextureType.PBR_OpacityIor, r.TextureType.PBR_OpacityRoughness, r.TextureType.PBR_Emission, r.TextureType.PBR_AmbientOcclusion, r.TextureType.PBR_Displacement];
    for (let y = 0; y < s.materials().count; y++) {
      const T = s.materials().get(y), k = p(T), j = [];
      j.push(...u(T, M, s)), k.pbrSupported = T.physicallyBased().supported, k.pbrSupported && (j.push(...u(T, B, s)), k.pbr = p(T.physicallyBased())), k.textures = j, c.push(k), T.delete();
    }
    for (let y = 0; y < s.layers().count; y++) {
      const T = s.layers().get(y), k = p(T);
      h.push(k), T.delete();
    }
    for (let y = 0; y < s.views().count; y++) {
      const T = s.views().get(y), k = p(T);
      b.push(k), T.delete();
    }
    for (let y = 0; y < s.namedViews().count; y++) {
      const T = s.namedViews().get(y), k = p(T);
      S.push(k), T.delete();
    }
    for (let y = 0; y < s.groups().count; y++) {
      const T = s.groups().get(y), k = p(T);
      f.push(k), T.delete();
    }
    const P = p(s.settings()), E = s.strings().count;
    for (let y = 0; y < E; y++) _.push(s.strings().get(y));
    const L = s.settings().renderSettings().renderEnvironments.reflectionId, N = s.renderContent();
    let V = null;
    for (let y = 0; y < N.count; y++) {
      const T = N.get(y);
      switch (T.kind) {
        case "environment":
          if (T.id !== L) break;
          const k = T.findChild("texture").fileName;
          for (let j = 0; j < s.embeddedFiles().count; j++) {
            const q = s.embeddedFiles().get(j).fileName;
            k === q && (V = { type: "renderEnvironment", image: "data:image/png;base64," + s.getEmbeddedFileAsBase64(k), name: k });
          }
          break;
      }
    }
    const J = { ambientLight: s.settings().renderSettings().ambientLight, backgroundColorTop: s.settings().renderSettings().backgroundColorTop, backgroundColorBottom: s.settings().renderSettings().backgroundColorBottom, useHiddenLights: s.settings().renderSettings().useHiddenLights, depthCue: s.settings().renderSettings().depthCue, flatShade: s.settings().renderSettings().flatShade, renderBackFaces: s.settings().renderSettings().renderBackFaces, renderPoints: s.settings().renderSettings().renderPoints, renderCurves: s.settings().renderSettings().renderCurves, renderIsoParams: s.settings().renderSettings().renderIsoParams, renderMeshEdges: s.settings().renderSettings().renderMeshEdges, renderAnnotations: s.settings().renderSettings().renderAnnotations, useViewportSize: s.settings().renderSettings().useViewportSize, scaleBackgroundToFit: s.settings().renderSettings().scaleBackgroundToFit, transparentBackground: s.settings().renderSettings().transparentBackground, imageDpi: s.settings().renderSettings().imageDpi, shadowMapLevel: s.settings().renderSettings().shadowMapLevel, namedView: s.settings().renderSettings().namedView, snapShot: s.settings().renderSettings().snapShot, specificViewport: s.settings().renderSettings().specificViewport, groundPlane: p(s.settings().renderSettings().groundPlane), safeFrame: p(s.settings().renderSettings().safeFrame), dithering: p(s.settings().renderSettings().dithering), skylight: p(s.settings().renderSettings().skylight), linearWorkflow: p(s.settings().renderSettings().linearWorkflow), renderChannels: p(s.settings().renderSettings().renderChannels), sun: p(s.settings().renderSettings().sun), renderEnvironments: p(s.settings().renderSettings().renderEnvironments), postEffects: p(s.settings().renderSettings().postEffects) };
    return s.delete(), { objects: m, materials: c, layers: h, views: b, namedViews: S, groups: f, strings: _, settings: P, renderSettings: J, renderEnvironment: V };
  }
  function u(r, d, g) {
    const i = [];
    for (let s = 0; s < d.length; s++) {
      const m = r.getTexture(d[s]);
      if (m) {
        let c = d[s].constructor.name;
        c = c.substring(12, c.length);
        const h = v(m, c, g);
        i.push(h), m.delete();
      }
    }
    return i;
  }
  function v(r, d, g) {
    const i = { type: d }, s = g.getEmbeddedFileAsBase64(r.fileName);
    i.wrapU = r.wrapU, i.wrapV = r.wrapV, i.wrapW = r.wrapW;
    const m = r.uvwTransform.toFloatArray(true);
    return i.repeat = [m[0], m[5]], s ? i.image = "data:image/png;base64," + s : (self.postMessage({ type: "warning", id: t, data: { message: `THREE.3DMLoader: Image for ${d} texture not embedded in file.`, type: "missing resource" } }), i.image = null), i;
  }
  function x(r, d, g) {
    const i = r.geometry(), s = r.attributes();
    let m = i.objectType, c, h, b, S, f;
    switch (m) {
      case a.ObjectType.Curve:
        const _ = w(i, 100);
        b = {}, h = {}, S = {}, b.itemSize = 3, b.type = "Float32Array", b.array = [];
        for (let P = 0; P < _.length; P++) b.array.push(_[P][0]), b.array.push(_[P][1]), b.array.push(_[P][2]);
        h.position = b, S.attributes = h, c = { data: S };
        break;
      case a.ObjectType.Point:
        const R = i.location;
        b = {};
        const C = {};
        h = {}, S = {}, b.itemSize = 3, b.type = "Float32Array", b.array = [R[0], R[1], R[2]];
        const M = s.drawColor(d);
        C.itemSize = 3, C.type = "Float32Array", C.array = [M.r / 255, M.g / 255, M.b / 255], h.position = b, h.color = C, S.attributes = h, c = { data: S };
        break;
      case a.ObjectType.PointSet:
      case a.ObjectType.Mesh:
        c = n(i);
        break;
      case a.ObjectType.Brep:
        const B = i.faces();
        f = new a.Mesh();
        for (let P = 0; P < B.count; P++) {
          const E = B.get(P), L = E.getMesh(a.MeshType.Any);
          L && (f.append(L), L.delete()), E.delete();
        }
        f.faces().count > 0 && (f.compact(), c = n(f), B.delete()), f.delete();
        break;
      case a.ObjectType.Extrusion:
        f = i.getMesh(a.MeshType.Any), f && (c = n(f), f.delete());
        break;
      case a.ObjectType.TextDot:
        c = p(i);
        break;
      case a.ObjectType.Light:
        c = p(i), c.lightStyle.name === "LightStyle_WorldLinear" && self.postMessage({ type: "warning", id: t, data: { message: `THREE.3DMLoader: No conversion exists for ${m.constructor.name} ${c.lightStyle.name}`, type: "no conversion", guid: s.id } });
        break;
      case a.ObjectType.InstanceReference:
        c = p(i), c.xform = p(i.xform), c.xform.array = i.xform.toFloatArray(true);
        break;
      case a.ObjectType.SubD:
        i.subdivide(g), f = a.Mesh.createFromSubDControlNet(i, false), f && (c = n(f), f.delete());
        break;
      default:
        self.postMessage({ type: "warning", id: t, data: { message: `THREE.3DMLoader: Conversion not implemented for ${m.constructor.name}`, type: "not implemented", guid: s.id } });
        break;
    }
    if (c) return h = p(s), h.geometry = p(i), s.groupCount > 0 && (h.groupIds = s.getGroupList()), s.userStringCount > 0 && (h.userStrings = s.getUserStrings()), i.userStringCount > 0 && (h.geometry.userStrings = i.getUserStrings()), s.decals().count > 0 && self.postMessage({ type: "warning", id: t, data: { message: "THREE.3DMLoader: No conversion exists for the decals associated with this object.", type: "no conversion", guid: s.id } }), h.drawColor = s.drawColor(d), m = m.constructor.name, m = m.substring(11, m.length), { geometry: c, attributes: h, objectType: m };
    self.postMessage({ type: "warning", id: t, data: { message: `THREE.3DMLoader: ${m.constructor.name} has no associated mesh geometry.`, type: "missing mesh", guid: s.id } });
  }
  function p(r) {
    const d = {};
    for (const g in r) {
      const i = r[g];
      typeof i != "function" && (typeof i == "object" && i !== null && i.hasOwnProperty("constructor") ? d[g] = { name: i.constructor.name, value: i.value } : typeof i == "object" && i !== null ? d[g] = p(i) : d[g] = i);
    }
    return d;
  }
  function w(r, d) {
    let g = d, i = [];
    const s = [];
    if (r instanceof a.LineCurve) return [r.pointAtStart, r.pointAtEnd];
    if (r instanceof a.PolylineCurve) {
      g = r.pointCount;
      for (let h = 0; h < g; h++) i.push(r.point(h));
      return i;
    }
    if (r instanceof a.PolyCurve) {
      const h = r.segmentCount;
      for (let b = 0; b < h; b++) {
        const S = r.segmentCurve(b), f = w(S, g);
        i = i.concat(f), S.delete();
      }
      return i;
    }
    if (r instanceof a.ArcCurve && (g = Math.floor(r.angleDegrees / 5), g = g < 2 ? 2 : g), r instanceof a.NurbsCurve && r.degree === 1) {
      const h = r.tryGetPolyline();
      for (let b = 0; b < h.count; b++) i.push(h.get(b));
      return h.delete(), i;
    }
    const m = r.domain, c = g - 1;
    for (let h = 0; h < g; h++) {
      const b = m[0] + h / c * (m[1] - m[0]);
      if (b === m[0] || b === m[1]) {
        s.push(b);
        continue;
      }
      const S = r.tangentAt(b), f = r.tangentAt(s.slice(-1)[0]), _ = S[0] * S[0] + S[1] * S[1] + S[2] * S[2], R = f[0] * f[0] + f[1] * f[1] + f[2] * f[2], C = Math.sqrt(_ * R);
      let M;
      if (C === 0) M = Math.PI / 2;
      else {
        const B = (S.x * f.x + S.y * f.y + S.z * f.z) / C;
        M = Math.acos(Math.max(-1, Math.min(1, B)));
      }
      M < 0.1 || s.push(b);
    }
    return i = s.map((h) => r.pointAt(h)), i;
  }
}
export {
  fe as Rhino3dmLoader
};

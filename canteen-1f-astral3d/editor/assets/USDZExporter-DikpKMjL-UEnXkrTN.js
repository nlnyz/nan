import { bH as U, bI as B, aO as b, a8 as L, a6 as _, bv as q } from "./astral3d-C-LuXrgB.js";
class y {
  constructor(e, r = "", o = [], n = []) {
    this.name = e, this.type = r, this.metadata = o, this.properties = n, this.children = [];
  }
  addMetadata(e, r) {
    this.metadata.push({ key: e, value: r });
  }
  addProperty(e, r = []) {
    this.properties.push({ property: e, metadata: r });
  }
  addChild(e) {
    this.children.push(e);
  }
  toString(e = 0) {
    const r = "	".repeat(e), o = this.metadata.map((d) => {
      const m = d.key, u = d.value;
      if (Array.isArray(u)) {
        const f = [];
        return f.push(`${m} = {`), u.forEach((M) => {
          f.push(`${r}		${M}`);
        }), f.push(`${r}	}`), f.join(`
`);
      } else return `${m} = ${u}`;
    }), n = o.length ? ` (
${o.map((d) => `${r}	${d}`).join(`
`)}
${r})` : "", a = this.properties.map((d) => {
      const m = d.property.replace(/\n/g, `
` + r + "	"), u = d.metadata.length ? ` (
${d.metadata.map((f) => `${r}		${f}`).join(`
`)}
${r}	)` : "";
      return `${r}	${m}${u}`;
    }), i = this.children.map((d) => d.toString(e + 1)), s = [];
    if (a.length > 0 && s.push(...a), i.length > 0) {
      a.length > 0 && s.push("");
      for (let d = 0; d < i.length; d++) s.push(i[d]), d < i.length - 1 && s.push("");
    }
    const l = s.join(`
`), p = this.type ? this.type + " " : "";
    return `${r}def ${p}"${this.name}"${n}
${r}{
${l}
${r}}`;
  }
}
class nt {
  constructor() {
    this.textureUtils = null;
  }
  setTextureUtils(e) {
    this.textureUtils = e;
  }
  parse(e, r, o, n) {
    this.parseAsync(e, n).then(r).catch(o);
  }
  async parseAsync(e, r = {}) {
    r = Object.assign({ ar: { anchoring: { type: "plane" }, planeAnchoring: { alignment: "horizontal" } }, includeAnchoringProperties: true, onlyVisible: true, quickLookCompatible: false, maxTextureSize: 1024, animations: [], animationFrameRate: 60 }, r);
    const o = /* @__PURE__ */ new Set(), n = {}, a = "model.usda";
    n[a] = null;
    const i = F(e, r.animations);
    r.animationTracks = i;
    const s = new y("Root", "Xform"), l = new y("Scenes", "Scope");
    l.addMetadata("kind", '"sceneLibrary"'), s.addChild(l);
    const p = "Scene", d = new y(p, "Xform");
    d.addMetadata("customData", ["bool preliminary_collidesWithEnvironment = 0", `string sceneName = "${p}"`]), d.addMetadata("sceneName", `"${p}"`), r.includeAnchoringProperties && (d.addProperty(`token preliminary:anchoring:type = "${r.ar.anchoring.type}"`), d.addProperty(`token preliminary:planeAnchoring:alignment = "${r.ar.planeAnchoring.alignment}"`)), l.addChild(d);
    let m;
    const u = {}, f = {};
    e.isScene ? D(e, d, u, o, n, r) : I(e, d, u, o, n, r);
    const M = tt(u, f, r.quickLookCompatible), g = i.size > 0 ? { fps: r.animationFrameRate, endTimeCode: G(r.animations) * r.animationFrameRate } : null;
    m = j(g) + `
` + s.toString() + `

` + M.toString(), n[a] = U(m), m = null;
    for (const P in f) {
      let $ = f[P];
      if ($.isCompressedTexture === true) {
        if (this.textureUtils === null) throw new Error("THREE.USDZExporter: setTextureUtils() must be called to process compressed textures.");
        $ = await this.textureUtils.decompress($);
      }
      const h = N($.image, $.flipY, r.maxTextureSize), x = $.userData.mimeType === "image/jpeg" ? "image/jpeg" : "image/png", T = await new Promise((S) => h.toBlob(S, x));
      n[`textures/Texture_${P}.${A($)}`] = new Uint8Array(await T.arrayBuffer());
    }
    let v = 0;
    for (const P in n) {
      const $ = n[P], h = 34 + P.length;
      v += h;
      const x = v & 63;
      if (x !== 4) {
        const T = 64 - x, S = new Uint8Array(T);
        n[P] = [$, { extra: { 12345: S } }];
      }
      v = $.length;
    }
    return B(n, { level: 0, mtime: /* @__PURE__ */ new Date() });
  }
}
function R(t, e) {
  let r = t.name;
  return r = r.replace(/[^A-Za-z0-9_]/g, ""), /^[0-9]/.test(r) && (r = "_" + r), r === "" && (t.isCamera ? r = "Camera" : r = "Object"), e.has(r) && (r = r + "_" + t.id), e.add(r), r;
}
function A(t) {
  return t.userData.mimeType === "image/jpeg" ? "jpg" : "png";
}
function N(t, e, r) {
  if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof OffscreenCanvas < "u" && t instanceof OffscreenCanvas || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
    const o = r / Math.max(t.width, t.height), n = document.createElement("canvas");
    n.width = t.width * Math.min(1, o), n.height = t.height * Math.min(1, o);
    const a = n.getContext("2d");
    return e === true && (a.translate(0, n.height), a.scale(1, -1)), a.drawImage(t, 0, 0, n.width, n.height), n;
  } else throw new Error("THREE.USDZExporter: No valid image data found. Unable to process texture.");
}
const c = 7;
function j(t = null) {
  return `#usda 1.0
(
	customLayerData = {
		string creator = "Three.js USDZExporter"
	}
	defaultPrim = "Root"
	metersPerUnit = 1
	upAxis = "Y"${t ? `
	startTimeCode = 0
	endTimeCode = ${t.endTimeCode}
	timeCodesPerSecond = ${t.fps}
	framesPerSecond = ${t.fps}` : ""}
)
`;
}
function F(t, e) {
  const r = /* @__PURE__ */ new Map();
  for (let o = 0; o < e.length; o++) {
    const n = e[o];
    for (let a = 0; a < n.tracks.length; a++) {
      const i = n.tracks[a], s = b.parseTrackName(i.name), l = b.findNode(t, s.nodeName);
      if (l == null) continue;
      const p = s.propertyName;
      if (p !== "position" && p !== "quaternion" && p !== "scale") continue;
      let d = r.get(l);
      d === void 0 && (d = {}, r.set(l, d)), d[p] = i;
    }
  }
  return r;
}
function G(t) {
  let e = 0;
  for (let r = 0; r < t.length; r++) t[r].duration > e && (e = t[r].duration);
  return e;
}
function E(t, e, r, o) {
  const n = r.times, a = r.values, i = [];
  for (let s = 0; s < n.length; s++) {
    const l = s * 3;
    i.push(`${(n[s] * o).toPrecision(c)}: (${a[l].toPrecision(c)}, ${a[l + 1].toPrecision(c)}, ${a[l + 2].toPrecision(c)})`);
  }
  return `${e} ${t}.timeSamples = {
	${i.join(`,
	`)},
}`;
}
function Y(t, e) {
  const r = t.times, o = t.values, n = [];
  for (let a = 0; a < r.length; a++) {
    const i = a * 4;
    n.push(`${(r[a] * e).toPrecision(c)}: (${o[i + 3].toPrecision(c)}, ${o[i].toPrecision(c)}, ${o[i + 1].toPrecision(c)}, ${o[i + 2].toPrecision(c)})`);
  }
  return `quatf xformOp:orient.timeSamples = {
	${n.join(`,
	`)},
}`;
}
function D(t, e, r, o, n, a) {
  for (let i = 0, s = t.children.length; i < s; i++) I(t.children[i], e, r, o, n, a);
}
function I(t, e, r, o, n, a) {
  if (t.visible === false && a.onlyVisible === true) return;
  let i;
  if (t.isMesh) {
    const s = t.geometry, l = Array.isArray(t.material), p = l ? t.material : [t.material];
    for (let m = 0; m < p.length; m++) {
      const u = p[m];
      u.isMeshStandardMaterial || console.warn("THREE.USDZExporter: Use MeshStandardMaterial for best results."), u.uuid in r || (r[u.uuid] = u);
    }
    const d = p.map((m) => r[m.uuid]);
    if (l === false) {
      const m = `geometries/Geometry_${s.id}.usda`;
      if (!(m in n)) {
        const u = W(s);
        n[m] = U(j() + `
` + u.toString());
      }
    }
    i = X(t, s, d, o, a);
  } else t.isCamera ? i = ot(t, o, a) : i = H(t, o, a);
  e.addChild(i), D(t, i, r, o, n, a);
}
function Z(t, e, r) {
  const o = r.animationTracks.get(e), n = e.pivot !== null;
  if (!n && o === void 0) {
    const p = V(e.matrix);
    t.addProperty(`matrix4d xformOp:transform = ${p}`), t.addProperty('uniform token[] xformOpOrder = ["xformOp:transform"]');
    return;
  }
  const a = r.animationFrameRate, i = e.position, s = e.quaternion, l = e.scale;
  if (o !== void 0 && o.position !== void 0 ? t.addProperty(E("xformOp:translate", "float3", o.position, a)) : t.addProperty(`float3 xformOp:translate = (${i.x.toPrecision(c)}, ${i.y.toPrecision(c)}, ${i.z.toPrecision(c)})`), n) {
    const p = e.pivot;
    t.addProperty(`float3 xformOp:translate:pivot = (${p.x.toPrecision(c)}, ${p.y.toPrecision(c)}, ${p.z.toPrecision(c)})`);
  }
  o !== void 0 && o.quaternion !== void 0 ? t.addProperty(Y(o.quaternion, a)) : t.addProperty(`quatf xformOp:orient = (${s.w.toPrecision(c)}, ${s.x.toPrecision(c)}, ${s.y.toPrecision(c)}, ${s.z.toPrecision(c)})`), o !== void 0 && o.scale !== void 0 ? t.addProperty(E("xformOp:scale", "float3", o.scale, a)) : t.addProperty(`float3 xformOp:scale = (${l.x.toPrecision(c)}, ${l.y.toPrecision(c)}, ${l.z.toPrecision(c)})`), n ? t.addProperty('uniform token[] xformOpOrder = ["xformOp:translate", "xformOp:translate:pivot", "xformOp:orient", "xformOp:scale", "!invert!xformOp:translate:pivot"]') : t.addProperty('uniform token[] xformOpOrder = ["xformOp:translate", "xformOp:orient", "xformOp:scale"]');
}
function H(t, e, r) {
  const o = R(t, e);
  t.matrix.determinant() < 0 && console.warn("THREE.USDZExporter: USDZ does not support negative scales", t);
  const n = new y(o, "Xform");
  return Z(n, t, r), n;
}
function X(t, e, r, o, n) {
  const a = H(t, o, n);
  return r.length === 1 ? (a.addMetadata("prepend references", `@./geometries/Geometry_${e.id}.usda@</Geometry>`), a.addMetadata("prepend apiSchemas", '["MaterialBindingAPI"]'), a.addProperty(`rel material:binding = </Materials/Material_${r[0].id}>`)) : a.addChild(z(e, r)), a;
}
function V(t) {
  const e = t.elements;
  return `( ${w(e, 0)}, ${w(e, 4)}, ${w(e, 8)}, ${w(e, 12)} )`;
}
function w(t, e) {
  return `(${t[e + 0]}, ${t[e + 1]}, ${t[e + 2]}, ${t[e + 3]})`;
}
function W(t) {
  const e = new y("Geometry"), r = z(t);
  return e.addChild(r), e;
}
function z(t, e = null) {
  const r = "Geometry", o = t.attributes, n = o.position.count, a = new y(r, "Mesh");
  a.addProperty(`int[] faceVertexCounts = [${J(t)}]`), a.addProperty(`int[] faceVertexIndices = [${K(t)}]`), a.addProperty(`normal3f[] normals = [${C(o.normal, n)}]`, ['interpolation = "vertex"']), a.addProperty(`point3f[] points = [${C(o.position, n)}]`);
  for (let s = 0; s < 4; s++) {
    const l = s > 0 ? s : "", p = o["uv" + l];
    p !== void 0 && a.addProperty(`texCoord2f[] primvars:st${l} = [${Q(p)}]`, ['interpolation = "vertex"']);
  }
  const i = o.color;
  if (i !== void 0 && a.addProperty(`color3f[] primvars:displayColor = [${C(i, n)}]`, ['interpolation = "vertex"']), a.addProperty('uniform token subdivisionScheme = "none"'), e !== null) {
    const s = t.groups, l = (t.index !== null ? t.index.count : o.position.count) / 3;
    for (let p = 0; p < s.length; p++) {
      const d = s[p], m = e[d.materialIndex];
      if (m === void 0) continue;
      const u = Math.floor(d.start / 3), f = Math.min(u + Math.floor(d.count / 3), l), M = [];
      for (let v = u; v < f; v++) M.push(v);
      const g = new y(`subset_${p}`, "GeomSubset");
      g.addMetadata("prepend apiSchemas", '["MaterialBindingAPI"]'), g.addProperty('uniform token elementType = "face"'), g.addProperty('uniform token familyName = "materialBind"'), g.addProperty(`int[] indices = [${M.join(", ")}]`), g.addProperty(`rel material:binding = </Materials/Material_${m.id}>`), a.addChild(g);
    }
  }
  return a;
}
function J(t) {
  const e = t.index !== null ? t.index.count : t.attributes.position.count;
  return Array(e / 3).fill(3).join(", ");
}
function K(t) {
  const e = t.index, r = [];
  if (e !== null) for (let o = 0; o < e.count; o++) r.push(e.getX(o));
  else {
    const o = t.attributes.position.count;
    for (let n = 0; n < o; n++) r.push(n);
  }
  return r.join(", ");
}
function C(t, e) {
  if (t === void 0) return console.warn("USDZExporter: Normals missing."), Array(e).fill("(0, 0, 0)").join(", ");
  const r = [];
  for (let o = 0; o < t.count; o++) {
    const n = t.getX(o), a = t.getY(o), i = t.getZ(o);
    r.push(`(${n.toPrecision(c)}, ${a.toPrecision(c)}, ${i.toPrecision(c)})`);
  }
  return r.join(", ");
}
function Q(t) {
  const e = [];
  for (let r = 0; r < t.count; r++) {
    const o = t.getX(r), n = t.getY(r);
    e.push(`(${o.toPrecision(c)}, ${1 - n.toPrecision(c)})`);
  }
  return e.join(", ");
}
function tt(t, e, r = false) {
  const o = new y("Materials");
  for (const n in t) {
    const a = t[n];
    o.addChild(rt(a, e, r));
  }
  return o;
}
function rt(t, e, r = false) {
  const o = new y(`Material_${t.id}`, "Material");
  function n(i, s, l) {
    const p = i.source.id + "_" + i.flipY;
    e[p] = i;
    const d = i.channel > 0 ? "st" + i.channel : "st", m = { 1e3: "repeat", 1001: "clamp", 1002: "mirror" }, u = i.repeat.clone(), f = i.offset.clone(), M = i.rotation, g = Math.sin(M), v = Math.cos(M);
    f.y = 1 - f.y - u.y, r ? (f.x = f.x / u.x, f.y = f.y / u.y, f.x += g / u.x, f.y += v - 1) : (f.x += g * u.x, f.y += (1 - v) * u.y);
    const P = new y(`PrimvarReader_${s}`, "Shader");
    P.addProperty('uniform token info:id = "UsdPrimvarReader_float2"'), P.addProperty("float2 inputs:fallback = (0.0, 0.0)"), P.addProperty(`string inputs:varname = "${d}"`), P.addProperty("float2 outputs:result");
    const $ = new y(`Transform2d_${s}`, "Shader");
    $.addProperty('uniform token info:id = "UsdTransform2d"'), $.addProperty(`float2 inputs:in.connect = </Materials/Material_${t.id}/PrimvarReader_${s}.outputs:result>`), $.addProperty(`float inputs:rotation = ${(M * (180 / Math.PI)).toFixed(c)}`), $.addProperty(`float2 inputs:scale = ${O(u)}`), $.addProperty(`float2 inputs:translation = ${O(f)}`), $.addProperty("float2 outputs:result");
    const h = new y(`Texture_${i.id}_${s}`, "Shader");
    if (h.addProperty('uniform token info:id = "UsdUVTexture"'), h.addProperty(`asset inputs:file = @textures/Texture_${p}.${A(i)}@`), h.addProperty(`float2 inputs:st.connect = </Materials/Material_${t.id}/Transform2d_${s}.outputs:result>`), l !== void 0) {
      const x = s === "diffuse" ? t.opacity : 1;
      h.addProperty(`float4 inputs:scale = ${et(l, x)}`);
    }
    if (s === "normal") {
      const x = t.normalScale.x;
      h.addProperty(`float4 inputs:scale = (${2 * x}, ${2 * x}, 2, 1)`), h.addProperty(`float4 inputs:bias = (${-x}, ${-x}, -1, 0)`);
    }
    return h.addProperty(`token inputs:sourceColorSpace = "${i.colorSpace === q ? "raw" : "sRGB"}"`), h.addProperty(`token inputs:wrapS = "${m[i.wrapS]}"`), h.addProperty(`token inputs:wrapT = "${m[i.wrapT]}"`), h.addProperty("float outputs:r"), h.addProperty("float outputs:g"), h.addProperty("float outputs:b"), h.addProperty("float3 outputs:rgb"), (t.transparent || t.alphaTest > 0) && h.addProperty("float outputs:a"), [P, $, h];
  }
  t.side === L && console.warn("THREE.USDZExporter: USDZ does not support double sided materials", t);
  const a = new y("PreviewSurface", "Shader");
  if (a.addProperty('uniform token info:id = "UsdPreviewSurface"'), t.map !== null ? (a.addProperty(`color3f inputs:diffuseColor.connect = </Materials/Material_${t.id}/Texture_${t.map.id}_diffuse.outputs:rgb>`), t.transparent ? a.addProperty(`float inputs:opacity.connect = </Materials/Material_${t.id}/Texture_${t.map.id}_diffuse.outputs:a>`) : t.alphaTest > 0 && (a.addProperty(`float inputs:opacity.connect = </Materials/Material_${t.id}/Texture_${t.map.id}_diffuse.outputs:a>`), a.addProperty(`float inputs:opacityThreshold = ${t.alphaTest}`)), n(t.map, "diffuse", t.color).forEach((i) => o.addChild(i))) : a.addProperty(`color3f inputs:diffuseColor = ${k(t.color)}`), t.emissive) {
    const i = t.emissiveIntensity ?? 1;
    if (t.emissiveMap) {
      a.addProperty(`color3f inputs:emissiveColor.connect = </Materials/Material_${t.id}/Texture_${t.emissiveMap.id}_emissive.outputs:rgb>`);
      const s = new _(t.emissive.r * i, t.emissive.g * i, t.emissive.b * i);
      n(t.emissiveMap, "emissive", s).forEach((l) => o.addChild(l));
    } else t.emissive.getHex() > 0 && a.addProperty(`color3f inputs:emissiveColor = ${k(t.emissive)}`);
  }
  if (t.normalMap && (a.addProperty(`normal3f inputs:normal.connect = </Materials/Material_${t.id}/Texture_${t.normalMap.id}_normal.outputs:rgb>`), n(t.normalMap, "normal").forEach((i) => o.addChild(i))), t.aoMap) {
    a.addProperty(`float inputs:occlusion.connect = </Materials/Material_${t.id}/Texture_${t.aoMap.id}_occlusion.outputs:r>`);
    const i = t.aoMapIntensity ?? 1, s = new _(i, i, i);
    n(t.aoMap, "occlusion", s).forEach((l) => o.addChild(l));
  }
  if (t.roughnessMap) {
    a.addProperty(`float inputs:roughness.connect = </Materials/Material_${t.id}/Texture_${t.roughnessMap.id}_roughness.outputs:g>`);
    const i = new _(t.roughness, t.roughness, t.roughness);
    n(t.roughnessMap, "roughness", i).forEach((s) => o.addChild(s));
  } else a.addProperty(`float inputs:roughness = ${t.roughness ?? 1}`);
  if (t.metalnessMap) {
    a.addProperty(`float inputs:metallic.connect = </Materials/Material_${t.id}/Texture_${t.metalnessMap.id}_metallic.outputs:b>`);
    const i = new _(t.metalness, t.metalness, t.metalness);
    n(t.metalnessMap, "metallic", i).forEach((s) => o.addChild(s));
  } else a.addProperty(`float inputs:metallic = ${t.metalness ?? 0}`);
  if (t.alphaMap ? (a.addProperty(`float inputs:opacity.connect = </Materials/Material_${t.id}/Texture_${t.alphaMap.id}_opacity.outputs:r>`), a.addProperty("float inputs:opacityThreshold = 0.0001"), n(t.alphaMap, "opacity").forEach((i) => o.addChild(i))) : a.addProperty(`float inputs:opacity = ${t.opacity}`), t.isMeshPhysicalMaterial) {
    if (t.clearcoatMap !== null) {
      a.addProperty(`float inputs:clearcoat.connect = </Materials/Material_${t.id}/Texture_${t.clearcoatMap.id}_clearcoat.outputs:r>`);
      const i = new _(t.clearcoat, t.clearcoat, t.clearcoat);
      n(t.clearcoatMap, "clearcoat", i).forEach((s) => o.addChild(s));
    } else a.addProperty(`float inputs:clearcoat = ${t.clearcoat}`);
    if (t.clearcoatRoughnessMap !== null) {
      a.addProperty(`float inputs:clearcoatRoughness.connect = </Materials/Material_${t.id}/Texture_${t.clearcoatRoughnessMap.id}_clearcoatRoughness.outputs:g>`);
      const i = new _(t.clearcoatRoughness, t.clearcoatRoughness, t.clearcoatRoughness);
      n(t.clearcoatRoughnessMap, "clearcoatRoughness", i).forEach((s) => o.addChild(s));
    } else a.addProperty(`float inputs:clearcoatRoughness = ${t.clearcoatRoughness}`);
    a.addProperty(`float inputs:ior = ${t.ior}`);
  }
  return a.addProperty("int inputs:useSpecularWorkflow = 0"), a.addProperty("token outputs:surface"), o.addChild(a), o.addProperty(`token outputs:surface.connect = </Materials/Material_${t.id}/PreviewSurface.outputs:surface>`), o;
}
function k(t) {
  return `(${t.r}, ${t.g}, ${t.b})`;
}
function et(t, e = 1) {
  return `(${t.r}, ${t.g}, ${t.b}, ${e})`;
}
function O(t) {
  return `(${t.x}, ${t.y})`;
}
function ot(t, e, r) {
  const o = R(t, e);
  t.matrix.determinant() < 0 && console.warn("THREE.USDZExporter: USDZ does not support negative scales", t);
  const n = new y(o, "Camera");
  Z(n, t, r);
  const a = t.isOrthographicCamera ? "orthographic" : "perspective";
  n.addProperty(`token projection = "${a}"`);
  const i = `(${t.near.toPrecision(c)}, ${t.far.toPrecision(c)})`;
  n.addProperty(`float2 clippingRange = ${i}`);
  let s;
  t.isOrthographicCamera ? s = ((Math.abs(t.left) + Math.abs(t.right)) * 10).toPrecision(c) : s = t.getFilmWidth().toPrecision(c), n.addProperty(`float horizontalAperture = ${s}`);
  let l;
  if (t.isOrthographicCamera ? l = ((Math.abs(t.top) + Math.abs(t.bottom)) * 10).toPrecision(c) : l = t.getFilmHeight().toPrecision(c), n.addProperty(`float verticalAperture = ${l}`), t.isPerspectiveCamera) {
    const p = t.getFocalLength().toPrecision(c);
    n.addProperty(`float focalLength = ${p}`);
    const d = t.focus.toPrecision(c);
    n.addProperty(`float focusDistance = ${d}`);
  }
  return n;
}
export {
  nt as USDZExporter
};

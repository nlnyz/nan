import { a1 as te, aw as re, a2 as ne, b4 as oe, ad as le, b5 as J, aT as M, a6 as se, aM as z, aC as q, aD as I, a9 as S, aE as D, a$ as _, b0 as F, b6 as ce, b7 as de, a_ as W, b8 as X, a7 as he, ay as Z, aW as V, a8 as ue, b9 as me, aS as Y, ba as pe, aR as fe, am as be, an as ge, ak as ye, a3 as ke, aA as j, bb as Ae, aX as Q, aQ as Ne, aN as Te, ax as H, as as $, aP as xe, a4 as we, at as ve, bc as Ee, ae as G, af as ee } from "./astral3d-C-LuXrgB.js";
function C(w, t) {
  const e = [], i = w.childNodes;
  for (let s = 0, a = i.length; s < a; s++) {
    const r = i[s];
    r.nodeName === t && e.push(r);
  }
  return e;
}
function Ce(w) {
  return w.length === 0 ? [] : w.trim().split(/\s+/);
}
function v(w) {
  return w.length === 0 ? [] : w.trim().split(/\s+/).map(parseFloat);
}
function K(w) {
  return w.length === 0 ? [] : w.trim().split(/\s+/).map((t) => parseInt(t));
}
function x(w) {
  return w.substring(1);
}
class Ie {
  constructor() {
    this.count = 0;
  }
  generateId() {
    return "three_default_" + this.count++;
  }
  parse(t) {
    if (t.length === 0) return null;
    const e = new DOMParser().parseFromString(t, "application/xml"), i = C(e, "COLLADA")[0], s = e.getElementsByTagName("parsererror")[0];
    if (s !== void 0) {
      const o = C(s, "div")[0];
      let c;
      return o ? c = o.textContent : c = this.parserErrorToText(s), console.error(`THREE.ColladaLoader: Failed to parse collada file.
`, c), null;
    }
    const a = i.getAttribute("version");
    console.debug("THREE.ColladaLoader: File version", a);
    const r = this.parseAsset(C(i, "asset")[0]), n = { animations: {}, clips: {}, controllers: {}, images: {}, effects: {}, materials: {}, cameras: {}, lights: {}, geometries: {}, nodes: {}, visualScenes: {}, kinematicsModels: {}, physicsModels: {}, kinematicsScenes: {}, joints: {} };
    return this.library = n, this.collada = i, this.parseLibrary(i, "library_animations", "animation", this.parseAnimation.bind(this)), this.parseLibrary(i, "library_animation_clips", "animation_clip", this.parseAnimationClip.bind(this)), this.parseLibrary(i, "library_controllers", "controller", this.parseController.bind(this)), this.parseLibrary(i, "library_images", "image", this.parseImage.bind(this)), this.parseLibrary(i, "library_effects", "effect", this.parseEffect.bind(this)), this.parseLibrary(i, "library_materials", "material", this.parseMaterial.bind(this)), this.parseLibrary(i, "library_cameras", "camera", this.parseCamera.bind(this)), this.parseLibrary(i, "library_lights", "light", this.parseLight.bind(this)), this.parseLibrary(i, "library_geometries", "geometry", this.parseGeometry.bind(this)), this.parseLibrary(i, "library_nodes", "node", this.parseNode.bind(this)), this.parseLibrary(i, "library_visual_scenes", "visual_scene", this.parseVisualScene.bind(this)), this.parseLibrary(i, "library_joints", "joint", this.parseLibraryJoint.bind(this)), this.parseLibrary(i, "library_kinematics_models", "kinematics_model", this.parseKinematicsModel.bind(this)), this.parseLibrary(i, "library_physics_models", "physics_model", this.parsePhysicsModel.bind(this)), this.parseLibrary(i, "scene", "instance_kinematics_scene", this.parseKinematicsScene.bind(this)), { library: n, asset: r, collada: i };
  }
  parserErrorToText(t) {
    const e = [], i = [t];
    for (; i.length; ) {
      const s = i.shift();
      s.nodeType === Node.TEXT_NODE ? e.push(s.textContent) : (e.push(`
`), i.push(...s.childNodes));
    }
    return e.join("").trim();
  }
  parseAsset(t) {
    return { unit: this.parseAssetUnit(C(t, "unit")[0]), upAxis: this.parseAssetUpAxis(C(t, "up_axis")[0]) };
  }
  parseAssetUnit(t) {
    return t !== void 0 && t.hasAttribute("meter") === true ? parseFloat(t.getAttribute("meter")) : 1;
  }
  parseAssetUpAxis(t) {
    return t !== void 0 ? t.textContent : "Y_UP";
  }
  parseLibrary(t, e, i, s) {
    const a = C(t, e)[0];
    if (a !== void 0) {
      const r = C(a, i);
      for (let n = 0; n < r.length; n++) s(r[n]);
    }
  }
  parseAnimation(t) {
    const e = { sources: {}, samplers: {}, channels: {} };
    let i = false;
    for (let s = 0, a = t.childNodes.length; s < a; s++) {
      const r = t.childNodes[s];
      if (r.nodeType !== 1) continue;
      let n;
      switch (r.nodeName) {
        case "source":
          n = r.getAttribute("id"), e.sources[n] = this.parseSource(r);
          break;
        case "sampler":
          n = r.getAttribute("id"), e.samplers[n] = this.parseAnimationSampler(r);
          break;
        case "channel":
          n = r.getAttribute("target"), e.channels[n] = this.parseAnimationChannel(r);
          break;
        case "animation":
          this.parseAnimation(r), i = true;
          break;
      }
    }
    i === false && (this.library.animations[t.getAttribute("id") || M.generateUUID()] = e);
  }
  parseAnimationSampler(t) {
    const e = { inputs: {} };
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "input":
          const r = x(a.getAttribute("source")), n = a.getAttribute("semantic");
          e.inputs[n] = r;
          break;
      }
    }
    return e;
  }
  parseAnimationChannel(t) {
    const e = {};
    let i = t.getAttribute("target").split("/");
    const s = i.shift();
    let a = i.shift();
    const r = a.indexOf("(") !== -1, n = a.indexOf(".") !== -1;
    if (n) i = a.split("."), a = i.shift(), e.member = i.shift();
    else if (r) {
      const o = a.split("(");
      a = o.shift();
      for (let c = 0; c < o.length; c++) o[c] = parseInt(o[c].replace(/\)/, ""));
      e.indices = o;
    }
    return e.id = s, e.sid = a, e.arraySyntax = r, e.memberSyntax = n, e.sampler = x(t.getAttribute("source")), e;
  }
  parseAnimationClip(t) {
    const e = { name: t.getAttribute("id") || "default", start: parseFloat(t.getAttribute("start") || 0), end: parseFloat(t.getAttribute("end") || 0), animations: [] };
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "instance_animation":
          e.animations.push(x(a.getAttribute("url")));
          break;
      }
    }
    this.library.clips[t.getAttribute("id")] = e;
  }
  parseController(t) {
    const e = {};
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "skin":
          e.id = x(a.getAttribute("source")), e.skin = this.parseSkin(a);
          break;
        case "morph":
          e.id = x(a.getAttribute("source")), console.warn("THREE.ColladaLoader: Morph target animation not supported yet.");
          break;
      }
    }
    this.library.controllers[t.getAttribute("id")] = e;
  }
  parseSkin(t) {
    const e = { sources: {} };
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "bind_shape_matrix":
          e.bindShapeMatrix = v(a.textContent);
          break;
        case "source":
          const r = a.getAttribute("id");
          e.sources[r] = this.parseSource(a);
          break;
        case "joints":
          e.joints = this.parseJoints(a);
          break;
        case "vertex_weights":
          e.vertexWeights = this.parseVertexWeights(a);
          break;
      }
    }
    return e;
  }
  parseJoints(t) {
    const e = { inputs: {} };
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "input":
          const r = a.getAttribute("semantic"), n = x(a.getAttribute("source"));
          e.inputs[r] = n;
          break;
      }
    }
    return e;
  }
  parseVertexWeights(t) {
    const e = { inputs: {} };
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "input":
          const r = a.getAttribute("semantic"), n = x(a.getAttribute("source")), o = parseInt(a.getAttribute("offset"));
          e.inputs[r] = { id: n, offset: o };
          break;
        case "vcount":
          e.vcount = K(a.textContent);
          break;
        case "v":
          e.v = K(a.textContent);
          break;
      }
    }
    return e;
  }
  parseImage(t) {
    const e = { init_from: C(t, "init_from")[0].textContent };
    this.library.images[t.getAttribute("id")] = e;
  }
  parseEffect(t) {
    const e = {};
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "profile_COMMON":
          e.profile = this.parseEffectProfileCOMMON(a);
          break;
      }
    }
    this.library.effects[t.getAttribute("id")] = e;
  }
  parseEffectProfileCOMMON(t) {
    const e = { surfaces: {}, samplers: {} };
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "newparam":
          this.parseEffectNewparam(a, e);
          break;
        case "technique":
          e.technique = this.parseEffectTechnique(a);
          break;
        case "extra":
          e.extra = this.parseEffectExtra(a);
          break;
      }
    }
    return e;
  }
  parseEffectNewparam(t, e) {
    const i = t.getAttribute("sid");
    for (let s = 0, a = t.childNodes.length; s < a; s++) {
      const r = t.childNodes[s];
      if (r.nodeType === 1) switch (r.nodeName) {
        case "surface":
          e.surfaces[i] = this.parseEffectSurface(r);
          break;
        case "sampler2D":
          e.samplers[i] = this.parseEffectSampler(r);
          break;
      }
    }
  }
  parseEffectSurface(t) {
    const e = {};
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "init_from":
          e.init_from = a.textContent;
          break;
      }
    }
    return e;
  }
  parseEffectSampler(t) {
    const e = {};
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "source":
          e.source = a.textContent;
          break;
      }
    }
    return e;
  }
  parseEffectTechnique(t) {
    const e = {};
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "constant":
        case "lambert":
        case "blinn":
        case "phong":
          e.type = a.nodeName, e.parameters = this.parseEffectParameters(a);
          break;
        case "extra":
          e.extra = this.parseEffectExtra(a);
          break;
      }
    }
    return e;
  }
  parseEffectParameters(t) {
    const e = {};
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "emission":
        case "diffuse":
        case "specular":
        case "bump":
        case "ambient":
        case "shininess":
        case "transparency":
          e[a.nodeName] = this.parseEffectParameter(a);
          break;
        case "transparent":
          e[a.nodeName] = { opaque: a.hasAttribute("opaque") ? a.getAttribute("opaque") : "A_ONE", data: this.parseEffectParameter(a) };
          break;
      }
    }
    return e;
  }
  parseEffectParameter(t) {
    const e = {};
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "color":
          e[a.nodeName] = v(a.textContent);
          break;
        case "float":
          e[a.nodeName] = parseFloat(a.textContent);
          break;
        case "texture":
          e[a.nodeName] = { id: a.getAttribute("texture"), extra: this.parseEffectParameterTexture(a) };
          break;
      }
    }
    return e;
  }
  parseEffectParameterTexture(t) {
    const e = { technique: {} };
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "extra":
          this.parseEffectParameterTextureExtra(a, e);
          break;
      }
    }
    return e;
  }
  parseEffectParameterTextureExtra(t, e) {
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "technique":
          this.parseEffectParameterTextureExtraTechnique(a, e);
          break;
      }
    }
  }
  parseEffectParameterTextureExtraTechnique(t, e) {
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "repeatU":
        case "repeatV":
        case "offsetU":
        case "offsetV":
          e.technique[a.nodeName] = parseFloat(a.textContent);
          break;
        case "wrapU":
        case "wrapV":
          a.textContent.toUpperCase() === "TRUE" ? e.technique[a.nodeName] = 1 : a.textContent.toUpperCase() === "FALSE" ? e.technique[a.nodeName] = 0 : e.technique[a.nodeName] = parseInt(a.textContent);
          break;
        case "bump":
          e[a.nodeName] = this.parseEffectExtraTechniqueBump(a);
          break;
      }
    }
  }
  parseEffectExtra(t) {
    const e = {};
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "technique":
          e.technique = this.parseEffectExtraTechnique(a);
          break;
      }
    }
    return e;
  }
  parseEffectExtraTechnique(t) {
    const e = {};
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "double_sided":
          e[a.nodeName] = parseInt(a.textContent);
          break;
        case "bump":
          e[a.nodeName] = this.parseEffectExtraTechniqueBump(a);
          break;
      }
    }
    return e;
  }
  parseEffectExtraTechniqueBump(t) {
    const e = {};
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "texture":
          e[a.nodeName] = { id: a.getAttribute("texture"), texcoord: a.getAttribute("texcoord"), extra: this.parseEffectParameterTexture(a) };
          break;
      }
    }
    return e;
  }
  parseMaterial(t) {
    const e = { name: t.getAttribute("name") };
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "instance_effect":
          e.url = x(a.getAttribute("url"));
          break;
      }
    }
    this.library.materials[t.getAttribute("id")] = e;
  }
  parseCamera(t) {
    const e = { name: t.getAttribute("name") };
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "optics":
          e.optics = this.parseCameraOptics(a);
          break;
      }
    }
    this.library.cameras[t.getAttribute("id")] = e;
  }
  parseCameraOptics(t) {
    for (let e = 0; e < t.childNodes.length; e++) {
      const i = t.childNodes[e];
      switch (i.nodeName) {
        case "technique_common":
          return this.parseCameraTechnique(i);
      }
    }
    return {};
  }
  parseCameraTechnique(t) {
    const e = {};
    for (let i = 0; i < t.childNodes.length; i++) {
      const s = t.childNodes[i];
      switch (s.nodeName) {
        case "perspective":
        case "orthographic":
          e.technique = s.nodeName, e.parameters = this.parseCameraParameters(s);
          break;
      }
    }
    return e;
  }
  parseCameraParameters(t) {
    const e = {};
    for (let i = 0; i < t.childNodes.length; i++) {
      const s = t.childNodes[i];
      switch (s.nodeName) {
        case "xfov":
        case "yfov":
        case "xmag":
        case "ymag":
        case "znear":
        case "zfar":
        case "aspect_ratio":
          e[s.nodeName] = parseFloat(s.textContent);
          break;
      }
    }
    return e;
  }
  parseLight(t) {
    let e = {};
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "technique_common":
          e = this.parseLightTechnique(a);
          break;
      }
    }
    this.library.lights[t.getAttribute("id")] = e;
  }
  parseLightTechnique(t) {
    const e = {};
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "directional":
        case "point":
        case "spot":
        case "ambient":
          e.technique = a.nodeName, e.parameters = this.parseLightParameters(a);
          break;
      }
    }
    return e;
  }
  parseLightParameters(t) {
    const e = {};
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "color":
          const r = v(a.textContent);
          e.color = new se().fromArray(r), z.colorSpaceToWorking(e.color, q);
          break;
        case "falloff_angle":
          e.falloffAngle = parseFloat(a.textContent);
          break;
        case "quadratic_attenuation":
          const n = parseFloat(a.textContent);
          e.distance = n ? Math.sqrt(1 / n) : 0;
          break;
      }
    }
    return e;
  }
  parseGeometry(t) {
    const e = { name: t.getAttribute("name"), sources: {}, vertices: {}, primitives: [] }, i = C(t, "mesh")[0];
    if (i !== void 0) {
      for (let s = 0; s < i.childNodes.length; s++) {
        const a = i.childNodes[s];
        if (a.nodeType !== 1) continue;
        const r = a.getAttribute("id");
        switch (a.nodeName) {
          case "source":
            e.sources[r] = this.parseSource(a);
            break;
          case "vertices":
            e.vertices = this.parseGeometryVertices(a);
            break;
          case "polygons":
          case "lines":
          case "linestrips":
          case "polylist":
          case "triangles":
            e.primitives.push(this.parseGeometryPrimitive(a));
            break;
        }
      }
      this.library.geometries[t.getAttribute("id")] = e;
    }
  }
  parseSource(t) {
    const e = { array: [], stride: 3 };
    for (let i = 0; i < t.childNodes.length; i++) {
      const s = t.childNodes[i];
      if (s.nodeType === 1) switch (s.nodeName) {
        case "float_array":
          e.array = v(s.textContent);
          break;
        case "Name_array":
          e.array = Ce(s.textContent);
          break;
        case "technique_common":
          const a = C(s, "accessor")[0];
          a !== void 0 && (e.stride = parseInt(a.getAttribute("stride")));
          break;
      }
    }
    return e;
  }
  parseGeometryVertices(t) {
    const e = {};
    for (let i = 0; i < t.childNodes.length; i++) {
      const s = t.childNodes[i];
      s.nodeType === 1 && (e[s.getAttribute("semantic")] = x(s.getAttribute("source")));
    }
    return e;
  }
  parseGeometryPrimitive(t) {
    const e = { type: t.nodeName, material: t.getAttribute("material"), count: parseInt(t.getAttribute("count")), inputs: {}, stride: 0, hasUV: false };
    for (let i = 0, s = t.childNodes.length; i < s; i++) {
      const a = t.childNodes[i];
      if (a.nodeType === 1) switch (a.nodeName) {
        case "input":
          const r = x(a.getAttribute("source")), n = a.getAttribute("semantic"), o = parseInt(a.getAttribute("offset")), c = parseInt(a.getAttribute("set")), l = c > 0 ? n + c : n;
          e.inputs[l] = { id: r, offset: o }, e.stride = Math.max(e.stride, o + 1), n === "TEXCOORD" && (e.hasUV = true);
          break;
        case "vcount":
          e.vcount = K(a.textContent);
          break;
        case "p":
          e.p = K(a.textContent);
          break;
      }
    }
    return e.type === "polygons" && (e.vcount = [e.p.length / e.stride]), e;
  }
  parseLibraryJoint(t) {
    this.library.joints[t.getAttribute("id")] = this.parseKinematicsJoint(t);
  }
  parseKinematicsModel(t) {
    const e = { name: t.getAttribute("name") || "", joints: {}, links: [] };
    for (let i = 0; i < t.childNodes.length; i++) {
      const s = t.childNodes[i];
      if (s.nodeType === 1) switch (s.nodeName) {
        case "technique_common":
          this.parseKinematicsTechniqueCommon(s, e);
          break;
      }
    }
    this.library.kinematicsModels[t.getAttribute("id")] = e;
  }
  parseKinematicsTechniqueCommon(t, e) {
    for (let i = 0; i < t.childNodes.length; i++) {
      const s = t.childNodes[i];
      if (s.nodeType === 1) switch (s.nodeName) {
        case "joint":
          e.joints[s.getAttribute("sid")] = this.parseKinematicsJoint(s);
          break;
        case "instance_joint":
          e.joints[s.getAttribute("sid")] = this.library.joints[x(s.getAttribute("url"))];
          break;
        case "link":
          e.links.push(this.parseKinematicsLink(s));
          break;
      }
    }
  }
  parseKinematicsJoint(t) {
    let e;
    for (let i = 0; i < t.childNodes.length; i++) {
      const s = t.childNodes[i];
      if (s.nodeType === 1) switch (s.nodeName) {
        case "prismatic":
        case "revolute":
          e = this.parseKinematicsJointParameter(s);
          break;
      }
    }
    return e;
  }
  parseKinematicsJointParameter(t) {
    const e = { sid: t.getAttribute("sid"), name: t.getAttribute("name") || "", axis: new I(), limits: { min: 0, max: 0 }, type: t.nodeName, static: false, zeroPosition: 0, middlePosition: 0 };
    for (let i = 0; i < t.childNodes.length; i++) {
      const s = t.childNodes[i];
      if (s.nodeType === 1) switch (s.nodeName) {
        case "axis":
          const a = v(s.textContent);
          e.axis.fromArray(a);
          break;
        case "limits":
          const r = s.getElementsByTagName("max")[0], n = s.getElementsByTagName("min")[0];
          e.limits.max = parseFloat(r.textContent), e.limits.min = parseFloat(n.textContent);
          break;
      }
    }
    return e.limits.min >= e.limits.max && (e.static = true), e.middlePosition = (e.limits.min + e.limits.max) / 2, e;
  }
  parseKinematicsLink(t) {
    const e = { sid: t.getAttribute("sid"), name: t.getAttribute("name") || "", attachments: [], transforms: [] };
    for (let i = 0; i < t.childNodes.length; i++) {
      const s = t.childNodes[i];
      if (s.nodeType === 1) switch (s.nodeName) {
        case "attachment_full":
          e.attachments.push(this.parseKinematicsAttachment(s));
          break;
        case "matrix":
        case "translate":
        case "rotate":
          e.transforms.push(this.parseKinematicsTransform(s));
          break;
      }
    }
    return e;
  }
  parseKinematicsAttachment(t) {
    const e = { joint: t.getAttribute("joint").split("/").pop(), transforms: [], links: [] };
    for (let i = 0; i < t.childNodes.length; i++) {
      const s = t.childNodes[i];
      if (s.nodeType === 1) switch (s.nodeName) {
        case "link":
          e.links.push(this.parseKinematicsLink(s));
          break;
        case "matrix":
        case "translate":
        case "rotate":
          e.transforms.push(this.parseKinematicsTransform(s));
          break;
      }
    }
    return e;
  }
  parseKinematicsTransform(t) {
    const e = { type: t.nodeName }, i = v(t.textContent);
    switch (e.type) {
      case "matrix":
        e.obj = new S(), e.obj.fromArray(i).transpose();
        break;
      case "translate":
        e.obj = new I(), e.obj.fromArray(i);
        break;
      case "rotate":
        e.obj = new I(), e.obj.fromArray(i), e.angle = M.degToRad(i[3]);
        break;
    }
    return e;
  }
  parsePhysicsModel(t) {
    const e = { name: t.getAttribute("name") || "", rigidBodies: {} };
    for (let i = 0; i < t.childNodes.length; i++) {
      const s = t.childNodes[i];
      if (s.nodeType === 1) switch (s.nodeName) {
        case "rigid_body":
          e.rigidBodies[s.getAttribute("name")] = {}, this.parsePhysicsRigidBody(s, e.rigidBodies[s.getAttribute("name")]);
          break;
      }
    }
    this.library.physicsModels[t.getAttribute("id")] = e;
  }
  parsePhysicsRigidBody(t, e) {
    for (let i = 0; i < t.childNodes.length; i++) {
      const s = t.childNodes[i];
      if (s.nodeType === 1) switch (s.nodeName) {
        case "technique_common":
          this.parsePhysicsTechniqueCommon(s, e);
          break;
      }
    }
  }
  parsePhysicsTechniqueCommon(t, e) {
    for (let i = 0; i < t.childNodes.length; i++) {
      const s = t.childNodes[i];
      if (s.nodeType === 1) switch (s.nodeName) {
        case "inertia":
          e.inertia = v(s.textContent);
          break;
        case "mass":
          e.mass = v(s.textContent)[0];
          break;
      }
    }
  }
  parseKinematicsScene(t) {
    const e = { bindJointAxis: [] };
    for (let i = 0; i < t.childNodes.length; i++) {
      const s = t.childNodes[i];
      if (s.nodeType === 1) switch (s.nodeName) {
        case "bind_joint_axis":
          e.bindJointAxis.push(this.parseKinematicsBindJointAxis(s));
          break;
      }
    }
    this.library.kinematicsScenes[x(t.getAttribute("url"))] = e;
  }
  parseKinematicsBindJointAxis(t) {
    const e = { target: t.getAttribute("target").split("/").pop() };
    for (let i = 0; i < t.childNodes.length; i++) {
      const s = t.childNodes[i];
      if (s.nodeType === 1) switch (s.nodeName) {
        case "axis":
          const a = s.getElementsByTagName("param")[0];
          e.axis = a.textContent;
          const r = e.axis.split("inst_").pop().split("axis")[0];
          e.jointIndex = r.substring(0, r.length - 1);
          break;
      }
    }
    return e;
  }
  prepareNodes(t) {
    const e = t.getElementsByTagName("node");
    for (let i = 0; i < e.length; i++) {
      const s = e[i];
      s.hasAttribute("id") === false && s.setAttribute("id", this.generateId());
    }
  }
  parseNode(t) {
    const e = new S(), i = new I(), s = { name: t.getAttribute("name") || "", type: t.getAttribute("type"), id: t.getAttribute("id"), sid: t.getAttribute("sid"), matrix: new S(), nodes: [], instanceCameras: [], instanceControllers: [], instanceLights: [], instanceGeometries: [], instanceNodes: [], transforms: {}, transformData: {}, transformOrder: [] };
    for (let a = 0; a < t.childNodes.length; a++) {
      const r = t.childNodes[a];
      if (r.nodeType !== 1) continue;
      let n;
      switch (r.nodeName) {
        case "node":
          s.nodes.push(r.getAttribute("id")), this.parseNode(r);
          break;
        case "instance_camera":
          s.instanceCameras.push(x(r.getAttribute("url")));
          break;
        case "instance_controller":
          s.instanceControllers.push(this.parseNodeInstance(r));
          break;
        case "instance_light":
          s.instanceLights.push(x(r.getAttribute("url")));
          break;
        case "instance_geometry":
          s.instanceGeometries.push(this.parseNodeInstance(r));
          break;
        case "instance_node":
          s.instanceNodes.push(x(r.getAttribute("url")));
          break;
        case "matrix":
          n = v(r.textContent), s.matrix.multiply(e.fromArray(n).transpose());
          {
            const o = r.getAttribute("sid");
            s.transforms[o] = r.nodeName, s.transformData[o] = { type: "matrix", array: n }, s.transformOrder.push(o);
          }
          break;
        case "translate":
          n = v(r.textContent), i.fromArray(n), s.matrix.multiply(e.makeTranslation(i.x, i.y, i.z));
          {
            const o = r.getAttribute("sid");
            s.transforms[o] = r.nodeName, s.transformData[o] = { type: "translate", x: n[0], y: n[1], z: n[2] }, s.transformOrder.push(o);
          }
          break;
        case "rotate":
          n = v(r.textContent);
          {
            const o = M.degToRad(n[3]);
            s.matrix.multiply(e.makeRotationAxis(i.fromArray(n), o));
            const c = r.getAttribute("sid");
            s.transforms[c] = r.nodeName, s.transformData[c] = { type: "rotate", axis: [n[0], n[1], n[2]], angle: n[3] }, s.transformOrder.push(c);
          }
          break;
        case "scale":
          n = v(r.textContent), s.matrix.scale(i.fromArray(n));
          {
            const o = r.getAttribute("sid");
            s.transforms[o] = r.nodeName, s.transformData[o] = { type: "scale", x: n[0], y: n[1], z: n[2] }, s.transformOrder.push(o);
          }
          break;
      }
    }
    return this.hasNode(s.id) ? console.warn("THREE.ColladaLoader: There is already a node with ID %s. Exclude current node from further processing.", s.id) : this.library.nodes[s.id] = s, s;
  }
  parseNodeInstance(t) {
    const e = { id: x(t.getAttribute("url")), materials: {}, skeletons: [] };
    for (let i = 0; i < t.childNodes.length; i++) {
      const s = t.childNodes[i];
      switch (s.nodeName) {
        case "bind_material":
          const a = s.getElementsByTagName("instance_material");
          for (let r = 0; r < a.length; r++) {
            const n = a[r], o = n.getAttribute("symbol"), c = n.getAttribute("target");
            e.materials[o] = x(c);
          }
          break;
        case "skeleton":
          e.skeletons.push(x(s.textContent));
          break;
      }
    }
    return e;
  }
  parseVisualScene(t) {
    const e = { name: t.getAttribute("name"), children: [] };
    this.prepareNodes(t);
    const i = C(t, "node");
    for (let s = 0; s < i.length; s++) e.children.push(this.parseNode(i[s]));
    this.library.visualScenes[t.getAttribute("id")] = e;
  }
  hasNode(t) {
    return this.library.nodes[t] !== void 0;
  }
}
class Le {
  constructor(t, e, i, s) {
    this.library = t, this.collada = e, this.textureLoader = i, this.tgaLoader = s, this.tempColor = new se(), this.animations = [], this.kinematics = {}, this.position = new I(), this.scale = new I(), this.quaternion = new D(), this.matrix = new S(), this.deferredPivotAnimations = {}, this.transformNodes = {};
  }
  compose() {
    const t = this.library;
    this.buildLibrary(t.animations, this.buildAnimation.bind(this)), this.buildLibrary(t.clips, this.buildAnimationClip.bind(this)), this.buildLibrary(t.controllers, this.buildController.bind(this)), this.buildLibrary(t.images, this.buildImage.bind(this)), this.buildLibrary(t.effects, this.buildEffect.bind(this)), this.buildLibrary(t.materials, this.buildMaterial.bind(this)), this.buildLibrary(t.cameras, this.buildCamera.bind(this)), this.buildLibrary(t.lights, this.buildLight.bind(this)), this.buildLibrary(t.geometries, this.buildGeometry.bind(this)), this.buildLibrary(t.visualScenes, this.buildVisualScene.bind(this)), this.setupAnimations(), this.setupKinematics();
    const e = this.parseScene(C(this.collada, "scene")[0]);
    return e.animations = this.animations, { scene: e, animations: this.animations, kinematics: this.kinematics };
  }
  buildLibrary(t, e) {
    for (const i in t) {
      const s = t[i];
      s.build = e(t[i]);
    }
  }
  getBuild(t, e) {
    return t.build !== void 0 || (t.build = e(t)), t.build;
  }
  isEmpty(t) {
    return Object.keys(t).length === 0;
  }
  buildAnimation(t) {
    const e = [], i = t.channels, s = t.samplers, a = t.sources, r = this.aggregateAnimationChannels(i, s, a);
    for (const n in r) {
      const o = this.library.nodes[n];
      if (!o) continue;
      const c = r[n];
      if (this.hasPivotTransforms(o)) this.collectDeferredPivotAnimation(n, c);
      else {
        const l = this.getNode(n);
        let h = false;
        for (const d in c) {
          const u = o.transforms[d], f = o.transformData[d], m = c[d];
          switch (u) {
            case "matrix":
              this.buildMatrixTracks(l, m, o, e);
              break;
            case "translate":
              this.buildTranslateTrack(l, m, f, e);
              break;
            case "rotate":
              h || (this.buildRotateTrack(l, d, m, f, o, e), h = true);
              break;
            case "scale":
              this.buildScaleTrack(l, m, f, e);
              break;
          }
        }
      }
    }
    return e;
  }
  collectDeferredPivotAnimation(t, e) {
    this.deferredPivotAnimations[t] || (this.deferredPivotAnimations[t] = {});
    const i = this.deferredPivotAnimations[t];
    for (const s in e) {
      i[s] || (i[s] = {});
      for (const a in e[s]) i[s][a] = e[s][a];
    }
  }
  hasPivotTransforms(t) {
    const e = ["rotatePivot", "rotatePivotInverse", "rotatePivotTranslation", "scalePivot", "scalePivotInverse", "scalePivotTranslation"];
    for (const i of e) if (t.transforms[i] !== void 0) return true;
    return false;
  }
  getAnimation(t) {
    return this.getBuild(this.library.animations[t], this.buildAnimation.bind(this));
  }
  aggregateAnimationChannels(t, e, i) {
    const s = {};
    for (const a in t) {
      if (!t.hasOwnProperty(a)) continue;
      const r = t[a], n = e[r.sampler], o = n.inputs.INPUT, c = n.inputs.OUTPUT, l = i[o], h = i[c], d = n.inputs.INTERPOLATION, u = n.inputs.IN_TANGENT, f = n.inputs.OUT_TANGENT, m = d ? i[d] : null, p = u ? i[u] : null, b = f ? i[f] : null, g = r.id, k = r.sid, y = r.member || "default";
      s[g] || (s[g] = {}), s[g][k] || (s[g][k] = {}), s[g][k][y] = { times: l.array, values: h.array, stride: h.stride, arraySyntax: r.arraySyntax, indices: r.indices, interpolation: m ? m.array : null, inTangent: p ? p.array : null, outTangent: b ? b.array : null, inTangentStride: p ? p.stride : 0, outTangentStride: b ? b.stride : 0 };
    }
    return s;
  }
  buildMatrixTracks(t, e, i, s) {
    const a = i.matrix.clone().transpose(), r = {};
    for (const c in e) {
      const l = e[c], h = l.times, d = l.values, u = l.stride;
      for (let f = 0, m = h.length; f < m; f++) {
        const p = h[f], b = f * u;
        if (r[p] === void 0 && (r[p] = {}), l.arraySyntax === true) {
          const g = d[b], k = l.indices[0] + 4 * l.indices[1];
          r[p][k] = g;
        } else for (let g = 0; g < u; g++) r[p][g] = d[b + g];
      }
    }
    const n = this.prepareAnimationData(r, a), o = { name: t.uuid, keyframes: n };
    this.createKeyframeTracks(o, s);
  }
  buildTranslateTrack(t, e, i, s) {
    if (e.default && e.default.stride === 3) {
      const c = e.default, l = Array.from(c.times), h = Array.from(c.values), d = new _(t.uuid + ".position", l, h), u = this.getInterpolationInfo(e);
      this.applyInterpolation(d, u, e), s.push(d);
      return;
    }
    const a = this.getTimesForAllAxes(e);
    if (a.length === 0) return;
    const r = [], n = this.getInterpolationInfo(e);
    for (let c = 0; c < a.length; c++) {
      const l = a[c], h = this.getValueAtTime(e.X, l, i.x), d = this.getValueAtTime(e.Y, l, i.y), u = this.getValueAtTime(e.Z, l, i.z);
      r.push(h, d, u);
    }
    const o = new _(t.uuid + ".position", a, r);
    this.applyInterpolation(o, n), s.push(o);
  }
  buildRotateTrack(t, e, i, s, a, r) {
    const n = i.ANGLE || i.default;
    if (!n) return;
    const o = Array.from(n.times);
    if (o.length === 0) return;
    const c = [];
    for (const p of a.transformOrder) if (a.transforms[p] === "rotate") {
      const b = a.transformData[p];
      c.push({ sid: p, axis: new I(b.axis[0], b.axis[1], b.axis[2]), defaultAngle: b.angle });
    }
    const l = new D(), h = new D(), d = new D(), u = [], f = this.getInterpolationInfo(i);
    for (let p = 0; p < o.length; p++) {
      const b = o[p];
      l.identity();
      for (const g of c) {
        let k;
        g.sid === e ? k = this.getValueAtTime(n, b, g.defaultAngle) : k = g.defaultAngle;
        const y = M.degToRad(k);
        d.setFromAxisAngle(g.axis, y), l.multiply(d);
      }
      p > 0 && h.dot(l) < 0 && (l.x = -l.x, l.y = -l.y, l.z = -l.z, l.w = -l.w), h.copy(l), u.push(l.x, l.y, l.z, l.w);
    }
    const m = new F(t.uuid + ".quaternion", o, u);
    this.applyInterpolation(m, f), r.push(m);
  }
  buildScaleTrack(t, e, i, s) {
    if (e.default && e.default.stride === 3) {
      const c = e.default, l = Array.from(c.times), h = Array.from(c.values), d = new _(t.uuid + ".scale", l, h), u = this.getInterpolationInfo(e);
      this.applyInterpolation(d, u, e), s.push(d);
      return;
    }
    const a = this.getTimesForAllAxes(e);
    if (a.length === 0) return;
    const r = [], n = this.getInterpolationInfo(e);
    for (let c = 0; c < a.length; c++) {
      const l = a[c], h = this.getValueAtTime(e.X, l, i.x), d = this.getValueAtTime(e.Y, l, i.y), u = this.getValueAtTime(e.Z, l, i.z);
      r.push(h, d, u);
    }
    const o = new _(t.uuid + ".scale", a, r);
    this.applyInterpolation(o, n), s.push(o);
  }
  getTimesForAllAxes(t) {
    let e = [];
    return t.X && (e = e.concat(Array.from(t.X.times))), t.Y && (e = e.concat(Array.from(t.Y.times))), t.Z && (e = e.concat(Array.from(t.Z.times))), t.ANGLE && (e = e.concat(Array.from(t.ANGLE.times))), t.default && (e = e.concat(Array.from(t.default.times))), e = [...new Set(e)].sort((i, s) => i - s), e;
  }
  getValueAtTime(t, e, i) {
    if (!t) return i;
    const s = t.times, a = t.values, r = t.interpolation;
    for (let n = 0; n < s.length; n++) {
      if (s[n] === e) return a[n];
      if (s[n] > e) {
        if (n === 0) return a[0];
        const o = n - 1, c = n, l = s[o], h = s[c], d = a[o], u = a[c], f = r ? r[o] : "LINEAR";
        if (f === "STEP") return d;
        if (f === "BEZIER" && t.inTangent && t.outTangent) return this.evaluateBezierComponent(t, o, c, l, h, e);
        {
          const m = (e - l) / (h - l);
          return d + m * (u - d);
        }
      }
    }
    return a[a.length - 1];
  }
  evaluateBezierComponent(t, e, i, s, a, r) {
    const n = t.values, o = t.inTangent, c = t.outTangent, l = t.inTangentStride || 1, h = n[e], d = n[i];
    let u, f, m, p;
    l === 2 ? (u = c[e * 2], f = c[e * 2 + 1], m = o[i * 2], p = o[i * 2 + 1]) : (u = s + (a - s) / 3, f = c[e], m = a - (a - s) / 3, p = o[i]);
    let b = (r - s) / (a - s);
    for (let A = 0; A < 8; A++) {
      const E = b * b, B = E * b, N = 1 - b, L = N * N, P = L * N * s + 3 * L * b * u + 3 * N * E * m + B * a, O = 3 * L * (u - s) + 6 * N * b * (m - u) + 3 * E * (a - m);
      if (Math.abs(O) < 1e-10) break;
      const R = P - r;
      if (Math.abs(R) < 1e-10) break;
      b = b - R / O, b = Math.max(0, Math.min(1, b));
    }
    const g = b * b, k = g * b, y = 1 - b, T = y * y;
    return T * y * h + 3 * T * b * f + 3 * y * g * p + k * d;
  }
  getInterpolationInfo(t) {
    const e = ["X", "Y", "Z", "ANGLE", "default"];
    let i = null, s = true;
    for (const a of e) {
      const r = t[a];
      if (!r || !r.interpolation) continue;
      const n = r.interpolation;
      for (let o = 0; o < n.length; o++) {
        const c = n[o];
        i === null ? i = c : c !== i && (s = false);
      }
    }
    return { type: i || "LINEAR", uniform: s };
  }
  applyInterpolation(t, e, i = null) {
    if (e.type === "STEP" && e.uniform) t.setInterpolation(ce);
    else if (e.type === "BEZIER" && e.uniform && i) {
      const s = i.default;
      s && s.inTangent && s.outTangent && (t.setInterpolation(de), t.settings = { inTangents: new Float32Array(s.inTangent), outTangents: new Float32Array(s.outTangent) });
    }
  }
  prepareAnimationData(t, e) {
    const i = [];
    for (const s in t) i.push({ time: parseFloat(s), value: t[s] });
    i.sort((s, a) => s.time - a.time);
    for (let s = 0; s < 16; s++) this.transformAnimationData(i, s, e.elements[s]);
    return i;
  }
  createKeyframeTracks(t, e) {
    const i = t.keyframes, s = t.name, a = [], r = [], n = [], o = [], c = this.position, l = this.quaternion, h = this.scale, d = this.matrix;
    for (let u = 0, f = i.length; u < f; u++) {
      const m = i[u], p = m.time, b = m.value;
      d.fromArray(b).transpose(), d.decompose(c, l, h), a.push(p), r.push(c.x, c.y, c.z), n.push(l.x, l.y, l.z, l.w), o.push(h.x, h.y, h.z);
    }
    return r.length > 0 && e.push(new _(s + ".position", a, r)), n.length > 0 && e.push(new F(s + ".quaternion", a, n)), o.length > 0 && e.push(new _(s + ".scale", a, o)), e;
  }
  transformAnimationData(t, e, i) {
    let s, a = true, r, n;
    for (r = 0, n = t.length; r < n; r++) s = t[r], s.value[e] === void 0 ? s.value[e] = null : a = false;
    if (a === true) for (r = 0, n = t.length; r < n; r++) s = t[r], s.value[e] = i;
    else this.createMissingKeyframes(t, e);
  }
  createMissingKeyframes(t, e) {
    let i, s;
    for (let a = 0, r = t.length; a < r; a++) {
      const n = t[a];
      if (n.value[e] === null) {
        if (i = this.getPrev(t, a, e), s = this.getNext(t, a, e), i === null) {
          n.value[e] = s.value[e];
          continue;
        }
        if (s === null) {
          n.value[e] = i.value[e];
          continue;
        }
        this.interpolate(n, i, s, e);
      }
    }
  }
  getPrev(t, e, i) {
    for (; e >= 0; ) {
      const s = t[e];
      if (s.value[i] !== null) return s;
      e--;
    }
    return null;
  }
  getNext(t, e, i) {
    for (; e < t.length; ) {
      const s = t[e];
      if (s.value[i] !== null) return s;
      e++;
    }
    return null;
  }
  interpolate(t, e, i, s) {
    if (i.time - e.time === 0) {
      t.value[s] = e.value[s];
      return;
    }
    t.value[s] = (t.time - e.time) * (i.value[s] - e.value[s]) / (i.time - e.time) + e.value[s];
  }
  buildAnimationClip(t) {
    const e = [], i = t.name, s = t.end - t.start || -1, a = t.animations;
    for (let r = 0, n = a.length; r < n; r++) {
      const o = this.getAnimation(a[r]);
      for (let c = 0, l = o.length; c < l; c++) e.push(o[c]);
    }
    return new W(i, s, e);
  }
  getAnimationClip(t) {
    return this.getBuild(this.library.clips[t], this.buildAnimationClip.bind(this));
  }
  buildController(t) {
    const e = { id: t.id }, i = this.library.geometries[e.id];
    return t.skin !== void 0 && (e.skin = this.buildSkin(t.skin), i.sources.skinIndices = e.skin.indices, i.sources.skinWeights = e.skin.weights), e;
  }
  buildSkin(t) {
    const e = { joints: [], indices: { array: [], stride: 4 }, weights: { array: [], stride: 4 } }, i = t.sources, s = t.vertexWeights, a = s.vcount, r = s.v, n = s.inputs.JOINT.offset, o = s.inputs.WEIGHT.offset, c = t.sources[t.joints.inputs.JOINT], l = t.sources[t.joints.inputs.INV_BIND_MATRIX], h = i[s.inputs.WEIGHT.id].array;
    let d = 0, u, f, m;
    for (u = 0, m = a.length; u < m; u++) {
      const b = a[u], g = [];
      for (f = 0; f < b; f++) {
        const k = r[d + n], y = r[d + o], T = h[y];
        g.push({ index: k, weight: T }), d += 2;
      }
      for (g.sort(p), f = 0; f < 4; f++) {
        const k = g[f];
        k !== void 0 ? (e.indices.array.push(k.index), e.weights.array.push(k.weight)) : (e.indices.array.push(0), e.weights.array.push(0));
      }
    }
    for (t.bindShapeMatrix ? e.bindMatrix = new S().fromArray(t.bindShapeMatrix).transpose() : e.bindMatrix = new S().identity(), u = 0, m = c.array.length; u < m; u++) {
      const b = c.array[u], g = new S().fromArray(l.array, u * l.stride).transpose();
      e.joints.push({ name: b, boneInverse: g });
    }
    return e;
    function p(b, g) {
      return g.weight - b.weight;
    }
  }
  getController(t) {
    return this.getBuild(this.library.controllers[t], this.buildController.bind(this));
  }
  buildImage(t) {
    return t.build !== void 0 ? t.build : t.init_from;
  }
  getImage(t) {
    const e = this.library.images[t];
    return e !== void 0 ? this.getBuild(e, this.buildImage.bind(this)) : (console.warn("THREE.ColladaLoader: Couldn't find image with ID:", t), null);
  }
  buildEffect(t) {
    return t;
  }
  getEffect(t) {
    return this.getBuild(this.library.effects[t], this.buildEffect.bind(this));
  }
  getTextureLoader(t) {
    let e, i = t.slice((t.lastIndexOf(".") - 1 >>> 0) + 2);
    switch (i = i.toLowerCase(), i) {
      case "tga":
        e = this.tgaLoader;
        break;
      default:
        e = this.textureLoader;
    }
    return e;
  }
  buildMaterial(t) {
    const e = this.getEffect(t.url), i = e.profile.technique;
    let s;
    switch (i.type) {
      case "phong":
      case "blinn":
        s = new Z();
        break;
      case "lambert":
        s = new he();
        break;
      default:
        s = new X();
        break;
    }
    s.name = t.name || "";
    const a = this;
    function r(l, h = null) {
      const d = e.profile.samplers[l.id];
      let u = null;
      if (d !== void 0) {
        const f = e.profile.surfaces[d.source];
        u = a.getImage(f.init_from);
      } else console.warn("THREE.ColladaLoader: Undefined sampler. Access image directly (see #12530)."), u = a.getImage(l.id);
      if (u !== null) {
        const f = a.getTextureLoader(u);
        if (f !== void 0) {
          const m = f.load(u), p = l.extra;
          if (p !== void 0 && p.technique !== void 0 && a.isEmpty(p.technique) === false) {
            const b = p.technique;
            m.wrapS = b.wrapU ? G : ee, m.wrapT = b.wrapV ? G : ee, m.offset.set(b.offsetU || 0, b.offsetV || 0), m.repeat.set(b.repeatU || 1, b.repeatV || 1);
          } else m.wrapS = G, m.wrapT = G;
          return h !== null && (m.colorSpace = h), m;
        } else return console.warn("THREE.ColladaLoader: Loader for texture %s not found.", u), null;
      } else return console.warn("THREE.ColladaLoader: Couldn't create texture with ID:", l.id), null;
    }
    const n = i.parameters;
    for (const l in n) {
      const h = n[l];
      switch (l) {
        case "diffuse":
          h.color && s.color.fromArray(h.color), h.texture && (s.map = r(h.texture, q));
          break;
        case "specular":
          h.color && s.specular && s.specular.fromArray(h.color), h.texture && (s.specularMap = r(h.texture));
          break;
        case "bump":
          h.texture && (s.normalMap = r(h.texture));
          break;
        case "ambient":
          h.texture && (s.lightMap = r(h.texture, q));
          break;
        case "shininess":
          h.float && s.shininess && (s.shininess = h.float);
          break;
        case "emission":
          h.color && s.emissive && s.emissive.fromArray(h.color), h.texture && (s.emissiveMap = r(h.texture, q));
          break;
      }
    }
    z.colorSpaceToWorking(s.color, q), s.specular && z.colorSpaceToWorking(s.specular, q), s.emissive && z.colorSpaceToWorking(s.emissive, q);
    let o = n.transparent, c = n.transparency;
    if (c === void 0 && o && (c = { float: 1 }), o === void 0 && c && (o = { opaque: "A_ONE", data: { color: [1, 1, 1, 1] } }), o && c) if (o.data.texture) s.transparent = true;
    else {
      const l = o.data.color;
      switch (o.opaque) {
        case "A_ONE":
          s.opacity = l[3] * c.float;
          break;
        case "RGB_ZERO":
          s.opacity = 1 - l[0] * c.float;
          break;
        case "A_ZERO":
          s.opacity = 1 - l[3] * c.float;
          break;
        case "RGB_ONE":
          s.opacity = l[0] * c.float;
          break;
        default:
          console.warn('THREE.ColladaLoader: Invalid opaque type "%s" of transparent tag.', o.opaque);
      }
      s.opacity < 1 && (s.transparent = true);
    }
    if (i.extra !== void 0 && i.extra.technique !== void 0) {
      const l = i.extra.technique;
      for (const h in l) {
        const d = l[h];
        switch (h) {
          case "double_sided":
            s.side = d === 1 ? ue : me;
            break;
          case "bump":
            s.normalMap = r(d.texture), s.normalScale = new V(1, 1);
            break;
        }
      }
    }
    return s;
  }
  getMaterial(t) {
    return this.getBuild(this.library.materials[t], this.buildMaterial.bind(this));
  }
  buildCamera(t) {
    let e;
    switch (t.optics.technique) {
      case "perspective":
        e = new Y(t.optics.parameters.yfov, t.optics.parameters.aspect_ratio, t.optics.parameters.znear, t.optics.parameters.zfar);
        break;
      case "orthographic":
        let i = t.optics.parameters.ymag, s = t.optics.parameters.xmag;
        const a = t.optics.parameters.aspect_ratio;
        s = s === void 0 ? i * a : s, i = i === void 0 ? s / a : i, s *= 0.5, i *= 0.5, e = new pe(-s, s, i, -i, t.optics.parameters.znear, t.optics.parameters.zfar);
        break;
      default:
        e = new Y();
        break;
    }
    return e.name = t.name || "", e;
  }
  getCamera(t) {
    const e = this.library.cameras[t];
    return e !== void 0 ? this.getBuild(e, this.buildCamera.bind(this)) : (console.warn("THREE.ColladaLoader: Couldn't find camera with ID:", t), null);
  }
  buildLight(t) {
    let e;
    switch (t.technique) {
      case "directional":
        e = new ye();
        break;
      case "point":
        e = new ge();
        break;
      case "spot":
        e = new be();
        break;
      case "ambient":
        e = new fe();
        break;
    }
    return t.parameters.color && e.color.copy(t.parameters.color), t.parameters.distance && (e.distance = t.parameters.distance), t.parameters.falloffAngle && (e.angle = M.degToRad(t.parameters.falloffAngle)), e;
  }
  getLight(t) {
    const e = this.library.lights[t];
    return e !== void 0 ? this.getBuild(e, this.buildLight.bind(this)) : (console.warn("THREE.ColladaLoader: Couldn't find light with ID:", t), null);
  }
  groupPrimitives(t) {
    const e = {};
    for (let i = 0; i < t.length; i++) {
      const s = t[i];
      e[s.type] === void 0 && (e[s.type] = []), e[s.type].push(s);
    }
    return e;
  }
  checkUVCoordinates(t) {
    let e = 0;
    for (let i = 0, s = t.length; i < s; i++) t[i].hasUV === true && e++;
    e > 0 && e < t.length && (t.uvsNeedsFix = true);
  }
  buildGeometry(t) {
    const e = {}, i = t.sources, s = t.vertices, a = t.primitives;
    if (a.length === 0) return {};
    const r = this.groupPrimitives(a);
    for (const n in r) {
      const o = r[n];
      this.checkUVCoordinates(o), e[n] = this.buildGeometryType(o, i, s);
    }
    return e;
  }
  buildGeometryType(t, e, i) {
    const s = {}, a = { array: [], stride: 0 }, r = { array: [], stride: 0 }, n = { array: [], stride: 0 }, o = { array: [], stride: 0 }, c = { array: [], stride: 0 }, l = { array: [], stride: 4 }, h = { array: [], stride: 4 }, d = new ke(), u = [];
    let f = 0;
    for (let m = 0; m < t.length; m++) {
      const p = t[m], b = p.inputs;
      let g = 0;
      switch (p.type) {
        case "lines":
        case "linestrips":
          g = p.count * 2;
          break;
        case "triangles":
          g = p.count * 3;
          break;
        case "polygons":
        case "polylist":
          for (let k = 0; k < p.count; k++) {
            const y = p.vcount[k];
            switch (y) {
              case 3:
                g += 3;
                break;
              case 4:
                g += 6;
                break;
              default:
                g += (y - 2) * 3;
                break;
            }
          }
          break;
        default:
          console.warn("THREE.ColladaLoader: Unknown primitive type:", p.type);
      }
      d.addGroup(f, g, m), f += g, p.material && u.push(p.material), p.positionSource = e[i.POSITION], p.positionOffset = b.VERTEX.offset;
      for (const k in b) {
        const y = b[k];
        switch (k) {
          case "VERTEX":
            for (const T in i) {
              const A = i[T];
              switch (T) {
                case "POSITION":
                  const E = a.array.length;
                  if (this.buildGeometryData(p, e[A], y.offset, a.array), a.stride = e[A].stride, e.skinWeights && e.skinIndices && (this.buildGeometryData(p, e.skinIndices, y.offset, l.array), this.buildGeometryData(p, e.skinWeights, y.offset, h.array)), p.hasUV === false && t.uvsNeedsFix === true) {
                    const B = (a.array.length - E) / a.stride;
                    for (let N = 0; N < B; N++) n.array.push(0, 0);
                  }
                  break;
                case "NORMAL":
                  this.buildGeometryData(p, e[A], y.offset, r.array), r.stride = e[A].stride;
                  break;
                case "COLOR":
                  this.buildGeometryData(p, e[A], y.offset, c.array, true), c.stride = e[A].stride;
                  break;
                case "TEXCOORD":
                  this.buildGeometryData(p, e[A], y.offset, n.array), n.stride = e[A].stride;
                  break;
                case "TEXCOORD1":
                  this.buildGeometryData(p, e[A], y.offset, o.array), n.stride = e[A].stride;
                  break;
                default:
                  console.warn('THREE.ColladaLoader: Semantic "%s" not handled in geometry build process.', T);
              }
            }
            break;
          case "NORMAL":
            this.buildGeometryData(p, e[y.id], y.offset, r.array), r.stride = e[y.id].stride;
            break;
          case "COLOR":
            this.buildGeometryData(p, e[y.id], y.offset, c.array, true), c.stride = e[y.id].stride;
            break;
          case "TEXCOORD":
            this.buildGeometryData(p, e[y.id], y.offset, n.array), n.stride = e[y.id].stride;
            break;
          case "TEXCOORD1":
            this.buildGeometryData(p, e[y.id], y.offset, o.array), o.stride = e[y.id].stride;
            break;
        }
      }
    }
    return a.array.length > 0 && d.setAttribute("position", new j(a.array, a.stride)), r.array.length > 0 && d.setAttribute("normal", new j(r.array, r.stride)), c.array.length > 0 && d.setAttribute("color", new j(c.array, c.stride)), n.array.length > 0 && d.setAttribute("uv", new j(n.array, n.stride)), o.array.length > 0 && d.setAttribute("uv1", new j(o.array, o.stride)), l.array.length > 0 && d.setAttribute("skinIndex", new j(l.array, l.stride)), h.array.length > 0 && d.setAttribute("skinWeight", new j(h.array, h.stride)), s.data = d, s.type = t[0].type, s.materialKeys = u, s;
  }
  buildGeometryData(t, e, i, s, a = false) {
    const r = t.p, n = t.stride, o = t.vcount, c = t.positionSource, l = t.positionOffset, h = this.tempColor;
    function d(m) {
      let p = r[m + i] * f;
      const b = p + f;
      for (; p < b; p++) s.push(u[p]);
      if (a) {
        const g = s.length - f;
        h.setRGB(s[g + 0], s[g + 1], s[g + 2], q), s[g + 0] = h.r, s[g + 1] = h.g, s[g + 2] = h.b;
      }
    }
    const u = e.array, f = e.stride;
    if (t.vcount !== void 0) {
      let m = 0;
      for (let p = 0, b = o.length; p < b; p++) {
        const g = o[p];
        if (g === 4) {
          const k = m + n * 0, y = m + n * 1, T = m + n * 2, A = m + n * 3;
          d(k), d(y), d(A), d(y), d(T), d(A);
        } else if (g === 3) {
          const k = m + n * 0, y = m + n * 1, T = m + n * 2;
          d(k), d(y), d(T);
        } else if (g > 4) {
          const k = [];
          for (let N = 0; N < g; N++) {
            const L = m + n * N + l, P = r[L] * c.stride, O = c.array[P], R = c.array[P + 1], U = c.array[P + 2];
            k.push(new I(O, R, U));
          }
          const y = new I(), T = new Ae();
          T.a = k[0], T.b = k[1], T.c = k[2], T.getNormal(y);
          const A = [];
          if (Math.abs(y.x) > Math.abs(y.y) && Math.abs(y.x) > Math.abs(y.z)) for (let N = 0; N < g; N++) A.push(new V(k[N].y, k[N].z));
          else if (Math.abs(y.y) > Math.abs(y.z)) for (let N = 0; N < g; N++) A.push(new V(k[N].x, k[N].z));
          else for (let N = 0; N < g; N++) A.push(new V(k[N].x, k[N].y));
          const E = Q.isClockWise(A);
          E === true && A.reverse();
          const B = Q.triangulateShape(A, []);
          for (let N = 0; N < B.length; N++) {
            const L = B[N];
            let P, O, R;
            E === false ? (P = L[0], O = L[1], R = L[2]) : (P = g - 1 - L[0], O = g - 1 - L[2], R = g - 1 - L[1]);
            const U = m + n * P, ie = m + n * O, ae = m + n * R;
            d(U), d(ie), d(ae);
          }
        }
        m += n * g;
      }
    } else for (let m = 0, p = r.length; m < p; m += n) d(m);
  }
  getGeometry(t) {
    return this.getBuild(this.library.geometries[t], this.buildGeometry.bind(this));
  }
  buildKinematicsModel(t) {
    return t.build !== void 0 ? t.build : t;
  }
  getKinematicsModel(t) {
    return this.getBuild(this.library.kinematicsModels[t], this.buildKinematicsModel.bind(this));
  }
  buildKinematicsScene(t) {
    return t.build !== void 0 ? t.build : t;
  }
  getKinematicsScene(t) {
    return this.getBuild(this.library.kinematicsScenes[t], this.buildKinematicsScene.bind(this));
  }
  setupKinematics() {
    const t = Object.keys(this.library.kinematicsModels)[0], e = Object.keys(this.library.kinematicsScenes)[0], i = Object.keys(this.library.visualScenes)[0];
    if (t === void 0 || e === void 0) return;
    const s = this.getKinematicsModel(t), a = this.getKinematicsScene(e), r = this.getVisualScene(i), n = a.bindJointAxis, o = {}, c = this.collada, l = this;
    for (let f = 0, m = n.length; f < m; f++) {
      const p = n[f], b = c.querySelector('[sid="' + p.target + '"]');
      if (b) {
        const g = b.parentElement;
        h(p.jointIndex, g);
      }
    }
    function h(f, m) {
      const p = m.getAttribute("name"), b = s.joints[f], g = l.buildTransformList(m);
      r.traverse(function(k) {
        k.name === p && (o[f] = { object: k, transforms: g, joint: b, position: b.zeroPosition });
      });
    }
    const d = new S(), u = this.matrix;
    this.kinematics = { joints: s && s.joints, getJointValue: function(f) {
      const m = o[f];
      if (m) return m.position;
      console.warn("THREE.ColladaLoader: Joint " + f + " doesn't exist.");
    }, setJointValue: function(f, m) {
      const p = o[f];
      if (p) {
        const b = p.joint;
        if (m > b.limits.max || m < b.limits.min) console.warn("THREE.ColladaLoader: Joint " + f + " value " + m + " outside of limits (min: " + b.limits.min + ", max: " + b.limits.max + ").");
        else if (b.static) console.warn("THREE.ColladaLoader: Joint " + f + " is static.");
        else {
          const g = p.object, k = b.axis, y = p.transforms;
          u.identity();
          for (let T = 0; T < y.length; T++) {
            const A = y[T];
            if (A.sid && A.sid.indexOf(f) !== -1) switch (b.type) {
              case "revolute":
                u.multiply(d.makeRotationAxis(k, M.degToRad(m)));
                break;
              case "prismatic":
                u.multiply(d.makeTranslation(k.x * m, k.y * m, k.z * m));
                break;
              default:
                console.warn("THREE.ColladaLoader: Unknown joint type: " + b.type);
                break;
            }
            else switch (A.type) {
              case "matrix":
                u.multiply(A.obj);
                break;
              case "translate":
                u.multiply(d.makeTranslation(A.obj.x, A.obj.y, A.obj.z));
                break;
              case "scale":
                u.scale(A.obj);
                break;
              case "rotate":
                u.multiply(d.makeRotationAxis(A.obj, A.angle));
                break;
            }
          }
          g.matrix.copy(u), g.matrix.decompose(g.position, g.quaternion, g.scale), o[f].position = m;
        }
      } else console.warn("THREE.ColladaLoader: Joint " + f + " does not exist.");
    } };
  }
  buildTransformList(t) {
    const e = [], i = this.collada.querySelector('[id="' + t.id + '"]');
    for (let s = 0; s < i.childNodes.length; s++) {
      const a = i.childNodes[s];
      if (a.nodeType !== 1) continue;
      let r, n;
      switch (a.nodeName) {
        case "matrix":
          r = v(a.textContent);
          const o = new S().fromArray(r).transpose();
          e.push({ sid: a.getAttribute("sid"), type: a.nodeName, obj: o });
          break;
        case "translate":
        case "scale":
          r = v(a.textContent), n = new I().fromArray(r), e.push({ sid: a.getAttribute("sid"), type: a.nodeName, obj: n });
          break;
        case "rotate":
          r = v(a.textContent), n = new I().fromArray(r);
          const c = M.degToRad(r[3]);
          e.push({ sid: a.getAttribute("sid"), type: a.nodeName, obj: n, angle: c });
          break;
      }
    }
    return e;
  }
  buildSkeleton(t, e) {
    const i = [], s = [];
    let a, r, n;
    for (a = 0; a < t.length; a++) {
      const l = t[a];
      let h;
      if (this.hasNode(l)) h = this.getNode(l), this.buildBoneHierarchy(h, e, i);
      else if (this.hasVisualScene(l)) {
        const d = this.library.visualScenes[l].children;
        for (let u = 0; u < d.length; u++) {
          const f = d[u];
          if (f.type === "JOINT") {
            const m = this.getNode(f.id);
            this.buildBoneHierarchy(m, e, i);
          }
        }
      } else console.error("THREE.ColladaLoader: Unable to find root bone of skeleton with ID:", l);
    }
    for (a = 0; a < e.length; a++) for (r = 0; r < i.length; r++) if (n = i[r], n.bone.name === e[a].name) {
      s[a] = n, n.processed = true;
      break;
    }
    for (a = 0; a < i.length; a++) n = i[a], n.processed === false && (s.push(n), n.processed = true);
    const o = [], c = [];
    for (a = 0; a < s.length; a++) n = s[a], o.push(n.bone), c.push(n.boneInverse);
    return new Ne(o, c);
  }
  buildBoneHierarchy(t, e, i) {
    t.traverse(function(s) {
      if (s.isBone === true) {
        let a;
        for (let r = 0; r < e.length; r++) {
          const n = e[r];
          if (n.name === s.name) {
            a = n.boneInverse;
            break;
          }
        }
        a === void 0 && (a = new S()), i.push({ bone: s, boneInverse: a, processed: false });
      }
    });
  }
  buildNode(t) {
    const e = [], i = t.matrix, s = t.nodes, a = t.type, r = t.instanceCameras, n = t.instanceControllers, o = t.instanceLights, c = t.instanceGeometries, l = t.instanceNodes;
    for (let d = 0, u = s.length; d < u; d++) e.push(this.getNode(s[d]));
    for (let d = 0, u = r.length; d < u; d++) {
      const f = this.getCamera(r[d]);
      f !== null && e.push(f.clone());
    }
    for (let d = 0, u = n.length; d < u; d++) {
      const f = n[d], m = this.getController(f.id), p = this.getGeometry(m.id), b = this.buildObjects(p, f.materials), g = f.skeletons, k = m.skin.joints, y = this.buildSkeleton(g, k);
      for (let T = 0, A = b.length; T < A; T++) {
        const E = b[T];
        E.isSkinnedMesh && (E.bind(y, m.skin.bindMatrix), E.normalizeSkinWeights()), e.push(E);
      }
    }
    for (let d = 0, u = o.length; d < u; d++) {
      const f = this.getLight(o[d]);
      f !== null && e.push(f.clone());
    }
    for (let d = 0, u = c.length; d < u; d++) {
      const f = c[d], m = this.getGeometry(f.id), p = this.buildObjects(m, f.materials);
      for (let b = 0, g = p.length; b < g; b++) e.push(p[b]);
    }
    for (let d = 0, u = l.length; d < u; d++) e.push(this.getNode(l[d]).clone());
    let h;
    if (s.length === 0 && e.length === 1) h = e[0];
    else {
      h = a === "JOINT" ? new Te() : new H();
      for (let d = 0; d < e.length; d++) h.add(e[d]);
    }
    return h.name = a === "JOINT" ? t.sid : t.name, a !== "JOINT" && this.hasPivotTransforms(t) ? this.wrapWithTransformHierarchy(h, t) : (h.matrix.copy(i), h.matrix.decompose(h.position, h.quaternion, h.scale), h);
  }
  wrapWithTransformHierarchy(t, e) {
    const i = e.id;
    this.transformNodes[i] = {};
    const s = e.transformOrder, a = e.transformData, r = new H();
    r.name = e.name;
    let n = r;
    for (let o = 0; o < s.length; o++) {
      const c = s[o], l = a[c], h = new H();
      switch (h.name = e.name + "_" + c, l.type) {
        case "translate":
          h.position.set(l.x, l.y, l.z);
          break;
        case "rotate": {
          const d = new I(l.axis[0], l.axis[1], l.axis[2]), u = M.degToRad(l.angle);
          h.quaternion.setFromAxisAngle(d, u), h.userData.rotationAxis = d;
          break;
        }
        case "scale":
          h.scale.set(l.x, l.y, l.z);
          break;
        case "matrix": {
          new S().fromArray(l.array).transpose().decompose(h.position, h.quaternion, h.scale);
          break;
        }
      }
      this.transformNodes[i][c] = h, n.add(h), n = h;
    }
    return n.add(t), r;
  }
  resolveMaterialBinding(t, e) {
    const i = [];
    for (let s = 0, a = t.length; s < a; s++) {
      const r = e[t[s]];
      r === void 0 ? (console.warn("THREE.ColladaLoader: Material with key %s not found. Apply fallback material.", t[s]), i.push(this.fallbackMaterial)) : i.push(this.getMaterial(r));
    }
    return i;
  }
  get fallbackMaterial() {
    return this._fallbackMaterial === void 0 && (this._fallbackMaterial = new X({ name: te.DEFAULT_MATERIAL_NAME, color: 16711935 })), this._fallbackMaterial;
  }
  buildObjects(t, e) {
    const i = [];
    for (const s in t) {
      const a = t[s], r = this.resolveMaterialBinding(a.materialKeys, e);
      if (r.length === 0 && (s === "lines" || s === "linestrips" ? r.push(new $()) : r.push(new Z())), s === "lines" || s === "linestrips") for (let l = 0, h = r.length; l < h; l++) {
        const d = r[l];
        if (d.isMeshPhongMaterial === true || d.isMeshLambertMaterial === true) {
          const u = new $();
          u.color.copy(d.color), u.opacity = d.opacity, u.transparent = d.transparent, r[l] = u;
        }
      }
      const n = a.data.attributes.skinIndex !== void 0, o = r.length === 1 ? r[0] : r;
      let c;
      switch (s) {
        case "lines":
          c = new Ee(a.data, o);
          break;
        case "linestrips":
          c = new ve(a.data, o);
          break;
        case "triangles":
        case "polygons":
        case "polylist":
          n ? c = new xe(a.data, o) : c = new we(a.data, o);
          break;
      }
      i.push(c);
    }
    return i;
  }
  hasNode(t) {
    return this.library.nodes[t] !== void 0;
  }
  getNode(t) {
    return this.getBuild(this.library.nodes[t], this.buildNode.bind(this));
  }
  buildVisualScene(t) {
    const e = new H();
    e.name = t.name;
    const i = t.children;
    for (let s = 0; s < i.length; s++) {
      const a = i[s];
      e.add(this.getNode(a.id));
    }
    return e;
  }
  hasVisualScene(t) {
    return this.library.visualScenes[t] !== void 0;
  }
  getVisualScene(t) {
    return this.getBuild(this.library.visualScenes[t], this.buildVisualScene.bind(this));
  }
  parseScene(t) {
    const e = C(t, "instance_visual_scene")[0];
    return this.getVisualScene(this.parseId(e.getAttribute("url")));
  }
  parseId(t) {
    return t.substring(1);
  }
  setupAnimations() {
    const t = this.library.clips;
    if (this.isEmpty(t) === true) {
      if (this.isEmpty(this.library.animations) === false) {
        const e = [];
        for (const i in this.library.animations) {
          const s = this.getAnimation(i);
          for (let a = 0, r = s.length; a < r; a++) e.push(s[a]);
        }
        this.buildDeferredPivotAnimationTracks(e), this.animations.push(new W("default", -1, e));
      }
    } else for (const e in t) this.animations.push(this.getAnimationClip(e));
  }
  buildDeferredPivotAnimationTracks(t) {
    for (const e in this.deferredPivotAnimations) {
      const i = this.library.nodes[e];
      if (!i) continue;
      const s = this.deferredPivotAnimations[e];
      this.buildTransformHierarchyTracks(e, s, i, t);
    }
  }
  buildTransformHierarchyTracks(t, e, i, s) {
    const a = this.transformNodes[t];
    if (!a) {
      console.warn("THREE.ColladaLoader: Transform hierarchy not found for node:", t);
      return;
    }
    for (const r in e) {
      const n = a[r];
      if (!n) continue;
      const o = i.transforms[r], c = i.transformData[r], l = e[r];
      switch (o) {
        case "translate":
          this.buildHierarchyTranslateTrack(n, l, c, s);
          break;
        case "rotate":
          this.buildHierarchyRotateTrack(n, l, c, s);
          break;
        case "scale":
          this.buildHierarchyScaleTrack(n, l, c, s);
          break;
      }
    }
  }
  buildHierarchyTranslateTrack(t, e, i, s) {
    if (e.default && e.default.stride === 3) {
      const c = e.default, l = new _(t.uuid + ".position", Array.from(c.times), Array.from(c.values)), h = this.getInterpolationInfo(e);
      this.applyInterpolation(l, h, e), s.push(l);
      return;
    }
    const a = this.getTimesForAllAxes(e);
    if (a.length === 0) return;
    const r = [], n = this.getInterpolationInfo(e);
    for (let c = 0; c < a.length; c++) {
      const l = a[c], h = this.getValueAtTime(e.X, l, i.x), d = this.getValueAtTime(e.Y, l, i.y), u = this.getValueAtTime(e.Z, l, i.z);
      r.push(h, d, u);
    }
    const o = new _(t.uuid + ".position", a, r);
    this.applyInterpolation(o, n), s.push(o);
  }
  buildHierarchyRotateTrack(t, e, i, s) {
    const a = e.ANGLE || e.default;
    if (!a) return;
    const r = Array.from(a.times);
    if (r.length === 0) return;
    const n = t.userData.rotationAxis || new I(i.axis[0], i.axis[1], i.axis[2]), o = new D(), c = new D(), l = [], h = this.getInterpolationInfo(e);
    for (let u = 0; u < r.length; u++) {
      const f = r[u], m = this.getValueAtTime(a, f, i.angle), p = M.degToRad(m);
      o.setFromAxisAngle(n, p), u > 0 && c.dot(o) < 0 && (o.x = -o.x, o.y = -o.y, o.z = -o.z, o.w = -o.w), c.copy(o), l.push(o.x, o.y, o.z, o.w);
    }
    const d = new F(t.uuid + ".quaternion", r, l);
    this.applyInterpolation(d, h), s.push(d);
  }
  buildHierarchyScaleTrack(t, e, i, s) {
    if (e.default && e.default.stride === 3) {
      const c = e.default, l = new _(t.uuid + ".scale", Array.from(c.times), Array.from(c.values)), h = this.getInterpolationInfo(e);
      this.applyInterpolation(l, h, e), s.push(l);
      return;
    }
    const a = this.getTimesForAllAxes(e);
    if (a.length === 0) return;
    const r = [], n = this.getInterpolationInfo(e);
    for (let c = 0; c < a.length; c++) {
      const l = a[c], h = this.getValueAtTime(e.X, l, i.x), d = this.getValueAtTime(e.Y, l, i.y), u = this.getValueAtTime(e.Z, l, i.z);
      r.push(h, d, u);
    }
    const o = new _(t.uuid + ".scale", a, r);
    this.applyInterpolation(o, n), s.push(o);
  }
}
class _e extends te {
  load(t, e, i, s) {
    const a = this, r = a.path === "" ? re.extractUrlBase(t) : a.path, n = new ne(a.manager);
    n.setPriority(a.priority), n.setCache(a.cache), n.setPath(a.path), n.setRequestHeader(a.requestHeader), n.setWithCredentials(a.withCredentials), n.load(t, function(o) {
      try {
        e(a.parse(o, r));
      } catch (c) {
        s ? s(c) : console.error(c), a.manager.itemError(t);
      }
    }, i, s);
  }
  parse(t, e) {
    if (t.length === 0) return { scene: new oe() };
    const i = new Ie().parse(t);
    if (i === null) return null;
    const { library: s, asset: a, collada: r } = i, n = new le(this.manager);
    n.setPriority(this.priority), n.setCache(this.cache), n.setPath(this.resourcePath || e).setCrossOrigin(this.crossOrigin);
    let o;
    J && (o = new J(this.manager), o.setPriority(this.priority), o.setCache(this.cache), o.setPath(this.resourcePath || e), o.setRequestHeader(this.requestHeader), o.setWithCredentials(this.withCredentials));
    const c = new Le(s, r, n, o), { scene: l, animations: h, kinematics: d } = c.compose();
    return l.animations = h, a.upAxis === "Z_UP" && (console.warn("THREE.ColladaLoader: You are loading an asset with a Z-UP coordinate system. The loader just rotates the asset to transform it into Y-UP. The vertex data are not converted, see #24289."), l.rotation.set(-Math.PI / 2, 0, 0)), l.scale.multiplyScalar(a.unit), { get animations() {
      return console.warn("THREE.ColladaLoader: Please access animations over scene.animations now."), h;
    }, kinematics: d, library: s, scene: l };
  }
}
export {
  _e as ColladaLoader
};

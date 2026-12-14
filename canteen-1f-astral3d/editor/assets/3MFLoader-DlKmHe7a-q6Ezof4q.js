import { a1 as U, a2 as Le, ad as Ne, aB as De, ax as B, a6 as Ce, aC as Oe, a9 as J, aD as D, aE as Pe, aF as $e, aG as He, a5 as Ue, ay as q, a4 as j, a3 as C, aa as K, aA as k, ae as O, af as Y, aH as Z, ap as P, aI as ee, aJ as te, ab as Be } from "./astral3d-C-LuXrgB.js";
const _ = Oe, re = "http://schemas.microsoft.com/3dmanufacturing/beamlattice/2017/02", Q = "http://schemas.microsoft.com/3dmanufacturing/beamlattice/balls/2020/07";
class Ve extends U {
  constructor(F) {
    super(F), this.availableExtensions = [];
  }
  load(F, I, M, T) {
    const w = this, S = new Le(w.manager);
    S.setPriority(w.priority), S.setCache(w.cache), S.setPath(w.path), S.setResponseType("arraybuffer"), S.setRequestHeader(w.requestHeader), S.setWithCredentials(w.withCredentials), S.load(F, function($) {
      try {
        I(w.parse($));
      } catch (L) {
        T ? T(L) : console.error(L), w.manager.itemError(F);
      }
    }, M, T);
  }
  parse(F) {
    const I = this, M = new Ne(this.manager);
    M.setPriority(this.priority), M.setCache(this.cache);
    function T(t) {
      let e = null, n = null, o, s;
      const r = [], a = [];
      let c;
      const i = {}, l = {}, u = {}, p = new TextDecoder();
      try {
        e = De(new Uint8Array(t));
      } catch (d) {
        if (d instanceof ReferenceError) return console.error("THREE.3MFLoader: fflate missing and file is compressed."), null;
      }
      let g = null;
      for (n in e) n.match(/\_rels\/.rels$/) ? o = n : n.match(/3D\/_rels\/.*\.model\.rels$/) ? s = n : n.match(/^3D\/[^\/]*\.model$/) ? g = n : n.match(/^3D\/.*\/[^\/]*\.model$/) ? r.push(n) : n.match(/^3D\/Textures?\/.*/) && a.push(n);
      if (r.push(g), o === void 0) throw new Error("THREE.ThreeMFLoader: Cannot find relationship file `rels` in 3MF archive.");
      const m = e[o], f = p.decode(m), A = w(f);
      if (s) {
        const d = e[s], h = p.decode(d);
        c = w(h);
      }
      for (let d = 0; d < r.length; d++) {
        const h = r[d], b = e[h], y = p.decode(b), E = new DOMParser().parseFromString(y, "application/xml");
        E.documentElement.nodeName.toLowerCase() !== "model" && console.error("THREE.3MFLoader: Error loading 3MF - no 3MF document found: ", h);
        const x = E.querySelector("model"), R = {};
        for (let H = 0; H < x.attributes.length; H++) {
          const X = x.attributes[H];
          X.name.match(/^xmlns:(.+)$/) && (R[X.value] = RegExp.$1);
        }
        const v = be(x);
        v.xml = x, 0 < Object.keys(R).length && (v.extensions = R), i[h] = v;
      }
      for (let d = 0; d < a.length; d++) {
        const h = a[d];
        u[h] = e[h].buffer;
      }
      return { rels: A, modelRels: c, model: i, printTicket: l, texture: u };
    }
    function w(t) {
      const e = [], n = new DOMParser().parseFromString(t, "application/xml").querySelectorAll("Relationship");
      for (let o = 0; o < n.length; o++) {
        const s = n[o], r = { target: s.getAttribute("Target"), id: s.getAttribute("Id"), type: s.getAttribute("Type") };
        e.push(r);
      }
      return e;
    }
    function S(t) {
      const e = {};
      for (let n = 0; n < t.length; n++) {
        const o = t[n], s = o.getAttribute("name");
        0 <= ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate"].indexOf(s) && (e[s] = o.textContent);
      }
      return e;
    }
    function $(t) {
      const e = { id: t.getAttribute("id"), basematerials: [] }, n = t.querySelectorAll("base");
      for (let o = 0; o < n.length; o++) {
        const s = n[o], r = ae(s);
        r.index = o, e.basematerials.push(r);
      }
      return e;
    }
    function L(t) {
      return { id: t.getAttribute("id"), path: t.getAttribute("path"), contenttype: t.getAttribute("contenttype"), tilestyleu: t.getAttribute("tilestyleu"), tilestylev: t.getAttribute("tilestylev"), filter: t.getAttribute("filter") };
    }
    function ne(t) {
      const e = { id: t.getAttribute("id"), texid: t.getAttribute("texid"), displaypropertiesid: t.getAttribute("displaypropertiesid") }, n = t.querySelectorAll("tex2coord"), o = [];
      for (let s = 0; s < n.length; s++) {
        const r = n[s], a = r.getAttribute("u"), c = r.getAttribute("v");
        o.push(parseFloat(a), parseFloat(c));
      }
      return e.uvs = new Float32Array(o), e;
    }
    function se(t) {
      const e = { id: t.getAttribute("id"), displaypropertiesid: t.getAttribute("displaypropertiesid") }, n = t.querySelectorAll("color"), o = [], s = new Ce();
      for (let r = 0; r < n.length; r++) {
        const a = n[r].getAttribute("color");
        s.setStyle(a.substring(0, 7), _), o.push(s.r, s.g, s.b);
      }
      return e.colors = new Float32Array(o), e;
    }
    function V(t) {
      const e = t.children, n = {};
      for (let o = 0; o < e.length; o++) {
        const s = { type: e[o].nodeName.substring(2) };
        for (let r = 0; r < e[o].attributes.length; r++) {
          const a = e[o].attributes[r];
          a.specified && (s[a.name] = a.value);
        }
        n[e[o].getAttribute("identifier")] = s;
      }
      return n;
    }
    function oe(t) {
      const e = { id: t.getAttribute("id"), displayname: t.getAttribute("displayname") }, n = t.children, o = {};
      for (let s = 0; s < n.length; s++) {
        const r = n[s];
        if (r.nodeName === "i:in" || r.nodeName === "i:out") o[r.nodeName === "i:in" ? "inputs" : "outputs"] = V(r);
        else {
          const a = r.children, c = { op: r.nodeName.substring(2), identifier: r.getAttribute("identifier") };
          for (let i = 0; i < a.length; i++) c[a[i].nodeName.substring(2)] = V(a[i]);
          o[c.identifier] = c;
        }
      }
      return e.operations = o, e;
    }
    function ie(t) {
      const e = { id: t.getAttribute("id") }, n = t.querySelectorAll("pbmetallic"), o = [];
      for (let s = 0; s < n.length; s++) {
        const r = n[s];
        o.push({ name: r.getAttribute("name"), metallicness: parseFloat(r.getAttribute("metallicness")), roughness: parseFloat(r.getAttribute("roughness")) });
      }
      return e.data = o, e;
    }
    function ae(t) {
      const e = {};
      return e.name = t.getAttribute("name"), e.displaycolor = t.getAttribute("displaycolor"), e.displaypropertiesid = t.getAttribute("displaypropertiesid"), e;
    }
    function le(t) {
      const e = {}, n = [], o = t.querySelectorAll("vertices vertex");
      for (let i = 0; i < o.length; i++) {
        const l = o[i], u = l.getAttribute("x"), p = l.getAttribute("y"), g = l.getAttribute("z");
        n.push(parseFloat(u), parseFloat(p), parseFloat(g));
      }
      e.vertices = new Float32Array(n);
      const s = [], r = [], a = t.querySelectorAll("triangles triangle");
      for (let i = 0; i < a.length; i++) {
        const l = a[i], u = l.getAttribute("v1"), p = l.getAttribute("v2"), g = l.getAttribute("v3"), m = l.getAttribute("p1"), f = l.getAttribute("p2"), A = l.getAttribute("p3"), d = l.getAttribute("pid"), h = {};
        h.v1 = parseInt(u, 10), h.v2 = parseInt(p, 10), h.v3 = parseInt(g, 10), r.push(h.v1, h.v2, h.v3), m && (h.p1 = parseInt(m, 10)), f && (h.p2 = parseInt(f, 10)), A && (h.p3 = parseInt(A, 10)), d && (h.pid = d), 0 < Object.keys(h).length && s.push(h);
      }
      e.triangleProperties = s, e.triangles = new Uint32Array(r);
      const c = t.getElementsByTagNameNS(re, "beamlattice")[0];
      return c !== void 0 && (e.beamlattice = ce(c)), e;
    }
    function ce(t) {
      const e = { radius: parseFloat(t.getAttribute("radius")), minLength: parseFloat(t.getAttribute("minlength")), cap: t.getAttribute("cap") || "sphere", ballMode: t.getAttributeNS(Q, "ballmode") || "none", ballRadius: parseFloat(t.getAttributeNS(Q, "ballradius")), beams: [], balls: [] }, n = t.getAttribute("clippingmode") || t.getAttribute("clipping");
      n !== null && n !== "none" && console.warn("THREE.3MFLoader: Beam lattice clipping is not supported. The lattice is rendered unclipped.");
      const o = t.getElementsByTagNameNS(re, "beam");
      for (let r = 0; r < o.length; r++) {
        const a = o[r], c = { v1: parseInt(a.getAttribute("v1"), 10), v2: parseInt(a.getAttribute("v2"), 10) }, i = a.getAttribute("r1"), l = a.getAttribute("r2");
        i !== null && (c.r1 = parseFloat(i)), l !== null && (c.r2 = parseFloat(l)), e.beams.push(c);
      }
      const s = t.getElementsByTagNameNS(Q, "ball");
      for (let r = 0; r < s.length; r++) {
        const a = s[r], c = { vindex: parseInt(a.getAttribute("vindex"), 10) }, i = a.getAttribute("r");
        i !== null && (c.r = parseFloat(i)), e.balls.push(c);
      }
      return e;
    }
    function ue(t) {
      const e = [], n = t.querySelectorAll("component");
      for (let o = 0; o < n.length; o++) {
        const s = n[o], r = pe(s);
        e.push(r);
      }
      return e;
    }
    function pe(t) {
      const e = {};
      e.objectId = t.getAttribute("objectid");
      const n = t.getAttribute("transform");
      return n && (e.transform = z(n)), e;
    }
    function z(t) {
      const e = [];
      t.split(" ").forEach(function(o) {
        e.push(parseFloat(o));
      });
      const n = new J();
      return n.set(e[0], e[3], e[6], e[9], e[1], e[4], e[7], e[10], e[2], e[5], e[8], e[11], 0, 0, 0, 1), n;
    }
    function de(t) {
      const e = { type: t.getAttribute("type") }, n = t.getAttribute("id");
      n && (e.id = n);
      const o = t.getAttribute("pid");
      o && (e.pid = o);
      const s = t.getAttribute("pindex");
      s && (e.pindex = s);
      const r = t.getAttribute("thumbnail");
      r && (e.thumbnail = r);
      const a = t.getAttribute("partnumber");
      a && (e.partnumber = a);
      const c = t.getAttribute("name");
      c && (e.name = c);
      const i = t.querySelector("mesh");
      i && (e.mesh = le(i));
      const l = t.querySelector("components");
      return l && (e.components = ue(l)), e;
    }
    function he(t) {
      const e = {};
      e.basematerials = {};
      const n = t.querySelectorAll("basematerials");
      for (let l = 0; l < n.length; l++) {
        const u = n[l], p = $(u);
        e.basematerials[p.id] = p;
      }
      e.texture2d = {};
      const o = t.querySelectorAll("texture2d");
      for (let l = 0; l < o.length; l++) {
        const u = o[l], p = L(u);
        e.texture2d[p.id] = p;
      }
      e.colorgroup = {};
      const s = t.querySelectorAll("colorgroup");
      for (let l = 0; l < s.length; l++) {
        const u = s[l], p = se(u);
        e.colorgroup[p.id] = p;
      }
      const r = t.querySelectorAll("implicitfunction");
      r.length > 0 && (e.implicitfunction = {});
      for (let l = 0; l < r.length; l++) {
        const u = r[l], p = oe(u);
        e.implicitfunction[p.id] = p;
      }
      e.pbmetallicdisplayproperties = {};
      const a = t.querySelectorAll("pbmetallicdisplayproperties");
      for (let l = 0; l < a.length; l++) {
        const u = a[l], p = ie(u);
        e.pbmetallicdisplayproperties[p.id] = p;
      }
      e.texture2dgroup = {};
      const c = t.querySelectorAll("texture2dgroup");
      for (let l = 0; l < c.length; l++) {
        const u = c[l], p = ne(u);
        e.texture2dgroup[p.id] = p;
      }
      e.object = {};
      const i = t.querySelectorAll("object");
      for (let l = 0; l < i.length; l++) {
        const u = i[l], p = de(u);
        e.object[p.id] = p;
      }
      return e;
    }
    function ge(t) {
      const e = [], n = t.querySelectorAll("item");
      for (let o = 0; o < n.length; o++) {
        const s = n[o], r = { objectId: s.getAttribute("objectid") }, a = s.getAttribute("transform");
        a && (r.transform = z(a)), e.push(r);
      }
      return e;
    }
    function be(t) {
      const e = { unit: t.getAttribute("unit") || "millimeter" }, n = t.querySelectorAll("metadata");
      n && (e.metadata = S(n));
      const o = t.querySelector("resources");
      o && (e.resources = he(o));
      const s = t.querySelector("build");
      return s && (e.build = ge(s)), e;
    }
    function me(t, e, n, o) {
      const s = t.texid, r = n.resources.texture2d[s];
      if (r) {
        const a = o[r.path], c = r.contenttype, i = new Blob([a], { type: c }), l = URL.createObjectURL(i), u = M.load(l, function() {
          URL.revokeObjectURL(l);
        });
        switch (u.colorSpace = _, r.tilestyleu) {
          case "wrap":
            u.wrapS = O;
            break;
          case "mirror":
            u.wrapS = Z;
            break;
          case "none":
          case "clamp":
            u.wrapS = Y;
            break;
          default:
            u.wrapS = O;
        }
        switch (r.tilestylev) {
          case "wrap":
            u.wrapT = O;
            break;
          case "mirror":
            u.wrapT = Z;
            break;
          case "none":
          case "clamp":
            u.wrapT = Y;
            break;
          default:
            u.wrapT = O;
        }
        switch (r.filter) {
          case "auto":
            u.magFilter = P, u.minFilter = ee;
            break;
          case "linear":
            u.magFilter = P, u.minFilter = P, u.generateMipmaps = false;
            break;
          case "nearest":
            u.magFilter = te, u.minFilter = te, u.generateMipmaps = false;
            break;
          default:
            u.magFilter = P, u.minFilter = ee;
        }
        return u;
      } else return null;
    }
    function fe(t, e, n, o, s, r, a) {
      const c = a.pindex, i = {};
      for (let p = 0, g = e.length; p < g; p++) {
        const m = e[p], f = m.p1 !== void 0 ? m.p1 : c;
        i[f] === void 0 && (i[f] = []), i[f].push(m);
      }
      const l = Object.keys(i), u = [];
      for (let p = 0, g = l.length; p < g; p++) {
        const m = l[p], f = i[m], A = t.basematerials[m], d = N(A, o, s, r, a, Te), h = new C(), b = [], y = n.vertices;
        for (let x = 0, R = f.length; x < R; x++) {
          const v = f[x];
          b.push(y[v.v1 * 3 + 0]), b.push(y[v.v1 * 3 + 1]), b.push(y[v.v1 * 3 + 2]), b.push(y[v.v2 * 3 + 0]), b.push(y[v.v2 * 3 + 1]), b.push(y[v.v2 * 3 + 2]), b.push(y[v.v3 * 3 + 0]), b.push(y[v.v3 * 3 + 1]), b.push(y[v.v3 * 3 + 2]);
        }
        h.setAttribute("position", new k(b, 3));
        const E = new j(h, d);
        u.push(E);
      }
      return u;
    }
    function Ae(t, e, n, o, s, r, a) {
      const c = new C(), i = [], l = [], u = n.vertices, p = t.uvs;
      for (let f = 0, A = e.length; f < A; f++) {
        const d = e[f];
        i.push(u[d.v1 * 3 + 0]), i.push(u[d.v1 * 3 + 1]), i.push(u[d.v1 * 3 + 2]), i.push(u[d.v2 * 3 + 0]), i.push(u[d.v2 * 3 + 1]), i.push(u[d.v2 * 3 + 2]), i.push(u[d.v3 * 3 + 0]), i.push(u[d.v3 * 3 + 1]), i.push(u[d.v3 * 3 + 2]), l.push(p[d.p1 * 2 + 0]), l.push(p[d.p1 * 2 + 1]), l.push(p[d.p2 * 2 + 0]), l.push(p[d.p2 * 2 + 1]), l.push(p[d.p3 * 2 + 0]), l.push(p[d.p3 * 2 + 1]);
      }
      c.setAttribute("position", new k(i, 3)), c.setAttribute("uv", new k(l, 2));
      const g = N(t, o, s, r, a, me), m = new q({ map: g, flatShading: true });
      return new j(c, m);
    }
    function ye(t, e, n, o) {
      const s = new C(), r = [], a = [], c = n.vertices, i = t.colors;
      for (let u = 0, p = e.length; u < p; u++) {
        const g = e[u], m = g.v1, f = g.v2, A = g.v3;
        r.push(c[m * 3 + 0]), r.push(c[m * 3 + 1]), r.push(c[m * 3 + 2]), r.push(c[f * 3 + 0]), r.push(c[f * 3 + 1]), r.push(c[f * 3 + 2]), r.push(c[A * 3 + 0]), r.push(c[A * 3 + 1]), r.push(c[A * 3 + 2]);
        const d = g.p1 !== void 0 ? g.p1 : o.pindex, h = g.p2 !== void 0 ? g.p2 : d, b = g.p3 !== void 0 ? g.p3 : d;
        a.push(i[d * 3 + 0]), a.push(i[d * 3 + 1]), a.push(i[d * 3 + 2]), a.push(i[h * 3 + 0]), a.push(i[h * 3 + 1]), a.push(i[h * 3 + 2]), a.push(i[b * 3 + 0]), a.push(i[b * 3 + 1]), a.push(i[b * 3 + 2]);
      }
      s.setAttribute("position", new k(r, 3)), s.setAttribute("color", new k(a, 3));
      const l = new q({ vertexColors: true, flatShading: true });
      return new j(s, l);
    }
    function ve(t) {
      const e = new C();
      e.setIndex(new K(t.triangles, 1)), e.setAttribute("position", new K(t.vertices, 3));
      const n = new q({ name: U.DEFAULT_MATERIAL_NAME, color: 16777215, flatShading: true });
      return new j(e, n);
    }
    function we(t) {
      const e = t.beamlattice, n = t.vertices, o = [], s = new D(), r = new D(), a = new D(), c = new D(0, 1, 0), i = new Pe(), l = new J(), u = e.beams, p = e.cap !== "butt", g = /* @__PURE__ */ new Map();
      for (let d = 0; d < u.length; d++) {
        const h = u[d];
        s.fromArray(n, h.v1 * 3), r.fromArray(n, h.v2 * 3);
        const b = s.distanceTo(r);
        if (b < e.minLength) continue;
        const y = h.r1 !== void 0 ? h.r1 : e.radius, E = h.r2 !== void 0 ? h.r2 : y, x = new $e(E, y, b, 8, 1, p);
        a.subVectors(r, s).divideScalar(b), i.setFromUnitVectors(c, a), l.makeRotationFromQuaternion(i), l.setPosition(s.add(r).multiplyScalar(0.5)), x.applyMatrix4(l), o.push(x), p && (g.set(h.v1, Math.max(y, g.get(h.v1) || 0)), g.set(h.v2, Math.max(E, g.get(h.v2) || 0))), e.ballMode === "all" && (g.set(h.v1, Math.max(e.ballRadius, g.get(h.v1) || 0)), g.set(h.v2, Math.max(e.ballRadius, g.get(h.v2) || 0)));
      }
      const m = e.balls;
      for (let d = 0; d < m.length; d++) {
        const h = m[d], b = h.r !== void 0 ? h.r : e.ballRadius;
        g.set(h.vindex, Math.max(b, g.get(h.vindex) || 0));
      }
      for (const [d, h] of g) {
        const b = new He(h, 8, 6);
        s.fromArray(n, d * 3), b.translate(s.x, s.y, s.z), o.push(b);
      }
      const f = Ue(o), A = new q({ name: U.DEFAULT_MATERIAL_NAME, color: 16777215 });
      return new j(f, A);
    }
    function xe(t, e, n, o, s, r) {
      const a = Object.keys(t), c = [];
      for (let i = 0, l = a.length; i < l; i++) {
        const u = a[i], p = t[u];
        switch (Se(u, o)) {
          case "material":
            const g = o.resources.basematerials[u], m = fe(g, p, e, n, o, s, r);
            for (let d = 0, h = m.length; d < h; d++) c.push(m[d]);
            break;
          case "texture":
            const f = o.resources.texture2dgroup[u];
            c.push(Ae(f, p, e, n, o, s, r));
            break;
          case "vertexColors":
            const A = o.resources.colorgroup[u];
            c.push(ye(A, p, e, r));
            break;
          case "default":
            c.push(ve(e));
            break;
          default:
            console.error("THREE.3MFLoader: Unsupported resource type.");
        }
      }
      if (r.name) for (let i = 0; i < c.length; i++) c[i].name = r.name;
      return c;
    }
    function Se(t, e) {
      return e.resources.texture2dgroup[t] !== void 0 ? "texture" : e.resources.basematerials[t] !== void 0 ? "material" : e.resources.colorgroup[t] !== void 0 ? "vertexColors" : t === "default" ? "default" : void 0;
    }
    function Fe(t, e) {
      const n = {}, o = t.triangleProperties, s = e.pid;
      for (let r = 0, a = o.length; r < a; r++) {
        const c = o[r];
        let i = c.pid !== void 0 ? c.pid : s;
        i === void 0 && (i = "default"), n[i] === void 0 && (n[i] = []), n[i].push(c);
      }
      return n;
    }
    function Ee(t, e, n, o, s) {
      const r = new B(), a = Fe(t, s), c = xe(a, t, e, n, o, s);
      if (t.beamlattice !== void 0) {
        const i = we(t);
        s.name && (i.name = s.name), c.push(i);
      }
      for (let i = 0, l = c.length; i < l; i++) r.add(c[i]);
      return r;
    }
    function Me(t, e, n) {
      if (!t) return;
      const o = [], s = Object.keys(t);
      for (let r = 0; r < s.length; r++) {
        const a = s[r];
        for (let c = 0; c < I.availableExtensions.length; c++) {
          const i = I.availableExtensions[c];
          i.ns === a && o.push(i);
        }
      }
      for (let r = 0; r < o.length; r++) {
        const a = o[r];
        a.apply(n, t[a.ns], e);
      }
    }
    function N(t, e, n, o, s, r) {
      return t.build !== void 0 || (t.build = r(t, e, n, o, s)), t.build;
    }
    function Te(t, e, n) {
      let o;
      const s = t.displaypropertiesid, r = n.resources.pbmetallicdisplayproperties;
      if (s !== null && r[s] !== void 0) {
        const i = r[s].data[t.index];
        o = new Be({ flatShading: true, roughness: i.roughness, metalness: i.metallicness });
      } else o = new q({ flatShading: true });
      o.name = t.name;
      const a = t.displaycolor, c = a.substring(0, 7);
      return o.color.setStyle(c, _), a.length === 9 && (o.opacity = parseInt(a.charAt(7) + a.charAt(8), 16) / 255), o;
    }
    function Re(t, e, n, o) {
      const s = new B();
      for (let r = 0; r < t.length; r++) {
        const a = t[r];
        let c = e[a.objectId];
        c === void 0 && (G(a.objectId, e, n, o), c = e[a.objectId]);
        const i = c.clone(), l = a.transform;
        l && i.applyMatrix4(l), s.add(i);
      }
      return s;
    }
    function G(t, e, n, o) {
      const s = n.resources.object[t];
      if (s.mesh) {
        const r = s.mesh, a = n.extensions, c = n.xml;
        Me(a, r, c), e[s.id] = N(r, e, n, o, s, Ee);
      } else {
        const r = s.components;
        e[s.id] = N(r, e, n, o, s, Re);
      }
      s.name && (e[s.id].name = s.name), n.resources.implicitfunction && console.warn("THREE.ThreeMFLoader: Implicit Functions are implemented in data-only.", n.resources.implicitfunction);
    }
    function qe(t) {
      const e = t.model, n = t.modelRels, o = {}, s = Object.keys(e), r = {};
      if (n) for (let a = 0, c = n.length; a < c; a++) {
        const i = n[a], l = i.target.substring(1);
        t.texture[l] && (r[i.target] = t.texture[l]);
      }
      for (let a = 0; a < s.length; a++) {
        const c = s[a], i = e[c], l = Object.keys(i.resources.object);
        for (let u = 0; u < l.length; u++) {
          const p = l[u];
          G(p, o, i, r);
        }
      }
      return o;
    }
    function je(t) {
      for (let e = 0; e < t.length; e++) {
        const n = t[e];
        if (n.target.split(".").pop().toLowerCase() === "model") return n;
      }
    }
    function ke(t, e) {
      const n = new B(), o = je(e.rels), s = e.model[o.target.substring(1)].build;
      for (let r = 0; r < s.length; r++) {
        const a = s[r], c = t[a.objectId].clone(), i = a.transform;
        i && c.applyMatrix4(i), n.add(c);
      }
      return n;
    }
    const W = T(F), Ie = qe(W);
    return ke(Ie, W);
  }
  addExtension(F) {
    this.availableExtensions.push(F);
  }
}
export {
  Ve as ThreeMFLoader
};

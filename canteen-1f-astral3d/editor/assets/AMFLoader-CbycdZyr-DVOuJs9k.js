import { a1 as F, a2 as I, ax as R, ay as j, aA as S, a6 as H, a3 as U, a4 as Z, aB as P } from "./astral3d-C-LuXrgB.js";
class z extends F {
  constructor(c) {
    super(c);
  }
  load(c, y, b, D) {
    const s = this, u = new I(s.manager);
    u.setPriority(s.priority), u.setCache(s.cache), u.setPath(s.path), u.setResponseType("arraybuffer"), u.setRequestHeader(s.requestHeader), u.setWithCredentials(s.withCredentials), u.load(c, function(h) {
      try {
        y(s.parse(h));
      } catch (g) {
        D ? D(g) : console.error(g), s.manager.itemError(c);
      }
    }, b, D);
  }
  parse(c) {
    function y(o) {
      let t = new DataView(o);
      if (String.fromCharCode(t.getUint8(0), t.getUint8(1)) === "PK") {
        let e = null, r = null;
        console.log(`\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680} ~ \x1B[32mAMFLoader-CbycdZyr.js:\x1B[34m41\x1B[0m
`, "THREE.AMFLoader: Loading Zip");
        try {
          e = P(new Uint8Array(o));
        } catch (l) {
          if (l instanceof ReferenceError) return console.log(`\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680} ~ \x1B[32mAMFLoader-CbycdZyr.js:\x1B[34m46\x1B[0m
`, "THREE.AMFLoader: fflate missing and file is compressed."), null;
        }
        for (r in e) if (r.toLowerCase().slice(-4) === ".amf") break;
        console.log(`\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680} ~ \x1B[32mAMFLoader-CbycdZyr.js:\x1B[34m51\x1B[0m
`, '"THREE.AMFLoader: Trying to load file asset: " + r =', "THREE.AMFLoader: Trying to load file asset: " + r), t = new DataView(e[r].buffer);
      }
      const a = new TextDecoder().decode(t), n = new DOMParser().parseFromString(a, "application/xml");
      return n.documentElement.nodeName.toLowerCase() !== "amf" ? (console.log(`\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680} ~ \x1B[32mAMFLoader-CbycdZyr.js:\x1B[34m54\x1B[0m
`, "THREE.AMFLoader: Error loading AMF - no AMF document found."), null) : n;
    }
    function b(o) {
      let t = 1, a = "millimeter";
      o.documentElement.attributes.unit !== void 0 && (a = o.documentElement.attributes.unit.value.toLowerCase());
      const n = { millimeter: 1, inch: 25.4, feet: 304.8, meter: 1e3, micron: 1e-3 };
      return n[a] !== void 0 && (t = n[a]), console.log(`\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680} ~ \x1B[32mAMFLoader-CbycdZyr.js:\x1B[34m66\x1B[0m
`, '"THREE.AMFLoader: Unit scale: " + t =', "THREE.AMFLoader: Unit scale: " + t), t;
    }
    function D(o) {
      let t = "AMF Material";
      const a = o.attributes.id.textContent;
      let n = { r: 1, g: 1, b: 1, a: 1 }, e = null;
      for (let r = 0; r < o.childNodes.length; r++) {
        const l = o.childNodes[r];
        l.nodeName === "metadata" && l.attributes.type !== void 0 ? l.attributes.type.value === "name" && (t = l.textContent) : l.nodeName === "color" && (n = s(l));
      }
      return e = new j({ flatShading: true, color: new H(n.r, n.g, n.b), name: t }), n.a !== 1 && (e.transparent = true, e.opacity = n.a), { id: a, material: e };
    }
    function s(o) {
      const t = { r: 1, g: 1, b: 1, a: 1 };
      for (let a = 0; a < o.childNodes.length; a++) {
        const n = o.childNodes[a];
        n.nodeName === "r" ? t.r = n.textContent : n.nodeName === "g" ? t.g = n.textContent : n.nodeName === "b" ? t.b = n.textContent : n.nodeName === "a" && (t.a = n.textContent);
      }
      return t;
    }
    function u(o) {
      const t = { name: "", triangles: [], materialId: null };
      let a = o.firstElementChild;
      for (o.attributes.materialid !== void 0 && (t.materialId = o.attributes.materialid.nodeValue); a; ) {
        if (a.nodeName === "metadata") a.attributes.type !== void 0 && a.attributes.type.value === "name" && (t.name = a.textContent);
        else if (a.nodeName === "triangle") {
          const n = a.getElementsByTagName("v1")[0].textContent, e = a.getElementsByTagName("v2")[0].textContent, r = a.getElementsByTagName("v3")[0].textContent;
          t.triangles.push(n, e, r);
        }
        a = a.nextElementSibling;
      }
      return t;
    }
    function h(o) {
      const t = [], a = [];
      let n = o.firstElementChild;
      for (; n; ) {
        if (n.nodeName === "vertex") {
          let e = n.firstElementChild;
          for (; e; ) {
            if (e.nodeName === "coordinates") {
              const r = e.getElementsByTagName("x")[0].textContent, l = e.getElementsByTagName("y")[0].textContent, i = e.getElementsByTagName("z")[0].textContent;
              t.push(r, l, i);
            } else if (e.nodeName === "normal") {
              const r = e.getElementsByTagName("nx")[0].textContent, l = e.getElementsByTagName("ny")[0].textContent, i = e.getElementsByTagName("nz")[0].textContent;
              a.push(r, l, i);
            }
            e = e.nextElementSibling;
          }
        }
        n = n.nextElementSibling;
      }
      return { vertices: t, normals: a };
    }
    function g(o) {
      const t = o.attributes.id.textContent, a = { name: "amfobject", meshes: [] };
      let n = null, e = o.firstElementChild;
      for (; e; ) {
        if (e.nodeName === "metadata") e.attributes.type !== void 0 && e.attributes.type.value === "name" && (a.name = e.textContent);
        else if (e.nodeName === "color") n = s(e);
        else if (e.nodeName === "mesh") {
          let r = e.firstElementChild;
          const l = { vertices: [], normals: [], volumes: [], color: n };
          for (; r; ) {
            if (r.nodeName === "vertices") {
              const i = h(r);
              l.normals = l.normals.concat(i.normals), l.vertices = l.vertices.concat(i.vertices);
            } else r.nodeName === "volume" && l.volumes.push(u(r));
            r = r.nextElementSibling;
          }
          a.meshes.push(l);
        }
        e = e.nextElementSibling;
      }
      return { id: t, obj: a };
    }
    const v = y(c);
    let A = "", B = "";
    const C = b(v), N = {}, p = {}, w = v.documentElement.childNodes;
    let d, x;
    for (d = 0; d < w.length; d++) {
      const o = w[d];
      if (o.nodeName === "metadata") o.attributes.type !== void 0 && (o.attributes.type.value === "name" ? A = o.textContent : o.attributes.type.value === "author" && (B = o.textContent));
      else if (o.nodeName === "material") {
        const t = D(o);
        N[t.id] = t.material;
      } else if (o.nodeName === "object") {
        const t = g(o);
        p[t.id] = t.obj;
      }
    }
    const E = new R(), T = new j({ name: F.DEFAULT_MATERIAL_NAME, color: 11184895, flatShading: true });
    E.name = A, E.userData.author = B, E.userData.loader = "AMF";
    for (const o in p) {
      const t = p[o], a = t.meshes, n = new R();
      for (n.name = t.name || "", d = 0; d < a.length; d++) {
        let e = T;
        const r = a[d], l = new S(r.vertices, 3);
        let i = null;
        if (r.normals.length && (i = new S(r.normals, 3)), r.color) {
          const m = r.color;
          e = T.clone(), e.color = new H(m.r, m.g, m.b), m.a !== 1 && (e.transparent = true, e.opacity = m.a);
        }
        const M = r.volumes;
        for (x = 0; x < M.length; x++) {
          const m = M[x], f = new U();
          let L = e;
          f.setIndex(m.triangles), f.setAttribute("position", l.clone()), i && f.setAttribute("normal", i.clone()), N[m.materialId] !== void 0 && (L = N[m.materialId]), f.scale(C, C, C), n.add(new Z(f, L.clone()));
        }
      }
      E.add(n);
    }
    return E;
  }
}
export {
  z as AMFLoader
};

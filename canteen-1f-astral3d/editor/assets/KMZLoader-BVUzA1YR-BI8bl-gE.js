import { ColladaLoader as c } from "./ColladaLoader-BKg9GhVx-BJD4vo2A.js";
import { a1 as d, a2 as l, b3 as u, aB as p, ax as D } from "./astral3d-C-LuXrgB.js";
class w extends d {
  constructor(o) {
    super(o);
  }
  load(o, n, s, t) {
    const e = this, r = new l(e.manager);
    r.setPriority(e.priority), r.setCache(e.cache), r.setPath(e.path), r.setResponseType("arraybuffer"), r.setRequestHeader(e.requestHeader), r.setWithCredentials(e.withCredentials), r.load(o, function(a) {
      try {
        n(e.parse(a));
      } catch (i) {
        t ? t(i) : console.error(i), e.manager.itemError(o);
      }
    }, s, t);
  }
  parse(o) {
    function n(e) {
      for (const r in t) if (r.slice(-e.length) === e) return t[r];
    }
    const s = new u();
    s.setURLModifier(function(e) {
      const r = n(e);
      if (r) {
        console.log(`\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680} ~ \x1B[32mKMZLoader-BVUzA1YR.js:\x1B[34m47\x1B[0m
`, "Loading", `
`, "e =", e);
        const a = new Blob([r.buffer], { type: "application/octet-stream" });
        return URL.createObjectURL(a);
      }
      return e;
    });
    const t = p(new Uint8Array(o));
    if (t["doc.kml"]) {
      const e = new DOMParser().parseFromString(new TextDecoder().decode(t["doc.kml"]), "application/xml").querySelector("Placemark Model Link href");
      if (e) {
        const r = new c(s);
        return r.setPriority(this.priority), r.setCache(this.cache), r.parse(new TextDecoder().decode(t[e.textContent]));
      }
    } else {
      console.warn("KMZLoader: Missing doc.kml file.");
      for (const e in t) if (e.split(".").pop().toLowerCase() === "dae") {
        const r = new c(s);
        return r.setPriority(this.priority), r.setCache(this.cache), r.parse(new TextDecoder().decode(t[e]));
      }
    }
    return console.error("KMZLoader: Couldn't find .dae file."), { scene: new D() };
  }
}
export {
  w as KMZLoader
};

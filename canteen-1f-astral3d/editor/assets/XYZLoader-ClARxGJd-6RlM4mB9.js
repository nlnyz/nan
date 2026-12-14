import { a1 as u, a2 as F, a6 as d, aC as f, a3 as g, aA as p } from "./astral3d-C-LuXrgB.js";
class A extends u {
  load(i, h, s, a) {
    const r = this, e = new F(this.manager);
    e.setPriority(this.priority), e.setCache(this.cache), e.setPath(this.path), e.setRequestHeader(this.requestHeader), e.setWithCredentials(this.withCredentials), e.load(i, function(o) {
      try {
        h(r.parse(o));
      } catch (t) {
        a ? a(t) : console.error(t), r.manager.itemError(i);
      }
    }, s, a);
  }
  parse(i) {
    const h = i.split(`
`), s = [], a = [], r = new d();
    for (let o of h) {
      if (o = o.trim(), o.charAt(0) === "#") continue;
      const t = o.split(/\s+/);
      if (t.length === 3 && (s.push(parseFloat(t[0])), s.push(parseFloat(t[1])), s.push(parseFloat(t[2]))), t.length === 6) {
        s.push(parseFloat(t[0])), s.push(parseFloat(t[1])), s.push(parseFloat(t[2]));
        const n = parseFloat(t[3]) / 255, l = parseFloat(t[4]) / 255, c = parseFloat(t[5]) / 255;
        r.setRGB(n, l, c, f), a.push(r.r, r.g, r.b);
      }
    }
    const e = new g();
    return e.setAttribute("position", new p(s, 3)), a.length > 0 && e.setAttribute("color", new p(a, 3)), e;
  }
}
export {
  A as XYZLoader
};

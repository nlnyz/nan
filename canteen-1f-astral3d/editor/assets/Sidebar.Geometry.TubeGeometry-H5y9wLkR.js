import { v as m, bJ as b } from "./astral3d-C-LuXrgB.js";
import { t as l } from "./index-CK2McgV-.js";
import { E as d } from "./index-NLpXcrNB.js";
import { dn as f, dp as h } from "./utils-mpEMeiSP.js";
import { k as w, o as C, Z as p, a3 as c, P as o, a4 as a, a6 as r, V as t, a5 as S, e as T, r as k } from "./vue-Dj91Y2v6.js";
import { H as x, W as z, D as U } from "./ui-Cxr8F1gX.js";
import "./i18n-D5HoJgRe.js";
import "./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js";
import "./EsCubeLoading-B4PtOyrm.js";
const E = { class: "sider-scene-geometry-item" }, N = { class: "sider-scene-geometry-item" }, V = { class: "sider-scene-geometry-item" }, B = { class: "sider-scene-geometry-item" }, D = { class: "sider-scene-geometry-item" }, G = { class: "sider-scene-geometry-item" }, R = { key: 0, class: "sider-scene-geometry-item" }, q = w({ __name: "Sidebar.Geometry.TubeGeometry", setup($) {
  let e = T({ path: { points: [], curveType: "centripetal", tension: 0.5 }, radius: 1, tubularSegments: 64, radialSegments: 8, closed: false });
  const v = k([{ label: "centripetal", value: "centripetal" }, { label: "chordal", value: "chordal" }, { label: "catmullrom", value: "catmullrom" }]);
  C(() => {
    var _a;
    const s = ((_a = m.selected) == null ? void 0 : _a.geometry).parameters;
    Object.keys(s).forEach((i) => {
      e[i] = s[i];
    });
  });
  function u() {
    m.selected && m.execute(new b(m.selected, new f(new h(e.path.points, e.closed, e.path.curveType, e.path.tension), e.tubularSegments, e.radius, e.radialSegments, e.closed)));
  }
  return (y, s) => {
    const i = x, g = z, _ = U;
    return p(), c("div", null, [o(i), a("div", E, [a("span", null, r(t(l)("layout.sider.scene.Path")), 1)]), a("div", N, [a("span", null, r(t(l)("layout.sider.scene.Radius")), 1), o(d, { value: t(e).radius, "onUpdate:value": s[0] || (s[0] = (n) => t(e).radius = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: s[1] || (s[1] = (n) => u()) }, null, 8, ["value"])]), a("div", V, [a("span", null, r(t(l)("layout.sider.scene['Tubular segments']")), 1), o(d, { value: t(e).tubularSegments, "onUpdate:value": s[2] || (s[2] = (n) => t(e).tubularSegments = n), class: "!w-90px", size: "small", decimal: 0, "show-button": false, onChange: s[3] || (s[3] = (n) => u()) }, null, 8, ["value"])]), a("div", B, [a("span", null, r(t(l)("layout.sider.scene['Radial segments']")), 1), o(d, { value: t(e).radialSegments, "onUpdate:value": s[4] || (s[4] = (n) => t(e).radialSegments = n), class: "!w-90px", size: "small", decimal: 0, "show-button": false, onChange: s[5] || (s[5] = (n) => u()) }, null, 8, ["value"])]), a("div", D, [a("span", null, r(t(l)("layout.sider.scene.Closed")), 1), o(g, { size: "small", checked: t(e).closed, "onUpdate:checked": [s[6] || (s[6] = (n) => t(e).closed = n), u] }, null, 8, ["checked"])]), a("div", G, [a("span", null, r(t(l)("layout.sider.scene['Curve type']")), 1), o(_, { size: "small", value: t(e).path.curveType, "onUpdate:value": [s[7] || (s[7] = (n) => t(e).path.curveType = n), u], options: v.value }, null, 8, ["value", "options"])]), t(e).path.curveType === "catmullrom" ? (p(), c("div", R, [a("span", null, r(t(l)("layout.sider.scene.Tension")), 1), o(d, { value: t(e).path.tension, "onUpdate:value": s[8] || (s[8] = (n) => t(e).path.tension = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: u }, null, 8, ["value"])])) : S("", true)]);
  };
} });
export {
  q as default
};

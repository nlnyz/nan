import { v as d, bJ as g } from "./astral3d-C-LuXrgB.js";
import { t as r } from "./index-CK2McgV-.js";
import { E as u } from "./index-NLpXcrNB.js";
import { J as p, dl as b } from "./utils-mpEMeiSP.js";
import { k as c, o as f, Z as y, a3 as w, P as l, a4 as n, a6 as i, V as t, e as S } from "./vue-Dj91Y2v6.js";
import { H as x } from "./ui-Cxr8F1gX.js";
import "./i18n-D5HoJgRe.js";
import "./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js";
import "./EsCubeLoading-B4PtOyrm.js";
const C = { class: "sider-scene-geometry-item" }, D = { class: "sider-scene-geometry-item" }, E = { class: "sider-scene-geometry-item" }, U = { class: "sider-scene-geometry-item" }, z = { class: "sider-scene-geometry-item" }, V = c({ __name: "Sidebar.Geometry.TorusGeometry", setup(G) {
  let s = S({ radius: 1, tube: 0.4, radialSegments: 12, tubularSegments: 48, arc: Math.PI * 2 });
  f(() => {
    var _a;
    const e = ((_a = d.selected) == null ? void 0 : _a.geometry).parameters;
    Object.keys(e).forEach((m) => {
      s[m] = e[m];
    }), s.arc *= p.RAD2DEG;
  });
  function o() {
    d.selected && d.execute(new g(d.selected, new b(s.radius, s.tube, s.radialSegments, s.tubularSegments, s.arc * p.DEG2RAD)));
  }
  return (v, e) => {
    const m = x;
    return y(), w("div", null, [l(m), n("div", C, [n("span", null, i(t(r)("layout.sider.scene.Radius")), 1), l(u, { value: t(s).radius, "onUpdate:value": e[0] || (e[0] = (a) => t(s).radius = a), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[1] || (e[1] = (a) => o()) }, null, 8, ["value"])]), n("div", D, [n("span", null, i(t(r)("layout.sider.scene.Tube")), 1), l(u, { value: t(s).tube, "onUpdate:value": e[2] || (e[2] = (a) => t(s).tube = a), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[3] || (e[3] = (a) => o()) }, null, 8, ["value"])]), n("div", E, [n("span", null, i(t(r)("layout.sider.scene['Radial segments']")), 1), l(u, { value: t(s).radialSegments, "onUpdate:value": e[4] || (e[4] = (a) => t(s).radialSegments = a), class: "!w-90px", size: "small", decimal: 0, min: 1, "show-button": false, onChange: e[5] || (e[5] = (a) => o()) }, null, 8, ["value"])]), n("div", U, [n("span", null, i(t(r)("layout.sider.scene['Tubular segments']")), 1), l(u, { value: t(s).tubularSegments, "onUpdate:value": e[6] || (e[6] = (a) => t(s).tubularSegments = a), class: "!w-90px", size: "small", decimal: 0, min: 1, "show-button": false, onChange: e[7] || (e[7] = (a) => o()) }, null, 8, ["value"])]), n("div", z, [n("span", null, i(t(r)("layout.sider.scene.Arc")), 1), l(u, { value: t(s).arc, "onUpdate:value": e[8] || (e[8] = (a) => t(s).arc = a), class: "!w-90px", size: "small", decimal: 1, "show-button": false, onChange: e[9] || (e[9] = (a) => o()) }, null, 8, ["value"])])]);
  };
} });
export {
  V as default
};

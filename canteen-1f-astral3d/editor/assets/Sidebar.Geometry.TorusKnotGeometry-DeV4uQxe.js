import { v as d, bJ as v } from "./astral3d-C-LuXrgB.js";
import { t as u } from "./index-CK2McgV-.js";
import { E as r } from "./index-NLpXcrNB.js";
import { dm as g } from "./utils-mpEMeiSP.js";
import { k as b, o as f, Z as y, a3 as w, P as a, a4 as l, a6 as i, V as t, e as c } from "./vue-Dj91Y2v6.js";
import { H as S } from "./ui-Cxr8F1gX.js";
import "./i18n-D5HoJgRe.js";
import "./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js";
import "./EsCubeLoading-B4PtOyrm.js";
const x = { class: "sider-scene-geometry-item" }, C = { class: "sider-scene-geometry-item" }, z = { class: "sider-scene-geometry-item" }, U = { class: "sider-scene-geometry-item" }, $ = { class: "sider-scene-geometry-item" }, q = { class: "sider-scene-geometry-item" }, K = b({ __name: "Sidebar.Geometry.TorusKnotGeometry", setup(E) {
  let s = c({ radius: 1, tube: 0.4, radialSegments: 12, tubularSegments: 48, p: 2, q: 3 });
  f(() => {
    var _a;
    const e = ((_a = d.selected) == null ? void 0 : _a.geometry).parameters;
    Object.keys(e).forEach((m) => {
      s[m] = e[m];
    });
  });
  function o() {
    d.selected && d.execute(new v(d.selected, new g(s.radius, s.tube, s.tubularSegments, s.radialSegments, s.p, s.q)));
  }
  return (p, e) => {
    const m = S;
    return y(), w("div", null, [a(m), l("div", x, [l("span", null, i(t(u)("layout.sider.scene.Radius")), 1), a(r, { value: t(s).radius, "onUpdate:value": e[0] || (e[0] = (n) => t(s).radius = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[1] || (e[1] = (n) => o()) }, null, 8, ["value"])]), l("div", C, [l("span", null, i(t(u)("layout.sider.scene.Tube")), 1), a(r, { value: t(s).tube, "onUpdate:value": e[2] || (e[2] = (n) => t(s).tube = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[3] || (e[3] = (n) => o()) }, null, 8, ["value"])]), l("div", z, [l("span", null, i(t(u)("layout.sider.scene['Radial segments']")), 1), a(r, { value: t(s).radialSegments, "onUpdate:value": e[4] || (e[4] = (n) => t(s).radialSegments = n), class: "!w-90px", size: "small", decimal: 0, min: 1, "show-button": false, onChange: e[5] || (e[5] = (n) => o()) }, null, 8, ["value"])]), l("div", U, [l("span", null, i(t(u)("layout.sider.scene['Tubular segments']")), 1), a(r, { value: t(s).tubularSegments, "onUpdate:value": e[6] || (e[6] = (n) => t(s).tubularSegments = n), class: "!w-90px", size: "small", decimal: 0, min: 1, "show-button": false, onChange: e[7] || (e[7] = (n) => o()) }, null, 8, ["value"])]), l("div", $, [l("span", null, i(t(u)("layout.sider.scene.P")), 1), a(r, { value: t(s).p, "onUpdate:value": e[8] || (e[8] = (n) => t(s).p = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[9] || (e[9] = (n) => o()) }, null, 8, ["value"])]), l("div", q, [l("span", null, i(t(u)("layout.sider.scene.Q")), 1), a(r, { value: t(s).q, "onUpdate:value": e[10] || (e[10] = (n) => t(s).q = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[11] || (e[11] = (n) => o()) }, null, 8, ["value"])])]);
  };
} });
export {
  K as default
};

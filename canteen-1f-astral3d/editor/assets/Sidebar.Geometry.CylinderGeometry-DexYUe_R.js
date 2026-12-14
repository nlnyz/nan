import { v as u, bJ as v } from "./astral3d-C-LuXrgB.js";
import { t as i } from "./index-CK2McgV-.js";
import { E as r } from "./index-NLpXcrNB.js";
import { dc as c } from "./utils-mpEMeiSP.js";
import { k as y, o as f, Z as h, a3 as b, P as a, a4 as o, a6 as d, V as t, e as w } from "./vue-Dj91Y2v6.js";
import { H as _, W as S } from "./ui-Cxr8F1gX.js";
import "./i18n-D5HoJgRe.js";
import "./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js";
import "./EsCubeLoading-B4PtOyrm.js";
const x = { class: "sider-scene-geometry-item" }, C = { class: "sider-scene-geometry-item" }, E = { class: "sider-scene-geometry-item" }, k = { class: "sider-scene-geometry-item" }, B = { class: "sider-scene-geometry-item" }, z = { class: "sider-scene-geometry-item" }, O = y({ __name: "Sidebar.Geometry.CylinderGeometry", setup(U) {
  let s = w({ radiusTop: 1, radiusBottom: 1, height: 1, radialSegments: 32, heightSegments: 1, openEnded: false });
  f(() => {
    var _a;
    const e = ((_a = u.selected) == null ? void 0 : _a.geometry).parameters;
    Object.keys(e).forEach((m) => {
      s[m] = e[m];
    });
  });
  function l() {
    u.selected && u.execute(new v(u.selected, new c(s.radiusTop, s.radiusBottom, s.height, s.radialSegments, s.heightSegments, s.openEnded)));
  }
  return (p, e) => {
    const m = _, g = S;
    return h(), b("div", null, [a(m), o("div", x, [o("span", null, d(t(i)("layout.sider.scene['Radius top']")), 1), a(r, { value: t(s).radiusTop, "onUpdate:value": e[0] || (e[0] = (n) => t(s).radiusTop = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[1] || (e[1] = (n) => l()) }, null, 8, ["value"])]), o("div", C, [o("span", null, d(t(i)("layout.sider.scene['Radius bottom']")), 1), a(r, { value: t(s).radiusBottom, "onUpdate:value": e[2] || (e[2] = (n) => t(s).radiusBottom = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[3] || (e[3] = (n) => l()) }, null, 8, ["value"])]), o("div", E, [o("span", null, d(t(i)("layout.sider.scene.Height")), 1), a(r, { value: t(s).height, "onUpdate:value": e[4] || (e[4] = (n) => t(s).height = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[5] || (e[5] = (n) => l()) }, null, 8, ["value"])]), o("div", k, [o("span", null, d(t(i)("layout.sider.scene['Radial segments']")), 1), a(r, { value: t(s).radialSegments, "onUpdate:value": e[6] || (e[6] = (n) => t(s).radialSegments = n), class: "!w-90px", size: "small", decimal: 0, min: 1, "show-button": false, onChange: e[7] || (e[7] = (n) => l()) }, null, 8, ["value"])]), o("div", B, [o("span", null, d(t(i)("layout.sider.scene['Height segments']")), 1), a(r, { value: t(s).heightSegments, "onUpdate:value": e[8] || (e[8] = (n) => t(s).heightSegments = n), class: "!w-90px", size: "small", decimal: 0, min: 1, "show-button": false, onChange: e[9] || (e[9] = (n) => l()) }, null, 8, ["value"])]), o("div", z, [o("span", null, d(t(i)("layout.sider.scene['Open ended']")), 1), a(g, { size: "small", checked: t(s).openEnded, "onUpdate:checked": [e[10] || (e[10] = (n) => t(s).openEnded = n), l] }, null, 8, ["checked"])])]);
  };
} });
export {
  O as default
};

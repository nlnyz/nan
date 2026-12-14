import { v as p, bJ as g } from "./astral3d-C-LuXrgB.js";
import { t as r } from "./index-CK2McgV-.js";
import { E as m } from "./index-NLpXcrNB.js";
import { J as l, q as v } from "./utils-mpEMeiSP.js";
import { k as S, o as y, Z as f, a3 as w, P as o, a4 as a, a6 as u, V as s, e as D } from "./vue-Dj91Y2v6.js";
import { H as b } from "./ui-Cxr8F1gX.js";
import "./i18n-D5HoJgRe.js";
import "./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js";
import "./EsCubeLoading-B4PtOyrm.js";
const E = { class: "sider-scene-geometry-item" }, G = { class: "sider-scene-geometry-item" }, c = { class: "sider-scene-geometry-item" }, x = { class: "sider-scene-geometry-item" }, L = { class: "sider-scene-geometry-item" }, R = { class: "sider-scene-geometry-item" }, A = { class: "sider-scene-geometry-item" }, H = S({ __name: "Sidebar.Geometry.SphereGeometry", setup(C) {
  let t = D({ radius: 1, widthSegments: 32, heightSegments: 16, phiStart: 0, phiLength: 1, thetaStart: 0, thetaLength: 0.5 });
  y(() => {
    var _a;
    const e = ((_a = p.selected) == null ? void 0 : _a.geometry).parameters;
    Object.keys(e).forEach((d) => {
      t[d] = e[d];
    }), t.phiStart *= l.RAD2DEG, t.phiLength *= l.RAD2DEG, t.thetaStart *= l.RAD2DEG, t.thetaLength *= l.RAD2DEG;
  });
  function i() {
    p.selected && p.execute(new g(p.selected, new v(t.radius, t.widthSegments, t.heightSegments, t.phiStart * l.DEG2RAD, t.phiLength * l.DEG2RAD, t.thetaStart * l.DEG2RAD, t.thetaLength * l.DEG2RAD)));
  }
  return (h, e) => {
    const d = b;
    return f(), w("div", null, [o(d), a("div", E, [a("span", null, u(s(r)("layout.sider.scene.Radius")), 1), o(m, { value: s(t).radius, "onUpdate:value": e[0] || (e[0] = (n) => s(t).radius = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[1] || (e[1] = (n) => i()) }, null, 8, ["value"])]), a("div", G, [a("span", null, u(s(r)("layout.sider.scene['Width segments']")), 1), o(m, { value: s(t).widthSegments, "onUpdate:value": e[2] || (e[2] = (n) => s(t).widthSegments = n), class: "!w-90px", size: "small", decimal: 0, min: 1, "show-button": false, onChange: e[3] || (e[3] = (n) => i()) }, null, 8, ["value"])]), a("div", c, [a("span", null, u(s(r)("layout.sider.scene['Height segments']")), 1), o(m, { value: s(t).heightSegments, "onUpdate:value": e[4] || (e[4] = (n) => s(t).heightSegments = n), class: "!w-90px", size: "small", decimal: 0, min: 1, "show-button": false, onChange: e[5] || (e[5] = (n) => i()) }, null, 8, ["value"])]), a("div", x, [a("span", null, u(s(r)("layout.sider.scene['Phi start']")), 1), o(m, { value: s(t).phiStart, "onUpdate:value": e[6] || (e[6] = (n) => s(t).phiStart = n), class: "!w-90px", size: "small", decimal: 1, "show-button": false, onChange: e[7] || (e[7] = (n) => i()) }, null, 8, ["value"])]), a("div", L, [a("span", null, u(s(r)("layout.sider.scene['Phi length']")), 1), o(m, { value: s(t).phiLength, "onUpdate:value": e[8] || (e[8] = (n) => s(t).phiLength = n), class: "!w-90px", size: "small", decimal: 1, "show-button": false, onChange: e[9] || (e[9] = (n) => i()) }, null, 8, ["value"])]), a("div", R, [a("span", null, u(s(r)("layout.sider.scene['Theta start']")), 1), o(m, { value: s(t).thetaStart, "onUpdate:value": e[10] || (e[10] = (n) => s(t).thetaStart = n), class: "!w-90px", size: "small", decimal: 1, "show-button": false, onChange: e[11] || (e[11] = (n) => i()) }, null, 8, ["value"])]), a("div", A, [a("span", null, u(s(r)("layout.sider.scene['Theta length']")), 1), o(m, { value: s(t).thetaLength, "onUpdate:value": e[12] || (e[12] = (n) => s(t).thetaLength = n), class: "!w-90px", size: "small", decimal: 1, "show-button": false, onChange: e[13] || (e[13] = (n) => i()) }, null, 8, ["value"])])]);
  };
} });
export {
  H as default
};

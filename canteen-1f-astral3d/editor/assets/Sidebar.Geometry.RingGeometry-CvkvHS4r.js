import { v as d, bJ as v } from "./astral3d-C-LuXrgB.js";
import { t as i } from "./index-CK2McgV-.js";
import { E as r } from "./index-NLpXcrNB.js";
import { J as p, dj as h } from "./utils-mpEMeiSP.js";
import { k as f, o as y, Z as S, a3 as w, P as l, a4 as a, a6 as u, V as s, e as R } from "./vue-Dj91Y2v6.js";
import { H as c } from "./ui-Cxr8F1gX.js";
import "./i18n-D5HoJgRe.js";
import "./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js";
import "./EsCubeLoading-B4PtOyrm.js";
const b = { class: "sider-scene-geometry-item" }, D = { class: "sider-scene-geometry-item" }, x = { class: "sider-scene-geometry-item" }, E = { class: "sider-scene-geometry-item" }, C = { class: "sider-scene-geometry-item" }, G = { class: "sider-scene-geometry-item" }, V = f({ __name: "Sidebar.Geometry.RingGeometry", setup(U) {
  let t = R({ innerRadius: 0.5, outerRadius: 1, thetaSegments: 32, phiSegments: 1, thetaStart: 0, thetaLength: 1 });
  y(() => {
    var _a;
    const e = ((_a = d.selected) == null ? void 0 : _a.geometry).parameters;
    Object.keys(e).forEach((m) => {
      t[m] = e[m];
    }), t.thetaStart *= p.RAD2DEG, t.thetaLength *= p.RAD2DEG;
  });
  function o() {
    d.selected && d.execute(new v(d.selected, new h(t.innerRadius, t.outerRadius, t.thetaSegments, t.phiSegments, t.thetaStart * p.DEG2RAD, t.thetaLength * p.DEG2RAD)));
  }
  return (g, e) => {
    const m = c;
    return S(), w("div", null, [l(m), a("div", b, [a("span", null, u(s(i)("layout.sider.scene['Inner radius']")), 1), l(r, { value: s(t).innerRadius, "onUpdate:value": e[0] || (e[0] = (n) => s(t).innerRadius = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[1] || (e[1] = (n) => o()) }, null, 8, ["value"])]), a("div", D, [a("span", null, u(s(i)("layout.sider.scene['Outer radius']")), 1), l(r, { value: s(t).outerRadius, "onUpdate:value": e[2] || (e[2] = (n) => s(t).outerRadius = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[3] || (e[3] = (n) => o()) }, null, 8, ["value"])]), a("div", x, [a("span", null, u(s(i)("layout.sider.scene['Theta segments']")), 1), l(r, { value: s(t).thetaSegments, "onUpdate:value": e[4] || (e[4] = (n) => s(t).thetaSegments = n), class: "!w-90px", size: "small", decimal: 0, min: 3, "show-button": false, onChange: e[5] || (e[5] = (n) => o()) }, null, 8, ["value"])]), a("div", E, [a("span", null, u(s(i)("layout.sider.scene['Phi segments']")), 1), l(r, { value: s(t).phiSegments, "onUpdate:value": e[6] || (e[6] = (n) => s(t).phiSegments = n), class: "!w-90px", size: "small", decimal: 0, min: 3, "show-button": false, onChange: e[7] || (e[7] = (n) => o()) }, null, 8, ["value"])]), a("div", C, [a("span", null, u(s(i)("layout.sider.scene['Theta start']")), 1), l(r, { value: s(t).thetaStart, "onUpdate:value": e[8] || (e[8] = (n) => s(t).thetaStart = n), class: "!w-90px", size: "small", decimal: 1, "show-button": false, onChange: e[9] || (e[9] = (n) => o()) }, null, 8, ["value"])]), a("div", G, [a("span", null, u(s(i)("layout.sider.scene['Theta length']")), 1), l(r, { value: s(t).thetaLength, "onUpdate:value": e[10] || (e[10] = (n) => s(t).thetaLength = n), class: "!w-90px", size: "small", decimal: 1, "show-button": false, onChange: e[11] || (e[11] = (n) => o()) }, null, 8, ["value"])])]);
  };
} });
export {
  V as default
};

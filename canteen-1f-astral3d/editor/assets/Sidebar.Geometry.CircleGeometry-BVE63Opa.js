import { v as r, bJ as v } from "./astral3d-C-LuXrgB.js";
import { t as i } from "./index-CK2McgV-.js";
import { E as m } from "./index-NLpXcrNB.js";
import { J as u, db as h } from "./utils-mpEMeiSP.js";
import { k as c, o as f, Z as y, a3 as w, P as o, a4 as n, a6 as d, V as s, e as D } from "./vue-Dj91Y2v6.js";
import { H as b } from "./ui-Cxr8F1gX.js";
import "./i18n-D5HoJgRe.js";
import "./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js";
import "./EsCubeLoading-B4PtOyrm.js";
const S = { class: "sider-scene-geometry-item" }, x = { class: "sider-scene-geometry-item" }, C = { class: "sider-scene-geometry-item" }, E = { class: "sider-scene-geometry-item" }, N = c({ __name: "Sidebar.Geometry.CircleGeometry", setup(G) {
  let t = D({ radius: 1, segments: 32, thetaStart: 0, thetaLength: 360 });
  f(() => {
    var _a;
    const e = ((_a = r.selected) == null ? void 0 : _a.geometry).parameters;
    t.radius = e.radius, t.segments = e.segments, t.thetaStart = e.thetaStart * u.RAD2DEG, t.thetaLength = e.thetaLength * u.RAD2DEG;
  });
  function l() {
    r.selected && r.execute(new v(r.selected, new h(t.radius, t.segments, t.thetaStart * u.DEG2RAD, t.thetaLength * u.DEG2RAD)));
  }
  return (p, e) => {
    const g = b;
    return y(), w("div", null, [o(g), n("div", S, [n("span", null, d(s(i)("layout.sider.scene.Radius")), 1), o(m, { value: s(t).radius, "onUpdate:value": e[0] || (e[0] = (a) => s(t).radius = a), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[1] || (e[1] = (a) => l()) }, null, 8, ["value"])]), n("div", x, [n("span", null, d(s(i)("layout.sider.scene.Segments")), 1), o(m, { value: s(t).segments, "onUpdate:value": e[2] || (e[2] = (a) => s(t).segments = a), class: "!w-90px", size: "small", decimal: 0, "show-button": false, onChange: e[3] || (e[3] = (a) => l()) }, null, 8, ["value"])]), n("div", C, [n("span", null, d(s(i)("layout.sider.scene['Theta start']")), 1), o(m, { value: s(t).thetaStart, "onUpdate:value": e[4] || (e[4] = (a) => s(t).thetaStart = a), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[5] || (e[5] = (a) => l()) }, null, 8, ["value"])]), n("div", E, [n("span", null, d(s(i)("layout.sider.scene['Theta length']")), 1), o(m, { value: s(t).thetaLength, "onUpdate:value": e[6] || (e[6] = (a) => s(t).thetaLength = a), class: "!w-90px", size: "small", decimal: 0, "show-button": false, onChange: e[7] || (e[7] = (a) => l()) }, null, 8, ["value"])])]);
  };
} });
export {
  N as default
};

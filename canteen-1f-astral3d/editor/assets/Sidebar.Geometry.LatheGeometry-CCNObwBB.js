import { v as i, bJ as h } from "./astral3d-C-LuXrgB.js";
import { t as r } from "./index-CK2McgV-.js";
import { E as u } from "./index-NLpXcrNB.js";
import { dh as g } from "./utils-mpEMeiSP.js";
import { k as c, o as v, Z as f, a3 as y, P as l, a4 as o, a6 as m, V as s, e as _ } from "./vue-Dj91Y2v6.js";
import { H as b } from "./ui-Cxr8F1gX.js";
import "./i18n-D5HoJgRe.js";
import "./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js";
import "./EsCubeLoading-B4PtOyrm.js";
const w = { class: "sider-scene-geometry-item" }, P = { class: "sider-scene-geometry-item" }, S = { class: "sider-scene-geometry-item" }, L = { class: "sider-scene-geometry-item" }, U = c({ __name: "Sidebar.Geometry.LatheGeometry", setup(x) {
  let t = _({ segments: 12, phiStart: 0, phiLength: 1, points: [] });
  v(() => {
    var _a;
    const e = ((_a = i.selected) == null ? void 0 : _a.geometry).parameters;
    Object.keys(e).forEach((a) => {
      t[a] = e[a];
    }), t.phiStart *= 180 / Math.PI, t.phiLength *= 180 / Math.PI;
  });
  function p() {
    i.selected && i.execute(new h(i.selected, new g(t.points, t.segments, t.phiStart * Math.PI / 180, t.phiLength * Math.PI / 180)));
  }
  return (d, e) => {
    const a = b;
    return f(), y("div", null, [l(a), o("div", w, [o("span", null, m(s(r)("layout.sider.scene.Segments")), 1), l(u, { value: s(t).segments, "onUpdate:value": e[0] || (e[0] = (n) => s(t).segments = n), class: "!w-90px", size: "small", decimal: 0, "show-button": false, onChange: e[1] || (e[1] = (n) => p()) }, null, 8, ["value"])]), o("div", P, [o("span", null, m(s(r)("layout.sider.scene['Phi start']")), 1), l(u, { value: s(t).phiStart, "onUpdate:value": e[2] || (e[2] = (n) => s(t).phiStart = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[3] || (e[3] = (n) => p()) }, null, 8, ["value"])]), o("div", S, [o("span", null, m(s(r)("layout.sider.scene['Phi length']")), 1), l(u, { value: s(t).phiLength, "onUpdate:value": e[4] || (e[4] = (n) => s(t).phiLength = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[5] || (e[5] = (n) => p()) }, null, 8, ["value"])]), o("div", L, [o("span", null, m(s(r)("layout.sider.scene.Points")), 1)])]);
  };
} });
export {
  U as default
};

import { v as d, bJ as u } from "./astral3d-C-LuXrgB.js";
import { t as a } from "./index-CK2McgV-.js";
import { E as m } from "./index-NLpXcrNB.js";
import { H as y, W as _, B as w } from "./ui-Cxr8F1gX.js";
import { de as z, df as k } from "./utils-mpEMeiSP.js";
import { k as x, o as C, Z as p, a3 as c, P as o, a4 as n, a6 as i, V as s, F as E, $ as O, j as B, a5 as T, e as U } from "./vue-Dj91Y2v6.js";
import "./i18n-D5HoJgRe.js";
import "./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js";
import "./EsCubeLoading-B4PtOyrm.js";
const N = { class: "sider-scene-geometry-item" }, V = { class: "sider-scene-geometry-item" }, G = { class: "sider-scene-geometry-item" }, $ = { class: "sider-scene-geometry-item" }, D = { class: "sider-scene-geometry-item" }, F = { class: "sider-scene-geometry-item" }, j = { class: "sider-scene-geometry-item" }, H = { class: "sider-scene-geometry-item" }, I = { class: "sider-scene-geometry-item text-center" }, R = x({ __name: "Sidebar.Geometry.ExtrudeGeometry", setup(J) {
  let e = U({ curveSegments: 12, steps: 1, depth: 100, bevelEnabled: true, bevelThickness: 6, bevelSize: 4, bevelOffset: 0, bevelSegments: 3 }), r;
  C(() => {
    var _a;
    const t = ((_a = d.selected) == null ? void 0 : _a.geometry).parameters;
    r = t.shapes, e = t.options, e.curveSegments = e.curveSegments != null ? e.curveSegments : 12, e.steps = e.steps != null ? e.steps : 1, e.depth = e.depth != null ? e.depth : 100, e.bevelThickness = e.bevelThickness !== void 0 ? e.bevelThickness : 6, e.bevelSize = e.bevelSize !== void 0 ? e.bevelSize : 4, e.bevelOffset = e.bevelOffset !== void 0 ? e.bevelOffset : 0, e.bevelSegments = e.bevelSegments !== void 0 ? e.bevelSegments : 3;
  });
  function b() {
    d.selected && d.execute(new u(d.selected, new k(r, e.curveSegments)));
  }
  function v() {
    d.selected && d.execute(new u(d.selected, new z(r, { curveSegments: e.curveSegments, steps: e.steps, depth: e.depth, bevelEnabled: e.bevelEnabled, bevelThickness: e.bevelThickness, bevelSize: (e.bevelSize !== void 0, e.bevelSize), bevelOffset: (e.bevelOffset !== void 0, e.bevelOffset), bevelSegments: (e.bevelSegments !== void 0, e.bevelSegments) })));
  }
  return (f, t) => {
    const g = y, S = _, h = w;
    return p(), c("div", null, [o(g), n("div", N, [n("span", null, i(s(a)("layout.sider.scene['Curve Segments']")), 1), o(m, { value: s(e).curveSegments, "onUpdate:value": t[0] || (t[0] = (l) => s(e).curveSegments = l), class: "!w-90px", size: "small", decimal: 0, min: 1, "show-button": false, onChange: t[1] || (t[1] = (l) => v()) }, null, 8, ["value"])]), n("div", V, [n("span", null, i(s(a)("layout.sider.scene.Steps")), 1), o(m, { value: s(e).steps, "onUpdate:value": t[2] || (t[2] = (l) => s(e).steps = l), class: "!w-90px", size: "small", decimal: 0, min: 1, "show-button": false, onChange: t[3] || (t[3] = (l) => v()) }, null, 8, ["value"])]), n("div", G, [n("span", null, i(s(a)("layout.sider.scene.Depth")), 1), o(m, { value: s(e).depth, "onUpdate:value": t[4] || (t[4] = (l) => s(e).depth = l), class: "!w-90px", size: "small", decimal: 2, min: 1, "show-button": false, onChange: t[5] || (t[5] = (l) => v()) }, null, 8, ["value"])]), n("div", $, [n("span", null, i(s(a)("layout.sider.scene['Enabled bevel']")), 1), o(S, { size: "small", checked: s(e).bevelEnabled, "onUpdate:checked": [t[6] || (t[6] = (l) => s(e).bevelEnabled = l), v] }, null, 8, ["checked"])]), s(e).bevelEnabled ? (p(), c(E, { key: 0 }, [n("div", D, [n("span", null, i(s(a)("layout.sider.scene['Bevel thickness']")), 1), o(m, { value: s(e).bevelThickness, "onUpdate:value": t[7] || (t[7] = (l) => s(e).bevelThickness = l), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: v }, null, 8, ["value"])]), n("div", F, [n("span", null, i(s(a)("layout.sider.scene['Bevel size']")), 1), o(m, { value: s(e).bevelSize, "onUpdate:value": t[8] || (t[8] = (l) => s(e).bevelSize = l), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: v }, null, 8, ["value"])]), n("div", j, [n("span", null, i(s(a)("layout.sider.scene['Bevel offset']")), 1), o(m, { value: s(e).bevelOffset, "onUpdate:value": t[9] || (t[9] = (l) => s(e).bevelOffset = l), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: v }, null, 8, ["value"])]), n("div", H, [n("span", null, i(s(a)("layout.sider.scene['Bevel segments']")), 1), o(m, { value: s(e).bevelSegments, "onUpdate:value": t[10] || (t[10] = (l) => s(e).bevelSegments = l), class: "!w-90px", size: "small", decimal: 2, min: 0, "show-button": false, onChange: v }, null, 8, ["value"])]), n("div", I, [o(h, { onClick: b }, { default: O(() => [B(i(s(a)("layout.sider.scene['Convert to Shape']")), 1)]), _: 1 })])], 64)) : T("", true)]);
  };
} });
export {
  R as default
};

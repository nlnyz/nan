import { t as u } from "./index-CK2McgV-.js";
import { v as d, bJ as g, bK as y, a as b } from "./astral3d-C-LuXrgB.js";
import { E as p } from "./index-NLpXcrNB.js";
import { k as f, o as k, Z as v, a3 as z, P as i, a4 as o, a6 as c, V as t, e as _ } from "./vue-Dj91Y2v6.js";
import { H as B, W as U } from "./ui-Cxr8F1gX.js";
import "./i18n-D5HoJgRe.js";
import "./utils-mpEMeiSP.js";
import "./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js";
import "./EsCubeLoading-B4PtOyrm.js";
const w = { class: "sider-scene-geometry-item" }, x = { class: "sider-scene-geometry-item" }, L = { class: "sider-scene-geometry-item" }, S = { class: "sider-scene-geometry-item" }, h = { class: "sider-scene-geometry-item" }, C = { class: "sider-scene-geometry-item" }, E = { class: "sider-scene-geometry-item" }, K = f({ __name: "Sidebar.Geometry.TeapotGeometry", setup(D) {
  let s = _({ size: 2, segments: 10, bottom: true, lid: true, body: true, fitLid: false, blinn: true });
  k(() => {
    var _a;
    const e = ((_a = d.selected) == null ? void 0 : _a.geometry).parameters;
    Object.keys(e).forEach((a) => {
      s[a] = e[a];
    });
  });
  function l() {
    if (!d.selected) return;
    const r = d.selected.geometry;
    r.dispose(), d.execute(new g(d.selected, new y(s.size, s.segments, s.bottom, s.lid, s.body, s.fitLid, s.blinn))), r == null ? void 0 : r.computeBoundingSphere(), b.useDispatchSignal("geometryChanged", d.selected);
  }
  return (r, e) => {
    const a = B, m = U;
    return v(), z("div", null, [i(a), o("div", w, [o("span", null, c(t(u)("layout.sider.scene.Size")), 1), i(p, { value: t(s).size, "onUpdate:value": e[0] || (e[0] = (n) => t(s).size = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[1] || (e[1] = (n) => l()) }, null, 8, ["value"])]), o("div", x, [o("span", null, c(t(u)("layout.sider.scene.Segments")), 1), i(p, { value: t(s).segments, "onUpdate:value": e[2] || (e[2] = (n) => t(s).segments = n), class: "!w-90px", size: "small", decimal: 0, min: 1, "show-button": false, onChange: e[3] || (e[3] = (n) => l()) }, null, 8, ["value"])]), o("div", L, [e[9] || (e[9] = o("span", null, "Bottom", -1)), i(m, { size: "small", checked: t(s).bottom, "onUpdate:checked": [e[4] || (e[4] = (n) => t(s).bottom = n), l] }, null, 8, ["checked"])]), o("div", S, [e[10] || (e[10] = o("span", null, "Lid", -1)), i(m, { size: "small", checked: t(s).lid, "onUpdate:checked": [e[5] || (e[5] = (n) => t(s).lid = n), l] }, null, 8, ["checked"])]), o("div", h, [e[11] || (e[11] = o("span", null, "Body", -1)), i(m, { size: "small", checked: t(s).body, "onUpdate:checked": [e[6] || (e[6] = (n) => t(s).body = n), l] }, null, 8, ["checked"])]), o("div", C, [e[12] || (e[12] = o("span", null, "Fitted Lid", -1)), i(m, { size: "small", checked: t(s).fitLid, "onUpdate:checked": [e[7] || (e[7] = (n) => t(s).fitLid = n), l] }, null, 8, ["checked"])]), o("div", E, [e[13] || (e[13] = o("span", null, "Blinn-scaled", -1)), i(m, { size: "small", checked: t(s).blinn, "onUpdate:checked": [e[8] || (e[8] = (n) => t(s).blinn = n), l] }, null, 8, ["checked"])])]);
  };
} });
export {
  K as default
};

import "./EsCubeLoading-B4PtOyrm.js";
import { v as u, bJ as g } from "./astral3d-C-LuXrgB.js";
import { t as a } from "./index-CK2McgV-.js";
import { E as m } from "./index-NLpXcrNB.js";
import { bQ as h } from "./utils-mpEMeiSP.js";
import { k as v, o as w, Z as f, a3 as y, P as l, a4 as o, a6 as d, V as s, e as S } from "./vue-Dj91Y2v6.js";
import { H as b } from "./ui-Cxr8F1gX.js";
import "./i18n-D5HoJgRe.js";
import "./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js";
const x = { class: "sider-scene-geometry-item" }, c = { class: "sider-scene-geometry-item" }, C = { class: "sider-scene-geometry-item" }, z = { class: "sider-scene-geometry-item" }, U = { class: "sider-scene-geometry-item" }, $ = { class: "sider-scene-geometry-item" }, W = v({ __name: "Sidebar.Geometry.BoxGeometry", setup(B) {
  let t = S({ width: 0, height: 0, depth: 0, widthSegments: 0, heightSegments: 0, depthSegments: 0 });
  w(() => {
    var _a;
    const e = ((_a = u.selected) == null ? void 0 : _a.geometry).parameters;
    Object.keys(e).forEach((r) => {
      t[r] = e[r];
    });
  });
  function i() {
    u.selected && u.execute(new g(u.selected, new h(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments)));
  }
  return (p, e) => {
    const r = b;
    return f(), y("div", null, [l(r), o("div", x, [o("span", null, d(s(a)("layout.sider.scene.Width")), 1), l(m, { value: s(t).width, "onUpdate:value": e[0] || (e[0] = (n) => s(t).width = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[1] || (e[1] = (n) => i()) }, null, 8, ["value"])]), o("div", c, [o("span", null, d(s(a)("layout.sider.scene.Height")), 1), l(m, { value: s(t).height, "onUpdate:value": e[2] || (e[2] = (n) => s(t).height = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[3] || (e[3] = (n) => i()) }, null, 8, ["value"])]), o("div", C, [o("span", null, d(s(a)("layout.sider.scene.Depth")), 1), l(m, { value: s(t).depth, "onUpdate:value": e[4] || (e[4] = (n) => s(t).depth = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[5] || (e[5] = (n) => i()) }, null, 8, ["value"])]), o("div", z, [o("span", null, d(s(a)("layout.sider.scene['Width segments']")), 1), l(m, { value: s(t).widthSegments, "onUpdate:value": e[6] || (e[6] = (n) => s(t).widthSegments = n), class: "!w-90px", size: "small", min: 1, "show-button": false, onChange: e[7] || (e[7] = (n) => i()) }, null, 8, ["value"])]), o("div", U, [o("span", null, d(s(a)("layout.sider.scene['Height segments']")), 1), l(m, { value: s(t).heightSegments, "onUpdate:value": e[8] || (e[8] = (n) => s(t).heightSegments = n), class: "!w-90px", size: "small", min: 1, "show-button": false, onChange: e[9] || (e[9] = (n) => i()) }, null, 8, ["value"])]), o("div", $, [o("span", null, d(s(a)("layout.sider.scene['Depth segments']")), 1), l(m, { value: s(t).depthSegments, "onUpdate:value": e[10] || (e[10] = (n) => s(t).depthSegments = n), class: "!w-90px", size: "small", min: 1, "show-button": false, onChange: e[11] || (e[11] = (n) => i()) }, null, 8, ["value"])])]);
  };
} });
export {
  W as default
};

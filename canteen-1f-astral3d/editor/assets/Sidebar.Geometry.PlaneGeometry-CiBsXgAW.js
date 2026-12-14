import "./EsCubeLoading-B4PtOyrm.js";
import { v as m, bJ as g } from "./astral3d-C-LuXrgB.js";
import { t as r } from "./index-CK2McgV-.js";
import { E as d } from "./index-NLpXcrNB.js";
import { P as h } from "./utils-mpEMeiSP.js";
import { k as v, o as f, Z as w, a3 as c, P as i, a4 as o, a6 as u, V as s, e as y } from "./vue-Dj91Y2v6.js";
import { H as S } from "./ui-Cxr8F1gX.js";
import "./i18n-D5HoJgRe.js";
import "./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js";
const b = { class: "sider-scene-geometry-item" }, x = { class: "sider-scene-geometry-item" }, _ = { class: "sider-scene-geometry-item" }, C = { class: "sider-scene-geometry-item" }, V = v({ __name: "Sidebar.Geometry.PlaneGeometry", setup(z) {
  let t = y({ width: 1, height: 1, widthSegments: 1, heightSegments: 1 });
  f(() => {
    var _a;
    const p = (_a = m.selected) == null ? void 0 : _a.geometry;
    if (!p) return;
    const e = p.parameters;
    Object.keys(e).forEach((l) => {
      t[l] = e[l];
    });
  });
  function a() {
    m.selected && m.execute(new g(m.selected, new h(t.width, t.height, t.widthSegments, t.heightSegments)));
  }
  return (p, e) => {
    const l = S;
    return w(), c("div", null, [i(l), o("div", b, [o("span", null, u(s(r)("layout.sider.scene.Width")), 1), i(d, { value: s(t).width, "onUpdate:value": e[0] || (e[0] = (n) => s(t).width = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[1] || (e[1] = (n) => a()) }, null, 8, ["value"])]), o("div", x, [o("span", null, u(s(r)("layout.sider.scene.Height")), 1), i(d, { value: s(t).height, "onUpdate:value": e[2] || (e[2] = (n) => s(t).height = n), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[3] || (e[3] = (n) => a()) }, null, 8, ["value"])]), o("div", _, [o("span", null, u(s(r)("layout.sider.scene['Width segments']")), 1), i(d, { value: s(t).widthSegments, "onUpdate:value": e[4] || (e[4] = (n) => s(t).widthSegments = n), class: "!w-90px", size: "small", decimal: 0, min: 1, "show-button": false, onChange: e[5] || (e[5] = (n) => a()) }, null, 8, ["value"])]), o("div", C, [o("span", null, u(s(r)("layout.sider.scene['Height segments']")), 1), i(d, { value: s(t).heightSegments, "onUpdate:value": e[6] || (e[6] = (n) => s(t).heightSegments = n), class: "!w-90px", size: "small", decimal: 0, min: 1, "show-button": false, onChange: e[7] || (e[7] = (n) => a()) }, null, 8, ["value"])])]);
  };
} });
export {
  V as default
};

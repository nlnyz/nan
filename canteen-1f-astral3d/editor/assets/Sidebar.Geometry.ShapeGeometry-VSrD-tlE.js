import { v as e, bJ as u } from "./astral3d-C-LuXrgB.js";
import { t as c } from "./index-CK2McgV-.js";
import { E as f } from "./index-NLpXcrNB.js";
import { H as g, B as S } from "./ui-Cxr8F1gX.js";
import { df as y, de as x } from "./utils-mpEMeiSP.js";
import { k as w, o as b, Z as h, a3 as E, P as r, a4 as a, a6 as i, V as o, $ as B, j as C, e as k } from "./vue-Dj91Y2v6.js";
import "./i18n-D5HoJgRe.js";
import "./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js";
import "./EsCubeLoading-B4PtOyrm.js";
const G = { class: "sider-scene-geometry-item" }, N = { class: "sider-scene-geometry-item text-center" }, T = w({ __name: "Sidebar.Geometry.ShapeGeometry", setup(V) {
  let t = k({ curveSegments: 12 }), s;
  b(() => {
    var _a;
    s = ((_a = e.selected) == null ? void 0 : _a.geometry).parameters, t.curveSegments = s.curveSegments || 12;
  });
  function l() {
    e.selected && e.execute(new u(e.selected, new y(s.shapes, t.curveSegments)));
  }
  function d() {
    e.selected && e.execute(new u(e.selected, new x(s.shapes, { curveSegments: t.curveSegments })));
  }
  return (p, n) => {
    const v = g, _ = S;
    return h(), E("div", null, [r(v), a("div", G, [a("span", null, i(o(c)("layout.sider.scene['Curve Segments']")), 1), r(f, { value: o(t).curveSegments, "onUpdate:value": n[0] || (n[0] = (m) => o(t).curveSegments = m), class: "!w-90px", size: "small", decimal: 0, min: 1, "show-button": false, onChange: n[1] || (n[1] = (m) => l()) }, null, 8, ["value"])]), a("div", N, [r(_, { onClick: d }, { default: B(() => [C(i(o(c)("layout.sider.scene.Extrude")), 1)]), _: 1 })])]);
  };
} });
export {
  T as default
};

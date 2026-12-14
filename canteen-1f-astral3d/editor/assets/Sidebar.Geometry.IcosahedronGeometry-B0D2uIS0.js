import { v as o, bJ as c, a as f } from "./astral3d-C-LuXrgB.js";
import { t as m } from "./index-CK2McgV-.js";
import { E as d } from "./index-NLpXcrNB.js";
import { dg as v } from "./utils-mpEMeiSP.js";
import { k as g, o as _, Z as y, a3 as b, P as i, a4 as r, a6 as u, V as s, e as w } from "./vue-Dj91Y2v6.js";
import { H as x } from "./ui-Cxr8F1gX.js";
import "./i18n-D5HoJgRe.js";
import "./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js";
import "./EsCubeLoading-B4PtOyrm.js";
const h = { class: "sider-scene-geometry-item" }, C = { class: "sider-scene-geometry-item" }, z = g({ __name: "Sidebar.Geometry.IcosahedronGeometry", setup(E) {
  let t = w({ radius: 1, detail: 1 });
  _(() => {
    var _a;
    const e = ((_a = o.selected) == null ? void 0 : _a.geometry).parameters;
    Object.keys(e).forEach((n) => {
      t[n] = e[n];
    });
  });
  function l() {
    o.selected && (o.execute(new c(o.selected, new v(t.radius, t.detail))), f.useDispatchSignal("objectChanged", o.selected));
  }
  return (p, e) => {
    const n = x;
    return y(), b("div", null, [i(n), r("div", h, [r("span", null, u(s(m)("layout.sider.scene.Radius")), 1), i(d, { value: s(t).radius, "onUpdate:value": e[0] || (e[0] = (a) => s(t).radius = a), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[1] || (e[1] = (a) => l()) }, null, 8, ["value"])]), r("div", C, [r("span", null, u(s(m)("layout.sider.scene['Facet segments']")), 1), i(d, { value: s(t).detail, "onUpdate:value": e[2] || (e[2] = (a) => s(t).detail = a), class: "!w-90px", size: "small", decimal: 0, min: 0, "show-button": false, onChange: e[3] || (e[3] = (a) => l()) }, null, 8, ["value"])])]);
  };
} });
export {
  z as default
};

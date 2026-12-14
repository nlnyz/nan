import { v as n, bJ as c } from "./astral3d-C-LuXrgB.js";
import { t as m } from "./index-CK2McgV-.js";
import { E as d } from "./index-NLpXcrNB.js";
import { dd as f } from "./utils-mpEMeiSP.js";
import { k as v, o as y, Z as _, a3 as g, P as i, a4 as r, a6 as u, V as s, e as b } from "./vue-Dj91Y2v6.js";
import { H as w } from "./ui-Cxr8F1gX.js";
import "./i18n-D5HoJgRe.js";
import "./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js";
import "./EsCubeLoading-B4PtOyrm.js";
const x = { class: "sider-scene-geometry-item" }, D = { class: "sider-scene-geometry-item" }, S = v({ __name: "Sidebar.Geometry.DodecahedronGeometry", setup(E) {
  let t = b({ radius: 1, detail: 0 });
  y(() => {
    var _a;
    const e = ((_a = n.selected) == null ? void 0 : _a.geometry).parameters;
    Object.keys(e).forEach((a) => {
      t[a] = e[a];
    });
  });
  function l() {
    n.selected && n.execute(new c(n.selected, new f(t.radius, t.detail)));
  }
  return (p, e) => {
    const a = w;
    return _(), g("div", null, [i(a), r("div", x, [r("span", null, u(s(m)("layout.sider.scene.Radius")), 1), i(d, { value: s(t).radius, "onUpdate:value": e[0] || (e[0] = (o) => s(t).radius = o), class: "!w-90px", size: "small", decimal: 2, min: 0, "show-button": false, onChange: e[1] || (e[1] = (o) => l()) }, null, 8, ["value"])]), r("div", D, [r("span", null, u(s(m)("layout.sider.scene['Facet segments']")), 1), i(d, { value: s(t).detail, "onUpdate:value": e[2] || (e[2] = (o) => s(t).detail = o), class: "!w-90px", size: "small", decimal: 0, min: 0, "show-button": false, onChange: e[3] || (e[3] = (o) => l()) }, null, 8, ["value"])])]);
  };
} });
export {
  S as default
};

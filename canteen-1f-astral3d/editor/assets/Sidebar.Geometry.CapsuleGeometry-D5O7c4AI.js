import { v as i, bJ as g } from "./astral3d-C-LuXrgB.js";
import { t as m } from "./index-CK2McgV-.js";
import { E as u } from "./index-NLpXcrNB.js";
import { da as v } from "./utils-mpEMeiSP.js";
import { k as c, o as f, Z as y, a3 as w, P as l, a4 as n, a6 as d, V as t, e as S } from "./vue-Dj91Y2v6.js";
import { H as b } from "./ui-Cxr8F1gX.js";
import "./i18n-D5HoJgRe.js";
import "./EsPopTreeSelect.vue_vue_type_script_setup_true_lang-CqAMaKrg.js";
import "./EsCubeLoading-B4PtOyrm.js";
const C = { class: "sider-scene-geometry-item" }, x = { class: "sider-scene-geometry-item" }, _ = { class: "sider-scene-geometry-item" }, z = { class: "sider-scene-geometry-item" }, D = c({ __name: "Sidebar.Geometry.CapsuleGeometry", setup(E) {
  let s = S({ radius: 1, length: 1, capSegments: 4, radialSegments: 8 });
  f(() => {
    var _a;
    const e = ((_a = i.selected) == null ? void 0 : _a.geometry).parameters;
    Object.keys(e).forEach((r) => {
      s[r] = e[r];
    });
  });
  function o() {
    i.selected && i.execute(new g(i.selected, new v(s.radius, s.length, s.capSegments, s.radialSegments)));
  }
  return (p, e) => {
    const r = b;
    return y(), w("div", null, [l(r), n("div", C, [n("span", null, d(t(m)("layout.sider.scene.Radius")), 1), l(u, { value: t(s).radius, "onUpdate:value": e[0] || (e[0] = (a) => t(s).radius = a), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[1] || (e[1] = (a) => o()) }, null, 8, ["value"])]), n("div", x, [n("span", null, d(t(m)("layout.sider.scene.Length")), 1), l(u, { value: t(s).length, "onUpdate:value": e[2] || (e[2] = (a) => t(s).length = a), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[3] || (e[3] = (a) => o()) }, null, 8, ["value"])]), n("div", _, [n("span", null, d(t(m)("layout.sider.scene['Cap segments']")), 1), l(u, { value: t(s).capSegments, "onUpdate:value": e[4] || (e[4] = (a) => t(s).capSegments = a), class: "!w-90px", size: "small", decimal: 2, "show-button": false, onChange: e[5] || (e[5] = (a) => o()) }, null, 8, ["value"])]), n("div", z, [n("span", null, d(t(m)("layout.sider.scene['Radial segments']")), 1), l(u, { value: t(s).radialSegments, "onUpdate:value": e[6] || (e[6] = (a) => t(s).radialSegments = a), class: "!w-90px", size: "small", decimal: 0, "show-button": false, onChange: e[7] || (e[7] = (a) => o()) }, null, 8, ["value"])])]);
  };
} });
export {
  D as default
};

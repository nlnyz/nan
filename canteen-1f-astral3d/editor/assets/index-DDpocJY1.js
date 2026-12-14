import { k as x, a3 as S, Z as m, a4 as h, a8 as $, P as n, z as D, $ as s, _ as v, V as p, a5 as T, l as M, v as I, r as y, w as j, a6 as C, j as A, o as P, aa as B, n as G, b as Z, F as E, a7 as J, af as Q, al as W, p as O } from "./vue-Dj91Y2v6.js";
import { t as g, _ as V, u as X } from "./index-CK2McgV-.js";
import { ah as z, ad as c, ai as Y, J as ee, aa as ne } from "./utils-mpEMeiSP.js";
import { a as k, T as te, v as U, y as oe } from "./astral3d-C-LuXrgB.js";
import { S as ae, E as ie, D as se } from "./EsCubeLoading-B4PtOyrm.js";
import { q as K, B as N, G as L, a5 as H, T as F, x as re, w as le, ak as ce } from "./ui-Cxr8F1gX.js";
import { r as de } from "./render-6RuOYgWe.js";
import "./i18n-D5HoJgRe.js";
const ue = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 32 32" }, pe = h("path", { d: "M30 20v-8h-8v3h-5V7a2 2 0 0 0-2-2h-5V2H2v8h8V7h5v18a2 2 0 0 0 2 2h5v3h8v-8h-8v3h-5v-8h5v3zM8 8H4V4h4zm16 16h4v4h-4zm0-10h4v4h-4z", fill: "currentColor" }, null, -1), me = [pe], _e = x({ name: "TreeView", render: function(e, r) {
  return m(), S("svg", ue, me);
} }), fe = x({ __name: "PreviewSceneTree", setup(a) {
  const e = y(false);
  return (r, d) => {
    const u = K, t = N, o = L;
    return m(), S("div", { class: "absolute top-2 left-2", onPointerdown: d[2] || (d[2] = $(() => {
    }, ["stop"])) }, [n(D, { name: "wh-btn-fade", duration: 500 }, { default: s(() => [e.value ? T("", true) : (m(), v(t, { key: 0, strong: "", secondary: "", onClick: d[0] || (d[0] = (l) => e.value = true), class: "absolute w-60px h-40px z-1" }, { default: s(() => [n(u, { size: "24" }, { default: s(() => [n(p(_e))]), _: 1 })]), _: 1 }))]), _: 1 }), n(D, { name: "wh-fade", duration: 500 }, { default: s(() => [M(n(o, { size: "small", title: p(g)("preview.Scene Tree"), closable: "", onClose: d[1] || (d[1] = (l) => e.value = false), class: "absolute w-300px h-600px z-2", "header-style": "height:8%;padding: 10px 15px;", "content-style": "height:92%;padding: 8px 10px;" }, { default: s(() => [n(ae)]), _: 1 }, 8, ["title"]), [[I, e.value]])]), _: 1 })], 32);
  };
} }), we = V(fe, [["__scopeId", "data-v-cf83e938"]]), ve = { class: "flex w-full" }, ge = { class: "w-30%" }, he = x({ __name: "AutoRotate", setup(a) {
  const e = z(), r = y(false);
  j(() => e.menuList.autoRotate.active, (u) => {
    r.value = u;
  });
  function d() {
    r.value = false;
  }
  return (u, t) => {
    const o = H, l = F, i = L;
    return r.value ? (m(), v(i, { key: 0, title: p(g)("preview.Auto rotation"), closable: "", onClose: d, size: "small", segmented: { content: true, footer: "soft" } }, { default: s(() => [h("div", ve, [h("span", ge, C(p(g)("preview.Rotational speed")), 1), n(o, { value: p(e).autoRotateSpeed, "onUpdate:value": t[0] || (t[0] = (_) => p(e).autoRotateSpeed = _), step: 1, min: 1, max: 100, class: "w-50%" }, null, 8, ["value"]), n(l, { code: "", class: "w-18% ml-2% text-align-center" }, { default: s(() => [A(C(p(e).autoRotateSpeed), 1)]), _: 1 })])]), _: 1 }, 8, ["title"])) : T("", true);
  };
} }), xe = { class: "flex w-full" }, ye = { class: "w-30%" }, be = x({ __name: "ModelExplode", setup(a) {
  const e = z(), r = y(false);
  j(() => e.menuList.explode.active, (t) => {
    r.value = t;
  });
  function d() {
    c.explodeModel && c.Explode.explodeModel(c.explodeModel, e.explodeScalar);
  }
  function u() {
    r.value = false;
  }
  return P(() => {
    k.useAddSignal("objectSelected", (t) => {
      e.menuList.explode.active && t !== c.explodeModel && (t == null ? void 0 : t.isAncestor(c.explodeModel)) && c.explode();
    });
  }), (t, o) => {
    const l = H, i = F, _ = L;
    return r.value ? (m(), v(_, { key: 0, title: p(g)("preview.Explode"), closable: "", onClose: u, size: "small", segmented: { content: true, footer: "soft" } }, { default: s(() => [h("div", xe, [h("span", ye, C(p(g)("preview.Explode scalar")), 1), n(l, { value: p(e).explodeScalar, "onUpdate:value": [o[0] || (o[0] = (R) => p(e).explodeScalar = R), d], placement: "top", step: 0.1, min: 0, max: 10, class: "w-50%" }, null, 8, ["value"]), n(i, { code: "", class: "w-18% ml-2% text-align-center" }, { default: s(() => [A(C(p(e).explodeScalar), 1)]), _: 1 })])]), _: 1 }, 8, ["title"])) : T("", true);
  };
} }), Se = { class: "fixed bottom-150px right-15px z-9999 w-300px" }, Re = x({ __name: "index", setup(a) {
  return (e, r) => (m(), S("div", Se, [n(he), n(be)]));
} }), Ce = x({ __name: "OperationItem", props: { oKey: { default: "" }, operation: { default: () => ({ name: "", icon: Y }) } }, setup(a) {
  const e = a;
  function r() {
    e.operation.children || c.Init(e.oKey);
  }
  function d(t) {
    if (!t) return [];
    const o = [];
    return Object.entries(t).forEach(([l, i]) => {
      o.push({ key: l, label: i.name, icon: de(i.icon), disabled: i.disabled || false });
    }), o;
  }
  function u(t) {
    c.Init(t);
  }
  return (t, o) => {
    const l = K, i = N, _ = re, R = le;
    return a.operation.children ? (m(), v(_, { key: 0, trigger: "hover", options: d(a.operation.children), onSelect: u }, { default: s(() => [M(n(i, { bordered: false, tag: "div", loading: a.operation.loading, disabled: a.operation.disabled, type: a.operation.active ? "primary" : "default", onClick: $(r, ["stop"]), class: "mr-10px" }, { icon: s(() => [n(l, null, { default: s(() => [(m(), v(B(a.operation.icon)))]), _: 1 })]), _: 1 }, 8, ["loading", "disabled", "type"]), [[I, a.operation.show]])]), _: 1 }, 8, ["options"])) : (m(), v(R, { key: 1, trigger: "hover" }, { trigger: s(() => [M(n(i, { bordered: false, tag: "div", loading: a.operation.loading, disabled: a.operation.disabled, type: a.operation.active ? "primary" : "default", onClick: $(r, ["stop"]), class: "mr-10px" }, { icon: s(() => [n(l, null, { default: s(() => [(m(), v(B(a.operation.icon)))]), _: 1 })]), _: 1 }, 8, ["loading", "disabled", "type"]), [[I, a.operation.show]])]), default: s(() => [A(" " + C(a.operation.name), 1)]), _: 1 }));
  };
} }), ke = { class: "w-full h-0 flex justify-center items-end absolute bottom-15px" }, $e = x({ __name: "Operations", setup(a) {
  const e = z();
  function r() {
  }
  function d(o) {
    e.menuList.autoRotate.active && (window.viewer.modules.controls.azimuthAngle += e.autoRotateSpeed * o.delta * ee.DEG2RAD), e.menuList.miniMap.active && c.MiniMap.update(), e.menuList.roaming.active && c.Roaming.isRoaming && o.toBeRender(true);
  }
  function u(o) {
    if (e.menuList.roaming.active && c.Roaming.isRoaming) {
      const l = o.delta / 3;
      for (let i = 0; i < 3; i++) c.Roaming.render(l);
    }
  }
  function t(o, l) {
    !c.Roaming.isRoaming || !c.Roaming.person || (c.Roaming.person.rotation.y = l.azimuthAngle + Math.PI);
  }
  return P(async () => {
    await G(), window.viewer.addEventListener("afterAnimation", d), window.viewer.addEventListener("beforeRender", u), k.useAddSignal("cameraChanged", t);
  }), Z(() => {
    window.viewer.removeEventListener("afterAnimation", d), window.viewer.removeEventListener("beforeRender", u), k.useRemoveSignal("cameraChanged", t);
  }), (o, l) => {
    const i = L;
    return m(), S(E, null, [h("div", ke, [n(i, { size: "small", class: "w-max", "content-style": "padding: 5px 0 5px 10px; display: flex;", onClick: $(r, ["stop"]) }, { default: s(() => [(m(true), S(E, null, J(Object.keys(p(e).menuList), (_) => (m(), v(Ce, { key: _, oKey: _, operation: p(e).menuList[_] }, null, 8, ["oKey", "operation"]))), 128))]), _: 1 })]), n(Re)], 64);
  };
} }), ze = V($e, [["__scopeId", "data-v-79fe2a9c"]]), Le = { id: "preview", class: "w-full h-full" }, Me = x({ __name: "index", setup(a) {
  const e = W(), r = X(), d = z(), u = te(), t = y(u.sceneInfo), o = y(u.drawing);
  O("sceneInfo", t), O("drawingInfo", o);
  const l = y(), i = y(true);
  P(async () => {
    U.setConfig({ theme: r.theme.replace("Theme", ""), mainColor: r.mainColor.hexHover }), window.viewer = new oe({ container: l.value, edit: { enabled: false }, grid: { enabled: false }, request: { baseUrl: "/file/static/" } }), await G(), await _();
  });
  async function _() {
    var _a, _b;
    const b = e.params.id;
    if (!b) {
      (_a = window.$message) == null ? void 0 : _a.error(g("prompt['Parameter error!']"));
      return;
    }
    const f = await ne(b);
    if (f.error !== null) {
      (_b = window.$message) == null ? void 0 : _b.error(g("scene.Failed to get scene data"));
      return;
    }
    U.project.setKey("sceneInfo", f.data), t.value = f.data, i.value = false, R(f.data);
  }
  function R(b) {
    if (!b.zip) {
      window.viewer.options.hdr = "/static/resource/hdr/cloudy.hdr", window.viewer.loadEnv(true);
      return;
    }
    window.viewer.options.hdr = "";
    let f = window.$notification.info({ title: window.$t("scene['Get the scene data']") + "...", content: window.$t("other.Loading") + "...", closable: false });
    window.viewer.package.unpack({ url: b.zip, onSceneLoad: (w) => {
      var _a;
      ((_a = w.controls) == null ? void 0 : _a.state) && (c.InitControlsState = w.controls.state), k.useDispatchSignal("sceneResize");
    }, onComplete: () => {
      var _a;
      c.Roaming.generateColliderEnvironment().then(() => {
        const w = () => {
          c.Roaming.person !== void 0 ? d.menuList.roaming.loading = false : setTimeout(() => {
            w();
          }, 200);
        };
        w();
      }).catch((w) => {
        var _a2;
        (_a2 = window.$message) == null ? void 0 : _a2.error(`[Roaming]: ${w}`);
      }), (_a = window.$message) == null ? void 0 : _a.success(g("scene['Loading completed!']")), k.useDispatchSignal("sceneLoadComplete"), f.destroy();
    } });
  }
  return (b, f) => {
    const w = ce;
    return m(), S(E, null, [n(ie, { visible: i.value, "onUpdate:visible": f[0] || (f[0] = (q) => i.value = q) }, null, 8, ["visible"]), h("div", Le, [n(w, { direction: "horizontal", max: 0.85, min: 0.15, "pane1-style": { display: o.value.isUploaded ? "flex" : "none" }, "resize-trigger-size": o.value.isUploaded ? 3 : 0 }, Q({ 2: s(() => [h("div", { ref_key: "viewportRef", ref: l, class: "relative w-full h-full" }, null, 512), n(we), n(ze)]), _: 2 }, [o.value.isUploaded ? { name: "1", fn: s(() => [n(se)]), key: "0" } : void 0]), 1032, ["pane1-style", "resize-trigger-size"])])], 64);
  };
} }), Oe = V(Me, [["__scopeId", "data-v-cfc6e309"]]);
export {
  Oe as default
};

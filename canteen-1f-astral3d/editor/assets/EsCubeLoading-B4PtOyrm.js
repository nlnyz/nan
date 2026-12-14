var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { k as tt, Z as Ue, a3 as Ze, a4 as Ve, ab as Sn, r as mt, o as Ln, b as Yn, F as Kn, a7 as Ei, P as wt, i as qn, c as kn, _ as Gt, $ as At, j as xi, a6 as Mi, aa as rr, n as Ti, V as Bt, a9 as Gi, H as no, w as io, ad as ao, ag as ro, s as oo, m as qt, a5 as so } from "./vue-Dj91Y2v6.js";
import { v as Ae, d as Hi, a as Je, M as lo, N as co, c as fo, g as uo, O as ho } from "./astral3d-C-LuXrgB.js";
import { t as dt, o as po, _ as Ri } from "./index-CK2McgV-.js";
import { al as or, B as sr, q as $n, w as lr, $ as mo, F as _o, o as go, x as vo, C as So, ah as Eo, ap as Vi, ac as ki } from "./ui-Cxr8F1gX.js";
import { aj as Xt, ak as xo, al as Zt, y as Mo, G as rt, am as To, an as at, ao as Ye, ap as yt, aq as zi, ar as mn, as as Ro, at as cr, au as Wi, av as Yt, aw as lt, h as on, H as jt, ax as $t, ay as It, az as bn, g as Ie, aA as Ao, aB as Xi, aC as bo, aD as wo, aE as Mn, aF as Co, aG as Po, aH as Lo, aI as Do, aJ as yo, aK as Io, aL as Uo, aM as No, aN as Oo, aO as Fo, aP as Bo, aQ as Go, aR as Ho, aS as Vo, aT as ko, Q as zo, N as pi, R as Wo, aU as ei, j as Vt, aV as Un, aW as Xo, aX as sn, aY as Yo, aZ as Ko, a_ as fr, a$ as qo, b0 as dr, b1 as $o, b2 as ur, b3 as Zo, a5 as jo, b4 as Qo, Y as _n, V as Ke, B as hr, b5 as Jo, p as cn, b6 as Bn, b7 as es, b8 as hn, b9 as Rn, ba as gn, bb as wn, i as en, bc as Cn, bd as pr, be as fn, F as Yi, Z as ts, O as ns, bf as ln, bg as vn, bh as Qe, bi as is, bj as Gn, bk as as, bl as ti, bm as tn, bn as rs, bo as os, bp as ss, bq as dn, M as He, br as mr, bs as _r, bt as gr, bu as vr, bv as zn, bw as Sr, bx as Er, by as ls, bz as cs, bA as fs, bB as ds, bC as us, bD as hs, bE as ps, bF as ms, bG as Ki, bH as _s, bI as Hn, bJ as gs, bK as qi, bL as $i, bM as Zi, bN as vs, bO as ji, bP as Ss, bQ as Ai, bR as mi, P as xr, bS as Mr, bT as Tr, bU as _i, bV as Rr, bW as Es, bX as xs, bY as Ms, bZ as Ts, b_ as Ar, b$ as Rs, c0 as As, c1 as bs, c2 as ni, c3 as ii, c4 as ai, c5 as ri, c6 as Qi, c7 as Ji, c8 as ea, c9 as ta, ca as na, cb as ia, cc as aa, cd as ra, ce as oa, cf as gi, cg as sa, ch as la, ci as ca, cj as fa, ck as da, cl as ua, cm as ha, cn as pa, co as ma, cp as _a, cq as ga, cr as va, cs as Sa, ct as Ea, cu as xa, cv as Ma, cw as Ta, cx as Ra, cy as Aa, cz as ba, cA as vi, cB as wa, cC as br, cD as Ca, cE as wr, cF as ws, cG as Cs, cH as Pa, cI as Dt, cJ as Ps, cK as Cr, cL as Pr, cM as Lr, cN as Dr, cO as yr, cP as Ir, cQ as Ur, I as oi, cR as si, k as Nr, cS as Wn, cT as Pn, cU as Ls, cV as Ds, cW as ys, cX as Is, cY as Us, cZ as Ns, x as Os, c_ as Fs, c$ as Bs, d0 as Gs, d1 as Hs, d2 as pn, d3 as un, d4 as La, d5 as Da, d6 as Vs, J as ks, z as zs, d7 as Ws, ac as ya, C as Ia, u as Xs, t as Ys, d8 as li, d9 as ci } from "./utils-mpEMeiSP.js";
const Ks = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 32 32" }, qs = Ve("path", { d: "M29 26H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h6.46l1.71-2.55A1 1 0 0 1 12 4h8a1 1 0 0 1 .83.45L22.54 7H29a1 1 0 0 1 1 1v17a1 1 0 0 1-1 1zM4 24h24V9h-6a1 1 0 0 1-.83-.45L19.46 6h-6.92l-1.71 2.55A1 1 0 0 1 10 9H4z", fill: "currentColor" }, null, -1), $s = Ve("path", { d: "M16 22a6 6 0 1 1 6-6a6 6 0 0 1-6 6zm0-10a4 4 0 1 0 4 4a4 4 0 0 0-4-4z", fill: "currentColor" }, null, -1), Zs = [qs, $s], js = tt({ name: "Camera", render: function(n, t) {
  return Ue(), Ze("svg", Ks, Zs);
} }), Qs = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 32 32" }, Js = Ve("path", { d: "M19.14 28a3.42 3.42 0 0 1-2.42-5.85L21.86 17a1.42 1.42 0 1 0-2-2L13 21.85a3.5 3.5 0 0 1-4.85 0a3.43 3.43 0 0 1 0-4.84l8.58-8.58a1.42 1.42 0 1 0-2-2L6.41 14.7L5 13.3L13.29 5a3.43 3.43 0 0 1 4.84 4.85l-8.57 8.57a1.42 1.42 0 0 0 0 2a1.45 1.45 0 0 0 2 0l6.86-6.86a3.43 3.43 0 1 1 4.85 4.84l-5.15 5.15a1.42 1.42 0 0 0 2 2l4.44-4.43L26 22.56L21.56 27a3.38 3.38 0 0 1-2.42 1z", fill: "currentColor" }, null, -1), el = [Js], tl = tt({ name: "Draw", render: function(n, t) {
  return Ue(), Ze("svg", Qs, el);
} }), nl = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 32 32" }, il = Ve("path", { d: "M25 11a5.008 5.008 0 0 0-4.899 4H11.9a5 5 0 1 0 0 2H20.1A5 5 0 1 0 25 11zm0 8a3 3 0 1 1 3-3a3.003 3.003 0 0 1-3 3z", fill: "currentColor" }, null, -1), al = [il], rl = tt({ name: "FloatingIp", render: function(n, t) {
  return Ue(), Ze("svg", nl, al);
} }), ol = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 32 32" }, sl = Ve("path", { d: "M11.17 6l3.42 3.41l.58.59H28v16H4V6h7.17m0-2H4a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2H16l-3.41-3.41A2 2 0 0 0 11.17 4z", fill: "currentColor" }, null, -1), ll = [sl], cl = tt({ name: "Folder", render: function(n, t) {
  return Ue(), Ze("svg", ol, ll);
} }), fl = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 32 32" }, dl = Sn('<path d="M20 18h2v2h-2z" fill="currentColor"></path><path d="M28 16h2v2h-2z" fill="currentColor"></path><path d="M14 6h2v2h-2z" fill="currentColor"></path><path d="M16 22h-4v-6a2.002 2.002 0 0 0-2-2H4a2.002 2.002 0 0 0-2 2v6a2.002 2.002 0 0 0 2 2h6v4a2.002 2.002 0 0 0 2 2h4a2.002 2.002 0 0 0 2-2v-4a2.002 2.002 0 0 0-2-2zM4 22v-6h6v6zm8 6v-4h4v4z" fill="currentColor"></path><path d="M28 30h-4a2.002 2.002 0 0 1-2-2v-4a2.002 2.002 0 0 1 2-2h4a2.002 2.002 0 0 1 2 2v4a2.002 2.002 0 0 1-2 2zm-4-6v4h4v-4z" fill="currentColor"></path><path d="M28 2h-6a2.002 2.002 0 0 0-2 2v6h-2a2.002 2.002 0 0 0-2 2v2a2.002 2.002 0 0 0 2 2h2a2.002 2.002 0 0 0 2-2v-2h6a2.002 2.002 0 0 0 2-2V4a2.002 2.002 0 0 0-2-2zM18 14v-2h2v2zm4-4V4h6v6z" fill="currentColor"></path><path d="M8 10H4a2.002 2.002 0 0 1-2-2V4a2.002 2.002 0 0 1 2-2h4a2.002 2.002 0 0 1 2 2v4a2.002 2.002 0 0 1-2 2zM4 4v4h4V4z" fill="currentColor"></path>', 7), ul = [dl], hl = tt({ name: "HeatMap", render: function(n, t) {
  return Ue(), Ze("svg", fl, ul);
} }), pl = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 32 32" }, ml = Ve("path", { d: "M19 14a3 3 0 1 0-3-3a3 3 0 0 0 3 3zm0-4a1 1 0 1 1-1 1a1 1 0 0 1 1-1z", fill: "currentColor" }, null, -1), _l = Ve("path", { d: "M26 4H6a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 22H6v-6l5-5l5.59 5.59a2 2 0 0 0 2.82 0L21 19l5 5zm0-4.83l-3.59-3.59a2 2 0 0 0-2.82 0L18 19.17l-5.59-5.59a2 2 0 0 0-2.82 0L6 17.17V6h20z", fill: "currentColor" }, null, -1), gl = [ml, _l], vl = tt({ name: "Image", render: function(n, t) {
  return Ue(), Ze("svg", pl, gl);
} }), Sl = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 32 32" }, El = Sn('<path d="M15 2h2v5h-2z" fill="currentColor"></path><path d="M21.687 8.9l3.506-3.507l1.414 1.415l-3.506 3.506z" fill="currentColor"></path><path d="M25 15h5v2h-5z" fill="currentColor"></path><path d="M21.687 23.1l1.414-1.414l3.506 3.506l-1.414 1.415z" fill="currentColor"></path><path d="M15 25h2v5h-2z" fill="currentColor"></path><path d="M5.394 25.192L8.9 21.686l1.414 1.415l-3.506 3.506z" fill="currentColor"></path><path d="M2 15h5v2H2z" fill="currentColor"></path><path d="M5.394 6.808l1.414-1.415L10.314 8.9L8.9 10.314z" fill="currentColor"></path><path d="M16 12a4 4 0 1 1-4 4a4.005 4.005 0 0 1 4-4m0-2a6 6 0 1 0 6 6a6 6 0 0 0-6-6z" fill="currentColor"></path>', 9), xl = [El], Ml = tt({ name: "Light", render: function(n, t) {
  return Ue(), Ze("svg", Sl, xl);
} }), Tl = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 32 32" }, Rl = Ve("path", { d: "M16 30l-8.436-9.949a35.076 35.076 0 0 1-.348-.451A10.889 10.889 0 0 1 5 13a11 11 0 0 1 22 0a10.884 10.884 0 0 1-2.215 6.597l-.001.003s-.3.394-.345.447zM8.812 18.395c.002 0 .234.308.287.374L16 26.908l6.91-8.15c.044-.055.278-.365.279-.366A8.901 8.901 0 0 0 25 13a9 9 0 0 0-18 0a8.905 8.905 0 0 0 1.813 5.395z", fill: "currentColor" }, null, -1), Al = Ve("path", { d: "M21 18h-2v-8h-6v8h-2v-8a2.002 2.002 0 0 1 2-2h6a2.002 2.002 0 0 1 2 2z", fill: "currentColor" }, null, -1), bl = Ve("path", { d: "M15 16h2v2h-2z", fill: "currentColor" }, null, -1), wl = Ve("path", { d: "M15 12h2v2h-2z", fill: "currentColor" }, null, -1), Cl = [Rl, Al, bl, wl], Pl = tt({ name: "LocationCompany", render: function(n, t) {
  return Ue(), Ze("svg", Tl, Cl);
} }), Ll = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 32 32" }, Dl = Sn('<path d="M16 20a4 4 0 1 1 4-4a4.005 4.005 0 0 1-4 4zm0-6a2 2 0 1 0 2 2a2.002 2.002 0 0 0-2-2z" fill="currentColor"></path><path d="M5 20a4 4 0 1 1 4-4a4.005 4.005 0 0 1-4 4zm0-6a2 2 0 1 0 2 2a2.002 2.002 0 0 0-2-2z" fill="currentColor"></path><path d="M10 31a4 4 0 1 1 4-4a4.005 4.005 0 0 1-4 4zm0-6a2 2 0 1 0 2 2a2.002 2.002 0 0 0-2-2z" fill="currentColor"></path><path d="M22 31a4 4 0 1 1 4-4a4.005 4.005 0 0 1-4 4zm0-6a2 2 0 1 0 2 2a2.002 2.002 0 0 0-2-2z" fill="currentColor"></path><path d="M27 20a4 4 0 1 1 4-4a4.005 4.005 0 0 1-4 4zm0-6a2 2 0 1 0 2 2a2.002 2.002 0 0 0-2-2z" fill="currentColor"></path><path d="M22 9a4 4 0 1 1 4-4a4.005 4.005 0 0 1-4 4zm0-6a2 2 0 1 0 2 2a2.002 2.002 0 0 0-2-2z" fill="currentColor"></path><path d="M10 9a4 4 0 1 1 4-4a4.005 4.005 0 0 1-4 4zm0-6a2 2 0 1 0 2 2a2.002 2.002 0 0 0-2-2z" fill="currentColor"></path>', 7), yl = [Dl], Il = tt({ name: "Network1", render: function(n, t) {
  return Ue(), Ze("svg", Ll, yl);
} }), Ul = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 32 32" }, Nl = Ve("path", { d: "M27 19.001A4.006 4.006 0 0 0 23 15H9A2.003 2.003 0 0 1 7 13V9.857A3.995 3.995 0 0 0 9.858 7h12.284a4 4 0 1 0 0-2H9.858A3.992 3.992 0 1 0 5 9.858v3.141A4.006 4.006 0 0 0 9.001 17H23A2.003 2.003 0 0 1 25 19.001V22h-3v3H9.858a4 4 0 1 0 0 2H22v3h8v-8h-3zM26 4a2 2 0 1 1-2 2a2.002 2.002 0 0 1 2-2zM4 6a2 2 0 1 1 2 2a2.002 2.002 0 0 1-2-2zm2 22a2 2 0 1 1 2-2a2.002 2.002 0 0 1-2 2zm22-4v4h-4v-4z", fill: "currentColor" }, null, -1), Ol = [Nl], Fl = tt({ name: "Schematics", render: function(n, t) {
  return Ue(), Ze("svg", Ul, Ol);
} }), Bl = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 32 32" }, Gl = Ve("circle", { cx: "17", cy: "28", r: "2", fill: "currentColor" }, null, -1), Hl = Ve("path", { d: "M8 20.586L13.586 15L15 16.414L9.414 22z", fill: "currentColor" }, null, -1), Vl = Ve("path", { d: "M28 16.584L19.414 8H6v2h12.586l3 3L6 28.586L7.414 30L23 14.415L26.584 18L23 21.586L24.414 23L28 19.416a2.004 2.004 0 0 0 0-2.832z", fill: "currentColor" }, null, -1), kl = Ve("path", { d: "M24.5 9A3.5 3.5 0 1 1 28 5.5A3.504 3.504 0 0 1 24.5 9zm0-5A1.5 1.5 0 1 0 26 5.5A1.502 1.502 0 0 0 24.5 4z", fill: "currentColor" }, null, -1), zl = [Gl, Hl, Vl, kl], Wl = tt({ name: "Soccer", render: function(n, t) {
  return Ue(), Ze("svg", Bl, zl);
} }), Xl = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 512 512" }, Yl = Ve("path", { d: "M416 352c-12.6-.84-21-4-28-12c-14-16-14-36 5.49-52.48l32.82-29.14c50.27-44.41 50.27-117.21 0-161.63C389.26 64.14 339.54 48 287.86 48c-60.34 0-123.39 22-172 65.11c-90.46 80-90.46 210.92 0 290.87c45 39.76 105.63 59.59 165.64 60h1.84c60 0 119.07-19.5 161.2-56.77C464 390 464 385 444.62 355.56C440 348 431 353 416 352zM112 208a32 32 0 1 1 32 32a32 32 0 0 1-32-32zm40 135a32 32 0 1 1 32-32a32 32 0 0 1-32 32zm40-199a32 32 0 1 1 32 32a32 32 0 0 1-32-32zm64 271a48 48 0 1 1 48-48a48 48 0 0 1-48 48zm72-239a32 32 0 1 1 32-32a32 32 0 0 1-32 32z", fill: "currentColor" }, null, -1), Kl = [Yl], ql = tt({ name: "ColorPaletteSharp", render: function(n, t) {
  return Ue(), Ze("svg", Xl, Kl);
} }), $l = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 512 512" }, Zl = Sn('<path d="M63.998 86.004l21.998-21.998L448 426.01l-21.998 21.998z" fill="currentColor"></path><path d="M259.34 192.09l60.57 60.57a64.07 64.07 0 0 0-60.57-60.57z" fill="currentColor"></path><path d="M252.66 319.91l-60.57-60.57a64.07 64.07 0 0 0 60.57 60.57z" fill="currentColor"></path><path d="M256 352a96 96 0 0 1-92.6-121.34l-69.07-69.08C66.12 187.42 39.24 221.14 16 256c26.42 44 62.56 89.24 100.2 115.18C159.38 400.92 206.33 416 255.76 416A233.47 233.47 0 0 0 335 402.2l-53.61-53.6A95.84 95.84 0 0 1 256 352z" fill="currentColor"></path><path d="M256 160a96 96 0 0 1 92.6 121.34L419.26 352c29.15-26.25 56.07-61.56 76.74-96c-26.38-43.43-62.9-88.56-101.18-114.82C351.1 111.2 304.31 96 255.76 96a222.92 222.92 0 0 0-78.21 14.29l53.11 53.11A95.84 95.84 0 0 1 256 160z" fill="currentColor"></path>', 5), jl = [Zl], Ua = tt({ name: "EyeOffSharp", render: function(n, t) {
  return Ue(), Ze("svg", $l, jl);
} }), Ql = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 512 512" }, Jl = Ve("circle", { cx: "256", cy: "256", r: "64", fill: "currentColor" }, null, -1), ec = Ve("path", { d: "M394.82 141.18C351.1 111.2 304.31 96 255.76 96c-43.69 0-86.28 13-126.59 38.48C88.52 160.23 48.67 207 16 256c26.42 44 62.56 89.24 100.2 115.18C159.38 400.92 206.33 416 255.76 416c49 0 95.85-15.07 139.3-44.79C433.31 345 469.71 299.82 496 256c-26.38-43.43-62.9-88.56-101.18-114.82zM256 352a96 96 0 1 1 96-96a96.11 96.11 0 0 1-96 96z", fill: "currentColor" }, null, -1), tc = [Jl, ec], Na = tt({ name: "EyeSharp", render: function(n, t) {
  return Ue(), Ze("svg", Ql, tc);
} }), nc = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 512 512" }, ic = Ve("path", { d: "M480 150L256 48L32 150l224 104l224-104z", fill: "currentColor" }, null, -1), ac = Ve("path", { d: "M255.71 392.95l-144.81-66.2L32 362l224 102l224-102l-78.69-35.3l-145.6 66.25z", fill: "currentColor" }, null, -1), rc = Ve("path", { d: "M480 256l-75.53-33.53L256.1 290.6l-148.77-68.17L32 256l224 102l224-102z", fill: "currentColor" }, null, -1), oc = [ic, ac, rc], sc = tt({ name: "LayersSharp", render: function(n, t) {
  return Ue(), Ze("svg", nc, oc);
} }), lc = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 512 512" }, cc = Sn('<path fill="none" stroke="currentColor" stroke-linecap="square" stroke-linejoin="round" stroke-width="48" d="M256 96V56"></path><path fill="none" stroke="currentColor" stroke-linecap="square" stroke-linejoin="round" stroke-width="48" d="M256 456v-40"></path><path d="M256 112a144 144 0 1 0 144 144a144 144 0 0 0-144-144z" fill="none" stroke="currentColor" stroke-linecap="square" stroke-linejoin="round" stroke-width="48"></path><path fill="none" stroke="currentColor" stroke-linecap="square" stroke-linejoin="round" stroke-width="48" d="M416 256h40"></path><path fill="none" stroke="currentColor" stroke-linecap="square" stroke-linejoin="round" stroke-width="48" d="M56 256h40"></path>', 5), fc = [cc], Or = tt({ name: "LocateSharp", render: function(n, t) {
  return Ue(), Ze("svg", lc, fc);
} }), dc = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 512 512" }, uc = Ve("path", { d: "M256 32C167.67 32 96 96.51 96 176c0 128 160 304 160 304s160-176 160-304c0-79.49-71.67-144-160-144zm0 224a64 64 0 1 1 64-64a64.07 64.07 0 0 1-64 64z", fill: "currentColor" }, null, -1), hc = [uc], Fr = tt({ name: "LocationSharp", render: function(n, t) {
  return Ue(), Ze("svg", dc, hc);
} }), pc = { xmlns: "http://www.w3.org/2000/svg", "xmlns:xlink": "http://www.w3.org/1999/xlink", viewBox: "0 0 512 512" }, mc = Ve("path", { d: "M296 64h-80a7.91 7.91 0 0 0-8 8v24h96V72a7.91 7.91 0 0 0-8-8z", fill: "none" }, null, -1), _c = Ve("path", { d: "M292 64h-72a4 4 0 0 0-4 4v28h80V68a4 4 0 0 0-4-4z", fill: "none" }, null, -1), gc = Ve("path", { d: "M447.55 96H336V48a16 16 0 0 0-16-16H192a16 16 0 0 0-16 16v48H64.45L64 136h33l20.09 314A32 32 0 0 0 149 480h214a32 32 0 0 0 31.93-29.95L415 136h33zM176 416l-9-256h33l9 256zm96 0h-32V160h32zm24-320h-80V68a4 4 0 0 1 4-4h72a4 4 0 0 1 4 4zm40 320h-33l9-256h33z", fill: "currentColor" }, null, -1), vc = [mc, _c, gc], Br = tt({ name: "TrashSharp", render: function(n, t) {
  return Ue(), Ze("svg", pc, vc);
} });
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
function Gr() {
  let e = null, n = false, t = null, i = null;
  function a(r, f) {
    i = e.requestAnimationFrame(a), t(r, f);
  }
  return { start: function() {
    n !== true && t !== null && e !== null && (i = e.requestAnimationFrame(a), n = true);
  }, stop: function() {
    e !== null && e.cancelAnimationFrame(i), n = false;
  }, setAnimationLoop: function(r) {
    t = r;
  }, setContext: function(r) {
    e = r;
  } };
}
function Sc(e) {
  const n = /* @__PURE__ */ new WeakMap();
  function t(h, P) {
    const T = h.array, O = h.usage, b = T.byteLength, _ = e.createBuffer();
    e.bindBuffer(P, _), e.bufferData(P, T, O), h.onUploadCallback();
    let S;
    if (T instanceof Float32Array) S = e.FLOAT;
    else if (typeof Float16Array < "u" && T instanceof Float16Array) S = e.HALF_FLOAT;
    else if (T instanceof Uint16Array) h.isFloat16BufferAttribute ? S = e.HALF_FLOAT : S = e.UNSIGNED_SHORT;
    else if (T instanceof Int16Array) S = e.SHORT;
    else if (T instanceof Uint32Array) S = e.UNSIGNED_INT;
    else if (T instanceof Int32Array) S = e.INT;
    else if (T instanceof Int8Array) S = e.BYTE;
    else if (T instanceof Uint8Array) S = e.UNSIGNED_BYTE;
    else if (T instanceof Uint8ClampedArray) S = e.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + T);
    return { buffer: _, type: S, bytesPerElement: T.BYTES_PER_ELEMENT, version: h.version, size: b };
  }
  function i(h, P, T) {
    const O = P.array, b = P.updateRanges;
    if (e.bindBuffer(T, h), b.length === 0) e.bufferSubData(T, 0, O);
    else {
      b.sort((S, R) => S.start - R.start);
      let _ = 0;
      for (let S = 1; S < b.length; S++) {
        const R = b[_], U = b[S];
        U.start <= R.start + R.count + 1 ? R.count = Math.max(R.count, U.start + U.count - R.start) : (++_, b[_] = U);
      }
      b.length = _ + 1;
      for (let S = 0, R = b.length; S < R; S++) {
        const U = b[S];
        e.bufferSubData(T, U.start * O.BYTES_PER_ELEMENT, O, U.start, U.count);
      }
      P.clearUpdateRanges();
    }
    P.onUploadCallback();
  }
  function a(h) {
    return h.isInterleavedBufferAttribute && (h = h.data), n.get(h);
  }
  function r(h) {
    h.isInterleavedBufferAttribute && (h = h.data);
    const P = n.get(h);
    P && (e.deleteBuffer(P.buffer), n.delete(h));
  }
  function f(h, P) {
    if (h.isInterleavedBufferAttribute && (h = h.data), h.isGLBufferAttribute) {
      const O = n.get(h);
      (!O || O.version < h.version) && n.set(h, { buffer: h.buffer, type: h.type, bytesPerElement: h.elementSize, version: h.version });
      return;
    }
    const T = n.get(h);
    if (T === void 0) n.set(h, t(h, P));
    else if (T.version < h.version) {
      if (T.size !== h.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      i(T.buffer, h, P), T.version = h.version;
    }
  }
  return { get: a, remove: r, update: f };
}
var Ec = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, xc = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, Mc = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Tc = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Rc = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Ac = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, bc = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, wc = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Cc = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`, Pc = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Lc = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Dc = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, yc = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, Ic = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, Uc = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, Nc = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, Oc = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Fc = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Bc = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Gc = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`, Hc = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`, Vc = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`, kc = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`, zc = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, Wc = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`, Xc = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Yc = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Kc = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, qc = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, $c = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Zc = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, jc = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`, Qc = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`, Jc = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, ef = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, tf = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, nf = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, af = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, rf = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, of = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, sf = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, lf = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, cf = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, ff = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, df = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`, uf = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`, hf = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, pf = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, mf = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, _f = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, gf = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, vf = `uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, Sf = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, Ef = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, xf = `#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Mf = `#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`, Tf = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Rf = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Af = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, bf = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, wf = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Cf = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Pf = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, Lf = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Df = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, yf = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, If = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Uf = `#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Nf = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Of = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, Ff = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Bf = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, Gf = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, Hf = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Vf = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, kf = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`, zf = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, Wf = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Xf = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Yf = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Kf = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, qf = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, $f = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`, Zf = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, jf = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Qf = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Jf = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, ed = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, td = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, nd = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`, id = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, ad = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, rd = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, od = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, sd = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, ld = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, cd = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, fd = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, dd = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, ud = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, hd = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, pd = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, md = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, _d = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, gd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, vd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, Sd = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Ed = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, xd = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Md = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Td = `uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Rd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Ad = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, bd = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, wd = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, Cd = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, Pd = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`, Ld = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Dd = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, yd = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Id = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Ud = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, Nd = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Od = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Fd = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Bd = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, Gd = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Hd = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, Vd = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, kd = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, zd = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Wd = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, Xd = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Yd = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Kd = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, qd = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, $d = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Zd = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, jd = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Qd = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Jd = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, ye = { alphahash_fragment: Ec, alphahash_pars_fragment: xc, alphamap_fragment: Mc, alphamap_pars_fragment: Tc, alphatest_fragment: Rc, alphatest_pars_fragment: Ac, aomap_fragment: bc, aomap_pars_fragment: wc, batching_pars_vertex: Cc, batching_vertex: Pc, begin_vertex: Lc, beginnormal_vertex: Dc, bsdfs: yc, iridescence_fragment: Ic, bumpmap_pars_fragment: Uc, clipping_planes_fragment: Nc, clipping_planes_pars_fragment: Oc, clipping_planes_pars_vertex: Fc, clipping_planes_vertex: Bc, color_fragment: Gc, color_pars_fragment: Hc, color_pars_vertex: Vc, color_vertex: kc, common: zc, defaultnormal_vertex: Wc, displacementmap_pars_vertex: Xc, displacementmap_vertex: Yc, emissivemap_fragment: Kc, emissivemap_pars_fragment: qc, colorspace_fragment: $c, colorspace_pars_fragment: Zc, envmap_fragment: jc, envmap_common_pars_fragment: Qc, envmap_pars_fragment: Jc, envmap_pars_vertex: ef, envmap_physical_pars_fragment: uf, envmap_vertex: tf, fog_vertex: nf, fog_pars_vertex: af, fog_fragment: rf, fog_pars_fragment: of, gradientmap_pars_fragment: sf, lightmap_pars_fragment: lf, lights_lambert_fragment: cf, lights_lambert_pars_fragment: ff, lights_pars_begin: df, lights_toon_fragment: hf, lights_toon_pars_fragment: pf, lights_phong_fragment: mf, lights_phong_pars_fragment: _f, lights_physical_fragment: gf, lights_physical_pars_fragment: vf, lights_fragment_begin: Sf, lights_fragment_maps: Ef, lights_fragment_end: xf, lightprobes_pars_fragment: Mf, logdepthbuf_fragment: Tf, logdepthbuf_pars_fragment: Rf, logdepthbuf_pars_vertex: Af, logdepthbuf_vertex: bf, map_fragment: wf, map_pars_fragment: Cf, map_particle_fragment: Pf, map_particle_pars_fragment: Lf, metalnessmap_fragment: Df, metalnessmap_pars_fragment: yf, morphinstance_vertex: If, morphcolor_vertex: Uf, morphnormal_vertex: Nf, morphtarget_pars_vertex: Of, morphtarget_vertex: Ff, normal_fragment_begin: Bf, normal_fragment_maps: Gf, normal_pars_fragment: Hf, normal_pars_vertex: Vf, normal_vertex: kf, normalmap_pars_fragment: zf, clearcoat_normal_fragment_begin: Wf, clearcoat_normal_fragment_maps: Xf, clearcoat_pars_fragment: Yf, iridescence_pars_fragment: Kf, opaque_fragment: qf, packing: $f, premultiplied_alpha_fragment: Zf, project_vertex: jf, dithering_fragment: Qf, dithering_pars_fragment: Jf, roughnessmap_fragment: ed, roughnessmap_pars_fragment: td, shadowmap_pars_fragment: nd, shadowmap_pars_vertex: id, shadowmap_vertex: ad, shadowmask_pars_fragment: rd, skinbase_vertex: od, skinning_pars_vertex: sd, skinning_vertex: ld, skinnormal_vertex: cd, specularmap_fragment: fd, specularmap_pars_fragment: dd, tonemapping_fragment: ud, tonemapping_pars_fragment: hd, transmission_fragment: pd, transmission_pars_fragment: md, uv_pars_fragment: _d, uv_pars_vertex: gd, uv_vertex: vd, worldpos_vertex: Sd, background_vert: Ed, background_frag: xd, backgroundCube_vert: Md, backgroundCube_frag: Td, cube_vert: Rd, cube_frag: Ad, depth_vert: bd, depth_frag: wd, distance_vert: Cd, distance_frag: Pd, equirect_vert: Ld, equirect_frag: Dd, linedashed_vert: yd, linedashed_frag: Id, meshbasic_vert: Ud, meshbasic_frag: Nd, meshlambert_vert: Od, meshlambert_frag: Fd, meshmatcap_vert: Bd, meshmatcap_frag: Gd, meshnormal_vert: Hd, meshnormal_frag: Vd, meshphong_vert: kd, meshphong_frag: zd, meshphysical_vert: Wd, meshphysical_frag: Xd, meshtoon_vert: Yd, meshtoon_frag: Kd, points_vert: qd, points_frag: $d, shadow_vert: Zd, shadow_frag: jd, sprite_vert: Qd, sprite_frag: Jd }, ue = { common: { diffuse: { value: new rt(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new He() }, alphaMap: { value: null }, alphaMapTransform: { value: new He() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new He() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new He() }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 }, dfgLUT: { value: null } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new He() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new He() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new He() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new He() }, normalScale: { value: new Ke(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new He() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new He() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new He() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new He() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new rt(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, sunLights: { value: [], properties: { direction: {}, color: {} } }, sunLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, sunShadowMatrix: { value: [] }, sunShadowCascade: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null }, probesSH: { value: [] }, probesMin: { value: [] }, probesMax: { value: [] }, probesResolution: { value: [] } }, points: { diffuse: { value: new rt(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new He() }, alphaTest: { value: 0 }, uvTransform: { value: new He() } }, sprite: { diffuse: { value: new rt(16777215) }, opacity: { value: 1 }, center: { value: new Ke(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new He() }, alphaMap: { value: null }, alphaMapTransform: { value: new He() }, alphaTest: { value: 0 } } }, Wt = { basic: { uniforms: Dt([ue.common, ue.specularmap, ue.envmap, ue.aomap, ue.lightmap, ue.fog]), vertexShader: ye.meshbasic_vert, fragmentShader: ye.meshbasic_frag }, lambert: { uniforms: Dt([ue.common, ue.specularmap, ue.envmap, ue.aomap, ue.lightmap, ue.emissivemap, ue.bumpmap, ue.normalmap, ue.displacementmap, ue.fog, ue.lights, { emissive: { value: new rt(0) }, envMapIntensity: { value: 1 } }]), vertexShader: ye.meshlambert_vert, fragmentShader: ye.meshlambert_frag }, phong: { uniforms: Dt([ue.common, ue.specularmap, ue.envmap, ue.aomap, ue.lightmap, ue.emissivemap, ue.bumpmap, ue.normalmap, ue.displacementmap, ue.fog, ue.lights, { emissive: { value: new rt(0) }, specular: { value: new rt(1118481) }, shininess: { value: 30 }, envMapIntensity: { value: 1 } }]), vertexShader: ye.meshphong_vert, fragmentShader: ye.meshphong_frag }, standard: { uniforms: Dt([ue.common, ue.envmap, ue.aomap, ue.lightmap, ue.emissivemap, ue.bumpmap, ue.normalmap, ue.displacementmap, ue.roughnessmap, ue.metalnessmap, ue.fog, ue.lights, { emissive: { value: new rt(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: ye.meshphysical_vert, fragmentShader: ye.meshphysical_frag }, toon: { uniforms: Dt([ue.common, ue.aomap, ue.lightmap, ue.emissivemap, ue.bumpmap, ue.normalmap, ue.displacementmap, ue.gradientmap, ue.fog, ue.lights, { emissive: { value: new rt(0) } }]), vertexShader: ye.meshtoon_vert, fragmentShader: ye.meshtoon_frag }, matcap: { uniforms: Dt([ue.common, ue.bumpmap, ue.normalmap, ue.displacementmap, ue.fog, { matcap: { value: null } }]), vertexShader: ye.meshmatcap_vert, fragmentShader: ye.meshmatcap_frag }, points: { uniforms: Dt([ue.points, ue.fog]), vertexShader: ye.points_vert, fragmentShader: ye.points_frag }, dashed: { uniforms: Dt([ue.common, ue.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: ye.linedashed_vert, fragmentShader: ye.linedashed_frag }, depth: { uniforms: Dt([ue.common, ue.displacementmap]), vertexShader: ye.depth_vert, fragmentShader: ye.depth_frag }, normal: { uniforms: Dt([ue.common, ue.bumpmap, ue.normalmap, ue.displacementmap, { opacity: { value: 1 } }]), vertexShader: ye.meshnormal_vert, fragmentShader: ye.meshnormal_frag }, sprite: { uniforms: Dt([ue.sprite, ue.fog]), vertexShader: ye.sprite_vert, fragmentShader: ye.sprite_frag }, background: { uniforms: { uvTransform: { value: new He() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: ye.background_vert, fragmentShader: ye.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new He() } }, vertexShader: ye.backgroundCube_vert, fragmentShader: ye.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: ye.cube_vert, fragmentShader: ye.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: ye.equirect_vert, fragmentShader: ye.equirect_frag }, distance: { uniforms: Dt([ue.common, ue.displacementmap, { referencePosition: { value: new Ie() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: ye.distance_vert, fragmentShader: ye.distance_frag }, shadow: { uniforms: Dt([ue.lights, ue.fog, { color: { value: new rt(0) }, opacity: { value: 1 } }]), vertexShader: ye.shadow_vert, fragmentShader: ye.shadow_frag } };
Wt.physical = { uniforms: Dt([Wt.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new He() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new He() }, clearcoatNormalScale: { value: new Ke(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new He() }, diffuseRoughness: { value: 0 }, diffuseRoughnessMap: { value: null }, diffuseRoughnessMapTransform: { value: new He() }, dispersion: { value: 0 }, retroreflectivity: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new He() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new He() }, sheen: { value: 0 }, sheenColor: { value: new rt(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new He() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new He() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new He() }, transmissionSamplerSize: { value: new Ke() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new He() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new rt(0) }, specularColor: { value: new rt(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new He() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new He() }, anisotropyVector: { value: new Ke() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new He() } }]), vertexShader: ye.meshphysical_vert, fragmentShader: ye.meshphysical_frag };
const Nn = { r: 0, b: 0, g: 0 }, eu = new mn(), Hr = new He();
Hr.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function tu(e, n, t, i, a, r) {
  const f = new rt(0);
  let h = a === true ? 0 : 1, P, T, O = null, b = 0, _ = null;
  function S(m) {
    let E = m.isScene === true ? m.background : null;
    if (E && E.isTexture) {
      const v = m.backgroundBlurriness > 0;
      E = n.get(E, v);
    }
    return E;
  }
  function R(m) {
    let E = false;
    const v = S(m);
    v === null ? d(f, h) : v && v.isColor && (d(v, 1), E = true);
    const w = e.xr.getEnvironmentBlendMode();
    w === "additive" ? t.buffers.color.setClear(0, 0, 0, 1, r) : w === "alpha-blend" && t.buffers.color.setClear(0, 0, 0, 0, r), (e.autoClear || E) && (t.buffers.depth.setTest(true), t.buffers.depth.setMask(true), t.buffers.color.setMask(true), e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil));
  }
  function U(m, E) {
    const v = S(E);
    v && v.isCubeTexture ? (T === void 0 && (T = new cn(new Ai(1, 1, 1), new _n({ name: "BackgroundCubeMaterial", uniforms: mi(Wt.backgroundCube.uniforms), vertexShader: Wt.backgroundCube.vertexShader, fragmentShader: Wt.backgroundCube.fragmentShader, side: It, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), T.geometry.deleteAttribute("normal"), T.geometry.deleteAttribute("uv"), T.onBeforeRender = function(w, x, l) {
      this.matrixWorld.copyPosition(l.matrixWorld);
    }, Object.defineProperty(T.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), i.update(T)), T.material.uniforms.envMap.value = v, T.material.uniforms.backgroundBlurriness.value = E.backgroundBlurriness, T.material.uniforms.backgroundIntensity.value = E.backgroundIntensity, T.material.uniforms.backgroundRotation.value.setFromMatrix4(eu.makeRotationFromEuler(E.backgroundRotation)).transpose(), v.isRenderTargetTexture === false && T.material.uniforms.backgroundRotation.value.premultiply(Hr), T.material.toneMapped = lt.getTransfer(v.colorSpace) !== Qe, (O !== v || b !== v.version || _ !== e.toneMapping) && (T.material.needsUpdate = true, O = v, b = v.version, _ = e.toneMapping), T.layers.enableAll(), m.unshift(T, T.geometry, T.material, 0, 0, null)) : v && v.isTexture && (P === void 0 && (P = new cn(new xr(2, 2), new _n({ name: "BackgroundMaterial", uniforms: mi(Wt.background.uniforms), vertexShader: Wt.background.vertexShader, fragmentShader: Wt.background.fragmentShader, side: bn, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), P.geometry.deleteAttribute("normal"), Object.defineProperty(P.material, "map", { get: function() {
      return this.uniforms.t2D.value;
    } }), i.update(P)), P.material.uniforms.t2D.value = v, P.material.uniforms.backgroundIntensity.value = E.backgroundIntensity, P.material.toneMapped = lt.getTransfer(v.colorSpace) !== Qe, v.matrixAutoUpdate === true && v.updateMatrix(), P.material.uniforms.uvTransform.value.copy(v.matrix), (O !== v || b !== v.version || _ !== e.toneMapping) && (P.material.needsUpdate = true, O = v, b = v.version, _ = e.toneMapping), P.layers.enableAll(), m.unshift(P, P.geometry, P.material, 0, 0, null));
  }
  function d(m, E) {
    m.getRGB(Nn, Mr(e)), t.buffers.color.setClear(Nn.r, Nn.g, Nn.b, E, r);
  }
  function c() {
    T !== void 0 && (T.geometry.dispose(), T.material.dispose(), T = void 0), P !== void 0 && (P.geometry.dispose(), P.material.dispose(), P = void 0);
  }
  return { getClearColor: function() {
    return f;
  }, setClearColor: function(m, E = 1) {
    f.set(m), h = E, d(f, h);
  }, getClearAlpha: function() {
    return h;
  }, setClearAlpha: function(m) {
    h = m, d(f, h);
  }, render: R, addToRenderList: U, dispose: c };
}
function nu(e, n) {
  const t = e.getParameter(e.MAX_VERTEX_ATTRIBS), i = {}, a = _(null);
  let r = a, f = false;
  function h(N, z, q, C, j) {
    let $ = false;
    const V = b(N, C, q, z);
    r !== V && (r = V, T(r.object)), $ = S(N, C, q, j), $ && R(N, C, q, j), j !== null && n.update(j, e.ELEMENT_ARRAY_BUFFER), ($ || f) && (f = false, v(N, z, q, C), j !== null && e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, n.get(j).buffer));
  }
  function P() {
    return e.createVertexArray();
  }
  function T(N) {
    return e.bindVertexArray(N);
  }
  function O(N) {
    return e.deleteVertexArray(N);
  }
  function b(N, z, q, C) {
    const j = C.wireframe === true;
    let $ = i[z.id];
    $ === void 0 && ($ = {}, i[z.id] = $);
    const V = N.isInstancedMesh === true ? N.id : 0;
    let fe = $[V];
    fe === void 0 && (fe = {}, $[V] = fe);
    let K = fe[q.id];
    K === void 0 && (K = {}, fe[q.id] = K);
    let J = K[j];
    return J === void 0 && (J = _(P()), K[j] = J), J;
  }
  function _(N) {
    const z = [], q = [], C = [];
    for (let j = 0; j < t; j++) z[j] = 0, q[j] = 0, C[j] = 0;
    return { geometry: null, program: null, wireframe: false, newAttributes: z, enabledAttributes: q, attributeDivisors: C, object: N, attributes: {}, index: null };
  }
  function S(N, z, q, C) {
    const j = r.attributes, $ = z.attributes;
    let V = 0;
    const fe = q.getAttributes();
    for (const K in fe) if (fe[K].location >= 0) {
      const ie = j[K];
      let Re = $[K];
      if (Re === void 0 && (K === "instanceMatrix" && N.instanceMatrix && (Re = N.instanceMatrix), K === "instanceColor" && N.instanceColor && (Re = N.instanceColor)), ie === void 0 || ie.attribute !== Re || Re && ie.data !== Re.data) return true;
      V++;
    }
    return r.attributesNum !== V || r.index !== C;
  }
  function R(N, z, q, C) {
    const j = {}, $ = z.attributes;
    let V = 0;
    const fe = q.getAttributes();
    for (const K in fe) if (fe[K].location >= 0) {
      let ie = $[K];
      ie === void 0 && (K === "instanceMatrix" && N.instanceMatrix && (ie = N.instanceMatrix), K === "instanceColor" && N.instanceColor && (ie = N.instanceColor));
      const Re = {};
      Re.attribute = ie, ie && ie.data && (Re.data = ie.data), j[K] = Re, V++;
    }
    r.attributes = j, r.attributesNum = V, r.index = C;
  }
  function U() {
    const N = r.newAttributes;
    for (let z = 0, q = N.length; z < q; z++) N[z] = 0;
  }
  function d(N) {
    c(N, 0);
  }
  function c(N, z) {
    const q = r.newAttributes, C = r.enabledAttributes, j = r.attributeDivisors;
    q[N] = 1, C[N] === 0 && (e.enableVertexAttribArray(N), C[N] = 1), j[N] !== z && (e.vertexAttribDivisor(N, z), j[N] = z);
  }
  function m() {
    const N = r.newAttributes, z = r.enabledAttributes;
    for (let q = 0, C = z.length; q < C; q++) z[q] !== N[q] && (e.disableVertexAttribArray(q), z[q] = 0);
  }
  function E(N, z, q, C, j, $, V) {
    V === true ? e.vertexAttribIPointer(N, z, q, j, $) : e.vertexAttribPointer(N, z, q, C, j, $);
  }
  function v(N, z, q, C) {
    U();
    const j = C.attributes, $ = q.getAttributes(), V = z.defaultAttributeValues;
    for (const fe in $) {
      const K = $[fe];
      if (K.location >= 0) {
        let J = j[fe];
        if (J === void 0 && (fe === "instanceMatrix" && N.instanceMatrix && (J = N.instanceMatrix), fe === "instanceColor" && N.instanceColor && (J = N.instanceColor)), J !== void 0) {
          const ie = J.normalized, Re = J.itemSize, Oe = n.get(J);
          if (Oe === void 0) continue;
          const W = Oe.buffer, pe = Oe.type, Se = Oe.bytesPerElement, be = pe === e.INT || pe === e.UNSIGNED_INT || J.gpuType === Ar;
          if (J.isInterleavedBufferAttribute) {
            const me = J.data, Ne = me.isInterleavedBuffer === true ? me.stride : me.itemSize, Ct = J.offset;
            if (me.isInstancedInterleavedBuffer || me.isInstancedBufferAttribute) {
              for (let we = 0; we < K.locationSize; we++) c(K.location + we, me.meshPerAttribute);
              N.isInstancedMesh !== true && C._maxInstanceCount === void 0 && (C._maxInstanceCount = me.meshPerAttribute * me.count);
            } else for (let we = 0; we < K.locationSize; we++) d(K.location + we);
            e.bindBuffer(e.ARRAY_BUFFER, W);
            for (let we = 0; we < K.locationSize; we++) E(K.location + we, Re / K.locationSize, pe, ie, Ne * Se, (Ct + Re / K.locationSize * we) * Se, be);
          } else {
            if (J.isInstancedBufferAttribute) {
              for (let me = 0; me < K.locationSize; me++) c(K.location + me, J.meshPerAttribute);
              N.isInstancedMesh !== true && C._maxInstanceCount === void 0 && (C._maxInstanceCount = J.meshPerAttribute * J.count);
            } else for (let me = 0; me < K.locationSize; me++) d(K.location + me);
            e.bindBuffer(e.ARRAY_BUFFER, W);
            for (let me = 0; me < K.locationSize; me++) E(K.location + me, Re / K.locationSize, pe, ie, Re * Se, Re / K.locationSize * me * Se, be);
          }
        } else if (V !== void 0) {
          const ie = V[fe];
          if (ie !== void 0) switch (ie.length) {
            case 2:
              e.vertexAttrib2fv(K.location, ie);
              break;
            case 3:
              e.vertexAttrib3fv(K.location, ie);
              break;
            case 4:
              e.vertexAttrib4fv(K.location, ie);
              break;
            default:
              e.vertexAttrib1fv(K.location, ie);
          }
        }
      }
    }
    m();
  }
  function w() {
    Y();
    for (const N in i) {
      const z = i[N];
      for (const q in z) {
        const C = z[q];
        for (const j in C) {
          const $ = C[j];
          for (const V in $) O($[V].object), delete $[V];
          delete C[j];
        }
      }
      delete i[N];
    }
  }
  function x(N) {
    if (i[N.id] === void 0) return;
    const z = i[N.id];
    for (const q in z) {
      const C = z[q];
      for (const j in C) {
        const $ = C[j];
        for (const V in $) O($[V].object), delete $[V];
        delete C[j];
      }
    }
    delete i[N.id];
  }
  function l(N) {
    for (const z in i) {
      const q = i[z];
      for (const C in q) {
        const j = q[C];
        if (j[N.id] === void 0) continue;
        const $ = j[N.id];
        for (const V in $) O($[V].object), delete $[V];
        delete j[N.id];
      }
    }
  }
  function p(N) {
    for (const z in i) {
      const q = i[z], C = N.isInstancedMesh === true ? N.id : 0, j = q[C];
      if (j !== void 0) {
        for (const $ in j) {
          const V = j[$];
          for (const fe in V) O(V[fe].object), delete V[fe];
          delete j[$];
        }
        delete q[C], Object.keys(q).length === 0 && delete i[z];
      }
    }
  }
  function Y() {
    L(), f = true, r !== a && (r = a, T(r.object));
  }
  function L() {
    a.geometry = null, a.program = null, a.wireframe = false;
  }
  return { setup: h, reset: Y, resetDefaultState: L, dispose: w, releaseStatesOfGeometry: x, releaseStatesOfObject: p, releaseStatesOfProgram: l, initAttributes: U, enableAttribute: d, disableUnusedAttributes: m };
}
function iu(e, n, t) {
  let i;
  function a(P) {
    i = P;
  }
  function r(P, T) {
    e.drawArrays(i, P, T), t.update(T, i, 1);
  }
  function f(P, T, O) {
    O !== 0 && (e.drawArraysInstanced(i, P, T, O), t.update(T, i, O));
  }
  function h(P, T, O) {
    if (O === 0) return;
    n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i, P, 0, T, 0, O);
    let _ = 0;
    for (let S = 0; S < O; S++) _ += T[S];
    t.update(_, i, 1);
  }
  this.setMode = a, this.render = r, this.renderInstances = f, this.renderMultiDraw = h;
}
function au(e, n, t, i) {
  let a;
  function r() {
    if (a !== void 0) return a;
    if (n.has("EXT_texture_filter_anisotropic") === true) {
      const l = n.get("EXT_texture_filter_anisotropic");
      a = e.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else a = 0;
    return a;
  }
  function f(l) {
    return !(l !== tn && i.convert(l) !== e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function h(l) {
    const p = l === jt && (n.has("EXT_color_buffer_half_float") || n.has("EXT_color_buffer_float"));
    return !(l !== Xt && l !== en && !p && i.convert(l) !== e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE));
  }
  function P(l) {
    if (l === "highp") {
      if (e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.HIGH_FLOAT).precision > 0 && e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.HIGH_FLOAT).precision > 0) return "highp";
      l = "mediump";
    }
    return l === "mediump" && e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.MEDIUM_FLOAT).precision > 0 && e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let T = t.precision !== void 0 ? t.precision : "highp";
  const O = P(T);
  O !== T && (Ye("WebGLRenderer:", T, "not supported, using", O, "instead."), T = O);
  const b = t.reversedDepthBuffer === true && n.has("EXT_clip_control"), _ = t.logarithmicDepthBuffer === true && b === false;
  t.reversedDepthBuffer === true && b === false && Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."), t.logarithmicDepthBuffer === true && b === true && Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");
  const S = e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS), R = e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS), U = e.getParameter(e.MAX_TEXTURE_SIZE), d = e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE), c = e.getParameter(e.MAX_VERTEX_ATTRIBS), m = e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS), E = e.getParameter(e.MAX_VARYING_VECTORS), v = e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS), w = e.getParameter(e.MAX_SAMPLES), x = e.getParameter(e.SAMPLES);
  return { isWebGL2: true, getMaxAnisotropy: r, getMaxPrecision: P, textureFormatReadable: f, textureTypeReadable: h, precision: T, logarithmicDepthBuffer: _, reversedDepthBuffer: b, maxTextures: S, maxVertexTextures: R, maxTextureSize: U, maxCubemapSize: d, maxAttributes: c, maxVertexUniforms: m, maxVaryings: E, maxFragmentUniforms: v, maxSamples: w, samples: x };
}
function ru(e) {
  const n = this;
  let t = null, i = 0, a = false, r = false;
  const f = new mr(), h = new He(), P = { value: null, needsUpdate: false };
  this.uniform = P, this.numPlanes = 0, this.numIntersection = 0, this.init = function(b, _) {
    const S = b.length !== 0 || _ || i !== 0 || a;
    return a = _, i = b.length, S;
  }, this.beginShadows = function() {
    r = true, O(null);
  }, this.endShadows = function() {
    r = false;
  }, this.setGlobalState = function(b, _) {
    t = O(b, _, 0);
  }, this.setState = function(b, _, S) {
    const R = b.clippingPlanes, U = b.clipIntersection, d = b.clipShadows, c = e.get(b);
    if (!a || R === null || R.length === 0 || r && !d) r ? O(null) : T();
    else {
      const m = r ? 0 : i, E = m * 4;
      let v = c.clippingState || null;
      P.value = v, v = O(R, _, E, S);
      for (let w = 0; w !== E; ++w) v[w] = t[w];
      c.clippingState = v, this.numIntersection = U ? this.numPlanes : 0, this.numPlanes += m;
    }
  };
  function T() {
    P.value !== t && (P.value = t, P.needsUpdate = i > 0), n.numPlanes = i, n.numIntersection = 0;
  }
  function O(b, _, S, R) {
    const U = b !== null ? b.length : 0;
    let d = null;
    if (U !== 0) {
      if (d = P.value, R !== true || d === null) {
        const c = S + U * 4, m = _.matrixWorldInverse;
        h.getNormalMatrix(m), (d === null || d.length < c) && (d = new Float32Array(c));
        for (let E = 0, v = S; E !== U; ++E, v += 4) f.copy(b[E]).applyMatrix4(m, h), f.normal.toArray(d, v), d[v + 3] = f.constant;
      }
      P.value = d, P.needsUpdate = true;
    }
    return n.numPlanes = U, n.numIntersection = 0, d;
  }
}
class bi extends Yt {
  constructor(n = 1, t = {}) {
    super(n, n, t), this.isWebGLCubeRenderTarget = true;
    const i = { width: n, height: n, depth: 1 }, a = [i, i, i, i, i, i];
    this.texture = new Tr(a), this._setTextureOptions(t), this.texture.isRenderTargetTexture = true;
  }
  fromEquirectangularTexture(n, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
    const i = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, a = new Ai(5, 5, 5), r = new _n({ name: "CubemapFromEquirect", uniforms: mi(i.uniforms), vertexShader: i.vertexShader, fragmentShader: i.fragmentShader, side: It, blending: hn });
    r.uniforms.tEquirect.value = t;
    const f = new cn(a, r), h = t.minFilter;
    return t.minFilter === on && (t.minFilter = Vt), new _i(1, 10, this).update(n, f), t.minFilter = h, f.geometry.dispose(), f.material.dispose(), this;
  }
  clear(n, t = true, i = true, a = true) {
    const r = n.getRenderTarget();
    for (let f = 0; f < 6; f++) n.setRenderTarget(this, f), n.clear(t, i, a);
    n.setRenderTarget(r);
  }
}
const Oa = 256, ou = 3, su = 20, Vr = 256, kr = 16, lu = 3, cu = new Ie(), fu = new rt();
class Xn {
  constructor(n) {
    this._renderer = n, this._cubeSize = 0, this._sourceTarget = null, this._cubeCamera = new _i(1, 10, null), this._boxMesh = new cn(new Ai(5, 5, 5), null), this._cubemapMaterial = null, this._equirectMaterial = null, this._blurMaterial = null, this._ggxMaterial = null, this._integrationMaterial = null;
  }
  fromScene(n, t = 0, i = 0.1, a = 100, r = {}) {
    const { size: f = 256, position: h = cu } = r, P = this._renderer;
    this._setSize(f);
    const T = this._allocateTarget(), O = this._getSourceTarget(true);
    t > 0 && (O.texture.mipmapsAutoUpdate = false);
    const b = P.autoClear, _ = P.autoClearColor, S = P.autoClearDepth, R = P.autoClearStencil, U = n.background;
    P.autoClear = true, P.autoClearColor = true, P.autoClearDepth = true, P.autoClearStencil = true, U === null && (n.background = P.getClearColor(fu));
    const d = new _i(i, a, O);
    return d.position.copy(h), d.update(P, n), P.autoClear = b, P.autoClearColor = _, P.autoClearDepth = S, P.autoClearStencil = R, n.background = U, t > 0 && (O.texture.mipmapsAutoUpdate = true, this._blur(T, t)), this._applyPMREM(T), T;
  }
  fromEquirectangular(n, t = null) {
    return this._fromTexture(n, t);
  }
  fromCubemap(n, t = null) {
    return this._fromTexture(n, t);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Ga(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Ba(), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._sourceTarget !== null && this._sourceTarget.dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._integrationMaterial !== null && this._integrationMaterial.dispose(), this._boxMesh.geometry.dispose();
  }
  static lodToRoughness(n, t) {
    return t > 0 ? 1 - Math.sqrt(1 - n / t) : 0;
  }
  _setSize(n) {
    this._cubeSize = Math.max(Oa, Ls(n));
  }
  _fromTexture(n, t) {
    n.mapping === Wn || n.mapping === Pn ? this._setSize(n.image.length === 0 ? Oa : n.image[0].width || n.image[0].image.width) : this._setSize(n.image.width / 4);
    const i = t || this._allocateTarget();
    return this._textureToCubemap(n), this._applyPMREM(i), i;
  }
  _allocateTarget() {
    const n = this._cubeSize, t = Fa(n, false, false), i = Math.log2(n) - ou;
    for (let a = 0; a <= i; a++) t.texture.mipmaps.push({ width: n >> a, height: n >> a });
    return t.texture.name = "PMREM", t.texture.isPMREMTexture = true, t;
  }
  _getSourceTarget(n = false) {
    const t = this._cubeSize, i = this._sourceTarget;
    return (i === null || i.width !== t || n && i.depthBuffer === false) && (i !== null && i.dispose(), this._sourceTarget = Fa(t, true, n)), this._sourceTarget;
  }
  _compileMaterial(n) {
    this._boxMesh.material = n, this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]);
  }
  _renderCube(n, t, i) {
    const a = this._boxMesh, r = this._cubeCamera;
    a.material = i, r.renderTarget = n, r.activeMipmapLevel = t;
    const f = n.width >> t;
    n.viewport.set(0, 0, f, f), r.update(this._renderer, a), n.viewport.set(0, 0, n.width, n.height);
  }
  _textureToCubemap(n) {
    let t;
    n.mapping === Wn || n.mapping === Pn ? (this._cubemapMaterial === null && (this._cubemapMaterial = Ga()), t = this._cubemapMaterial, t.uniforms.flipEnvMap.value = n.isRenderTargetTexture === false ? -1 : 1) : (this._equirectMaterial === null && (this._equirectMaterial = Ba()), t = this._equirectMaterial), t.uniforms.envMap.value = n, this._renderCube(this._getSourceTarget(), 0, t);
  }
  _applyPMREM(n) {
    this._ggxMaterial === null && (this._ggxMaterial = du(), this._integrationMaterial = uu());
    const t = this._cubeSize, i = n.texture.mipmaps.length - 1, a = this._ggxMaterial.uniforms;
    a.envMap.value = this._sourceTarget.texture;
    const r = this._integrationMaterial.uniforms;
    r.envMap.value = this._sourceTarget.texture, r.sourceLod.value = Math.log2(t / kr);
    for (let f = 0; f <= i; f++) {
      const h = Xn.lodToRoughness(f, i);
      if (f > i - lu) r.roughness.value = h, this._renderCube(n, f, this._integrationMaterial);
      else {
        const P = h > 0 ? Math.log2(t) + 0.5 * Math.log2(6 / (Vr * Math.pow(h, 4))) + 0.5 : 0;
        a.roughness.value = h, a.lodBias.value = P, this._renderCube(n, f, this._ggxMaterial);
      }
    }
  }
  _blur(n, t) {
    this._blurMaterial === null && (this._blurMaterial = hu());
    const i = this._blurMaterial, a = i.uniforms, r = this._sourceTarget;
    a.sigma.value = Math.min(t, Math.PI) / Math.SQRT2, a.envMap.value = r.texture, this._renderCube(n, 0, i), a.envMap.value = n.texture, this._renderCube(r, 0, i);
  }
}
function Fa(e, n, t) {
  return new bi(e, { minFilter: on, generateMipmaps: n, type: jt, colorSpace: Nr, depthBuffer: t });
}
function Dn(e, n, t) {
  return new _n({ name: e, uniforms: n, vertexShader: ye.cube_vert, fragmentShader: t, side: It, blending: hn, depthTest: false, depthWrite: false });
}
function du() {
  return Dn("PMREMGGXConvolution", { envMap: { value: null }, roughness: { value: 0 }, lodBias: { value: 0 } }, `

		#define GGX_SAMPLES ${Vr}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
}
function uu() {
  return Dn("PMREMGGXIntegration", { envMap: { value: null }, roughness: { value: 0 }, sourceLod: { value: 0 }, sourceSize: { value: kr } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
}
function hu() {
  return Dn("PMREMSphericalGaussianBlur", { envMap: { value: null }, sigma: { value: 0 } }, `

		#define SAMPLES ${su}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`);
}
function Ba() {
  return Dn("PMREMEquirectangularToCubemap", { envMap: { value: null } }, `

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`);
}
function Ga() {
  return Dn("PMREMCubemapToCubemap", { envMap: { value: null }, flipEnvMap: { value: -1 } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`);
}
function pu(e) {
  let n = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), i = null;
  function a(_, S = false) {
    return _ == null ? null : S ? f(_) : r(_);
  }
  function r(_) {
    if (_ && _.isTexture) {
      const S = _.mapping;
      if (S === oi || S === si) if (n.has(_)) {
        const R = n.get(_).texture;
        return h(R, _.mapping);
      } else {
        const R = _.image;
        if (R && R.height > 0) {
          const U = new bi(R.height);
          return U.fromEquirectangularTexture(e, _), n.set(_, U), _.addEventListener("dispose", T), h(U.texture, _.mapping);
        } else return null;
      }
    }
    return _;
  }
  function f(_) {
    if (_ && _.isTexture && _.isPMREMTexture !== true) {
      const S = _.mapping, R = S === oi || S === si, U = S === Wn || S === Pn;
      if (R || U) {
        let d = t.get(_);
        const c = d !== void 0 ? d.texture.pmremVersion : 0;
        if (_.isRenderTargetTexture && _.pmremVersion !== c) return i === null && (i = new Xn(e)), d = R ? i.fromEquirectangular(_, d) : i.fromCubemap(_, d), d.texture.pmremVersion = _.pmremVersion, t.set(_, d), d.texture;
        if (d !== void 0) return d.texture;
        {
          const m = _.image;
          return R && m && m.height > 0 || U && m && P(m) ? (i === null && (i = new Xn(e)), d = R ? i.fromEquirectangular(_) : i.fromCubemap(_), d.texture.pmremVersion = _.pmremVersion, t.set(_, d), _.addEventListener("dispose", O), d.texture) : null;
        }
      }
    }
    return _;
  }
  function h(_, S) {
    return S === oi ? _.mapping = Wn : S === si && (_.mapping = Pn), _;
  }
  function P(_) {
    let S = 0;
    const R = 6;
    for (let U = 0; U < R; U++) _[U] !== void 0 && S++;
    return S === R;
  }
  function T(_) {
    const S = _.target;
    S.removeEventListener("dispose", T);
    const R = n.get(S);
    R !== void 0 && (n.delete(S), R.dispose());
  }
  function O(_) {
    const S = _.target;
    S.removeEventListener("dispose", O);
    const R = t.get(S);
    R !== void 0 && (t.delete(S), R.dispose());
  }
  function b() {
    n = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), i !== null && (i.dispose(), i = null);
  }
  return { get: a, dispose: b };
}
function mu(e) {
  const n = {};
  function t(i) {
    if (n[i] !== void 0) return n[i];
    const a = e.getExtension(i);
    return n[i] = a, a;
  }
  return { has: function(i) {
    return t(i) !== null;
  }, init: function() {
    t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
  }, get: function(i) {
    const a = t(i);
    return a === null && ss("WebGLRenderer: " + i + " extension not supported."), a;
  } };
}
function _u(e, n, t, i) {
  const a = {}, r = /* @__PURE__ */ new WeakMap(), f = new FinalizationRegistry((R) => delete a[R]);
  function h(R) {
    P(R.target);
  }
  function P(R) {
    R.index !== null && n.remove(R.index);
    for (const d in R.attributes) n.remove(R.attributes[d]);
    R.removeEventListener("dispose", h), delete a[R.id], f.unregister(R);
    const U = r.get(R);
    U && (n.remove(U), r.delete(R)), i.releaseStatesOfGeometry(R), R.isInstancedBufferGeometry === true && delete R._maxInstanceCount, t.memory.geometries--;
  }
  function T(R, U) {
    return a[U.id] !== void 0 || (U.addEventListener("dispose", h), a[U.id] = new WeakRef(U), f.register(U, U.id, U), t.memory.geometries++), U;
  }
  function O(R) {
    const U = R.attributes;
    for (const d in U) n.update(U[d], e.ARRAY_BUFFER);
  }
  function b(R) {
    const U = R.index, d = R.attributes.position;
    let c = 0;
    if (d === void 0) return;
    const m = U !== null ? U.array.length : d.array.length / 3 - 1, E = d.count >= 65535 ? ws : Cs, v = new E(Math.ceil(m / 3) * 6, 1), w = v.array;
    if (U !== null) {
      const l = U.array;
      c = U.version;
      for (let p = 0, Y = 0; p < m; p += 3) {
        const L = l[p + 0], N = l[p + 1], z = l[p + 2];
        w[Y++] = L, w[Y++] = N, w[Y++] = N, w[Y++] = z, w[Y++] = z, w[Y++] = L;
      }
    } else {
      c = d.version;
      for (let l = 0, p = 0; l < m; l += 3) {
        const Y = l + 0, L = l + 1, N = l + 2;
        w[p++] = Y, w[p++] = L, w[p++] = L, w[p++] = N, w[p++] = N, w[p++] = Y;
      }
    }
    v.version = c;
    const x = r.get(R);
    x && n.remove(x), r.set(R, v);
  }
  function _(R) {
    const U = r.get(R);
    if (U) {
      const d = R.index;
      d !== null && U.version < d.version && b(R);
    } else b(R);
    return r.get(R);
  }
  function S() {
    for (const R in a) {
      const U = a[R].deref();
      U !== void 0 && P(U);
    }
  }
  return { get: T, update: O, getWireframeAttribute: _, dispose: S };
}
function gu(e, n, t) {
  let i;
  function a(b) {
    i = b;
  }
  let r, f;
  function h(b) {
    r = b.type, f = b.bytesPerElement;
  }
  function P(b, _) {
    e.drawElements(i, _, r, b * f), t.update(_, i, 1);
  }
  function T(b, _, S) {
    S !== 0 && (e.drawElementsInstanced(i, _, r, b * f, S), t.update(_, i, S));
  }
  function O(b, _, S) {
    if (S === 0) return;
    n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i, _, 0, r, b, 0, S);
    let U = 0;
    for (let d = 0; d < S; d++) U += _[d];
    t.update(U, i, 1);
  }
  this.setMode = a, this.setIndex = h, this.render = P, this.renderInstances = T, this.renderMultiDraw = O;
}
function vu(e) {
  const n = { geometries: 0, textures: 0 }, t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function i(r, f, h) {
    switch (t.calls++, f) {
      case e.TRIANGLES:
        t.triangles += h * (r / 3);
        break;
      case e.LINES:
        t.lines += h * (r / 2);
        break;
      case e.LINE_STRIP:
        t.lines += h * (r - 1);
        break;
      case e.LINE_LOOP:
        t.lines += h * r;
        break;
      case e.POINTS:
        t.points += h * r;
        break;
      default:
        at("WebGLInfo: Unknown draw mode:", f);
        break;
    }
  }
  function a() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return { memory: n, render: t, programs: null, autoReset: true, reset: a, update: i };
}
function Su(e, n, t) {
  const i = /* @__PURE__ */ new WeakMap(), a = new yt();
  function r(f, h, P) {
    const T = f.morphTargetInfluences, O = h.morphAttributes.position || h.morphAttributes.normal || h.morphAttributes.color, b = O !== void 0 ? O.length : 0;
    let _ = i.get(h);
    if (_ === void 0 || _.count !== b) {
      let Y = function() {
        l.dispose(), i.delete(h), h.removeEventListener("dispose", Y);
      };
      _ !== void 0 && _.texture.dispose();
      const S = h.morphAttributes.position !== void 0, R = h.morphAttributes.normal !== void 0, U = h.morphAttributes.color !== void 0, d = h.morphAttributes.position || [], c = h.morphAttributes.normal || [], m = h.morphAttributes.color || [];
      let E = 0;
      S === true && (E = 1), R === true && (E = 2), U === true && (E = 3);
      let v = h.attributes.position.count * E, w = 1;
      v > n.maxTextureSize && (w = Math.ceil(v / n.maxTextureSize), v = n.maxTextureSize);
      const x = new Float32Array(v * w * 4 * b), l = new br(x, v, w, b);
      l.type = en, l.needsUpdate = true;
      const p = E * 4;
      for (let L = 0; L < b; L++) {
        const N = d[L], z = c[L], q = m[L], C = v * w * 4 * L;
        for (let j = 0; j < N.count; j++) {
          const $ = j * p;
          S === true && (a.fromBufferAttribute(N, j), x[C + $ + 0] = a.x, x[C + $ + 1] = a.y, x[C + $ + 2] = a.z, x[C + $ + 3] = 0), R === true && (a.fromBufferAttribute(z, j), x[C + $ + 4] = a.x, x[C + $ + 5] = a.y, x[C + $ + 6] = a.z, x[C + $ + 7] = 0), U === true && (a.fromBufferAttribute(q, j), x[C + $ + 8] = a.x, x[C + $ + 9] = a.y, x[C + $ + 10] = a.z, x[C + $ + 11] = q.itemSize === 4 ? a.w : 1);
        }
      }
      _ = { count: b, texture: l, size: new Ke(v, w) }, i.set(h, _), h.addEventListener("dispose", Y);
    }
    if (f.isInstancedMesh === true && f.morphTexture !== null) P.getUniforms().setValue(e, "morphTexture", f.morphTexture, t);
    else {
      let S = 0;
      for (let U = 0; U < T.length; U++) S += T[U];
      const R = h.morphTargetsRelative ? 1 : 1 - S;
      P.getUniforms().setValue(e, "morphTargetBaseInfluence", R), P.getUniforms().setValue(e, "morphTargetInfluences", T);
    }
    P.getUniforms().setValue(e, "morphTargetsTexture", _.texture, t), P.getUniforms().setValue(e, "morphTargetsTextureSize", _.size);
  }
  return { update: r };
}
function Eu(e, n, t, i, a) {
  let r = /* @__PURE__ */ new WeakMap();
  function f(T) {
    const O = a.render.frame, b = T.geometry, _ = n.get(T, b);
    if (r.get(_) !== O && (n.update(_), r.set(_, O)), T.isInstancedMesh && (T.hasEventListener("dispose", P) === false && T.addEventListener("dispose", P), r.get(T) !== O && (t.update(T.instanceMatrix, e.ARRAY_BUFFER), T.instanceColor !== null && t.update(T.instanceColor, e.ARRAY_BUFFER), r.set(T, O))), T.isSkinnedMesh) {
      const S = T.skeleton;
      r.get(S) !== O && (S.update(), r.set(S, O));
    }
    return _;
  }
  function h() {
    r = /* @__PURE__ */ new WeakMap();
  }
  function P(T) {
    const O = T.target;
    O.removeEventListener("dispose", P), i.releaseStatesOfObject(O), t.remove(O.instanceMatrix), O.instanceColor !== null && t.remove(O.instanceColor);
  }
  return { update: f, dispose: h };
}
const xu = { [Ur]: "LINEAR_TONE_MAPPING", [Ir]: "REINHARD_TONE_MAPPING", [yr]: "CINEON_TONE_MAPPING", [Dr]: "ACES_FILMIC_TONE_MAPPING", [Lr]: "AGX_TONE_MAPPING", [Pr]: "NEUTRAL_TONE_MAPPING", [Cr]: "CUSTOM_TONE_MAPPING" };
function Mu(e, n, t, i, a, r) {
  const f = new Yt(n, t, { type: e, depthBuffer: a, stencilBuffer: r, samples: i ? 4 : 0, storeMultisampledDepthBuffer: false, storeMultisampledStencilBuffer: false, resolveDepthBuffer: false, resolveStencilBuffer: false });
  let h = null, P = null, T = null;
  const O = new hr();
  O.setAttribute("position", new Yi([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), O.setAttribute("uv", new Yi([0, 2, 0, 0, 2, 0], 2));
  const b = new ts({ uniforms: { tDiffuse: { value: null } }, vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`, fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`, depthTest: false, depthWrite: false }), _ = new cn(O, b), S = new ns(-1, 1, 1, -1, 0, 1);
  let R = null, U = null, d = false, c, m = null, E = [], v = false;
  this.setSize = function(w, x) {
    f.setSize(w, x), h !== null && h.setSize(w, x), P !== null && P.setSize(w, x);
    for (let l = 0; l < E.length; l++) {
      const p = E[l];
      p.setSize && p.setSize(w, x);
    }
  }, this.setEffects = function(w) {
    E = w, v = E.length > 0 && E[0].isRenderPass === true;
    const x = f.width, l = f.height;
    E.length > 0 && h === null && (h = new Yt(x, l, { type: jt, depthBuffer: false, stencilBuffer: false }), P = new Yt(x, l, { type: jt, depthBuffer: false, stencilBuffer: false }));
    const p = a === true && E.some((Y) => Y.needsDepthTexture === true);
    p !== (f.depthTexture !== null) && (p === true && T === null && (T = new wn(x, l), r === true && (T.format = ln, T.type = vn)), f.dispose(), f.depthTexture = p ? T : null, f.resolveDepthBuffer = p, f.storeMultisampledDepthBuffer = p);
    for (let Y = 0; Y < E.length; Y++) {
      const L = E[Y];
      L.setSize && L.setSize(x, l), p && L.needsDepthTexture === true && L.setDepthTexture && L.setDepthTexture(T);
    }
  }, this.begin = function(w, x) {
    if (d || w.toneMapping === Zt && E.length === 0) return false;
    if (m = x, x !== null) {
      const l = x.width, p = x.height;
      (f.width !== l || f.height !== p) && this.setSize(l, p);
    }
    return v === false && w.setRenderTarget(f), c = w.toneMapping, w.toneMapping = Zt, true;
  }, this.hasRenderPass = function() {
    return v;
  }, this.end = function(w, x) {
    w.toneMapping = c, d = true;
    let l = f, p = h;
    for (let Y = 0; Y < E.length; Y++) {
      const L = E[Y];
      L.enabled !== false && (L.render(w, p, l, x), L.needsSwap !== false && (l = p, p = p === h ? P : h));
    }
    if (R !== w.outputColorSpace || U !== w.toneMapping) {
      R = w.outputColorSpace, U = w.toneMapping, b.defines = {}, lt.getTransfer(R) === Qe && (b.defines.SRGB_TRANSFER = "");
      const Y = xu[U];
      Y && (b.defines[Y] = ""), b.needsUpdate = true;
    }
    b.uniforms.tDiffuse.value = l.texture, w.setRenderTarget(m), w.render(_, S), m = null, d = false;
  }, this.isCompositing = function() {
    return d;
  }, this.dispose = function() {
    f.dispose(), h !== null && h.dispose(), P !== null && P.dispose(), O.dispose(), b.dispose();
  };
}
const zr = new Os(), Wr = new wn(1, 1), Xr = new pr(1), Yr = new br(), Kr = new Ns(), qr = new Tr(), Ha = [], Va = [], ka = new Float32Array(16), za = new Float32Array(9), Wa = new Float32Array(4);
function En(e, n, t) {
  const i = e[0];
  if (i <= 0 || i > 0) return e;
  const a = n * t;
  let r = Ha[a];
  if (r === void 0 && (r = new Float32Array(a), Ha[a] = r), n !== 0) {
    i.toArray(r, 0);
    for (let f = 1, h = 0; f !== n; ++f) h += t, e[f].toArray(r, h);
  }
  return r;
}
function _t(e, n) {
  if (e.length !== n.length) return false;
  for (let t = 0, i = e.length; t < i; t++) if (e[t] !== n[t]) return false;
  return true;
}
function gt(e, n) {
  for (let t = 0, i = n.length; t < i; t++) e[t] = n[t];
}
function Zn(e, n) {
  let t = Va[n];
  t === void 0 && (t = new Int32Array(n), Va[n] = t);
  for (let i = 0; i !== n; ++i) t[i] = e.allocateTextureUnit();
  return t;
}
function Tu(e, n) {
  const t = this.cache;
  t[0] !== n && (e.uniform1f(this.addr, n), t[0] = n);
}
function Ru(e, n) {
  const t = this.cache;
  if (n.x !== void 0) (t[0] !== n.x || t[1] !== n.y) && (e.uniform2f(this.addr, n.x, n.y), t[0] = n.x, t[1] = n.y);
  else {
    if (_t(t, n)) return;
    e.uniform2fv(this.addr, n), gt(t, n);
  }
}
function Au(e, n) {
  const t = this.cache;
  if (n.x !== void 0) (t[0] !== n.x || t[1] !== n.y || t[2] !== n.z) && (e.uniform3f(this.addr, n.x, n.y, n.z), t[0] = n.x, t[1] = n.y, t[2] = n.z);
  else if (n.r !== void 0) (t[0] !== n.r || t[1] !== n.g || t[2] !== n.b) && (e.uniform3f(this.addr, n.r, n.g, n.b), t[0] = n.r, t[1] = n.g, t[2] = n.b);
  else {
    if (_t(t, n)) return;
    e.uniform3fv(this.addr, n), gt(t, n);
  }
}
function bu(e, n) {
  const t = this.cache;
  if (n.x !== void 0) (t[0] !== n.x || t[1] !== n.y || t[2] !== n.z || t[3] !== n.w) && (e.uniform4f(this.addr, n.x, n.y, n.z, n.w), t[0] = n.x, t[1] = n.y, t[2] = n.z, t[3] = n.w);
  else {
    if (_t(t, n)) return;
    e.uniform4fv(this.addr, n), gt(t, n);
  }
}
function wu(e, n) {
  const t = this.cache, i = n.elements;
  if (i === void 0) {
    if (_t(t, n)) return;
    e.uniformMatrix2fv(this.addr, false, n), gt(t, n);
  } else {
    if (_t(t, i)) return;
    Wa.set(i), e.uniformMatrix2fv(this.addr, false, Wa), gt(t, i);
  }
}
function Cu(e, n) {
  const t = this.cache, i = n.elements;
  if (i === void 0) {
    if (_t(t, n)) return;
    e.uniformMatrix3fv(this.addr, false, n), gt(t, n);
  } else {
    if (_t(t, i)) return;
    za.set(i), e.uniformMatrix3fv(this.addr, false, za), gt(t, i);
  }
}
function Pu(e, n) {
  const t = this.cache, i = n.elements;
  if (i === void 0) {
    if (_t(t, n)) return;
    e.uniformMatrix4fv(this.addr, false, n), gt(t, n);
  } else {
    if (_t(t, i)) return;
    ka.set(i), e.uniformMatrix4fv(this.addr, false, ka), gt(t, i);
  }
}
function Lu(e, n) {
  const t = this.cache;
  t[0] !== n && (e.uniform1i(this.addr, n), t[0] = n);
}
function Du(e, n) {
  const t = this.cache;
  if (n.x !== void 0) (t[0] !== n.x || t[1] !== n.y) && (e.uniform2i(this.addr, n.x, n.y), t[0] = n.x, t[1] = n.y);
  else {
    if (_t(t, n)) return;
    e.uniform2iv(this.addr, n), gt(t, n);
  }
}
function yu(e, n) {
  const t = this.cache;
  if (n.x !== void 0) (t[0] !== n.x || t[1] !== n.y || t[2] !== n.z) && (e.uniform3i(this.addr, n.x, n.y, n.z), t[0] = n.x, t[1] = n.y, t[2] = n.z);
  else {
    if (_t(t, n)) return;
    e.uniform3iv(this.addr, n), gt(t, n);
  }
}
function Iu(e, n) {
  const t = this.cache;
  if (n.x !== void 0) (t[0] !== n.x || t[1] !== n.y || t[2] !== n.z || t[3] !== n.w) && (e.uniform4i(this.addr, n.x, n.y, n.z, n.w), t[0] = n.x, t[1] = n.y, t[2] = n.z, t[3] = n.w);
  else {
    if (_t(t, n)) return;
    e.uniform4iv(this.addr, n), gt(t, n);
  }
}
function Uu(e, n) {
  const t = this.cache;
  t[0] !== n && (e.uniform1ui(this.addr, n), t[0] = n);
}
function Nu(e, n) {
  const t = this.cache;
  if (n.x !== void 0) (t[0] !== n.x || t[1] !== n.y) && (e.uniform2ui(this.addr, n.x, n.y), t[0] = n.x, t[1] = n.y);
  else {
    if (_t(t, n)) return;
    e.uniform2uiv(this.addr, n), gt(t, n);
  }
}
function Ou(e, n) {
  const t = this.cache;
  if (n.x !== void 0) (t[0] !== n.x || t[1] !== n.y || t[2] !== n.z) && (e.uniform3ui(this.addr, n.x, n.y, n.z), t[0] = n.x, t[1] = n.y, t[2] = n.z);
  else {
    if (_t(t, n)) return;
    e.uniform3uiv(this.addr, n), gt(t, n);
  }
}
function Fu(e, n) {
  const t = this.cache;
  if (n.x !== void 0) (t[0] !== n.x || t[1] !== n.y || t[2] !== n.z || t[3] !== n.w) && (e.uniform4ui(this.addr, n.x, n.y, n.z, n.w), t[0] = n.x, t[1] = n.y, t[2] = n.z, t[3] = n.w);
  else {
    if (_t(t, n)) return;
    e.uniform4uiv(this.addr, n), gt(t, n);
  }
}
function jn(e) {
  return e.version === 0 && (e.compareFunction = ur, e.needsUpdate = true), e;
}
function Bu(e, n, t) {
  const i = this.cache, a = t.allocateTextureUnit();
  i[0] !== a && (e.uniform1i(this.addr, a), i[0] = a);
  let r;
  this.type === e.SAMPLER_2D_SHADOW ? r = jn(Wr) : r = zr, t.setTexture2D(n || r, a);
}
function Gu(e, n, t) {
  const i = this.cache, a = t.allocateTextureUnit();
  i[0] !== a && (e.uniform1i(this.addr, a), i[0] = a), t.setTexture3D(n || Kr, a);
}
function Hu(e, n, t) {
  const i = this.cache, a = t.allocateTextureUnit();
  i[0] !== a && (e.uniform1i(this.addr, a), i[0] = a);
  let r;
  this.type === e.SAMPLER_CUBE_SHADOW ? r = jn(Xr) : r = qr, t.setTextureCube(n || r, a);
}
function Vu(e, n, t) {
  const i = this.cache, a = t.allocateTextureUnit();
  i[0] !== a && (e.uniform1i(this.addr, a), i[0] = a), t.setTexture2DArray(n || Yr, a);
}
function ku(e) {
  switch (e) {
    case 5126:
      return Tu;
    case 35664:
      return Ru;
    case 35665:
      return Au;
    case 35666:
      return bu;
    case 35674:
      return wu;
    case 35675:
      return Cu;
    case 35676:
      return Pu;
    case 5124:
    case 35670:
      return Lu;
    case 35667:
    case 35671:
      return Du;
    case 35668:
    case 35672:
      return yu;
    case 35669:
    case 35673:
      return Iu;
    case 5125:
      return Uu;
    case 36294:
      return Nu;
    case 36295:
      return Ou;
    case 36296:
      return Fu;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Bu;
    case 35679:
    case 36299:
    case 36307:
      return Gu;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Hu;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Vu;
  }
}
function zu(e, n) {
  e.uniform1fv(this.addr, n);
}
function Wu(e, n) {
  const t = En(n, this.size, 2);
  e.uniform2fv(this.addr, t);
}
function Xu(e, n) {
  const t = En(n, this.size, 3);
  e.uniform3fv(this.addr, t);
}
function Yu(e, n) {
  const t = En(n, this.size, 4);
  e.uniform4fv(this.addr, t);
}
function Ku(e, n) {
  const t = En(n, this.size, 4);
  e.uniformMatrix2fv(this.addr, false, t);
}
function qu(e, n) {
  const t = En(n, this.size, 9);
  e.uniformMatrix3fv(this.addr, false, t);
}
function $u(e, n) {
  const t = En(n, this.size, 16);
  e.uniformMatrix4fv(this.addr, false, t);
}
function Zu(e, n) {
  e.uniform1iv(this.addr, n);
}
function ju(e, n) {
  e.uniform2iv(this.addr, n);
}
function Qu(e, n) {
  e.uniform3iv(this.addr, n);
}
function Ju(e, n) {
  e.uniform4iv(this.addr, n);
}
function eh(e, n) {
  e.uniform1uiv(this.addr, n);
}
function th(e, n) {
  e.uniform2uiv(this.addr, n);
}
function nh(e, n) {
  e.uniform3uiv(this.addr, n);
}
function ih(e, n) {
  e.uniform4uiv(this.addr, n);
}
function ah(e, n, t) {
  const i = this.cache, a = n.length, r = Zn(t, a);
  _t(i, r) || (e.uniform1iv(this.addr, r), gt(i, r));
  let f;
  this.type === e.SAMPLER_2D_SHADOW ? f = jn(Wr) : f = zr;
  for (let h = 0; h !== a; ++h) t.setTexture2D(n[h] || f, r[h]);
}
function rh(e, n, t) {
  const i = this.cache, a = n.length, r = Zn(t, a);
  _t(i, r) || (e.uniform1iv(this.addr, r), gt(i, r));
  for (let f = 0; f !== a; ++f) t.setTexture3D(n[f] || Kr, r[f]);
}
function oh(e, n, t) {
  const i = this.cache, a = n.length, r = Zn(t, a);
  _t(i, r) || (e.uniform1iv(this.addr, r), gt(i, r));
  let f;
  this.type === e.SAMPLER_CUBE_SHADOW ? f = jn(Xr) : f = qr;
  for (let h = 0; h !== a; ++h) t.setTextureCube(n[h] || f, r[h]);
}
function sh(e, n, t) {
  const i = this.cache, a = n.length, r = Zn(t, a);
  _t(i, r) || (e.uniform1iv(this.addr, r), gt(i, r));
  for (let f = 0; f !== a; ++f) t.setTexture2DArray(n[f] || Yr, r[f]);
}
function lh(e) {
  switch (e) {
    case 5126:
      return zu;
    case 35664:
      return Wu;
    case 35665:
      return Xu;
    case 35666:
      return Yu;
    case 35674:
      return Ku;
    case 35675:
      return qu;
    case 35676:
      return $u;
    case 5124:
    case 35670:
      return Zu;
    case 35667:
    case 35671:
      return ju;
    case 35668:
    case 35672:
      return Qu;
    case 35669:
    case 35673:
      return Ju;
    case 5125:
      return eh;
    case 36294:
      return th;
    case 36295:
      return nh;
    case 36296:
      return ih;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return ah;
    case 35679:
    case 36299:
    case 36307:
      return rh;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return oh;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return sh;
  }
}
class ch {
  constructor(n, t, i) {
    this.id = n, this.addr = i, this.cache = [], this.type = t.type, this.setValue = ku(t.type);
  }
}
class fh {
  constructor(n, t, i) {
    this.id = n, this.addr = i, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = lh(t.type);
  }
}
class dh {
  constructor(n) {
    this.id = n, this.seq = [], this.map = {};
  }
  setValue(n, t, i) {
    const a = this.seq;
    for (let r = 0, f = a.length; r !== f; ++r) {
      const h = a[r];
      h.setValue(n, t[h.id], i);
    }
  }
}
const fi = /(\w+)(\])?(\[|\.)?/g;
function Xa(e, n) {
  e.seq.push(n), e.map[n.id] = n;
}
function uh(e, n, t) {
  const i = e.name, a = i.length;
  for (fi.lastIndex = 0; ; ) {
    const r = fi.exec(i), f = fi.lastIndex;
    let h = r[1];
    const P = r[2] === "]", T = r[3];
    if (P && (h = h | 0), T === void 0 || T === "[" && f + 2 === a) {
      Xa(t, T === void 0 ? new ch(h, e, n) : new fh(h, e, n));
      break;
    } else {
      let b = t.map[h];
      b === void 0 && (b = new dh(h), Xa(t, b)), t = b;
    }
  }
}
class Vn {
  constructor(n, t) {
    this.seq = [], this.map = {};
    const i = n.getProgramParameter(t, n.ACTIVE_UNIFORMS);
    for (let f = 0; f < i; ++f) {
      const h = n.getActiveUniform(t, f), P = n.getUniformLocation(t, h.name);
      uh(h, P, this);
    }
    const a = [], r = [];
    for (const f of this.seq) f.type === n.SAMPLER_2D_SHADOW || f.type === n.SAMPLER_CUBE_SHADOW || f.type === n.SAMPLER_2D_ARRAY_SHADOW ? a.push(f) : r.push(f);
    a.length > 0 && (this.seq = a.concat(r));
  }
  setValue(n, t, i, a) {
    const r = this.map[t];
    r !== void 0 && r.setValue(n, i, a);
  }
  setOptional(n, t, i) {
    const a = t[i];
    a !== void 0 && this.setValue(n, i, a);
  }
  static upload(n, t, i, a) {
    for (let r = 0, f = t.length; r !== f; ++r) {
      const h = t[r], P = i[h.id];
      P.needsUpdate !== false && h.setValue(n, P.value, a);
    }
  }
  static seqWithValue(n, t) {
    const i = [];
    for (let a = 0, r = n.length; a !== r; ++a) {
      const f = n[a];
      f.id in t && i.push(f);
    }
    return i;
  }
}
function Ya(e, n, t) {
  const i = e.createShader(n);
  return e.shaderSource(i, t), e.compileShader(i), i;
}
const hh = 37297;
let ph = 0;
function mh(e, n) {
  const t = e.split(`
`), i = [], a = Math.max(n - 6, 0), r = Math.min(n + 6, t.length);
  for (let f = a; f < r; f++) {
    const h = f + 1;
    i.push(`${h === n ? ">" : " "} ${h}: ${t[f]}`);
  }
  return i.join(`
`);
}
const Ka = new He();
function _h(e) {
  lt._getMatrix(Ka, lt.workingColorSpace, e);
  const n = `mat3( ${Ka.elements.map((t) => t.toFixed(4))} )`;
  switch (lt.getTransfer(e)) {
    case wr:
      return [n, "LinearTransferOETF"];
    case Qe:
      return [n, "sRGBTransferOETF"];
    default:
      return Ye("WebGLProgram: Unsupported color space: ", e), [n, "LinearTransferOETF"];
  }
}
function qa(e, n, t) {
  const i = e.getShaderParameter(n, e.COMPILE_STATUS), r = (e.getShaderInfoLog(n) || "").trim();
  if (i && r === "") return "";
  const f = /ERROR: 0:(\d+)/.exec(r);
  if (f) {
    const h = parseInt(f[1]);
    return t.toUpperCase() + `

` + r + `

` + mh(e.getShaderSource(n), h);
  } else return r;
}
function gh(e, n) {
  const t = _h(n);
  return [`vec4 ${e}( vec4 value ) {`, `	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`, "}"].join(`
`);
}
const vh = { [Ur]: "Linear", [Ir]: "Reinhard", [yr]: "Cineon", [Dr]: "ACESFilmic", [Lr]: "AgX", [Pr]: "Neutral", [Cr]: "Custom" };
function Sh(e, n) {
  const t = vh[n];
  return t === void 0 ? (Ye("WebGLProgram: Unsupported toneMapping:", n), "vec3 " + e + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + e + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
const On = new Ie();
function Eh() {
  lt.getLuminanceCoefficients(On);
  const e = On.x.toFixed(4), n = On.y.toFixed(4), t = On.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${e}, ${n}, ${t} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function xh(e) {
  return [e.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", e.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(An).join(`
`);
}
function Mh(e) {
  const n = [];
  for (const t in e) {
    const i = e[t];
    i !== false && n.push("#define " + t + " " + i);
  }
  return n.join(`
`);
}
function Th(e, n) {
  const t = {}, i = e.getProgramParameter(n, e.ACTIVE_ATTRIBUTES);
  for (let a = 0; a < i; a++) {
    const r = e.getActiveAttrib(n, a), f = r.name;
    let h = 1;
    r.type === e.FLOAT_MAT2 && (h = 2), r.type === e.FLOAT_MAT3 && (h = 3), r.type === e.FLOAT_MAT4 && (h = 4), t[f] = { type: r.type, location: e.getAttribLocation(n, f), locationSize: h };
  }
  return t;
}
function An(e) {
  return e !== "";
}
function $a(e, n) {
  const t = n.numSpotLightShadows + n.numSpotLightMaps - n.numSpotLightShadowsWithMaps;
  return e.replace(/NUM_SUN_LIGHTS/g, n.numSunLights).replace(/NUM_DIR_LIGHTS/g, n.numDirLights).replace(/NUM_SPOT_LIGHTS/g, n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, n.numPointLights).replace(/NUM_HEMI_LIGHTS/g, n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g, n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g, n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g, n.numLightProbeGrids);
}
function Za(e, n) {
  return e.replace(/NUM_CLIPPING_PLANES/g, n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, n.numClippingPlanes - n.numClipIntersection);
}
const Rh = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Si(e) {
  return e.replace(Rh, Ah);
}
function Ah(e, n) {
  const t = ye[n];
  if (t === void 0) throw new Error("THREE.WebGLProgram: Can not resolve #include <" + n + ">");
  return Si(t);
}
const bh = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function ja(e) {
  return e.replace(bh, wh);
}
function wh(e, n, t, i) {
  let a = "";
  for (let r = parseInt(n); r < parseInt(t); r++) a += i.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return a;
}
function Qa(e) {
  let n = `precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;
  return e.precision === "highp" ? n += `
#define HIGH_PRECISION` : e.precision === "mediump" ? n += `
#define MEDIUM_PRECISION` : e.precision === "lowp" && (n += `
#define LOW_PRECISION`), n;
}
const Ch = { [Bn]: "SHADOWMAP_TYPE_PCF", [Rn]: "SHADOWMAP_TYPE_VSM" };
function Ph(e) {
  return Ch[e.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
const Lh = { [Pn]: "ENVMAP_MODE_REFRACTION" };
function Dh(e) {
  return e.envMap === false ? "ENVMAP_MODE_REFLECTION" : Lh[e.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
const yh = { [Us]: "ENVMAP_BLENDING_MULTIPLY", [Is]: "ENVMAP_BLENDING_MIX", [ys]: "ENVMAP_BLENDING_ADD" };
function Ih(e) {
  return e.envMap === false ? "ENVMAP_BLENDING_NONE" : yh[e.combine] || "ENVMAP_BLENDING_NONE";
}
function Uh(e, n, t, i) {
  const a = e.getContext(), r = t.defines;
  let f = t.vertexShader, h = t.fragmentShader;
  const P = Ph(t), T = t.envMapPMREM === true ? "ENVMAP_TYPE_PMREM" : "ENVMAP_TYPE_CUBE", O = Dh(t), b = Ih(t), _ = xh(t), S = Mh(r), R = a.createProgram();
  let U, d, c = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (U = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, S].filter(An).join(`
`), U.length > 0 && (U += `
`), d = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, S].filter(An).join(`
`), d.length > 0 && (d += `
`)) : (U = [Qa(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, S, t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", t.batching ? "#define USE_BATCHING" : "", t.batchingColor ? "#define USE_BATCHING_COLOR" : "", t.instancing ? "#define USE_INSTANCING" : "", t.instancingColor ? "#define USE_INSTANCING_COLOR" : "", t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.map ? "#define USE_MAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + O : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.mapUv ? "#define MAP_UV " + t.mapUv : "", t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "", t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "", t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "", t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "", t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "", t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "", t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "", t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "", t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "", t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "", t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "", t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "", t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "", t.diffuseRoughnessMapUv ? "#define DIFFUSE_ROUGHNESSMAP_UV " + t.diffuseRoughnessMapUv : "", t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "", t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "", t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "", t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "", t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "", t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "", t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "", t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "", t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexNormals ? "#define HAS_NORMAL" : "", t.vertexColors ? "#define USE_COLOR" : "", t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.skinning ? "#define USE_SKINNING" : "", t.morphTargets ? "#define USE_MORPHTARGETS" : "", t.morphNormals && t.flatShading === false ? "#define USE_MORPHNORMALS" : "", t.morphColors ? "#define USE_MORPHCOLORS" : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + P : "", t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(An).join(`
`), d = [Qa(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, S, t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", t.map ? "#define USE_MAP" : "", t.matcap ? "#define USE_MATCAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + T : "", t.envMap ? "#define " + O : "", t.envMap ? "#define " + b : "", t.envMapPMREM ? "#define ENVMAP_MAX_LOD " + t.envMapMaxLod + ".0" : "", t.envMapPMREM ? "#define ENVMAP_SIZE " + t.envMapSize + ".0" : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoat ? "#define USE_CLEARCOAT" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.diffuseRoughness ? "#define USE_DIFFUSE_ROUGHNESS" : "", t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", t.dispersion ? "#define USE_DISPERSION" : "", t.retroreflection ? "#define USE_RETROREFLECTION" : "", t.iridescence ? "#define USE_IRIDESCENCE" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaTest ? "#define USE_ALPHATEST" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.sheen ? "#define USE_SHEEN" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexColors || t.instancingColor ? "#define USE_COLOR" : "", t.vertexAlphas || t.batchingColor ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.gradientMap ? "#define USE_GRADIENTMAP" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + P : "", t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", t.toneMapping !== Zt ? "#define TONE_MAPPING" : "", t.toneMapping !== Zt ? ye.tonemapping_pars_fragment : "", t.toneMapping !== Zt ? Sh("toneMapping", t.toneMapping) : "", t.dithering ? "#define DITHERING" : "", t.opaque ? "#define OPAQUE" : "", ye.colorspace_pars_fragment, gh("linearToOutputTexel", t.outputColorSpace), Eh(), t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "", `
`].filter(An).join(`
`)), f = Si(f), f = $a(f, t), f = Za(f, t), h = Si(h), h = $a(h, t), h = Za(h, t), f = ja(f), h = ja(h), t.isRawShaderMaterial !== true && (c = `#version 300 es
`, U = [_, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + U, d = ["#define varying in", t.glslVersion === Pa ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", t.glslVersion === Pa ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + d);
  const m = c + U + f, E = c + d + h, v = Ya(a, a.VERTEX_SHADER, m), w = Ya(a, a.FRAGMENT_SHADER, E);
  a.attachShader(R, v), a.attachShader(R, w), t.index0AttributeName !== void 0 ? a.bindAttribLocation(R, 0, t.index0AttributeName) : t.hasPositionAttribute === true && a.bindAttribLocation(R, 0, "position"), a.linkProgram(R);
  function x(L) {
    if (e.debug.checkShaderErrors) {
      const N = a.getProgramInfoLog(R) || "", z = a.getShaderInfoLog(v) || "", q = a.getShaderInfoLog(w) || "", C = N.trim(), j = z.trim(), $ = q.trim();
      let V = true, fe = true;
      if (a.getProgramParameter(R, a.LINK_STATUS) === false) if (V = false, typeof e.debug.onShaderError == "function") e.debug.onShaderError(a, R, v, w);
      else {
        const K = qa(a, v, "vertex"), J = qa(a, w, "fragment");
        at("WebGLProgram: Shader Error " + a.getError() + " - VALIDATE_STATUS " + a.getProgramParameter(R, a.VALIDATE_STATUS) + `

Material Name: ` + L.name + `
Material Type: ` + L.type + `

Program Info Log: ` + C + `
` + K + `
` + J);
      }
      else C !== "" ? Ye("WebGLProgram: Program Info Log:", C) : (j === "" || $ === "") && (fe = false);
      fe && (L.diagnostics = { runnable: V, programLog: C, vertexShader: { log: j, prefix: U }, fragmentShader: { log: $, prefix: d } });
    }
    a.deleteShader(v), a.deleteShader(w), l = new Vn(a, R), p = Th(a, R);
  }
  let l;
  this.getUniforms = function() {
    return l === void 0 && x(this), l;
  };
  let p;
  this.getAttributes = function() {
    return p === void 0 && x(this), p;
  };
  let Y = t.rendererExtensionParallelShaderCompile === false;
  return this.isReady = function() {
    return Y === false && (Y = a.getProgramParameter(R, hh)), Y;
  }, this.destroy = function() {
    i.releaseStatesOfProgram(this), a.deleteProgram(R), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = ph++, this.cacheKey = n, this.usedTimes = 1, this.program = R, this.vertexShader = v, this.fragmentShader = w, this;
}
let Nh = 0;
class Oh {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(n, t, i) {
    const a = this._getShaderCacheForMaterial(n);
    return a.has(t) === false && (a.add(t), t.usedTimes++), a.has(i) === false && (a.add(i), i.usedTimes++), this;
  }
  remove(n) {
    const t = this.materialCache.get(n);
    for (const i of t) i.usedTimes--, i.usedTimes === 0 && this.shaderCache.delete(i.code);
    return this.materialCache.delete(n), this;
  }
  getVertexShaderStage(n) {
    return this._getShaderStage(n.vertexShader);
  }
  getFragmentShaderStage(n) {
    return this._getShaderStage(n.fragmentShader);
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(n) {
    const t = this.materialCache;
    let i = t.get(n);
    return i === void 0 && (i = /* @__PURE__ */ new Set(), t.set(n, i)), i;
  }
  _getShaderStage(n) {
    const t = this.shaderCache;
    let i = t.get(n);
    return i === void 0 && (i = new Fh(n), t.set(n, i)), i;
  }
}
class Fh {
  constructor(n) {
    this.id = Nh++, this.code = n, this.usedTimes = 0;
  }
}
function Bh(e) {
  return e === gn || e === gi || e === vi;
}
function Gh(e, n, t, i, a, r) {
  const f = new Ps(), h = new Oh(), P = /* @__PURE__ */ new Set(), T = [], O = /* @__PURE__ */ new Map(), b = i.logarithmicDepthBuffer, _ = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distance", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function S(l) {
    return P.add(l), l === 0 ? "uv" : `uv${l}`;
  }
  function R(l, p, Y, L, N, z) {
    const q = L.fog, C = N.geometry, j = l.isMeshStandardMaterial || l.isMeshLambertMaterial || l.isMeshPhongMaterial ? L.environment : null, $ = l.isMeshStandardMaterial || l.isMeshLambertMaterial && !l.envMap || l.isMeshPhongMaterial && !l.envMap, V = n.get(l.envMap || j, $), fe = _[l.type];
    let K = i.precision;
    l.precision !== null && (K = i.getMaxPrecision(l.precision), K !== l.precision && Ye("WebGLProgram.getParameters:", l.precision, "not supported, using", K, "instead."));
    const J = C.morphAttributes.position || C.morphAttributes.normal || C.morphAttributes.color, ie = J !== void 0 ? J.length : 0;
    let Re = 0;
    C.morphAttributes.position !== void 0 && (Re = 1), C.morphAttributes.normal !== void 0 && (Re = 2), C.morphAttributes.color !== void 0 && (Re = 3);
    let Oe, W, pe, Se;
    if (fe) {
      const de = Wt[fe];
      Oe = de.vertexShader, W = de.fragmentShader;
    } else {
      Oe = l.vertexShader, W = l.fragmentShader;
      const de = h.getVertexShaderStage(l), Xe = h.getFragmentShaderStage(l);
      h.update(l, de, Xe), pe = de.id, Se = Xe.id;
    }
    const be = e.getRenderTarget(), me = e.state.buffers.depth.getReversed(), Ne = N.isInstancedMesh === true, Ct = N.isBatchedMesh === true, we = !!l.map, et = !!l.matcap, qe = !!V, Fe = qe && V.isPMREMTexture === true, xt = !!l.aoMap, ut = !!l.lightMap, Pt = !!l.bumpMap && l.wireframe === false, ot = !!l.normalMap, kt = !!l.displacementMap, vt = !!l.emissiveMap, Ut = !!l.metalnessMap, Nt = !!l.roughnessMap, Ot = l.anisotropy > 0, A = l.clearcoat > 0, Ft = l.diffuseRoughness > 0, nt = l.dispersion > 0, it = l.retroreflectivity > 0, ce = l.iridescence > 0, ht = l.sheen > 0, Te = l.transmission > 0, Ce = Ot && !!l.anisotropyMap, u = A && !!l.clearcoatMap, o = A && !!l.clearcoatNormalMap, y = A && !!l.clearcoatRoughnessMap, Z = Ft && !!l.diffuseRoughnessMap, X = ce && !!l.iridescenceMap, te = ce && !!l.iridescenceThicknessMap, se = ht && !!l.sheenColorMap, G = ht && !!l.sheenRoughnessMap, H = !!l.specularMap, ae = !!l.specularColorMap, g = !!l.specularIntensityMap, k = Te && !!l.transmissionMap, B = Te && !!l.thicknessMap, re = !!l.gradientMap, ee = !!l.alphaMap, ne = l.alphaTest > 0, xe = !!l.alphaHash, De = !!l.extensions;
    let Q = Zt;
    l.toneMapped && (be === null || be.isXRRenderTarget === true) && (Q = e.toneMapping);
    const Me = Fe ? V.isCompressedCubeTexture ? V.image[0].mipmaps : V.mipmaps : null, Le = { shaderID: fe, shaderType: l.type, shaderName: l.name, vertexShader: Oe, fragmentShader: W, defines: l.defines, customVertexShaderID: pe, customFragmentShaderID: Se, isRawShaderMaterial: l.isRawShaderMaterial === true, glslVersion: l.glslVersion, precision: K, batching: Ct, batchingColor: Ct && N._colorsTexture !== null, instancing: Ne, instancingColor: Ne && N.instanceColor !== null, instancingMorph: Ne && N.morphTexture !== null, outputColorSpace: be === null ? e.outputColorSpace : be.isXRRenderTarget === true ? be.texture.colorSpace : lt.workingColorSpace, alphaToCoverage: !!l.alphaToCoverage, map: we, matcap: et, envMap: qe, envMapMode: qe && V.mapping, envMapPMREM: Fe, envMapMaxLod: Fe ? Me.length - 1 : null, envMapSize: Fe ? Me[0].width : null, aoMap: xt, lightMap: ut, bumpMap: Pt, normalMap: ot, displacementMap: kt, emissiveMap: vt, normalMapObjectSpace: ot && l.normalMapType === Ss, normalMapTangentSpace: ot && l.normalMapType === ji, packedNormalMap: ot && l.normalMapType === ji && Bh(l.normalMap.format), metalnessMap: Ut, roughnessMap: Nt, anisotropy: Ot, anisotropyMap: Ce, clearcoat: A, clearcoatMap: u, clearcoatNormalMap: o, clearcoatRoughnessMap: y, diffuseRoughness: Ft, diffuseRoughnessMap: Z, dispersion: nt, retroreflection: it, iridescence: ce, iridescenceMap: X, iridescenceThicknessMap: te, sheen: ht, sheenColorMap: se, sheenRoughnessMap: G, specularMap: H, specularColorMap: ae, specularIntensityMap: g, transmission: Te, transmissionMap: k, thicknessMap: B, gradientMap: re, opaque: l.transparent === false && l.blending === Hn && l.alphaToCoverage === false, alphaMap: ee, alphaTest: ne, alphaHash: xe, combine: l.combine, mapUv: we && S(l.map.channel), aoMapUv: xt && S(l.aoMap.channel), lightMapUv: ut && S(l.lightMap.channel), bumpMapUv: Pt && S(l.bumpMap.channel), normalMapUv: ot && S(l.normalMap.channel), displacementMapUv: kt && S(l.displacementMap.channel), emissiveMapUv: vt && S(l.emissiveMap.channel), metalnessMapUv: Ut && S(l.metalnessMap.channel), roughnessMapUv: Nt && S(l.roughnessMap.channel), anisotropyMapUv: Ce && S(l.anisotropyMap.channel), clearcoatMapUv: u && S(l.clearcoatMap.channel), clearcoatNormalMapUv: o && S(l.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: y && S(l.clearcoatRoughnessMap.channel), diffuseRoughnessMapUv: Z && S(l.diffuseRoughnessMap.channel), iridescenceMapUv: X && S(l.iridescenceMap.channel), iridescenceThicknessMapUv: te && S(l.iridescenceThicknessMap.channel), sheenColorMapUv: se && S(l.sheenColorMap.channel), sheenRoughnessMapUv: G && S(l.sheenRoughnessMap.channel), specularMapUv: H && S(l.specularMap.channel), specularColorMapUv: ae && S(l.specularColorMap.channel), specularIntensityMapUv: g && S(l.specularIntensityMap.channel), transmissionMapUv: k && S(l.transmissionMap.channel), thicknessMapUv: B && S(l.thicknessMap.channel), alphaMapUv: ee && S(l.alphaMap.channel), vertexTangents: !!C.attributes.tangent && (ot || Ot), vertexNormals: !!C.attributes.normal, vertexColors: l.vertexColors, vertexAlphas: l.vertexColors === true && !!C.attributes.color && C.attributes.color.itemSize === 4, pointsUvs: N.isPoints === true && !!C.attributes.uv && (we || ee), fog: !!q, useFog: l.fog === true, fogExp2: !!q && q.isFogExp2, flatShading: l.wireframe === false && (l.flatShading === true || C.attributes.normal === void 0 && ot === false && (l.isMeshLambertMaterial || l.isMeshPhongMaterial || l.isMeshStandardMaterial || l.isMeshPhysicalMaterial)), sizeAttenuation: l.sizeAttenuation === true, logarithmicDepthBuffer: b, reversedDepthBuffer: me, skinning: N.isSkinnedMesh === true, hasPositionAttribute: C.attributes.position !== void 0, morphTargets: C.morphAttributes.position !== void 0, morphNormals: C.morphAttributes.normal !== void 0, morphColors: C.morphAttributes.color !== void 0, morphTargetsCount: ie, morphTextureStride: Re, numSunLights: p.sun.length, numDirLights: p.directional.length, numPointLights: p.point.length, numSpotLights: p.spot.length, numSpotLightMaps: p.spotLightMap.length, numRectAreaLights: p.rectArea.length, numHemiLights: p.hemi.length, numSunLightShadows: p.sunShadowMap.length, numDirLightShadows: p.directionalShadowMap.length, numPointLightShadows: p.pointShadowMap.length, numSpotLightShadows: p.spotShadowMap.length, numSpotLightShadowsWithMaps: p.numSpotLightShadowsWithMaps, numLightProbes: p.numLightProbes, numLightProbeGrids: z.filter((de) => de.texture !== null).length, numClippingPlanes: r.numPlanes, numClipIntersection: r.numIntersection, dithering: l.dithering, shadowMapEnabled: e.shadowMap.enabled && Y.length > 0, shadowMapType: e.shadowMap.type, toneMapping: Q, decodeVideoTexture: we && l.map.isVideoTexture === true && lt.getTransfer(l.map.colorSpace) === Qe, decodeVideoTextureEmissive: vt && l.emissiveMap.isVideoTexture === true && lt.getTransfer(l.emissiveMap.colorSpace) === Qe, premultipliedAlpha: l.premultipliedAlpha, doubleSided: l.side === $t, flipSided: l.side === It, useDepthPacking: l.depthPacking >= 0, depthPacking: l.depthPacking || 0, index0AttributeName: l.index0AttributeName, extensionClipCullDistance: De && l.extensions.clipCullDistance === true && t.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (De && l.extensions.multiDraw === true || Ct) && t.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: t.has("KHR_parallel_shader_compile"), customProgramCacheKey: l.customProgramCacheKey() };
    return Le.vertexUv1s = P.has(1), Le.vertexUv2s = P.has(2), Le.vertexUv3s = P.has(3), P.clear(), Le;
  }
  function U(l) {
    const p = [];
    if (l.shaderID ? p.push(l.shaderID) : (p.push(l.customVertexShaderID), p.push(l.customFragmentShaderID)), l.defines !== void 0) for (const Y in l.defines) p.push(Y), p.push(l.defines[Y]);
    return l.isRawShaderMaterial === false && (d(p, l), c(p, l), p.push(e.outputColorSpace)), p.push(l.customProgramCacheKey), p.join();
  }
  function d(l, p) {
    l.push(p.precision), l.push(p.outputColorSpace), l.push(p.envMapMode), l.push(p.envMapPMREM), l.push(p.envMapMaxLod), l.push(p.envMapSize), l.push(p.mapUv), l.push(p.alphaMapUv), l.push(p.lightMapUv), l.push(p.aoMapUv), l.push(p.bumpMapUv), l.push(p.normalMapUv), l.push(p.displacementMapUv), l.push(p.emissiveMapUv), l.push(p.metalnessMapUv), l.push(p.roughnessMapUv), l.push(p.anisotropyMapUv), l.push(p.clearcoatMapUv), l.push(p.clearcoatNormalMapUv), l.push(p.clearcoatRoughnessMapUv), l.push(p.diffuseRoughnessMapUv), l.push(p.iridescenceMapUv), l.push(p.iridescenceThicknessMapUv), l.push(p.sheenColorMapUv), l.push(p.sheenRoughnessMapUv), l.push(p.specularMapUv), l.push(p.specularColorMapUv), l.push(p.specularIntensityMapUv), l.push(p.transmissionMapUv), l.push(p.thicknessMapUv), l.push(p.combine), l.push(p.fogExp2), l.push(p.sizeAttenuation), l.push(p.morphTargetsCount), l.push(p.numSunLights), l.push(p.numDirLights), l.push(p.numPointLights), l.push(p.numSpotLights), l.push(p.numSpotLightMaps), l.push(p.numHemiLights), l.push(p.numRectAreaLights), l.push(p.numSunLightShadows), l.push(p.numDirLightShadows), l.push(p.numPointLightShadows), l.push(p.numSpotLightShadows), l.push(p.numSpotLightShadowsWithMaps), l.push(p.numLightProbes), l.push(p.numLightProbeGrids), l.push(p.shadowMapType), l.push(p.toneMapping), l.push(p.numClippingPlanes), l.push(p.numClipIntersection), l.push(p.depthPacking);
  }
  function c(l, p) {
    f.disableAll(), p.instancing && f.enable(0), p.instancingColor && f.enable(1), p.instancingMorph && f.enable(2), p.matcap && f.enable(3), p.envMap && f.enable(4), p.normalMapObjectSpace && f.enable(5), p.normalMapTangentSpace && f.enable(6), p.clearcoat && f.enable(7), p.iridescence && f.enable(8), p.alphaTest && f.enable(9), p.vertexColors && f.enable(10), p.vertexAlphas && f.enable(11), p.vertexUv1s && f.enable(12), p.vertexUv2s && f.enable(13), p.vertexUv3s && f.enable(14), p.vertexTangents && f.enable(15), p.anisotropy && f.enable(16), p.alphaHash && f.enable(17), p.batching && f.enable(18), p.dispersion && f.enable(19), p.retroreflection && f.enable(24), p.diffuseRoughness && f.enable(25), p.batchingColor && f.enable(20), p.gradientMap && f.enable(21), p.packedNormalMap && f.enable(22), p.vertexNormals && f.enable(23), l.push(f.mask), f.disableAll(), p.fog && f.enable(0), p.useFog && f.enable(1), p.flatShading && f.enable(2), p.logarithmicDepthBuffer && f.enable(3), p.reversedDepthBuffer && f.enable(4), p.skinning && f.enable(5), p.morphTargets && f.enable(6), p.morphNormals && f.enable(7), p.morphColors && f.enable(8), p.premultipliedAlpha && f.enable(9), p.shadowMapEnabled && f.enable(10), p.doubleSided && f.enable(11), p.flipSided && f.enable(12), p.useDepthPacking && f.enable(13), p.dithering && f.enable(14), p.transmission && f.enable(15), p.sheen && f.enable(16), p.opaque && f.enable(17), p.pointsUvs && f.enable(18), p.decodeVideoTexture && f.enable(19), p.decodeVideoTextureEmissive && f.enable(20), p.alphaToCoverage && f.enable(21), p.numLightProbeGrids > 0 && f.enable(22), p.hasPositionAttribute && f.enable(23), l.push(f.mask);
  }
  function m(l) {
    const p = _[l.type];
    let Y;
    if (p) {
      const L = Wt[p];
      Y = vs.clone(L.uniforms);
    } else Y = l.uniforms;
    return Y;
  }
  function E(l, p) {
    let Y = O.get(p);
    return Y !== void 0 ? ++Y.usedTimes : (Y = new Uh(e, p, l, a), T.push(Y), O.set(p, Y)), Y;
  }
  function v(l) {
    if (--l.usedTimes === 0) {
      const p = T.indexOf(l);
      T[p] = T[T.length - 1], T.pop(), O.delete(l.cacheKey), l.destroy();
    }
  }
  function w(l) {
    h.remove(l);
  }
  function x() {
    h.dispose();
  }
  return { getParameters: R, getProgramCacheKey: U, getUniforms: m, acquireProgram: E, releaseProgram: v, releaseShaderCache: w, programs: T, dispose: x };
}
function Hh() {
  let e = /* @__PURE__ */ new WeakMap();
  function n(f) {
    return e.has(f);
  }
  function t(f) {
    let h = e.get(f);
    return h === void 0 && (h = {}, e.set(f, h)), h;
  }
  function i(f) {
    e.delete(f);
  }
  function a(f, h, P) {
    e.get(f)[h] = P;
  }
  function r() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { has: n, get: t, remove: i, update: a, dispose: r };
}
function Vh(e, n) {
  return e.groupOrder !== n.groupOrder ? e.groupOrder - n.groupOrder : e.renderOrder !== n.renderOrder ? e.renderOrder - n.renderOrder : e.material.id !== n.material.id ? e.material.id - n.material.id : e.materialVariant !== n.materialVariant ? e.materialVariant - n.materialVariant : e.z !== n.z ? e.z - n.z : e.id - n.id;
}
function Ja(e, n) {
  return e.groupOrder !== n.groupOrder ? e.groupOrder - n.groupOrder : e.renderOrder !== n.renderOrder ? e.renderOrder - n.renderOrder : e.z !== n.z ? n.z - e.z : e.id - n.id;
}
function er() {
  const e = [];
  let n = 0;
  const t = [], i = [], a = [];
  function r() {
    n = 0, t.length = 0, i.length = 0, a.length = 0;
  }
  function f(_) {
    let S = 0;
    return _.isInstancedMesh && (S += 2), _.isSkinnedMesh && (S += 1), S;
  }
  function h(_, S, R, U, d, c) {
    let m = e[n];
    return m === void 0 ? (m = { id: _.id, object: _, geometry: S, material: R, materialVariant: f(_), groupOrder: U, renderOrder: _.renderOrder, z: d, group: c }, e[n] = m) : (m.id = _.id, m.object = _, m.geometry = S, m.material = R, m.materialVariant = f(_), m.groupOrder = U, m.renderOrder = _.renderOrder, m.z = d, m.group = c), n++, m;
  }
  function P(_, S, R, U, d, c, m) {
    m.reversedDepth === true && (d = -d);
    const E = h(_, S, R, U, d, c);
    R.transmission > 0 ? i.push(E) : R.transparent === true ? a.push(E) : t.push(E);
  }
  function T(_, S, R, U, d, c) {
    const m = h(_, S, R, U, d, c);
    R.transmission > 0 ? i.unshift(m) : R.transparent === true ? a.unshift(m) : t.unshift(m);
  }
  function O(_, S) {
    t.length > 1 && t.sort(_ || Vh), i.length > 1 && i.sort(S || Ja), a.length > 1 && a.sort(S || Ja);
  }
  function b() {
    for (let _ = n, S = e.length; _ < S; _++) {
      const R = e[_];
      if (R.id === null) break;
      R.id = null, R.object = null, R.geometry = null, R.material = null, R.group = null;
    }
  }
  return { opaque: t, transmissive: i, transparent: a, init: r, push: P, unshift: T, finish: b, sort: O };
}
function kh() {
  let e = /* @__PURE__ */ new WeakMap();
  function n(i, a) {
    const r = e.get(i);
    let f;
    return r === void 0 ? (f = new er(), e.set(i, [f])) : a >= r.length ? (f = new er(), r.push(f)) : f = r[a], f;
  }
  function t() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: n, dispose: t };
}
function zh() {
  const e = {};
  return { get: function(n) {
    if (e[n.id] !== void 0) return e[n.id];
    let t;
    switch (n.type) {
      case "SunLight":
      case "DirectionalLight":
        t = { direction: new Ie(), color: new rt() };
        break;
      case "SpotLight":
        t = { position: new Ie(), direction: new Ie(), color: new rt(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        t = { position: new Ie(), color: new rt(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        t = { direction: new Ie(), skyColor: new rt(), groundColor: new rt() };
        break;
      case "RectAreaLight":
        t = { color: new rt(), position: new Ie(), halfWidth: new Ie(), halfHeight: new Ie() };
        break;
    }
    return e[n.id] = t, t;
  } };
}
function Wh() {
  const e = {};
  return { get: function(n) {
    if (e[n.id] !== void 0) return e[n.id];
    let t;
    switch (n.type) {
      case "SunLight":
      case "DirectionalLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Ke() };
        break;
      case "SpotLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Ke() };
        break;
      case "PointLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Ke(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return e[n.id] = t, t;
  } };
}
let Xh = 0;
function Yh(e, n) {
  return (n.castShadow ? 2 : 0) - (e.castShadow ? 2 : 0) + (n.map ? 1 : 0) - (e.map ? 1 : 0);
}
function Kh(e) {
  const n = new zh(), t = Wh(), i = { version: 0, hash: { sunLength: -1, directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numSunShadows: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], sun: [], sunShadow: [], sunShadowMap: [], sunShadowMatrix: [], sunShadowCascade: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let T = 0; T < 9; T++) i.probe.push(new Ie());
  const a = new Ie(), r = new mn(), f = new mn();
  function h(T) {
    let O = 0, b = 0, _ = 0;
    for (let z = 0; z < 9; z++) i.probe[z].set(0, 0, 0);
    let S = 0, R = 0, U = 0, d = 0, c = 0, m = 0, E = 0, v = 0, w = 0, x = 0, l = 0, p = 0, Y = 0, L = 0;
    T.sort(Yh);
    for (let z = 0, q = T.length; z < q; z++) {
      const C = T[z], j = C.color, $ = C.intensity, V = C.distance;
      let fe = null;
      if (C.shadow && C.shadow.map && (C.shadow.map.texture.format === gn ? fe = C.shadow.map.texture : fe = C.shadow.map.depthTexture || C.shadow.map.texture), C.isAmbientLight) O += j.r * $, b += j.g * $, _ += j.b * $;
      else if (C.isLightProbe) {
        for (let K = 0; K < 9; K++) i.probe[K].addScaledVector(C.sh.coefficients[K], $);
        L++;
      } else if (C.isSunLight) {
        const K = n.get(C);
        if (K.color.copy(C.color).multiplyScalar(C.intensity), C.castShadow) {
          const J = C.shadow, ie = t.get(C);
          ie.shadowIntensity = J.intensity, ie.shadowBias = J.bias, ie.shadowNormalBias = J.normalBias, ie.shadowRadius = J.radius, ie.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()), i.sunShadow[R] = ie, i.sunShadowMap[R] = fe;
          const Re = J.getViewportCount();
          for (let Oe = 0; Oe < Re; Oe++) i.sunShadowMatrix[U + Oe] = J.getMatrix(Oe), i.sunShadowCascade[U + Oe] = J._cascadeData[Oe];
          U += Re, R++;
        }
        i.sun[S] = K, S++;
      } else if (C.isDirectionalLight) {
        const K = n.get(C);
        if (K.color.copy(C.color).multiplyScalar(C.intensity), C.castShadow) {
          const J = C.shadow, ie = t.get(C);
          ie.shadowIntensity = J.intensity, ie.shadowBias = J.bias, ie.shadowNormalBias = J.normalBias, ie.shadowRadius = J.radius, ie.shadowMapSize = J.mapSize, i.directionalShadow[d] = ie, i.directionalShadowMap[d] = fe, i.directionalShadowMatrix[d] = C.shadow.matrix, w++;
        }
        i.directional[d] = K, d++;
      } else if (C.isSpotLight) {
        const K = n.get(C);
        K.position.setFromMatrixPosition(C.matrixWorld), K.color.copy(j).multiplyScalar($), K.distance = V, K.coneCos = Math.cos(C.angle), K.penumbraCos = Math.cos(C.angle * (1 - C.penumbra)), K.decay = C.decay, i.spot[m] = K;
        const J = C.shadow;
        if (C.map && (i.spotLightMap[p] = C.map, p++, J.updateMatrices(C), C.castShadow && Y++), i.spotLightMatrix[m] = J.matrix, C.castShadow) {
          const ie = t.get(C);
          ie.shadowIntensity = J.intensity, ie.shadowBias = J.bias, ie.shadowNormalBias = J.normalBias, ie.shadowRadius = J.radius, ie.shadowMapSize = J.mapSize, i.spotShadow[m] = ie, i.spotShadowMap[m] = fe, l++;
        }
        m++;
      } else if (C.isRectAreaLight) {
        const K = n.get(C);
        K.color.copy(j).multiplyScalar($), K.halfWidth.set(C.width * 0.5, 0, 0), K.halfHeight.set(0, C.height * 0.5, 0), i.rectArea[E] = K, E++;
      } else if (C.isPointLight) {
        const K = n.get(C);
        if (K.color.copy(C.color).multiplyScalar(C.intensity), K.distance = C.distance, K.decay = C.decay, C.castShadow) {
          const J = C.shadow, ie = t.get(C);
          ie.shadowIntensity = J.intensity, ie.shadowBias = J.bias, ie.shadowNormalBias = J.normalBias, ie.shadowRadius = J.radius, ie.shadowMapSize = J.mapSize, ie.shadowCameraNear = J.camera.near, ie.shadowCameraFar = J.camera.far, i.pointShadow[c] = ie, i.pointShadowMap[c] = fe, i.pointShadowMatrix[c] = C.shadow.matrix, x++;
        }
        i.point[c] = K, c++;
      } else if (C.isHemisphereLight) {
        const K = n.get(C);
        K.skyColor.copy(C.color).multiplyScalar($), K.groundColor.copy(C.groundColor).multiplyScalar($), i.hemi[v] = K, v++;
      }
    }
    E > 0 && (e.has("OES_texture_float_linear") === true ? (i.rectAreaLTC1 = ue.LTC_FLOAT_1, i.rectAreaLTC2 = ue.LTC_FLOAT_2) : (i.rectAreaLTC1 = ue.LTC_HALF_1, i.rectAreaLTC2 = ue.LTC_HALF_2)), i.ambient[0] = O, i.ambient[1] = b, i.ambient[2] = _;
    const N = i.hash;
    (N.sunLength !== S || N.directionalLength !== d || N.pointLength !== c || N.spotLength !== m || N.rectAreaLength !== E || N.hemiLength !== v || N.numSunShadows !== R || N.numDirectionalShadows !== w || N.numPointShadows !== x || N.numSpotShadows !== l || N.numSpotMaps !== p || N.numLightProbes !== L) && (i.sun.length = S, i.directional.length = d, i.spot.length = m, i.rectArea.length = E, i.point.length = c, i.hemi.length = v, i.sunShadow.length = R, i.sunShadowMap.length = R, i.sunShadowMatrix.length = U, i.sunShadowCascade.length = U, i.directionalShadow.length = w, i.directionalShadowMap.length = w, i.directionalShadowMatrix.length = w, i.pointShadow.length = x, i.pointShadowMap.length = x, i.pointShadowMatrix.length = x, i.spotShadow.length = l, i.spotShadowMap.length = l, i.spotLightMatrix.length = l + p - Y, i.spotLightMap.length = p, i.numSpotLightShadowsWithMaps = Y, i.numLightProbes = L, N.sunLength = S, N.directionalLength = d, N.pointLength = c, N.spotLength = m, N.rectAreaLength = E, N.hemiLength = v, N.numSunShadows = R, N.numDirectionalShadows = w, N.numPointShadows = x, N.numSpotShadows = l, N.numSpotMaps = p, N.numLightProbes = L, i.version = Xh++);
  }
  function P(T, O) {
    let b = 0, _ = 0, S = 0, R = 0, U = 0, d = 0;
    const c = O.matrixWorldInverse;
    for (let m = 0, E = T.length; m < E; m++) {
      const v = T[m];
      if (v.isSunLight) {
        const w = i.sun[b];
        w.direction.setFromMatrixPosition(v.matrixWorld), w.direction.transformDirection(c), b++;
      } else if (v.isDirectionalLight) {
        const w = i.directional[_];
        w.direction.setFromMatrixPosition(v.matrixWorld), a.setFromMatrixPosition(v.target.matrixWorld), w.direction.sub(a), w.direction.transformDirection(c), _++;
      } else if (v.isSpotLight) {
        const w = i.spot[R];
        w.position.setFromMatrixPosition(v.matrixWorld), w.position.applyMatrix4(c), w.direction.setFromMatrixPosition(v.matrixWorld), a.setFromMatrixPosition(v.target.matrixWorld), w.direction.sub(a), w.direction.transformDirection(c), R++;
      } else if (v.isRectAreaLight) {
        const w = i.rectArea[U];
        w.position.setFromMatrixPosition(v.matrixWorld), w.position.applyMatrix4(c), f.identity(), r.copy(v.matrixWorld), r.premultiply(c), f.extractRotation(r), w.halfWidth.set(v.width * 0.5, 0, 0), w.halfHeight.set(0, v.height * 0.5, 0), w.halfWidth.applyMatrix4(f), w.halfHeight.applyMatrix4(f), U++;
      } else if (v.isPointLight) {
        const w = i.point[S];
        w.position.setFromMatrixPosition(v.matrixWorld), w.position.applyMatrix4(c), S++;
      } else if (v.isHemisphereLight) {
        const w = i.hemi[d];
        w.direction.setFromMatrixPosition(v.matrixWorld), w.direction.transformDirection(c), d++;
      }
    }
  }
  return { setup: h, setupView: P, state: i };
}
function tr(e) {
  const n = new Kh(e), t = [], i = [], a = [];
  function r(b) {
    O.camera = b, t.length = 0, i.length = 0, a.length = 0;
  }
  function f(b) {
    b.isLightProbeGrid ? a.push(b) : t.push(b);
  }
  function h(b) {
    i.push(b);
  }
  function P() {
    n.setup(t), a.sort((b, _) => b.priority - _.priority || b.id - _.id);
  }
  function T(b) {
    n.setupView(t, b);
  }
  const O = { lightsArray: t, shadowsArray: i, lightProbeGridArray: a, camera: null, lights: n, transmissionRenderTarget: {}, textureUnits: 0 };
  return { init: r, state: O, setupLights: P, setupLightsView: T, pushLight: f, pushShadow: h };
}
function qh(e) {
  let n = /* @__PURE__ */ new WeakMap();
  function t(a, r = 0) {
    const f = n.get(a);
    let h;
    return f === void 0 ? (h = new tr(e), n.set(a, [h])) : r >= f.length ? (h = new tr(e), f.push(h)) : h = f[r], h;
  }
  function i() {
    n = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: i };
}
const $h = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Zh = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`, jh = [new Ie(1, 0, 0), new Ie(-1, 0, 0), new Ie(0, 1, 0), new Ie(0, -1, 0), new Ie(0, 0, 1), new Ie(0, 0, -1)], Qh = [new Ie(0, -1, 0), new Ie(0, -1, 0), new Ie(0, 0, 1), new Ie(0, 0, -1), new Ie(0, -1, 0), new Ie(0, -1, 0)], nr = new mn(), Tn = new Ie(), di = new Ie();
function Jh(e, n, t) {
  let i = new cr();
  const a = new Ke(), r = new Ke(), f = new yt(), h = new jo(), P = new Qo(), T = {}, O = t.maxTextureSize, b = { [bn]: It, [It]: bn, [$t]: $t }, _ = new _n({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new Ke() }, radius: { value: 4 } }, vertexShader: $h, fragmentShader: Zh }), S = _.clone();
  S.defines.HORIZONTAL_PASS = 1;
  const R = new hr();
  R.setAttribute("position", new Jo(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  const U = new cn(R, _), d = this;
  this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = Bn;
  let c = this.type;
  this.render = function(x, l, p) {
    if (d.enabled === false || d.autoUpdate === false && d.needsUpdate === false || x.length === 0) return;
    this.type === es && (Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."), this.type = Bn);
    const Y = e.getRenderTarget(), L = e.getActiveCubeFace(), N = e.getActiveMipmapLevel(), z = e.state;
    z.setBlending(hn), z.buffers.depth.getReversed() === true ? z.buffers.color.setClear(0, 0, 0, 0) : z.buffers.color.setClear(1, 1, 1, 1), z.buffers.depth.setTest(true), z.setScissorTest(false);
    const q = c !== this.type;
    q && l.traverse(function(C) {
      C.material && (Array.isArray(C.material) ? C.material.forEach((j) => j.needsUpdate = true) : C.material.needsUpdate = true);
    });
    for (let C = 0, j = x.length; C < j; C++) {
      const $ = x[C], V = $.shadow;
      if (V === void 0) {
        Ye("WebGLShadowMap:", $, "has no shadow.");
        continue;
      }
      if (V.autoUpdate === false && V.needsUpdate === false) continue;
      a.copy(V.mapSize);
      const fe = V.getFrameExtents();
      a.multiply(fe), r.copy(V.mapSize), (a.x > O || a.y > O) && (a.x > O && (r.x = Math.floor(O / fe.x), a.x = r.x * fe.x, V.mapSize.x = r.x), a.y > O && (r.y = Math.floor(O / fe.y), a.y = r.y * fe.y, V.mapSize.y = r.y));
      const K = e.state.buffers.depth.getReversed();
      if (V.camera._reversedDepth = K, V.map === null || q === true) {
        if (V.map !== null && (V.map.depthTexture !== null && (V.map.depthTexture.dispose(), V.map.depthTexture = null), V.map.dispose()), this.type === Rn) {
          if ($.isPointLight) {
            Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
            continue;
          }
          V.map = new Yt(a.x, a.y, { format: gn, type: jt, minFilter: Vt, magFilter: Vt, generateMipmaps: false }), V.map.texture.name = $.name + ".shadowMap", V.map.depthTexture = new wn(a.x, a.y, en), V.map.depthTexture.name = $.name + ".shadowMapDepth", V.map.depthTexture.format = Cn, V.map.depthTexture.compareFunction = null, V.map.depthTexture.minFilter = sn, V.map.depthTexture.magFilter = sn;
        } else $.isPointLight ? (V.map = new bi(a.x), V.map.depthTexture = new pr(a.x, fn)) : (V.map = new Yt(a.x, a.y), V.map.depthTexture = new wn(a.x, a.y, fn)), V.map.depthTexture.name = $.name + ".shadowMap", V.map.depthTexture.format = Cn, this.type === Bn ? (V.map.depthTexture.compareFunction = K ? fr : dr, V.map.depthTexture.minFilter = Vt, V.map.depthTexture.magFilter = Vt) : (V.map.depthTexture.compareFunction = null, V.map.depthTexture.minFilter = sn, V.map.depthTexture.magFilter = sn);
        V.camera.updateProjectionMatrix();
      }
      V.map.isWebGLCubeRenderTarget !== true && (V.map.width !== a.x || V.map.height !== a.y) && V.map.setSize(a.x, a.y);
      const J = V.map.isWebGLCubeRenderTarget ? 6 : V.getViewportCount();
      $.isPointLight !== true && V.updateMatrices($, p);
      const ie = (V.camera.layers.mask & 4294967294) !== 0 ? V.camera.layers : p.layers;
      for (let Re = 0; Re < J; Re++) {
        const Oe = V.getCamera(Re);
        if ($.isPointLight) {
          const W = V.camera, pe = V.matrix, Se = $.distance || W.far;
          Se !== W.far && (W.far = Se, W.updateProjectionMatrix()), Tn.setFromMatrixPosition($.matrixWorld), W.position.copy(Tn), di.copy(W.position), di.add(jh[Re]), W.up.copy(Qh[Re]), W.lookAt(di), W.updateMatrixWorld(), pe.makeTranslation(-Tn.x, -Tn.y, -Tn.z), nr.multiplyMatrices(W.projectionMatrix, W.matrixWorldInverse), V._frustum.setFromProjectionMatrix(nr, W.coordinateSystem, W.reversedDepth);
        }
        if (V.map.isWebGLCubeRenderTarget) e.setRenderTarget(V.map, Re), e.clear();
        else {
          Re === 0 && (e.setRenderTarget(V.map), e.clear());
          const W = V.getViewport(Re);
          f.set(r.x * W.x, r.y * W.y, r.x * W.z, r.y * W.w), z.viewport(f);
        }
        i = V.getFrustum(Re), v(l, p, Oe, $, ie, this.type);
      }
      V.isPointLightShadow !== true && this.type === Rn && m(V, p), V.needsUpdate = false;
    }
    c = this.type, d.needsUpdate = false, e.setRenderTarget(Y, L, N);
  };
  function m(x, l) {
    const p = n.update(U);
    _.defines.VSM_SAMPLES !== x.blurSamples && (_.defines.VSM_SAMPLES = x.blurSamples, S.defines.VSM_SAMPLES = x.blurSamples, _.needsUpdate = true, S.needsUpdate = true), x.mapPass === null ? x.mapPass = new Yt(a.x, a.y, { format: gn, type: jt }) : (x.mapPass.width !== x.map.width || x.mapPass.height !== x.map.height) && x.mapPass.setSize(x.map.width, x.map.height), _.uniforms.shadow_pass.value = x.map.depthTexture, _.uniforms.resolution.value.set(x.map.width, x.map.height), _.uniforms.radius.value = x.radius, e.setRenderTarget(x.mapPass), e.clear(), e.renderBufferDirect(l, null, p, _, U, null), S.uniforms.shadow_pass.value = x.mapPass.texture, S.uniforms.resolution.value.set(x.map.width, x.map.height), S.uniforms.radius.value = x.radius, e.setRenderTarget(x.map), e.clear(), e.renderBufferDirect(l, null, p, S, U, null);
  }
  function E(x, l, p, Y) {
    let L = null;
    const N = p.isPointLight === true ? x.customDistanceMaterial : x.customDepthMaterial;
    if (N !== void 0) L = N;
    else if (L = p.isPointLight === true ? P : h, e.localClippingEnabled && l.clipShadows === true && Array.isArray(l.clippingPlanes) && l.clippingPlanes.length !== 0 || l.displacementMap && l.displacementScale !== 0 || l.alphaMap && l.alphaTest > 0 || l.map && l.alphaTest > 0 || l.alphaToCoverage === true) {
      const z = L.uuid, q = l.uuid;
      let C = T[z];
      C === void 0 && (C = {}, T[z] = C);
      let j = C[q];
      j === void 0 && (j = L.clone(), C[q] = j, l.addEventListener("dispose", w)), L = j;
    }
    if (L.visible = l.visible, L.wireframe = l.wireframe, Y === Rn ? L.side = l.shadowSide !== null ? l.shadowSide : l.side : L.side = l.shadowSide !== null ? l.shadowSide : b[l.side], L.alphaMap = l.alphaMap, L.alphaTest = l.alphaToCoverage === true ? 0.5 : l.alphaTest, L.map = l.map, L.clipShadows = l.clipShadows, L.clippingPlanes = l.clippingPlanes, L.clipIntersection = l.clipIntersection, L.displacementMap = l.displacementMap, L.displacementScale = l.displacementScale, L.displacementBias = l.displacementBias, L.wireframeLinewidth = l.wireframeLinewidth, L.linewidth = l.linewidth, p.isPointLight === true && L.isMeshDistanceMaterial === true) {
      const z = e.properties.get(L);
      z.light = p;
    }
    return L;
  }
  function v(x, l, p, Y, L, N) {
    if (x.visible === false) return;
    if (x.layers.test(L) && (x.isMesh || x.isLine || x.isPoints) && (x.castShadow || x.receiveShadow && N === Rn) && (!x.frustumCulled || x.intersectsFrustum(i))) {
      x.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse, x.matrixWorld);
      const C = n.update(x), j = x.material;
      if (Array.isArray(j)) {
        const $ = C.groups;
        for (let V = 0, fe = $.length; V < fe; V++) {
          const K = $[V], J = j[K.materialIndex];
          if (J && J.visible) {
            const ie = E(x, J, Y, N);
            x.onBeforeShadow(e, x, l, p, C, ie, K), e.renderBufferDirect(p, null, C, ie, x, K), x.onAfterShadow(e, x, l, p, C, ie, K);
          }
        }
      } else if (j.visible) {
        const $ = E(x, j, Y, N);
        x.onBeforeShadow(e, x, l, p, C, $, null), e.renderBufferDirect(p, null, C, $, x, null), x.onAfterShadow(e, x, l, p, C, $, null);
      }
    }
    const q = x.children;
    for (let C = 0, j = q.length; C < j; C++) v(q[C], l, p, Y, L, N);
  }
  function w(x) {
    x.target.removeEventListener("dispose", w);
    for (const p in T) {
      const Y = T[p], L = x.target.uuid;
      L in Y && (Y[L].dispose(), delete Y[L]);
    }
  }
}
function ep(e, n) {
  function t() {
    let g = false;
    const k = new yt();
    let B = null;
    const re = new yt(0, 0, 0, 0);
    return { setMask: function(ee) {
      B !== ee && !g && (e.colorMask(ee, ee, ee, ee), B = ee);
    }, setLocked: function(ee) {
      g = ee;
    }, setClear: function(ee, ne, xe, De, Q) {
      Q === true && (ee *= De, ne *= De, xe *= De), k.set(ee, ne, xe, De), re.equals(k) === false && (e.clearColor(ee, ne, xe, De), re.copy(k));
    }, reset: function() {
      g = false, B = null, re.set(-1, 0, 0, 0);
    } };
  }
  function i() {
    let g = false, k = false, B = null, re = null, ee = null;
    return { setReversed: function(ne) {
      if (k !== ne) {
        const xe = n.get("EXT_clip_control");
        ne ? xe.clipControlEXT(xe.LOWER_LEFT_EXT, xe.ZERO_TO_ONE_EXT) : xe.clipControlEXT(xe.LOWER_LEFT_EXT, xe.NEGATIVE_ONE_TO_ONE_EXT), k = ne;
        const De = ee;
        ee = null, this.setClear(De);
      }
    }, getReversed: function() {
      return k;
    }, setTest: function(ne) {
      ne ? me(e.DEPTH_TEST) : Ne(e.DEPTH_TEST);
    }, setMask: function(ne) {
      B !== ne && !g && (e.depthMask(ne), B = ne);
    }, setFunc: function(ne) {
      if (k && (ne = Fs[ne]), re !== ne) {
        switch (ne) {
          case ps:
            e.depthFunc(e.NEVER);
            break;
          case hs:
            e.depthFunc(e.ALWAYS);
            break;
          case us:
            e.depthFunc(e.LESS);
            break;
          case Xi:
            e.depthFunc(e.LEQUAL);
            break;
          case ds:
            e.depthFunc(e.EQUAL);
            break;
          case fs:
            e.depthFunc(e.GEQUAL);
            break;
          case cs:
            e.depthFunc(e.GREATER);
            break;
          case ls:
            e.depthFunc(e.NOTEQUAL);
            break;
          default:
            e.depthFunc(e.LEQUAL);
        }
        re = ne;
      }
    }, setLocked: function(ne) {
      g = ne;
    }, setClear: function(ne) {
      ee !== ne && (ee = ne, k && (ne = 1 - ne), e.clearDepth(ne));
    }, reset: function() {
      g = false, B = null, re = null, ee = null, k = false;
    } };
  }
  function a() {
    let g = false, k = null, B = null, re = null, ee = null, ne = null, xe = null, De = null, Q = null;
    return { setTest: function(Me) {
      g || (Me ? me(e.STENCIL_TEST) : Ne(e.STENCIL_TEST));
    }, setMask: function(Me) {
      k !== Me && !g && (e.stencilMask(Me), k = Me);
    }, setFunc: function(Me, Le, de) {
      (B !== Me || re !== Le || ee !== de) && (e.stencilFunc(Me, Le, de), B = Me, re = Le, ee = de);
    }, setOp: function(Me, Le, de) {
      (ne !== Me || xe !== Le || De !== de) && (e.stencilOp(Me, Le, de), ne = Me, xe = Le, De = de);
    }, setLocked: function(Me) {
      g = Me;
    }, setClear: function(Me) {
      Q !== Me && (e.clearStencil(Me), Q = Me);
    }, reset: function() {
      g = false, k = null, B = null, re = null, ee = null, ne = null, xe = null, De = null, Q = null;
    } };
  }
  const r = new t(), f = new i(), h = new a();
  let P = {};
  const T = /* @__PURE__ */ new WeakMap();
  let O = {}, b = {}, _ = {}, S = /* @__PURE__ */ new WeakMap(), R = [], U = null, d = false, c = null, m = null, E = null, v = null, w = null, x = null, l = null, p = new rt(0, 0, 0), Y = 0, L = false, N = null, z = null, q = null, C = null, j = null;
  const $ = e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let V = false, fe = 0;
  const K = e.getParameter(e.VERSION);
  K.indexOf("WebGL") !== -1 ? (fe = parseFloat(/^WebGL (\d)/.exec(K)[1]), V = fe >= 1) : K.indexOf("OpenGL ES") !== -1 && (fe = parseFloat(/^OpenGL ES (\d)/.exec(K)[1]), V = fe >= 2);
  let J = null, ie = {};
  const Re = e.getParameter(e.SCISSOR_BOX), Oe = e.getParameter(e.VIEWPORT), W = new yt().fromArray(Re), pe = new yt().fromArray(Oe);
  function Se(g, k, B, re) {
    const ee = new Uint8Array(4), ne = e.createTexture();
    e.bindTexture(g, ne), e.texParameteri(g, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(g, e.TEXTURE_MAG_FILTER, e.NEAREST);
    for (let xe = 0; xe < B; xe++) g === e.TEXTURE_3D || g === e.TEXTURE_2D_ARRAY ? e.texImage3D(k, 0, e.RGBA, 1, 1, re, 0, e.RGBA, e.UNSIGNED_BYTE, ee) : e.texImage2D(k + xe, 0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, ee);
    return ne;
  }
  const be = {};
  be[e.TEXTURE_2D] = Se(e.TEXTURE_2D, e.TEXTURE_2D, 1), be[e.TEXTURE_CUBE_MAP] = Se(e.TEXTURE_CUBE_MAP, e.TEXTURE_CUBE_MAP_POSITIVE_X, 6), be[e.TEXTURE_2D_ARRAY] = Se(e.TEXTURE_2D_ARRAY, e.TEXTURE_2D_ARRAY, 1, 1), be[e.TEXTURE_3D] = Se(e.TEXTURE_3D, e.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), f.setClear(1), h.setClear(0), me(e.DEPTH_TEST), f.setFunc(Xi), Pt(false), ot(Ki), me(e.CULL_FACE), xt(hn);
  function me(g) {
    O[g] !== true && (e.enable(g), O[g] = true);
  }
  function Ne(g) {
    O[g] !== false && (e.disable(g), O[g] = false);
  }
  function Ct(g, k) {
    return _[g] !== k ? (e.bindFramebuffer(g, k), _[g] = k, g === e.DRAW_FRAMEBUFFER && (_[e.FRAMEBUFFER] = k), g === e.FRAMEBUFFER && (_[e.DRAW_FRAMEBUFFER] = k), true) : false;
  }
  function we(g, k) {
    let B = R, re = false;
    if (g) {
      B = S.get(k), B === void 0 && (B = [], S.set(k, B));
      const ee = g.textures;
      if (B.length !== ee.length || B[0] !== e.COLOR_ATTACHMENT0) {
        for (let ne = 0, xe = ee.length; ne < xe; ne++) B[ne] = e.COLOR_ATTACHMENT0 + ne;
        B.length = ee.length, re = true;
      }
    } else B[0] !== e.BACK && (B[0] = e.BACK, re = true);
    re && e.drawBuffers(B);
  }
  function et(g) {
    return U !== g ? (e.useProgram(g), U = g, true) : false;
  }
  const qe = { [Mn]: e.FUNC_ADD, [wo]: e.FUNC_SUBTRACT, [bo]: e.FUNC_REVERSE_SUBTRACT };
  qe[Bs] = e.MIN, qe[Gs] = e.MAX;
  const Fe = { [ko]: e.ZERO, [Vo]: e.ONE, [Ho]: e.SRC_COLOR, [Go]: e.SRC_ALPHA, [Bo]: e.SRC_ALPHA_SATURATE, [Fo]: e.DST_COLOR, [Oo]: e.DST_ALPHA, [No]: e.ONE_MINUS_SRC_COLOR, [Uo]: e.ONE_MINUS_SRC_ALPHA, [Io]: e.ONE_MINUS_DST_COLOR, [yo]: e.ONE_MINUS_DST_ALPHA, [Do]: e.CONSTANT_COLOR, [Lo]: e.ONE_MINUS_CONSTANT_COLOR, [Po]: e.CONSTANT_ALPHA, [Co]: e.ONE_MINUS_CONSTANT_ALPHA };
  function xt(g, k, B, re, ee, ne, xe, De, Q, Me) {
    if (g === hn) {
      d === true && (Ne(e.BLEND), d = false);
      return;
    }
    if (d === false && (me(e.BLEND), d = true), g !== gs) {
      if (g !== c || Me !== L) {
        if ((m !== Mn || w !== Mn) && (e.blendEquation(e.FUNC_ADD), m = Mn, w = Mn), Me) switch (g) {
          case Hn:
            e.blendFuncSeparate(e.ONE, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA);
            break;
          case Zi:
            e.blendFunc(e.ONE, e.ONE);
            break;
          case $i:
            e.blendFuncSeparate(e.ZERO, e.ONE_MINUS_SRC_COLOR, e.ZERO, e.ONE);
            break;
          case qi:
            e.blendFuncSeparate(e.DST_COLOR, e.ONE_MINUS_SRC_ALPHA, e.ZERO, e.ONE);
            break;
          default:
            at("WebGLState: Invalid blending: ", g);
            break;
        }
        else switch (g) {
          case Hn:
            e.blendFuncSeparate(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA);
            break;
          case Zi:
            e.blendFuncSeparate(e.SRC_ALPHA, e.ONE, e.ONE, e.ONE);
            break;
          case $i:
            at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case qi:
            at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            at("WebGLState: Invalid blending: ", g);
            break;
        }
        E = null, v = null, x = null, l = null, p.set(0, 0, 0), Y = 0, c = g, L = Me;
      }
      return;
    }
    ee = ee || k, ne = ne || B, xe = xe || re, (k !== m || ee !== w) && (e.blendEquationSeparate(qe[k], qe[ee]), m = k, w = ee), (B !== E || re !== v || ne !== x || xe !== l) && (e.blendFuncSeparate(Fe[B], Fe[re], Fe[ne], Fe[xe]), E = B, v = re, x = ne, l = xe), (De.equals(p) === false || Q !== Y) && (e.blendColor(De.r, De.g, De.b, Q), p.copy(De), Y = Q), c = g, L = false;
  }
  function ut(g, k) {
    g.side === $t ? Ne(e.CULL_FACE) : me(e.CULL_FACE);
    let B = g.side === It;
    k && (B = !B), Pt(B), g.blending === Hn && g.transparent === false ? xt(hn) : xt(g.blending, g.blendEquation, g.blendSrc, g.blendDst, g.blendEquationAlpha, g.blendSrcAlpha, g.blendDstAlpha, g.blendColor, g.blendAlpha, g.premultipliedAlpha), f.setFunc(g.depthFunc), f.setTest(g.depthTest), f.setMask(g.depthWrite), r.setMask(g.colorWrite);
    const re = g.stencilWrite;
    h.setTest(re), re && (h.setMask(g.stencilWriteMask), h.setFunc(g.stencilFunc, g.stencilRef, g.stencilFuncMask), h.setOp(g.stencilFail, g.stencilZFail, g.stencilZPass)), vt(g.polygonOffset, g.polygonOffsetFactor, g.polygonOffsetUnits), g.alphaToCoverage === true ? me(e.SAMPLE_ALPHA_TO_COVERAGE) : Ne(e.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function Pt(g) {
    N !== g && (g ? e.frontFace(e.CW) : e.frontFace(e.CCW), N = g);
  }
  function ot(g) {
    g !== ms ? (me(e.CULL_FACE), g !== z && (g === Ki ? e.cullFace(e.BACK) : g === _s ? e.cullFace(e.FRONT) : e.cullFace(e.FRONT_AND_BACK))) : Ne(e.CULL_FACE), z = g;
  }
  function kt(g) {
    g !== q && (V && e.lineWidth(g), q = g);
  }
  function vt(g, k, B) {
    g ? (me(e.POLYGON_OFFSET_FILL), (C !== k || j !== B) && (C = k, j = B, f.getReversed() && (k = -k, B = -B), e.polygonOffset(k, B))) : Ne(e.POLYGON_OFFSET_FILL);
  }
  function Ut(g) {
    g ? me(e.SCISSOR_TEST) : Ne(e.SCISSOR_TEST);
  }
  function Nt(g) {
    g === void 0 && (g = e.TEXTURE0 + $ - 1), J !== g && (e.activeTexture(g), J = g);
  }
  function Ot(g, k, B) {
    B === void 0 && (J === null ? B = e.TEXTURE0 + $ - 1 : B = J);
    let re = ie[B];
    re === void 0 && (re = { type: void 0, texture: void 0 }, ie[B] = re), (re.type !== g || re.texture !== k) && (J !== B && (e.activeTexture(B), J = B), e.bindTexture(g, k || be[g]), re.type = g, re.texture = k);
  }
  function A() {
    const g = ie[J];
    g !== void 0 && g.type !== void 0 && (e.bindTexture(g.type, null), g.type = void 0, g.texture = void 0);
  }
  function Ft() {
    try {
      e.compressedTexImage2D(...arguments);
    } catch (g) {
      at("WebGLState:", g);
    }
  }
  function nt() {
    try {
      e.compressedTexImage3D(...arguments);
    } catch (g) {
      at("WebGLState:", g);
    }
  }
  function it() {
    try {
      e.texSubImage2D(...arguments);
    } catch (g) {
      at("WebGLState:", g);
    }
  }
  function ce() {
    try {
      e.texSubImage3D(...arguments);
    } catch (g) {
      at("WebGLState:", g);
    }
  }
  function ht() {
    try {
      e.compressedTexSubImage2D(...arguments);
    } catch (g) {
      at("WebGLState:", g);
    }
  }
  function Te() {
    try {
      e.compressedTexSubImage3D(...arguments);
    } catch (g) {
      at("WebGLState:", g);
    }
  }
  function Ce() {
    try {
      e.texStorage2D(...arguments);
    } catch (g) {
      at("WebGLState:", g);
    }
  }
  function u() {
    try {
      e.texStorage3D(...arguments);
    } catch (g) {
      at("WebGLState:", g);
    }
  }
  function o() {
    try {
      e.texImage2D(...arguments);
    } catch (g) {
      at("WebGLState:", g);
    }
  }
  function y() {
    try {
      e.texImage3D(...arguments);
    } catch (g) {
      at("WebGLState:", g);
    }
  }
  function Z(g) {
    return b[g] !== void 0 ? b[g] : e.getParameter(g);
  }
  function X(g, k) {
    b[g] !== k && (e.pixelStorei(g, k), b[g] = k);
  }
  function te(g) {
    W.equals(g) === false && (e.scissor(g.x, g.y, g.z, g.w), W.copy(g));
  }
  function se(g) {
    pe.equals(g) === false && (e.viewport(g.x, g.y, g.z, g.w), pe.copy(g));
  }
  function G(g, k) {
    let B = T.get(k);
    B === void 0 && (B = /* @__PURE__ */ new WeakMap(), T.set(k, B));
    let re = B.get(g);
    re === void 0 && (re = e.getUniformBlockIndex(k, g.name), e.uniformBlockBinding(k, re, re), B.set(g, re));
  }
  function H(g, k, B) {
    const ee = T.get(k).get(g);
    P[ee] !== B && (e.bindBufferBase(e.UNIFORM_BUFFER, ee, B), P[ee] = B);
  }
  function ae() {
    e.disable(e.BLEND), e.disable(e.CULL_FACE), e.disable(e.DEPTH_TEST), e.disable(e.POLYGON_OFFSET_FILL), e.disable(e.SCISSOR_TEST), e.disable(e.STENCIL_TEST), e.disable(e.SAMPLE_ALPHA_TO_COVERAGE), e.blendEquation(e.FUNC_ADD), e.blendFunc(e.ONE, e.ZERO), e.blendFuncSeparate(e.ONE, e.ZERO, e.ONE, e.ZERO), e.blendColor(0, 0, 0, 0), e.colorMask(true, true, true, true), e.clearColor(0, 0, 0, 0), e.depthMask(true), e.depthFunc(e.LESS), f.setReversed(false), e.clearDepth(1), e.stencilMask(4294967295), e.stencilFunc(e.ALWAYS, 0, 4294967295), e.stencilOp(e.KEEP, e.KEEP, e.KEEP), e.clearStencil(0), e.cullFace(e.BACK), e.frontFace(e.CCW), e.polygonOffset(0, 0), e.activeTexture(e.TEXTURE0), e.bindFramebuffer(e.FRAMEBUFFER, null), e.bindFramebuffer(e.DRAW_FRAMEBUFFER, null), e.bindFramebuffer(e.READ_FRAMEBUFFER, null), e.useProgram(null), e.lineWidth(1), e.scissor(0, 0, e.canvas.width, e.canvas.height), e.viewport(0, 0, e.canvas.width, e.canvas.height), e.pixelStorei(e.PACK_ALIGNMENT, 4), e.pixelStorei(e.UNPACK_ALIGNMENT, 4), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, false), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.BROWSER_DEFAULT_WEBGL), e.pixelStorei(e.PACK_ROW_LENGTH, 0), e.pixelStorei(e.PACK_SKIP_PIXELS, 0), e.pixelStorei(e.PACK_SKIP_ROWS, 0), e.pixelStorei(e.UNPACK_ROW_LENGTH, 0), e.pixelStorei(e.UNPACK_IMAGE_HEIGHT, 0), e.pixelStorei(e.UNPACK_SKIP_PIXELS, 0), e.pixelStorei(e.UNPACK_SKIP_ROWS, 0), e.pixelStorei(e.UNPACK_SKIP_IMAGES, 0), O = {}, b = {}, J = null, ie = {}, _ = {}, P = {}, S = /* @__PURE__ */ new WeakMap(), R = [], U = null, d = false, c = null, m = null, E = null, v = null, w = null, x = null, l = null, p = new rt(0, 0, 0), Y = 0, L = false, N = null, z = null, q = null, C = null, j = null, W.set(0, 0, e.canvas.width, e.canvas.height), pe.set(0, 0, e.canvas.width, e.canvas.height), r.reset(), f.reset(), h.reset();
  }
  return { buffers: { color: r, depth: f, stencil: h }, enable: me, disable: Ne, bindFramebuffer: Ct, drawBuffers: we, useProgram: et, setBlending: xt, setMaterial: ut, setFlipSided: Pt, setCullFace: ot, setLineWidth: kt, setPolygonOffset: vt, setScissorTest: Ut, activeTexture: Nt, bindTexture: Ot, unbindTexture: A, compressedTexImage2D: Ft, compressedTexImage3D: nt, texImage2D: o, texImage3D: y, pixelStorei: X, getParameter: Z, updateUBOMapping: G, uniformBlockBinding: H, texStorage2D: Ce, texStorage3D: u, texSubImage2D: it, texSubImage3D: ce, compressedTexSubImage2D: ht, compressedTexSubImage3D: Te, scissor: te, viewport: se, reset: ae };
}
function tp(e, n, t, i, a, r, f) {
  const h = n.has("WEBGL_multisampled_render_to_texture") ? n.get("WEBGL_multisampled_render_to_texture") : null, P = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent), T = new Ke(), O = /* @__PURE__ */ new WeakMap(), b = /* @__PURE__ */ new Set();
  let _;
  const S = /* @__PURE__ */ new WeakMap(), R = /* @__PURE__ */ new Set(), U = new FinalizationRegistry((u) => R.delete(u));
  let d = false;
  try {
    d = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function c(u, o) {
    return d ? new OffscreenCanvas(u, o) : Ds("canvas");
  }
  function m(u, o, y) {
    let Z = 1;
    const X = Ce(u);
    if ((X.width > y || X.height > y) && (Z = y / Math.max(X.width, X.height)), Z < 1) if (typeof HTMLImageElement < "u" && u instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && u instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && u instanceof ImageBitmap || typeof VideoFrame < "u" && u instanceof VideoFrame) {
      const te = Math.floor(Z * X.width), se = Math.floor(Z * X.height);
      _ === void 0 && (_ = c(te, se));
      const G = o ? c(te, se) : _;
      return G.width = te, G.height = se, G.getContext("2d").drawImage(u, 0, 0, te, se), Ye("WebGLRenderer: Texture has been resized from (" + X.width + "x" + X.height + ") to (" + te + "x" + se + ")."), G;
    } else return "data" in u && Ye("WebGLRenderer: Image in DataTexture is too big (" + X.width + "x" + X.height + ")."), u;
    return u;
  }
  function E(u) {
    return u.generateMipmaps;
  }
  function v(u) {
    e.generateMipmap(u);
  }
  function w(u) {
    return u.isWebGLCubeRenderTarget ? e.TEXTURE_CUBE_MAP : u.isWebGL3DRenderTarget ? e.TEXTURE_3D : u.isWebGLArrayRenderTarget || u.isCompressedArrayTexture ? e.TEXTURE_2D_ARRAY : e.TEXTURE_2D;
  }
  function x(u, o, y, Z, X, te = false) {
    if (u !== null) {
      if (e[u] !== void 0) return e[u];
      Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + u + "'");
    }
    let se;
    Z && (se = n.get("EXT_texture_norm16"), se || Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
    let G = o;
    if (o === e.RED && (y === e.FLOAT && (G = e.R32F), y === e.HALF_FLOAT && (G = e.R16F), y === e.UNSIGNED_BYTE && (G = e.R8), y === e.UNSIGNED_SHORT && se && (G = se.R16_EXT), y === e.SHORT && se && (G = se.R16_SNORM_EXT)), o === e.RED_INTEGER && (y === e.UNSIGNED_BYTE && (G = e.R8UI), y === e.UNSIGNED_SHORT && (G = e.R16UI), y === e.UNSIGNED_INT && (G = e.R32UI), y === e.BYTE && (G = e.R8I), y === e.SHORT && (G = e.R16I), y === e.INT && (G = e.R32I)), o === e.RG && (y === e.FLOAT && (G = e.RG32F), y === e.HALF_FLOAT && (G = e.RG16F), y === e.UNSIGNED_BYTE && (G = e.RG8), y === e.UNSIGNED_SHORT && se && (G = se.RG16_EXT), y === e.SHORT && se && (G = se.RG16_SNORM_EXT)), o === e.RG_INTEGER && (y === e.UNSIGNED_BYTE && (G = e.RG8UI), y === e.UNSIGNED_SHORT && (G = e.RG16UI), y === e.UNSIGNED_INT && (G = e.RG32UI), y === e.BYTE && (G = e.RG8I), y === e.SHORT && (G = e.RG16I), y === e.INT && (G = e.RG32I)), o === e.RGB_INTEGER && (y === e.UNSIGNED_BYTE && (G = e.RGB8UI), y === e.UNSIGNED_SHORT && (G = e.RGB16UI), y === e.UNSIGNED_INT && (G = e.RGB32UI), y === e.BYTE && (G = e.RGB8I), y === e.SHORT && (G = e.RGB16I), y === e.INT && (G = e.RGB32I)), o === e.RGBA_INTEGER && (y === e.UNSIGNED_BYTE && (G = e.RGBA8UI), y === e.UNSIGNED_SHORT && (G = e.RGBA16UI), y === e.UNSIGNED_INT && (G = e.RGBA32UI), y === e.BYTE && (G = e.RGBA8I), y === e.SHORT && (G = e.RGBA16I), y === e.INT && (G = e.RGBA32I)), o === e.RGB && (y === e.UNSIGNED_SHORT && se && (G = se.RGB16_EXT), y === e.SHORT && se && (G = se.RGB16_SNORM_EXT), y === e.UNSIGNED_INT_5_9_9_9_REV && (G = e.RGB9_E5), y === e.UNSIGNED_INT_10F_11F_11F_REV && (G = e.R11F_G11F_B10F)), o === e.RGBA) {
      const H = te ? wr : lt.getTransfer(X);
      y === e.FLOAT && (G = e.RGBA32F), y === e.HALF_FLOAT && (G = e.RGBA16F), y === e.UNSIGNED_BYTE && (G = H === Qe ? e.SRGB8_ALPHA8 : e.RGBA8), y === e.UNSIGNED_SHORT && se && (G = se.RGBA16_EXT), y === e.SHORT && se && (G = se.RGBA16_SNORM_EXT), y === e.UNSIGNED_SHORT_4_4_4_4 && (G = e.RGBA4), y === e.UNSIGNED_SHORT_5_5_5_1 && (G = e.RGB5_A1);
    }
    return (G === e.R16F || G === e.R32F || G === e.RG16F || G === e.RG32F || G === e.RGBA16F || G === e.RGBA32F) && n.get("EXT_color_buffer_float"), G;
  }
  function l(u, o) {
    let y;
    return u ? o === null || o === fn || o === vn ? y = e.DEPTH24_STENCIL8 : o === en ? y = e.DEPTH32F_STENCIL8 : o === zn && (y = e.DEPTH24_STENCIL8, Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : o === null || o === fn || o === vn ? y = e.DEPTH_COMPONENT24 : o === en ? y = e.DEPTH_COMPONENT32F : o === zn && (y = e.DEPTH_COMPONENT16), y;
  }
  function p(u, o) {
    return E(u) === true || u.isFramebufferTexture && u.minFilter !== sn && u.minFilter !== Vt ? Math.log2(Math.max(o.width, o.height)) + 1 : u.mipmaps.length > 0 ? u.mipmaps.length : u.isCompressedTexture && Array.isArray(u.image) ? o.mipmaps.length : 1;
  }
  function Y(u) {
    const o = new WeakRef(u);
    i.get(u).__ref = o, R.add(o), U.register(u, o, o);
  }
  function L(u) {
    const o = i.get(u).__ref;
    o !== void 0 && (R.delete(o), U.unregister(o));
  }
  function N(u) {
    q(u.target);
  }
  function z(u) {
    C(u.target);
  }
  function q(u) {
    u.removeEventListener("dispose", N), L(u), $(u), u.isVideoTexture && O.delete(u), u.isHTMLTexture && b.delete(u);
  }
  function C(u) {
    u.removeEventListener("dispose", z), L(u), fe(u);
  }
  function j() {
    for (const u of R) {
      const o = u.deref();
      o !== void 0 && (o.isRenderTarget === true ? C(o) : q(o));
    }
    R.clear(), b.clear();
  }
  function $(u) {
    const o = i.get(u);
    if (o.__webglInit === void 0) return;
    const y = u.source, Z = S.get(y);
    if (Z) {
      const X = Z[o.__cacheKey];
      X.usedTimes--, X.usedTimes === 0 && V(u), Object.keys(Z).length === 0 && S.delete(y);
    }
    i.remove(u);
  }
  function V(u) {
    const o = i.get(u);
    e.deleteTexture(o.__webglTexture);
    const y = u.source, Z = S.get(y);
    delete Z[o.__cacheKey], f.memory.textures--;
  }
  function fe(u) {
    const o = i.get(u);
    o.__depthDisposeCallback && o.__depthDisposeCallback();
    const y = u.depthTexture;
    if (y && y.renderTarget === u && q(y), u.isWebGLCubeRenderTarget) for (let X = 0; X < 6; X++) {
      if (Array.isArray(o.__webglFramebuffer[X])) for (let te = 0; te < o.__webglFramebuffer[X].length; te++) e.deleteFramebuffer(o.__webglFramebuffer[X][te]);
      else e.deleteFramebuffer(o.__webglFramebuffer[X]);
      o.__webglDepthbuffer && e.deleteRenderbuffer(o.__webglDepthbuffer[X]);
    }
    else {
      if (Array.isArray(o.__webglFramebuffer)) for (let X = 0; X < o.__webglFramebuffer.length; X++) e.deleteFramebuffer(o.__webglFramebuffer[X]);
      else e.deleteFramebuffer(o.__webglFramebuffer);
      if (o.__webglDepthbuffer && e.deleteRenderbuffer(o.__webglDepthbuffer), o.__webglMultisampledFramebuffer && e.deleteFramebuffer(o.__webglMultisampledFramebuffer), o.__webglColorRenderbuffer) for (let X = 0; X < o.__webglColorRenderbuffer.length; X++) o.__webglColorRenderbuffer[X] && e.deleteRenderbuffer(o.__webglColorRenderbuffer[X]);
      o.__webglDepthRenderbuffer && e.deleteRenderbuffer(o.__webglDepthRenderbuffer);
    }
    const Z = u.textures;
    for (let X = 0, te = Z.length; X < te; X++) {
      const se = i.get(Z[X]);
      se.__webglTexture && (e.deleteTexture(se.__webglTexture), f.memory.textures--), i.remove(Z[X]);
    }
    i.remove(u);
  }
  let K = 0;
  function J() {
    K = 0;
  }
  function ie() {
    return K;
  }
  function Re(u) {
    K = u;
  }
  function Oe() {
    const u = K;
    return u >= a.maxTextures && Ye("WebGLTextures: Trying to use " + (u + 1) + " texture units while this GPU supports only " + a.maxTextures), K += 1, u;
  }
  function W(u) {
    const o = [];
    return o.push(u.wrapS), o.push(u.wrapT), o.push(u.wrapR || 0), o.push(u.magFilter), o.push(u.minFilter), o.push(u.anisotropy), o.push(u.internalFormat), o.push(u.format), o.push(u.type), o.push(u.generateMipmaps), o.push(u.mipmapsAutoUpdate), o.push(u.premultiplyAlpha), o.push(u.flipY), o.push(u.unpackAlignment), o.push(u.colorSpace), o.join();
  }
  function pe(u, o) {
    const y = i.get(u);
    if (u.isVideoTexture && ht(u), u.isRenderTargetTexture === false && u.isExternalTexture !== true && u.version > 0 && y.__version !== u.version) {
      const Z = u.image;
      if (Z === null) Ye("WebGLRenderer: Texture marked for update but no image data found.");
      else if (Z.complete === false) Ye("WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        ut(y, u, o);
        return;
      }
    } else u.isExternalTexture && (y.__webglTexture = u.sourceTexture ? u.sourceTexture : null);
    t.bindTexture(e.TEXTURE_2D, y.__webglTexture, e.TEXTURE0 + o);
  }
  function Se(u, o) {
    const y = i.get(u);
    if (u.isRenderTargetTexture === false && u.version > 0 && y.__version !== u.version) {
      ut(y, u, o);
      return;
    } else u.isExternalTexture && (y.__webglTexture = u.sourceTexture ? u.sourceTexture : null);
    t.bindTexture(e.TEXTURE_2D_ARRAY, y.__webglTexture, e.TEXTURE0 + o);
  }
  function be(u, o) {
    const y = i.get(u);
    if (u.isRenderTargetTexture === false && u.version > 0 && y.__version !== u.version) {
      ut(y, u, o);
      return;
    }
    t.bindTexture(e.TEXTURE_3D, y.__webglTexture, e.TEXTURE0 + o);
  }
  function me(u, o) {
    const y = i.get(u);
    if (u.version > 0 && y.__version !== u.version) {
      Pt(y, u, o);
      return;
    }
    t.bindTexture(e.TEXTURE_CUBE_MAP, y.__webglTexture, e.TEXTURE0 + o);
  }
  const Ne = { [Wo]: e.REPEAT, [pi]: e.CLAMP_TO_EDGE, [zo]: e.MIRRORED_REPEAT }, Ct = { [sn]: e.NEAREST, [Xo]: e.NEAREST_MIPMAP_NEAREST, [Un]: e.NEAREST_MIPMAP_LINEAR, [Vt]: e.LINEAR, [ei]: e.LINEAR_MIPMAP_NEAREST, [on]: e.LINEAR_MIPMAP_LINEAR }, we = { [Zo]: e.NEVER, [ur]: e.ALWAYS, [$o]: e.LESS, [dr]: e.LEQUAL, [qo]: e.EQUAL, [fr]: e.GEQUAL, [Ko]: e.GREATER, [Yo]: e.NOTEQUAL };
  function et(u, o) {
    if (o.type === en && n.has("OES_texture_float_linear") === false && (o.magFilter === Vt || o.magFilter === ei || o.magFilter === Un || o.magFilter === on || o.minFilter === Vt || o.minFilter === ei || o.minFilter === Un || o.minFilter === on) && Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), e.texParameteri(u, e.TEXTURE_WRAP_S, Ne[o.wrapS]), e.texParameteri(u, e.TEXTURE_WRAP_T, Ne[o.wrapT]), (u === e.TEXTURE_3D || u === e.TEXTURE_2D_ARRAY) && e.texParameteri(u, e.TEXTURE_WRAP_R, Ne[o.wrapR]), e.texParameteri(u, e.TEXTURE_MAG_FILTER, Ct[o.magFilter]), e.texParameteri(u, e.TEXTURE_MIN_FILTER, Ct[o.minFilter]), o.compareFunction && (e.texParameteri(u, e.TEXTURE_COMPARE_MODE, e.COMPARE_REF_TO_TEXTURE), e.texParameteri(u, e.TEXTURE_COMPARE_FUNC, we[o.compareFunction])), n.has("EXT_texture_filter_anisotropic") === true) {
      if (o.magFilter === sn || o.minFilter !== Un && o.minFilter !== on || o.type === en && n.has("OES_texture_float_linear") === false) return;
      if (o.anisotropy > 1 || i.get(o).__currentAnisotropy) {
        const y = n.get("EXT_texture_filter_anisotropic");
        e.texParameterf(u, y.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(o.anisotropy, a.getMaxAnisotropy())), i.get(o).__currentAnisotropy = o.anisotropy;
      }
    }
  }
  function qe(u, o) {
    let y = false;
    u.__webglInit === void 0 && (u.__webglInit = true, o.addEventListener("dispose", N), Y(o));
    const Z = o.source;
    let X = S.get(Z);
    X === void 0 && (X = {}, S.set(Z, X));
    const te = W(o);
    if (te !== u.__cacheKey) {
      X[te] === void 0 && (X[te] = { texture: e.createTexture(), usedTimes: 0 }, f.memory.textures++, y = true), X[te].usedTimes++;
      const se = X[u.__cacheKey];
      se !== void 0 && (X[u.__cacheKey].usedTimes--, se.usedTimes === 0 && V(o)), u.__cacheKey = te, u.__webglTexture = X[te].texture;
    }
    return y;
  }
  function Fe(u, o, y) {
    return Math.floor(Math.floor(u / y) / o);
  }
  function xt(u, o, y, Z) {
    const te = u.updateRanges;
    if (te.length === 0) t.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, o.width, o.height, y, Z, o.data);
    else {
      te.sort((g, k) => g.start - k.start);
      let se = 0;
      for (let g = 1; g < te.length; g++) {
        const k = te[se], B = te[g], re = k.start + k.count, ee = Fe(B.start, o.width, 4), ne = Fe(k.start, o.width, 4);
        B.start <= re + 1 && ee === ne && Fe(B.start + B.count - 1, o.width, 4) === ee ? k.count = Math.max(k.count, B.start + B.count - k.start) : (++se, te[se] = B);
      }
      te.length = se + 1;
      const G = t.getParameter(e.UNPACK_ROW_LENGTH), H = t.getParameter(e.UNPACK_SKIP_PIXELS), ae = t.getParameter(e.UNPACK_SKIP_ROWS);
      t.pixelStorei(e.UNPACK_ROW_LENGTH, o.width);
      for (let g = 0, k = te.length; g < k; g++) {
        const B = te[g], re = Math.floor(B.start / 4), ee = Math.ceil(B.count / 4), ne = re % o.width, xe = Math.floor(re / o.width), De = ee, Q = 1;
        t.pixelStorei(e.UNPACK_SKIP_PIXELS, ne), t.pixelStorei(e.UNPACK_SKIP_ROWS, xe), t.texSubImage2D(e.TEXTURE_2D, 0, ne, xe, De, Q, y, Z, o.data);
      }
      u.clearUpdateRanges(), t.pixelStorei(e.UNPACK_ROW_LENGTH, G), t.pixelStorei(e.UNPACK_SKIP_PIXELS, H), t.pixelStorei(e.UNPACK_SKIP_ROWS, ae);
    }
  }
  function ut(u, o, y) {
    let Z = e.TEXTURE_2D;
    (o.isDataArrayTexture || o.isCompressedArrayTexture) && (Z = e.TEXTURE_2D_ARRAY), o.isData3DTexture && (Z = e.TEXTURE_3D);
    const X = qe(u, o), te = o.source;
    t.bindTexture(Z, u.__webglTexture, e.TEXTURE0 + y);
    const se = i.get(te);
    if (te.version !== se.__version || X === true) {
      if (t.activeTexture(e.TEXTURE0 + y), (typeof ImageBitmap < "u" && o.image instanceof ImageBitmap) === false) {
        const Q = lt.getPrimaries(lt.workingColorSpace), Me = o.colorSpace === dn ? null : lt.getPrimaries(o.colorSpace), Le = o.colorSpace === dn || Q === Me ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
        t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, o.flipY), t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, o.premultiplyAlpha), t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, Le);
      }
      t.pixelStorei(e.UNPACK_ALIGNMENT, o.unpackAlignment);
      let H = m(o.image, false, a.maxTextureSize);
      H = Te(o, H);
      const ae = r.convert(o.format, o.colorSpace), g = r.convert(o.type);
      let k = x(o.internalFormat, ae, g, o.normalized, o.colorSpace, o.isVideoTexture);
      et(Z, o);
      let B;
      const re = o.mipmaps, ee = o.isVideoTexture !== true, ne = se.__version === void 0 || X === true, xe = te.dataReady, De = p(o, H);
      if (o.isDepthTexture) k = l(o.format === ln, o.type), ne && (ee ? t.texStorage2D(e.TEXTURE_2D, 1, k, H.width, H.height) : t.texImage2D(e.TEXTURE_2D, 0, k, H.width, H.height, 0, ae, g, null));
      else if (o.isDataTexture) if (re.length > 0) {
        ee && ne && t.texStorage2D(e.TEXTURE_2D, De, k, re[0].width, re[0].height);
        for (let Q = 0, Me = re.length; Q < Me; Q++) B = re[Q], ee ? xe && t.texSubImage2D(e.TEXTURE_2D, Q, 0, 0, B.width, B.height, ae, g, B.data) : t.texImage2D(e.TEXTURE_2D, Q, k, B.width, B.height, 0, ae, g, B.data);
        o.generateMipmaps = false;
      } else ee ? (ne && t.texStorage2D(e.TEXTURE_2D, De, k, H.width, H.height), xe && xt(o, H, ae, g)) : t.texImage2D(e.TEXTURE_2D, 0, k, H.width, H.height, 0, ae, g, H.data);
      else if (o.isCompressedTexture) if (o.isCompressedArrayTexture) {
        ee && ne && t.texStorage3D(e.TEXTURE_2D_ARRAY, De, k, re[0].width, re[0].height, H.depth);
        for (let Q = 0, Me = re.length; Q < Me; Q++) if (B = re[Q], o.format !== tn) if (ae !== null) if (ee) {
          if (xe) if (o.layerUpdates.size > 0) {
            const Le = Ca(B.width, B.height, o.format, o.type);
            for (const de of o.layerUpdates) {
              const Xe = B.data.subarray(de * Le / B.data.BYTES_PER_ELEMENT, (de + 1) * Le / B.data.BYTES_PER_ELEMENT);
              t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY, Q, 0, 0, de, B.width, B.height, 1, ae, Xe);
            }
          } else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY, Q, 0, 0, 0, B.width, B.height, H.depth, ae, B.data);
        } else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY, Q, k, B.width, B.height, H.depth, 0, B.data, 0, 0);
        else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else ee ? xe && t.texSubImage3D(e.TEXTURE_2D_ARRAY, Q, 0, 0, 0, B.width, B.height, H.depth, ae, g, B.data) : t.texImage3D(e.TEXTURE_2D_ARRAY, Q, k, B.width, B.height, H.depth, 0, ae, g, B.data);
        o.layerUpdates.size > 0 && o.clearLayerUpdates();
      } else {
        ee && ne && t.texStorage2D(e.TEXTURE_2D, De, k, re[0].width, re[0].height);
        for (let Q = 0, Me = re.length; Q < Me; Q++) B = re[Q], o.format !== tn ? ae !== null ? ee ? xe && t.compressedTexSubImage2D(e.TEXTURE_2D, Q, 0, 0, B.width, B.height, ae, B.data) : t.compressedTexImage2D(e.TEXTURE_2D, Q, k, B.width, B.height, 0, B.data) : Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : ee ? xe && t.texSubImage2D(e.TEXTURE_2D, Q, 0, 0, B.width, B.height, ae, g, B.data) : t.texImage2D(e.TEXTURE_2D, Q, k, B.width, B.height, 0, ae, g, B.data);
      }
      else if (o.isDataArrayTexture) if (ee) {
        if (ne && t.texStorage3D(e.TEXTURE_2D_ARRAY, De, k, H.width, H.height, H.depth), xe) if (o.layerUpdates.size > 0) {
          const Q = Ca(H.width, H.height, o.format, o.type);
          for (const Me of o.layerUpdates) {
            const Le = H.data.subarray(Me * Q / H.data.BYTES_PER_ELEMENT, (Me + 1) * Q / H.data.BYTES_PER_ELEMENT);
            t.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, Me, H.width, H.height, 1, ae, g, Le);
          }
          o.clearLayerUpdates();
        } else t.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, 0, H.width, H.height, H.depth, ae, g, H.data);
      } else t.texImage3D(e.TEXTURE_2D_ARRAY, 0, k, H.width, H.height, H.depth, 0, ae, g, H.data);
      else if (o.isData3DTexture) ee ? (ne && t.texStorage3D(e.TEXTURE_3D, De, k, H.width, H.height, H.depth), xe && t.texSubImage3D(e.TEXTURE_3D, 0, 0, 0, 0, H.width, H.height, H.depth, ae, g, H.data)) : t.texImage3D(e.TEXTURE_3D, 0, k, H.width, H.height, H.depth, 0, ae, g, H.data);
      else if (o.isFramebufferTexture) {
        if (ne) if (ee) t.texStorage2D(e.TEXTURE_2D, De, k, H.width, H.height);
        else {
          let Q = H.width, Me = H.height;
          for (let Le = 0; Le < De; Le++) t.texImage2D(e.TEXTURE_2D, Le, k, Q, Me, 0, ae, g, null), Q >>= 1, Me >>= 1;
        }
      } else if (o.isHTMLTexture) {
        if ("texElementImage2D" in e) {
          const Q = e.canvas;
          if (Q.hasAttribute("layoutsubtree") || Q.setAttribute("layoutsubtree", "true"), H.parentNode !== Q) {
            Q.appendChild(H), b.add(o), Q.onpaint = (Me) => {
              const Le = Me.changedElements;
              for (const de of b) Le.includes(de.image) && (de.needsUpdate = true);
            }, Q.requestPaint();
            return;
          }
          if (e.texElementImage2D.length === 3) e.texElementImage2D(e.TEXTURE_2D, e.RGBA8, H);
          else {
            const Le = e.RGBA, de = e.RGBA, Xe = e.UNSIGNED_BYTE;
            e.texElementImage2D(e.TEXTURE_2D, 0, Le, de, Xe, H);
          }
          e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
        }
      } else if (re.length > 0) {
        if (ee && ne) {
          const Q = Ce(re[0]);
          t.texStorage2D(e.TEXTURE_2D, De, k, Q.width, Q.height);
        }
        for (let Q = 0, Me = re.length; Q < Me; Q++) B = re[Q], ee ? xe && t.texSubImage2D(e.TEXTURE_2D, Q, 0, 0, ae, g, B) : t.texImage2D(e.TEXTURE_2D, Q, k, ae, g, B);
        o.generateMipmaps = false;
      } else if (ee) {
        if (ne) {
          const Q = Ce(H);
          t.texStorage2D(e.TEXTURE_2D, De, k, Q.width, Q.height);
        }
        xe && t.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, ae, g, H);
      } else t.texImage2D(e.TEXTURE_2D, 0, k, ae, g, H);
      E(o) && o.mipmapsAutoUpdate === true && v(Z), se.__version = te.version, o.onUpdate && o.onUpdate(o);
    }
    u.__version = o.version;
  }
  function Pt(u, o, y) {
    if (o.image.length !== 6) return;
    const Z = qe(u, o), X = o.source;
    t.bindTexture(e.TEXTURE_CUBE_MAP, u.__webglTexture, e.TEXTURE0 + y);
    const te = i.get(X);
    if (X.version !== te.__version || Z === true) {
      t.activeTexture(e.TEXTURE0 + y);
      const se = lt.getPrimaries(lt.workingColorSpace), G = o.colorSpace === dn ? null : lt.getPrimaries(o.colorSpace), H = o.colorSpace === dn || se === G ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
      t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, o.flipY), t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, o.premultiplyAlpha), t.pixelStorei(e.UNPACK_ALIGNMENT, o.unpackAlignment), t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, H);
      const ae = o.isCompressedTexture || o.image[0].isCompressedTexture, g = o.image[0] && o.image[0].isDataTexture, k = [];
      for (let de = 0; de < 6; de++) !ae && !g ? k[de] = m(o.image[de], true, a.maxCubemapSize) : k[de] = g ? o.image[de].image : o.image[de], k[de] = Te(o, k[de]);
      const B = k[0], re = r.convert(o.format, o.colorSpace), ee = r.convert(o.type);
      let ne = x(o.internalFormat, re, ee, o.normalized, o.colorSpace);
      const xe = o.isVideoTexture !== true, De = te.__version === void 0 || Z === true, Q = X.dataReady;
      let Me = p(o, B);
      et(e.TEXTURE_CUBE_MAP, o);
      let Le;
      if (o.isDepthTexture) {
        if (ne = l(o.format === ln, o.type), De) if (xe) t.texStorage2D(e.TEXTURE_CUBE_MAP, 1, ne, B.width, B.height);
        else for (let de = 0; de < 6; de++) t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + de, 0, ne, B.width, B.height, 0, re, ee, null);
      } else if (ae) {
        xe && De && t.texStorage2D(e.TEXTURE_CUBE_MAP, Me, ne, B.width, B.height);
        for (let de = 0; de < 6; de++) {
          Le = k[de].mipmaps;
          for (let Xe = 0; Xe < Le.length; Xe++) {
            const St = Le[Xe];
            o.format !== tn ? re !== null ? xe ? Q && t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + de, Xe, 0, 0, St.width, St.height, re, St.data) : t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + de, Xe, ne, St.width, St.height, 0, St.data) : Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : xe ? Q && t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + de, Xe, 0, 0, St.width, St.height, re, ee, St.data) : t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + de, Xe, ne, St.width, St.height, 0, re, ee, St.data);
          }
        }
      } else {
        if (Le = o.mipmaps, xe && De) {
          Le.length > 0 && Me++;
          const de = Ce(k[0]);
          t.texStorage2D(e.TEXTURE_CUBE_MAP, Me, ne, de.width, de.height);
        }
        for (let de = 0; de < 6; de++) if (g) {
          xe ? Q && t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + de, 0, 0, 0, k[de].width, k[de].height, re, ee, k[de].data) : t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + de, 0, ne, k[de].width, k[de].height, 0, re, ee, k[de].data);
          for (let Xe = 0; Xe < Le.length; Xe++) {
            const Qt = Le[Xe].image[de].image;
            xe ? Q && t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + de, Xe + 1, 0, 0, Qt.width, Qt.height, re, ee, Qt.data) : t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + de, Xe + 1, ne, Qt.width, Qt.height, 0, re, ee, Qt.data);
          }
        } else {
          xe ? Q && t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + de, 0, 0, 0, re, ee, k[de]) : t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + de, 0, ne, re, ee, k[de]);
          for (let Xe = 0; Xe < Le.length; Xe++) {
            const St = Le[Xe];
            xe ? Q && t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + de, Xe + 1, 0, 0, re, ee, St.image[de]) : t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + de, Xe + 1, ne, re, ee, St.image[de]);
          }
        }
      }
      E(o) && o.mipmapsAutoUpdate === true && v(e.TEXTURE_CUBE_MAP), te.__version = X.version, o.onUpdate && o.onUpdate(o);
    }
    u.__version = o.version;
  }
  function ot(u, o, y, Z, X, te) {
    const se = r.convert(y.format, y.colorSpace), G = r.convert(y.type), H = x(y.internalFormat, se, G, y.normalized, y.colorSpace), ae = i.get(o), g = i.get(y);
    if (g.__renderTarget = o, !ae.__hasExternalTextures) {
      const k = Math.max(1, o.width >> te), B = Math.max(1, o.height >> te);
      X === e.TEXTURE_3D || X === e.TEXTURE_2D_ARRAY ? t.texImage3D(X, te, H, k, B, o.depth, 0, se, G, null) : t.texImage2D(X, te, H, k, B, 0, se, G, null);
    }
    t.bindFramebuffer(e.FRAMEBUFFER, u), ce(o) ? h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, Z, X, g.__webglTexture, 0, it(o)) : (X === e.TEXTURE_2D || X >= e.TEXTURE_CUBE_MAP_POSITIVE_X && X <= e.TEXTURE_CUBE_MAP_NEGATIVE_Z) && e.framebufferTexture2D(e.FRAMEBUFFER, Z, X, g.__webglTexture, te), t.bindFramebuffer(e.FRAMEBUFFER, null);
  }
  function kt(u, o, y) {
    if (e.bindRenderbuffer(e.RENDERBUFFER, u), o.depthBuffer) {
      const Z = o.depthTexture, X = Z && Z.isDepthTexture ? Z.type : null, te = l(o.stencilBuffer, X), se = o.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
      ce(o) ? h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER, it(o), te, o.width, o.height) : y ? e.renderbufferStorageMultisample(e.RENDERBUFFER, it(o), te, o.width, o.height) : e.renderbufferStorage(e.RENDERBUFFER, te, o.width, o.height), e.framebufferRenderbuffer(e.FRAMEBUFFER, se, e.RENDERBUFFER, u);
    } else {
      const Z = o.textures;
      for (let X = 0; X < Z.length; X++) {
        const te = Z[X], se = r.convert(te.format, te.colorSpace), G = r.convert(te.type), H = x(te.internalFormat, se, G, te.normalized, te.colorSpace);
        ce(o) ? h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER, it(o), H, o.width, o.height) : y ? e.renderbufferStorageMultisample(e.RENDERBUFFER, it(o), H, o.width, o.height) : e.renderbufferStorage(e.RENDERBUFFER, H, o.width, o.height);
      }
    }
    e.bindRenderbuffer(e.RENDERBUFFER, null);
  }
  function vt(u, o, y) {
    const Z = o.isWebGLCubeRenderTarget === true;
    if (t.bindFramebuffer(e.FRAMEBUFFER, u), !(o.depthTexture && o.depthTexture.isDepthTexture)) throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
    const X = i.get(o.depthTexture);
    X.__renderTarget = o;
    const te = Z ? o.depthTexture.image[0] : o.depthTexture.image;
    (!X.__webglTexture || te.width !== o.width || te.height !== o.height) && (te.width = o.width, te.height = o.height, o.depthTexture.needsUpdate = true), Z ? me(o.depthTexture, 0) : pe(o.depthTexture, 0);
    const se = X.__webglTexture, G = it(o), H = Z ? e.TEXTURE_CUBE_MAP_POSITIVE_X + y : e.TEXTURE_2D, ae = o.depthTexture.format === ln ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
    if (o.depthTexture.format === Cn) ce(o) ? h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, ae, H, se, 0, G) : e.framebufferTexture2D(e.FRAMEBUFFER, ae, H, se, 0);
    else if (o.depthTexture.format === ln) ce(o) ? h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, ae, H, se, 0, G) : e.framebufferTexture2D(e.FRAMEBUFFER, ae, H, se, 0);
    else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
  }
  function Ut(u) {
    const o = i.get(u), y = u.isWebGLCubeRenderTarget === true;
    if (o.__boundDepthTexture !== u.depthTexture) {
      const Z = u.depthTexture;
      if (o.__depthDisposeCallback && o.__depthDisposeCallback(), Z) {
        const X = () => {
          delete o.__boundDepthTexture, delete o.__depthDisposeCallback, Z.removeEventListener("dispose", X);
        };
        Z.addEventListener("dispose", X), o.__depthDisposeCallback = X;
      }
      o.__boundDepthTexture = Z;
    }
    if (u.depthTexture && !o.__autoAllocateDepthBuffer) if (y) for (let Z = 0; Z < 6; Z++) vt(o.__webglFramebuffer[Z], u, Z);
    else u.texture.mipmaps.length > 0 ? vt(o.__webglFramebuffer[0], u, 0) : vt(o.__webglFramebuffer, u, 0);
    else if (y) {
      o.__webglDepthbuffer = [];
      for (let Z = 0; Z < 6; Z++) if (t.bindFramebuffer(e.FRAMEBUFFER, o.__webglFramebuffer[Z]), o.__webglDepthbuffer[Z] === void 0) o.__webglDepthbuffer[Z] = e.createRenderbuffer(), kt(o.__webglDepthbuffer[Z], u, false);
      else {
        const X = u.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, te = o.__webglDepthbuffer[Z];
        e.bindRenderbuffer(e.RENDERBUFFER, te), e.framebufferRenderbuffer(e.FRAMEBUFFER, X, e.RENDERBUFFER, te);
      }
    } else if (u.texture.mipmaps.length > 0 ? t.bindFramebuffer(e.FRAMEBUFFER, o.__webglFramebuffer[0]) : t.bindFramebuffer(e.FRAMEBUFFER, o.__webglFramebuffer), o.__webglDepthbuffer === void 0) o.__webglDepthbuffer = e.createRenderbuffer(), kt(o.__webglDepthbuffer, u, false);
    else {
      const X = u.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, te = o.__webglDepthbuffer;
      e.bindRenderbuffer(e.RENDERBUFFER, te), e.framebufferRenderbuffer(e.FRAMEBUFFER, X, e.RENDERBUFFER, te);
    }
    t.bindFramebuffer(e.FRAMEBUFFER, null);
  }
  function Nt(u, o, y) {
    const Z = i.get(u);
    o !== void 0 && ot(Z.__webglFramebuffer, u, u.texture, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, 0), y !== void 0 && Ut(u);
  }
  function Ot(u) {
    const o = u.texture, y = i.get(u), Z = i.get(o);
    u.addEventListener("dispose", z), Y(u);
    const X = u.textures, te = u.isWebGLCubeRenderTarget === true, se = X.length > 1;
    if (se || (Z.__webglTexture === void 0 && (Z.__webglTexture = e.createTexture()), Z.__version = o.version, f.memory.textures++), te) {
      y.__webglFramebuffer = [];
      for (let G = 0; G < 6; G++) if (o.mipmaps.length > 0) {
        y.__webglFramebuffer[G] = [];
        for (let H = 0; H < o.mipmaps.length; H++) y.__webglFramebuffer[G][H] = e.createFramebuffer();
      } else y.__webglFramebuffer[G] = e.createFramebuffer();
    } else {
      if (o.mipmaps.length > 0) {
        y.__webglFramebuffer = [];
        for (let G = 0; G < o.mipmaps.length; G++) y.__webglFramebuffer[G] = e.createFramebuffer();
      } else y.__webglFramebuffer = e.createFramebuffer();
      if (se) for (let G = 0, H = X.length; G < H; G++) {
        const ae = i.get(X[G]);
        ae.__webglTexture === void 0 && (ae.__webglTexture = e.createTexture(), f.memory.textures++);
      }
      if (u.samples > 0 && ce(u) === false) {
        y.__webglMultisampledFramebuffer = e.createFramebuffer(), y.__webglColorRenderbuffer = [], t.bindFramebuffer(e.FRAMEBUFFER, y.__webglMultisampledFramebuffer);
        for (let G = 0; G < X.length; G++) {
          const H = X[G];
          y.__webglColorRenderbuffer[G] = e.createRenderbuffer(), e.bindRenderbuffer(e.RENDERBUFFER, y.__webglColorRenderbuffer[G]);
          const ae = r.convert(H.format, H.colorSpace), g = r.convert(H.type), k = x(H.internalFormat, ae, g, H.normalized, H.colorSpace, u.isXRRenderTarget === true), B = it(u);
          e.renderbufferStorageMultisample(e.RENDERBUFFER, B, k, u.width, u.height), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + G, e.RENDERBUFFER, y.__webglColorRenderbuffer[G]);
        }
        e.bindRenderbuffer(e.RENDERBUFFER, null), u.depthBuffer && (y.__webglDepthRenderbuffer = e.createRenderbuffer(), kt(y.__webglDepthRenderbuffer, u, true)), t.bindFramebuffer(e.FRAMEBUFFER, null);
      }
    }
    if (te) {
      t.bindTexture(e.TEXTURE_CUBE_MAP, Z.__webglTexture), et(e.TEXTURE_CUBE_MAP, o);
      for (let G = 0; G < 6; G++) if (o.mipmaps.length > 0) for (let H = 0; H < o.mipmaps.length; H++) ot(y.__webglFramebuffer[G][H], u, o, e.COLOR_ATTACHMENT0, e.TEXTURE_CUBE_MAP_POSITIVE_X + G, H);
      else ot(y.__webglFramebuffer[G], u, o, e.COLOR_ATTACHMENT0, e.TEXTURE_CUBE_MAP_POSITIVE_X + G, 0);
      E(o) ? v(e.TEXTURE_CUBE_MAP) : o.mipmaps.length > 0 && e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_MAX_LEVEL, o.mipmaps.length - 1), t.unbindTexture();
    } else if (se) {
      for (let G = 0, H = X.length; G < H; G++) {
        const ae = X[G], g = i.get(ae);
        let k = e.TEXTURE_2D;
        (u.isWebGL3DRenderTarget || u.isWebGLArrayRenderTarget) && (k = u.isWebGL3DRenderTarget ? e.TEXTURE_3D : e.TEXTURE_2D_ARRAY), t.bindTexture(k, g.__webglTexture), et(k, ae), ot(y.__webglFramebuffer, u, ae, e.COLOR_ATTACHMENT0 + G, k, 0), E(ae) && v(k);
      }
      t.unbindTexture();
    } else {
      let G = e.TEXTURE_2D;
      if ((u.isWebGL3DRenderTarget || u.isWebGLArrayRenderTarget) && (G = u.isWebGL3DRenderTarget ? e.TEXTURE_3D : e.TEXTURE_2D_ARRAY), t.bindTexture(G, Z.__webglTexture), et(G, o), o.mipmaps.length > 0) for (let H = 0; H < o.mipmaps.length; H++) ot(y.__webglFramebuffer[H], u, o, e.COLOR_ATTACHMENT0, G, H);
      else ot(y.__webglFramebuffer, u, o, e.COLOR_ATTACHMENT0, G, 0);
      E(o) ? v(G) : o.mipmaps.length > 0 && e.texParameteri(G, e.TEXTURE_MAX_LEVEL, o.mipmaps.length - 1), t.unbindTexture();
    }
    u.depthBuffer && Ut(u);
  }
  function A(u) {
    const o = u.textures;
    for (let y = 0, Z = o.length; y < Z; y++) {
      const X = o[y];
      if (E(X) && X.mipmapsAutoUpdate === true) {
        const te = w(u), se = i.get(X).__webglTexture;
        t.bindTexture(te, se), v(te), t.unbindTexture();
      }
    }
  }
  const Ft = [];
  function nt(u) {
    if (u.samples > 0) {
      if (ce(u) === false) {
        const o = u.textures, y = u.width, Z = u.height;
        let X = e.COLOR_BUFFER_BIT;
        const te = u.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, se = i.get(u), G = o.length > 1;
        if (G) for (let ae = 0; ae < o.length; ae++) t.bindFramebuffer(e.FRAMEBUFFER, se.__webglMultisampledFramebuffer), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + ae, e.RENDERBUFFER, null), t.bindFramebuffer(e.FRAMEBUFFER, se.__webglFramebuffer), e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0 + ae, e.TEXTURE_2D, null, 0);
        t.bindFramebuffer(e.READ_FRAMEBUFFER, se.__webglMultisampledFramebuffer), u.texture.mipmaps.length > 0 ? t.bindFramebuffer(e.DRAW_FRAMEBUFFER, se.__webglFramebuffer[0]) : t.bindFramebuffer(e.DRAW_FRAMEBUFFER, se.__webglFramebuffer);
        for (let ae = 0; ae < o.length; ae++) {
          if (u.resolveDepthBuffer && (u.depthBuffer && (X |= e.DEPTH_BUFFER_BIT), u.stencilBuffer && u.resolveStencilBuffer && (X |= e.STENCIL_BUFFER_BIT)), G) {
            e.framebufferRenderbuffer(e.READ_FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.RENDERBUFFER, se.__webglColorRenderbuffer[ae]);
            const g = i.get(o[ae]).__webglTexture;
            e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, g, 0);
          }
          e.blitFramebuffer(0, 0, y, Z, 0, 0, y, Z, X, e.NEAREST), P === true && (Ft.length = 0, Ft.push(e.COLOR_ATTACHMENT0 + ae), u.depthBuffer && u.storeMultisampledDepthBuffer === false && Ft.push(te), e.invalidateFramebuffer(e.READ_FRAMEBUFFER, Ft));
        }
        if (t.bindFramebuffer(e.READ_FRAMEBUFFER, null), t.bindFramebuffer(e.DRAW_FRAMEBUFFER, null), G) for (let ae = 0; ae < o.length; ae++) {
          t.bindFramebuffer(e.FRAMEBUFFER, se.__webglMultisampledFramebuffer), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + ae, e.RENDERBUFFER, se.__webglColorRenderbuffer[ae]);
          const g = i.get(o[ae]).__webglTexture;
          t.bindFramebuffer(e.FRAMEBUFFER, se.__webglFramebuffer), e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0 + ae, e.TEXTURE_2D, g, 0);
        }
        t.bindFramebuffer(e.DRAW_FRAMEBUFFER, se.__webglMultisampledFramebuffer);
      } else if (u.depthBuffer && u.storeMultisampledDepthBuffer === false && P) {
        const o = u.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
        e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER, [o]);
      }
    }
  }
  function it(u) {
    return Math.min(a.maxSamples, u.samples);
  }
  function ce(u) {
    const o = i.get(u);
    return u.samples > 0 && n.has("WEBGL_multisampled_render_to_texture") === true && o.__useRenderToTexture !== false;
  }
  function ht(u) {
    const o = f.render.frame;
    O.get(u) !== o && (O.set(u, o), u.update());
  }
  function Te(u, o) {
    const y = u.colorSpace, Z = u.format, X = u.type;
    return u.isCompressedTexture === true || u.isVideoTexture === true || y !== Nr && y !== dn && (lt.getTransfer(y) === Qe ? (Z !== tn || X !== Xt) && Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : at("WebGLTextures: Unsupported texture color space:", y)), o;
  }
  function Ce(u) {
    return typeof HTMLImageElement < "u" && u instanceof HTMLImageElement ? (T.width = u.naturalWidth || u.width, T.height = u.naturalHeight || u.height) : typeof VideoFrame < "u" && u instanceof VideoFrame ? (T.width = u.displayWidth, T.height = u.displayHeight) : (T.width = u.width, T.height = u.height), T;
  }
  this.allocateTextureUnit = Oe, this.resetTextureUnits = J, this.getTextureUnits = ie, this.setTextureUnits = Re, this.setTexture2D = pe, this.setTexture2DArray = Se, this.setTexture3D = be, this.setTextureCube = me, this.rebindTextures = Nt, this.setupRenderTarget = Ot, this.updateRenderTargetMipmap = A, this.updateMultisampleRenderTarget = nt, this.setupDepthRenderbuffer = Ut, this.setupFrameBufferTexture = ot, this.useMultisampledRTT = ce, this.dispose = j;
}
function np(e, n) {
  function t(i, a = dn) {
    let r;
    const f = lt.getTransfer(a);
    if (i === Xt) return e.UNSIGNED_BYTE;
    if (i === Sr) return e.UNSIGNED_SHORT_4_4_4_4;
    if (i === Er) return e.UNSIGNED_SHORT_5_5_5_1;
    if (i === Es) return e.UNSIGNED_INT_5_9_9_9_REV;
    if (i === xs) return e.UNSIGNED_INT_10F_11F_11F_REV;
    if (i === Ms) return e.BYTE;
    if (i === Ts) return e.SHORT;
    if (i === zn) return e.UNSIGNED_SHORT;
    if (i === Ar) return e.INT;
    if (i === fn) return e.UNSIGNED_INT;
    if (i === en) return e.FLOAT;
    if (i === jt) return e.HALF_FLOAT;
    if (i === Rs) return e.ALPHA;
    if (i === As) return e.RGB;
    if (i === tn) return e.RGBA;
    if (i === Cn) return e.DEPTH_COMPONENT;
    if (i === ln) return e.DEPTH_STENCIL;
    if (i === bs) return e.RED;
    if (i === vr) return e.RED_INTEGER;
    if (i === gn) return e.RG;
    if (i === gr) return e.RG_INTEGER;
    if (i === _r) return e.RGBA_INTEGER;
    if (i === ni || i === ii || i === ai || i === ri) if (f === Qe) if (r = n.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
      if (i === ni) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (i === ii) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (i === ai) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (i === ri) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (r = n.get("WEBGL_compressed_texture_s3tc"), r !== null) {
      if (i === ni) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (i === ii) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (i === ai) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (i === ri) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (i === Qi || i === Ji || i === ea || i === ta) if (r = n.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
      if (i === Qi) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (i === Ji) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (i === ea) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (i === ta) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (i === na || i === ia || i === aa || i === ra || i === oa || i === gi || i === sa) if (r = n.get("WEBGL_compressed_texture_etc"), r !== null) {
      if (i === na || i === ia) return f === Qe ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
      if (i === aa) return f === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      if (i === ra) return r.COMPRESSED_R11_EAC;
      if (i === oa) return r.COMPRESSED_SIGNED_R11_EAC;
      if (i === gi) return r.COMPRESSED_RG11_EAC;
      if (i === sa) return r.COMPRESSED_SIGNED_RG11_EAC;
    } else return null;
    if (i === la || i === ca || i === fa || i === da || i === ua || i === ha || i === pa || i === ma || i === _a || i === ga || i === va || i === Sa || i === Ea || i === xa) if (r = n.get("WEBGL_compressed_texture_astc"), r !== null) {
      if (i === la) return f === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (i === ca) return f === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (i === fa) return f === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (i === da) return f === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (i === ua) return f === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (i === ha) return f === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (i === pa) return f === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (i === ma) return f === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (i === _a) return f === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (i === ga) return f === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (i === va) return f === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (i === Sa) return f === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (i === Ea) return f === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (i === xa) return f === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (i === Ma || i === Ta || i === Ra) if (r = n.get("EXT_texture_compression_bptc"), r !== null) {
      if (i === Ma) return f === Qe ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (i === Ta) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (i === Ra) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (i === Aa || i === ba || i === vi || i === wa) if (r = n.get("EXT_texture_compression_rgtc"), r !== null) {
      if (i === Aa) return r.COMPRESSED_RED_RGTC1_EXT;
      if (i === ba) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (i === vi) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (i === wa) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return i === vn ? e.UNSIGNED_INT_24_8 : e[i] !== void 0 ? e[i] : null;
  }
  return { convert: t };
}
const ip = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, ap = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class rp {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(n, t) {
    if (this.texture === null) {
      const i = new Rr(n.texture);
      (n.depthNear !== t.depthNear || n.depthFar !== t.depthFar) && (this.depthNear = n.depthNear, this.depthFar = n.depthFar), this.texture = i;
    }
  }
  getMesh(n) {
    if (this.texture !== null && this.mesh === null) {
      const t = n.cameras[0].viewport, i = new _n({ vertexShader: ip, fragmentShader: ap, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: t.z }, depthHeight: { value: t.w } } });
      this.mesh = new cn(new xr(20, 20), i);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}
class op extends is {
  constructor(n, t) {
    super();
    const i = this;
    let a = null, r = 1, f = null, h = "local-floor", P = 1, T = null, O = null, b = null, _ = null, S = null, R = null;
    const U = typeof XRWebGLBinding < "u", d = new rp(), c = {}, m = t.getContextAttributes();
    let E = null, v = null;
    const w = [], x = [], l = new Ke();
    let p = null, Y = null;
    const L = new Gn();
    L.viewport = new yt();
    const N = new Gn();
    N.viewport = new yt();
    const z = [L, N], q = new as();
    let C = null, j = null;
    this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(W) {
      let pe = w[W];
      return pe === void 0 && (pe = new ti(), w[W] = pe), pe.getTargetRaySpace();
    }, this.getControllerGrip = function(W) {
      let pe = w[W];
      return pe === void 0 && (pe = new ti(), w[W] = pe), pe.getGripSpace();
    }, this.getHand = function(W) {
      let pe = w[W];
      return pe === void 0 && (pe = new ti(), w[W] = pe), pe.getHandSpace();
    };
    function $(W) {
      const pe = x.indexOf(W.inputSource);
      if (pe === -1) return;
      const Se = w[pe];
      Se !== void 0 && (Se.update(W.inputSource, W.frame, T || f), Se.dispatchEvent({ type: W.type, data: W.inputSource }));
    }
    function V() {
      a.removeEventListener("select", $), a.removeEventListener("selectstart", $), a.removeEventListener("selectend", $), a.removeEventListener("squeeze", $), a.removeEventListener("squeezestart", $), a.removeEventListener("squeezeend", $), a.removeEventListener("end", V), a.removeEventListener("inputsourceschange", fe);
      for (let W = 0; W < w.length; W++) {
        const pe = x[W];
        pe !== null && (x[W] = null, w[W].disconnect(pe));
      }
      C = null, j = null, d.reset();
      for (const W in c) delete c[W];
      if (n.setRenderTarget(E), S = null, _ = null, b = null, a = null, v = null, Oe.stop(), i.isPresenting = false, n.setPixelRatio(p), n.setSize(l.width, l.height, false), Y !== null) {
        const W = Y.camera;
        W.fov = Y.fov, W.zoom = Y.zoom, W.updateProjectionMatrix(), Y = null;
      }
      i.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(W) {
      r = W, i.isPresenting === true && Ye("WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(W) {
      h = W, i.isPresenting === true && Ye("WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return T || f;
    }, this.setReferenceSpace = function(W) {
      T = W;
    }, this.getBaseLayer = function() {
      return _ !== null ? _ : S;
    }, this.getBinding = function() {
      return b === null && U && (b = new XRWebGLBinding(a, t)), b;
    }, this.getFrame = function() {
      return R;
    }, this.getSession = function() {
      return a;
    }, this.setSession = async function(W) {
      if (a = W, a !== null) {
        if (E = n.getRenderTarget(), a.addEventListener("select", $), a.addEventListener("selectstart", $), a.addEventListener("selectend", $), a.addEventListener("squeeze", $), a.addEventListener("squeezestart", $), a.addEventListener("squeezeend", $), a.addEventListener("end", V), a.addEventListener("inputsourceschange", fe), m.xrCompatible !== true && await t.makeXRCompatible(), p = n.getPixelRatio(), n.getSize(l), U && "createProjectionLayer" in XRWebGLBinding.prototype) {
          let Se = null, be = null, me = null;
          m.depth && (me = m.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, Se = m.stencil ? ln : Cn, be = m.stencil ? vn : fn);
          const Ne = { colorFormat: t.RGBA8, depthFormat: me, scaleFactor: r };
          b = this.getBinding(), _ = b.createProjectionLayer(Ne), a.updateRenderState({ layers: [_] }), n.setPixelRatio(1), n.setSize(_.textureWidth, _.textureHeight, false), v = new Yt(_.textureWidth, _.textureHeight, { format: tn, type: Xt, depthTexture: new wn(_.textureWidth, _.textureHeight, be, void 0, void 0, void 0, void 0, void 0, void 0, Se), stencilBuffer: m.stencil, colorSpace: n.outputColorSpace, samples: m.antialias ? 4 : 0, resolveDepthBuffer: _.ignoreDepthValues === false, resolveStencilBuffer: _.ignoreDepthValues === false, storeMultisampledDepthBuffer: _.ignoreDepthValues === false, storeMultisampledStencilBuffer: _.ignoreDepthValues === false });
        } else {
          const Se = { antialias: m.antialias, alpha: true, depth: m.depth, stencil: m.stencil, framebufferScaleFactor: r };
          S = new XRWebGLLayer(a, t, Se), a.updateRenderState({ baseLayer: S }), n.setPixelRatio(1), n.setSize(S.framebufferWidth, S.framebufferHeight, false), v = new Yt(S.framebufferWidth, S.framebufferHeight, { format: tn, type: Xt, colorSpace: n.outputColorSpace, stencilBuffer: m.stencil, resolveDepthBuffer: S.ignoreDepthValues === false, resolveStencilBuffer: S.ignoreDepthValues === false, storeMultisampledDepthBuffer: S.ignoreDepthValues === false, storeMultisampledStencilBuffer: S.ignoreDepthValues === false });
        }
        v.isXRRenderTarget = true, this.setFoveation(P), T = null, f = await a.requestReferenceSpace(h), Oe.setContext(a), Oe.start(), i.isPresenting = true, i.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (a !== null) return a.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return d.getDepthTexture();
    };
    function fe(W) {
      for (let pe = 0; pe < W.removed.length; pe++) {
        const Se = W.removed[pe], be = x.indexOf(Se);
        be >= 0 && (x[be] = null, w[be].disconnect(Se));
      }
      for (let pe = 0; pe < W.added.length; pe++) {
        const Se = W.added[pe];
        let be = x.indexOf(Se);
        if (be === -1) {
          for (let Ne = 0; Ne < w.length; Ne++) if (Ne >= x.length) {
            x.push(Se), be = Ne;
            break;
          } else if (x[Ne] === null) {
            x[Ne] = Se, be = Ne;
            break;
          }
          if (be === -1) break;
        }
        const me = w[be];
        me && me.connect(Se);
      }
    }
    function K(W, pe) {
      pe === null ? W.matrixWorld.copy(W.matrix) : W.matrixWorld.multiplyMatrices(pe.matrixWorld, W.matrix), W.matrixWorldInverse.copy(W.matrixWorld).invert();
    }
    this.updateCamera = function(W) {
      if (a === null) return;
      let pe = W.near, Se = W.far;
      d.texture !== null && (d.depthNear > 0 && (pe = d.depthNear), d.depthFar > 0 && (Se = d.depthFar)), q.near = N.near = L.near = pe, q.far = N.far = L.far = Se, (C !== q.near || j !== q.far) && (a.updateRenderState({ depthNear: q.near, depthFar: q.far }), C = q.near, j = q.far), q.layers.mask = W.layers.mask | 6, L.layers.mask = q.layers.mask & -5, N.layers.mask = q.layers.mask & -3;
      const be = W.parent, me = q.cameras;
      K(q, be);
      for (let Ne = 0; Ne < me.length; Ne++) K(me[Ne], be);
      q.projectionMatrix.copy(L.projectionMatrix), q.projectionMatrixInverse.copy(L.projectionMatrixInverse), Y === null && W.isPerspectiveCamera && (Y = { camera: W, fov: W.fov, zoom: W.zoom }), J(W, q, be);
    };
    function J(W, pe, Se) {
      Se === null ? W.matrix.copy(pe.matrixWorld) : (W.matrix.copy(Se.matrixWorld), W.matrix.invert(), W.matrix.multiply(pe.matrixWorld)), W.matrix.decompose(W.position, W.quaternion, W.scale), W.updateMatrixWorld(true), W.projectionMatrix.copy(pe.projectionMatrix), W.projectionMatrixInverse.copy(pe.projectionMatrixInverse), W.isPerspectiveCamera && (W.fov = rs * 2 * Math.atan(1 / W.projectionMatrix.elements[5]), W.zoom = 1);
    }
    this.getCamera = function() {
      return q;
    }, this.getFoveation = function() {
      if (!(_ === null && S === null)) return P;
    }, this.setFoveation = function(W) {
      P = W, _ !== null && (_.fixedFoveation = W), S !== null && S.fixedFoveation !== void 0 && (S.fixedFoveation = W);
    }, this.hasDepthSensing = function() {
      return d.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return d.getMesh(q);
    }, this.getCameraTexture = function(W) {
      return c[W];
    };
    let ie = null;
    function Re(W, pe) {
      if (O = pe.getViewerPose(T || f), R = pe, O !== null) {
        const Se = O.views;
        S !== null && (n.setRenderTargetFramebuffer(v, S.framebuffer), n.setRenderTarget(v));
        let be = false;
        Se.length !== q.cameras.length && (q.cameras.length = 0, be = true);
        for (let we = 0; we < Se.length; we++) {
          const et = Se[we];
          let qe = null;
          if (S !== null) qe = S.getViewport(et);
          else {
            const xt = b.getViewSubImage(_, et);
            qe = xt.viewport, we === 0 && (n.setRenderTargetTextures(v, xt.colorTexture, xt.depthStencilTexture), n.setRenderTarget(v));
          }
          let Fe = z[we];
          Fe === void 0 && (Fe = new Gn(), Fe.layers.enable(we), Fe.viewport = new yt(), z[we] = Fe), Fe.matrix.fromArray(et.transform.matrix), Fe.matrix.decompose(Fe.position, Fe.quaternion, Fe.scale), Fe.projectionMatrix.fromArray(et.projectionMatrix), Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(), Fe.viewport.set(qe.x, qe.y, qe.width, qe.height), we === 0 && (q.matrix.copy(Fe.matrix), q.matrix.decompose(q.position, q.quaternion, q.scale)), be === true && q.cameras.push(Fe);
        }
        const me = a.enabledFeatures;
        if (me && me.includes("depth-sensing") && a.depthUsage == "gpu-optimized" && U) {
          b = i.getBinding();
          const we = b.getDepthInformation(Se[0]);
          we && we.isValid && we.texture && d.init(we, a.renderState);
        }
        if (me && me.includes("camera-access") && U) {
          n.state.unbindTexture(), b = i.getBinding();
          for (let we = 0; we < Se.length; we++) {
            const et = Se[we].camera;
            if (et) {
              let qe = c[et];
              qe || (qe = new Rr(), c[et] = qe);
              const Fe = b.getCameraImage(et);
              qe.sourceTexture = Fe;
            }
          }
        }
      }
      for (let Se = 0; Se < w.length; Se++) {
        const be = x[Se], me = w[Se];
        be !== null && me !== void 0 && me.update(be, pe, T || f);
      }
      ie && ie(W, pe), pe.detectedPlanes && i.dispatchEvent({ type: "planesdetected", data: pe }), R = null;
    }
    const Oe = new Gr();
    Oe.setAnimationLoop(Re), this.setAnimationLoop = function(W) {
      ie = W;
    }, this.dispose = function() {
    };
  }
}
const sp = new mn(), $r = new He();
$r.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function lp(e, n) {
  function t(d, c) {
    d.matrixAutoUpdate === true && d.updateMatrix(), c.value.copy(d.matrix);
  }
  function i(d, c) {
    c.color.getRGB(d.fogColor.value, Mr(e)), c.isFog ? (d.fogNear.value = c.near, d.fogFar.value = c.far) : c.isFogExp2 && (d.fogDensity.value = c.density);
  }
  function a(d, c, m, E, v) {
    c.isNodeMaterial ? c.uniformsNeedUpdate = false : c.isMeshBasicMaterial ? r(d, c) : c.isMeshLambertMaterial ? (r(d, c), c.envMap && (d.envMapIntensity.value = c.envMapIntensity)) : c.isMeshToonMaterial ? (r(d, c), b(d, c)) : c.isMeshPhongMaterial ? (r(d, c), O(d, c), c.envMap && (d.envMapIntensity.value = c.envMapIntensity)) : c.isMeshStandardMaterial ? (r(d, c), _(d, c), c.isMeshPhysicalMaterial && S(d, c, v)) : c.isMeshMatcapMaterial ? (r(d, c), R(d, c)) : c.isMeshDepthMaterial ? r(d, c) : c.isMeshDistanceMaterial ? (r(d, c), U(d, c)) : c.isMeshNormalMaterial ? r(d, c) : c.isLineBasicMaterial ? (f(d, c), c.isLineDashedMaterial && h(d, c)) : c.isPointsMaterial ? P(d, c, m, E) : c.isSpriteMaterial ? T(d, c) : c.isShadowMaterial ? (d.color.value.copy(c.color), d.opacity.value = c.opacity) : c.isShaderMaterial && (c.uniformsNeedUpdate = false);
  }
  function r(d, c) {
    d.opacity.value = c.opacity, c.color && d.diffuse.value.copy(c.color), c.emissive && d.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity), c.map && (d.map.value = c.map, t(c.map, d.mapTransform)), c.alphaMap && (d.alphaMap.value = c.alphaMap, t(c.alphaMap, d.alphaMapTransform)), c.bumpMap && (d.bumpMap.value = c.bumpMap, t(c.bumpMap, d.bumpMapTransform), d.bumpScale.value = c.bumpScale, c.side === It && (d.bumpScale.value *= -1)), c.normalMap && (d.normalMap.value = c.normalMap, t(c.normalMap, d.normalMapTransform), d.normalScale.value.copy(c.normalScale), c.side === It && d.normalScale.value.negate()), c.displacementMap && (d.displacementMap.value = c.displacementMap, t(c.displacementMap, d.displacementMapTransform), d.displacementScale.value = c.displacementScale, d.displacementBias.value = c.displacementBias), c.emissiveMap && (d.emissiveMap.value = c.emissiveMap, t(c.emissiveMap, d.emissiveMapTransform)), c.specularMap && (d.specularMap.value = c.specularMap, t(c.specularMap, d.specularMapTransform)), c.alphaTest > 0 && (d.alphaTest.value = c.alphaTest);
    const m = n.get(c), E = m.envMap, v = m.envMapRotation;
    E && (d.envMap.value = E, d.envMapRotation.value.setFromMatrix4(sp.makeRotationFromEuler(v)).transpose(), E.isCubeTexture && E.isRenderTargetTexture === false && d.envMapRotation.value.premultiply($r), d.reflectivity.value = c.reflectivity, d.ior.value = c.ior, d.refractionRatio.value = c.refractionRatio), c.lightMap && (d.lightMap.value = c.lightMap, d.lightMapIntensity.value = c.lightMapIntensity, t(c.lightMap, d.lightMapTransform)), c.aoMap && (d.aoMap.value = c.aoMap, d.aoMapIntensity.value = c.aoMapIntensity, t(c.aoMap, d.aoMapTransform));
  }
  function f(d, c) {
    d.diffuse.value.copy(c.color), d.opacity.value = c.opacity, c.map && (d.map.value = c.map, t(c.map, d.mapTransform));
  }
  function h(d, c) {
    d.dashSize.value = c.dashSize, d.totalSize.value = c.dashSize + c.gapSize, d.scale.value = c.scale;
  }
  function P(d, c, m, E) {
    d.diffuse.value.copy(c.color), d.opacity.value = c.opacity, d.size.value = c.size * m, d.scale.value = E * 0.5, c.map && (d.map.value = c.map, t(c.map, d.uvTransform)), c.alphaMap && (d.alphaMap.value = c.alphaMap, t(c.alphaMap, d.alphaMapTransform)), c.alphaTest > 0 && (d.alphaTest.value = c.alphaTest);
  }
  function T(d, c) {
    d.diffuse.value.copy(c.color), d.opacity.value = c.opacity, d.rotation.value = c.rotation, c.map && (d.map.value = c.map, t(c.map, d.mapTransform)), c.alphaMap && (d.alphaMap.value = c.alphaMap, t(c.alphaMap, d.alphaMapTransform)), c.alphaTest > 0 && (d.alphaTest.value = c.alphaTest);
  }
  function O(d, c) {
    d.specular.value.copy(c.specular), d.shininess.value = Math.max(c.shininess, 1e-4);
  }
  function b(d, c) {
    c.gradientMap && (d.gradientMap.value = c.gradientMap);
  }
  function _(d, c) {
    d.metalness.value = c.metalness, c.metalnessMap && (d.metalnessMap.value = c.metalnessMap, t(c.metalnessMap, d.metalnessMapTransform)), d.roughness.value = c.roughness, c.roughnessMap && (d.roughnessMap.value = c.roughnessMap, t(c.roughnessMap, d.roughnessMapTransform)), c.envMap && (d.envMapIntensity.value = c.envMapIntensity);
  }
  function S(d, c, m) {
    d.ior.value = c.ior, c.diffuseRoughness > 0 && (d.diffuseRoughness.value = c.diffuseRoughness, c.diffuseRoughnessMap && (d.diffuseRoughnessMap.value = c.diffuseRoughnessMap, t(c.diffuseRoughnessMap, d.diffuseRoughnessMapTransform))), c.sheen > 0 && (d.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen), d.sheenRoughness.value = c.sheenRoughness, c.sheenColorMap && (d.sheenColorMap.value = c.sheenColorMap, t(c.sheenColorMap, d.sheenColorMapTransform)), c.sheenRoughnessMap && (d.sheenRoughnessMap.value = c.sheenRoughnessMap, t(c.sheenRoughnessMap, d.sheenRoughnessMapTransform))), c.clearcoat > 0 && (d.clearcoat.value = c.clearcoat, d.clearcoatRoughness.value = c.clearcoatRoughness, c.clearcoatMap && (d.clearcoatMap.value = c.clearcoatMap, t(c.clearcoatMap, d.clearcoatMapTransform)), c.clearcoatRoughnessMap && (d.clearcoatRoughnessMap.value = c.clearcoatRoughnessMap, t(c.clearcoatRoughnessMap, d.clearcoatRoughnessMapTransform)), c.clearcoatNormalMap && (d.clearcoatNormalMap.value = c.clearcoatNormalMap, t(c.clearcoatNormalMap, d.clearcoatNormalMapTransform), d.clearcoatNormalScale.value.copy(c.clearcoatNormalScale), c.side === It && d.clearcoatNormalScale.value.negate())), c.dispersion > 0 && (d.dispersion.value = c.dispersion), c.retroreflectivity > 0 && (d.retroreflectivity.value = c.retroreflectivity), c.iridescence > 0 && (d.iridescence.value = c.iridescence, d.iridescenceIOR.value = c.iridescenceIOR, d.iridescenceThicknessMinimum.value = c.iridescenceThicknessMinimum, d.iridescenceThicknessMaximum.value = c.iridescenceThicknessMaximum, c.iridescenceMap && (d.iridescenceMap.value = c.iridescenceMap, t(c.iridescenceMap, d.iridescenceMapTransform)), c.iridescenceThicknessMap && (d.iridescenceThicknessMap.value = c.iridescenceThicknessMap, t(c.iridescenceThicknessMap, d.iridescenceThicknessMapTransform))), c.transmission > 0 && (d.transmission.value = c.transmission, d.transmissionSamplerMap.value = m.texture, d.transmissionSamplerSize.value.set(m.width, m.height), c.transmissionMap && (d.transmissionMap.value = c.transmissionMap, t(c.transmissionMap, d.transmissionMapTransform)), d.thickness.value = c.thickness, c.thicknessMap && (d.thicknessMap.value = c.thicknessMap, t(c.thicknessMap, d.thicknessMapTransform)), d.attenuationDistance.value = c.attenuationDistance, d.attenuationColor.value.copy(c.attenuationColor)), c.anisotropy > 0 && (d.anisotropyVector.value.set(c.anisotropy * Math.cos(c.anisotropyRotation), c.anisotropy * Math.sin(c.anisotropyRotation)), c.anisotropyMap && (d.anisotropyMap.value = c.anisotropyMap, t(c.anisotropyMap, d.anisotropyMapTransform))), d.specularIntensity.value = c.specularIntensity, d.specularColor.value.copy(c.specularColor), c.specularColorMap && (d.specularColorMap.value = c.specularColorMap, t(c.specularColorMap, d.specularColorMapTransform)), c.specularIntensityMap && (d.specularIntensityMap.value = c.specularIntensityMap, t(c.specularIntensityMap, d.specularIntensityMapTransform));
  }
  function R(d, c) {
    c.matcap && (d.matcap.value = c.matcap);
  }
  function U(d, c) {
    const m = n.get(c).light;
    d.referencePosition.value.setFromMatrixPosition(m.matrixWorld), d.nearDistance.value = m.shadow.camera.near, d.farDistance.value = m.shadow.camera.far;
  }
  return { refreshFogUniforms: i, refreshMaterialUniforms: a };
}
function cp(e, n, t, i) {
  let a = {}, r = {};
  function f(m, E) {
    const v = E.program;
    i.uniformBlockBinding(m, v, a[m.id]);
  }
  function h(m, E) {
    let v = a[m.id];
    v === void 0 && (R(m), v = P(m), a[m.id] = v, m.addEventListener("dispose", d));
    const w = E.program;
    i.updateUBOMapping(m, w);
    const x = n.render.frame;
    r[m.id] !== x && (T(m), r[m.id] = x);
  }
  function P(m) {
    const E = e.createBuffer(), v = m.__size, w = m.usage;
    return e.bindBuffer(e.UNIFORM_BUFFER, E), e.bufferData(e.UNIFORM_BUFFER, v, w), e.bindBuffer(e.UNIFORM_BUFFER, null), E;
  }
  function T(m) {
    const E = a[m.id], v = m.uniforms, w = m.__cache;
    e.bindBuffer(e.UNIFORM_BUFFER, E);
    for (let x = 0, l = v.length; x < l; x++) {
      const p = v[x];
      if (Array.isArray(p)) for (let Y = 0, L = p.length; Y < L; Y++) O(p[Y], x, Y, w);
      else O(p, x, 0, w);
    }
    e.bindBuffer(e.UNIFORM_BUFFER, null);
  }
  function O(m, E, v, w) {
    if (_(m, E, v, w) === true) {
      const x = m.__offset, l = m.value;
      if (Array.isArray(l)) {
        let p = 0;
        for (let Y = 0; Y < l.length; Y++) {
          const L = l[Y], N = U(L, true);
          b(L, m.__data, p), p += N.storage / Float32Array.BYTES_PER_ELEMENT;
        }
      } else b(l, m.__data, 0);
      e.bufferSubData(e.UNIFORM_BUFFER, x, m.__data);
    }
  }
  function b(m, E, v) {
    typeof m == "number" || typeof m == "boolean" ? E[v] = m : m.isMatrix3 ? (E[v] = m.elements[0], E[v + 1] = m.elements[1], E[v + 2] = m.elements[2], E[v + 3] = 0, E[v + 4] = m.elements[3], E[v + 5] = m.elements[4], E[v + 6] = m.elements[5], E[v + 7] = 0, E[v + 8] = m.elements[6], E[v + 9] = m.elements[7], E[v + 10] = m.elements[8], E[v + 11] = 0) : ArrayBuffer.isView(m) ? E.set(m.subarray(0, E.length - v), v) : m.toArray(E, v);
  }
  function _(m, E, v, w) {
    const x = m.value, l = E + "_" + v;
    if (Array.isArray(x)) {
      w[l] === void 0 && (w[l] = []);
      const p = w[l];
      let Y = false;
      for (let L = 0; L < x.length; L++) S(x[L], p, L) === true && (Y = true);
      return Y;
    }
    return S(x, w, l);
  }
  function S(m, E, v) {
    if (E[v] === void 0) return typeof m == "number" || typeof m == "boolean" ? E[v] = m : ArrayBuffer.isView(m) ? E[v] = m.slice() : E[v] = m.clone(), true;
    {
      const w = E[v];
      if (typeof m == "number" || typeof m == "boolean") {
        if (w !== m) return E[v] = m, true;
      } else {
        if (ArrayBuffer.isView(m)) return true;
        if (w.equals(m) === false) return w.copy(m), true;
      }
    }
    return false;
  }
  function R(m) {
    const E = m.uniforms;
    let v = 0;
    const w = 16;
    for (let l = 0, p = E.length; l < p; l++) {
      const Y = Array.isArray(E[l]) ? E[l] : [E[l]];
      for (let L = 0, N = Y.length; L < N; L++) {
        const z = Y[L], q = Array.isArray(z.value) ? z.value : [z.value], C = Array.isArray(E[l]) || Array.isArray(z.value);
        let j = v;
        for (let V = 0, fe = q.length; V < fe; V++) {
          const K = q[V], J = U(K, C), ie = v % w, Re = ie % J.boundary, Oe = ie + Re;
          v += Re, Oe !== 0 && w - Oe < J.storage && (v += w - Oe), V === 0 && (j = v), v += J.storage;
        }
        const $ = z.type === "int" ? Int32Array : z.type === "uint" ? Uint32Array : Float32Array;
        z.__data = new $((v - j) / Float32Array.BYTES_PER_ELEMENT), z.__offset = j;
      }
    }
    const x = v % w;
    return x > 0 && (v += w - x), m.__size = v, m.__cache = {}, this;
  }
  function U(m, E) {
    const v = { boundary: 0, storage: 0 };
    return typeof m == "number" || typeof m == "boolean" ? (v.boundary = 4, v.storage = 4) : m.isVector2 ? (v.boundary = 8, v.storage = 8) : m.isVector3 || m.isColor ? (v.boundary = 16, v.storage = 12) : m.isVector4 ? (v.boundary = 16, v.storage = 16) : m.isMatrix3 ? (v.boundary = 16, v.storage = 48) : m.isMatrix4 ? (v.boundary = 16, v.storage = 64) : m.isTexture ? Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(m) ? (v.boundary = 16, v.storage = m.byteLength) : Ye("WebGLRenderer: Unsupported uniform value type.", m), E === true && (v.boundary = 16, v.storage = Math.ceil(v.storage / 16) * 16), v;
  }
  function d(m) {
    const E = m.target;
    E.removeEventListener("dispose", d), e.deleteBuffer(a[E.id]), delete a[E.id], delete r[E.id];
  }
  function c() {
    for (const m in a) e.deleteBuffer(a[m]);
    a = {}, r = {};
  }
  return { bind: f, update: h, dispose: c };
}
const fp = new Uint16Array([12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428, 14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769, 13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403, 14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401, 14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104, 12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393, 14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871, 9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274, 14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123, 15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094, 14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563, 15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911, 14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122, 15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749, 14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183]);
let zt = null;
function dp() {
  return zt === null && (zt = new os(fp, 16, 16, gn, jt), zt.name = "DFG_LUT", zt.minFilter = Vt, zt.magFilter = Vt, zt.wrapS = pi, zt.wrapT = pi, zt.generateMipmaps = false, zt.needsUpdate = true), zt;
}
class up {
  constructor(n = {}) {
    const { canvas: t = xo(), context: i = null, depth: a = true, stencil: r = false, alpha: f = false, antialias: h = false, premultipliedAlpha: P = true, preserveDrawingBuffer: T = false, powerPreference: O = "default", failIfMajorPerformanceCaveat: b = false, reversedDepthBuffer: _ = false, outputBufferType: S = Xt } = n;
    this.isWebGLRenderer = true;
    let R;
    if (i !== null) {
      if (typeof WebGLRenderingContext < "u" && i instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      R = i.getContextAttributes().alpha;
    } else R = f;
    const U = S, d = /* @__PURE__ */ new Set([_r, gr, vr]), c = /* @__PURE__ */ new Set([Xt, fn, zn, vn, Sr, Er]), m = new Uint32Array(4), E = new Int32Array(4), v = { textures: [], min: [], max: [], resolution: [] };
    let w = null, x = null;
    const l = [], p = [];
    let Y = null;
    this.domElement = t, this.debug = { checkShaderErrors: true, diagnostics: { keywords: false }, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.toneMapping = Zt, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    const L = this;
    let N = false, z = null, q = null, C = null, j = null;
    this._outputColorSpace = Mo;
    let $ = 0, V = 0, fe = null, K = -1, J = null;
    const ie = new yt(), Re = new yt();
    let Oe = null;
    const W = new rt(0);
    let pe = 0, Se = t.width, be = t.height, me = 1, Ne = null, Ct = null;
    const we = new yt(0, 0, Se, be), et = new yt(0, 0, Se, be);
    let qe = false;
    const Fe = new cr(), xt = new Ro();
    let ut = false, Pt = false;
    const ot = new mn(), kt = new Ie(), vt = new yt(), Ut = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true };
    let Nt = false;
    function Ot() {
      return fe === null ? me : 1;
    }
    let A = i;
    function Ft(s, M) {
      return t.getContext(s, M);
    }
    let nt, it, ce, ht, Te, Ce, u, o, y, Z, X, te, se, G, H, ae, g, k, B, re, ee, ne, xe;
    try {
      const s = { alpha: true, depth: a, stencil: r, antialias: h, premultipliedAlpha: P, preserveDrawingBuffer: T, powerPreference: O, failIfMajorPerformanceCaveat: b };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${To}`), t.addEventListener("webglcontextlost", Me, false), t.addEventListener("webglcontextrestored", Le, false), t.addEventListener("webglcontextcreationerror", de, false), A === null) {
        const M = "webgl2";
        if (A = Ft(M, s), A === null) throw Ft(M) ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
      }
      De();
    } catch (s) {
      throw t.removeEventListener("webglcontextlost", Me, false), t.removeEventListener("webglcontextrestored", Le, false), t.removeEventListener("webglcontextcreationerror", de, false), at("WebGLRenderer: " + s.message), s;
    }
    function De() {
      nt = new mu(A), nt.init(), ee = new np(A, nt), it = new au(A, nt, n, ee), ce = new ep(A, nt), it.reversedDepthBuffer && _ && ce.buffers.depth.setReversed(true), q = A.createFramebuffer(), C = A.createFramebuffer(), j = A.createFramebuffer(), ht = new vu(A), Te = new Hh(), Ce = new tp(A, nt, ce, Te, it, ee, ht), u = new pu(L), o = new Sc(A), ne = new nu(A, o), y = new _u(A, o, ht, ne), Z = new Eu(A, y, o, ne, ht), k = new Su(A, it, Ce), H = new ru(Te), X = new Gh(L, u, nt, it, ne, H), te = new lp(L, Te), se = new kh(), G = new qh(nt), g = new tu(L, u, ce, Z, R, P), ae = new Jh(L, Z, it), xe = new cp(A, ht, it, ce), B = new iu(A, nt, ht), re = new gu(A, nt, ht), ht.programs = X.programs, L.capabilities = it, L.extensions = nt, L.properties = Te, L.renderLists = se, L.shadowMap = ae, L.state = ce, L.info = ht;
    }
    U !== Xt && (Y = new Mu(U, t.width, t.height, h, a, r));
    const Q = new op(L, A);
    this.xr = Q, this.getContext = function() {
      return A;
    }, this.getContextAttributes = function() {
      return A.getContextAttributes();
    }, this.forceContextLoss = function() {
      const s = nt.get("WEBGL_lose_context");
      s && s.loseContext();
    }, this.forceContextRestore = function() {
      const s = nt.get("WEBGL_lose_context");
      s && s.restoreContext();
    }, this.getPixelRatio = function() {
      return me;
    }, this.setPixelRatio = function(s) {
      s !== void 0 && (me = s, this.setSize(Se, be, false));
    }, this.getSize = function(s) {
      return s.set(Se, be);
    }, this.setSize = function(s, M, F = true) {
      if (Q.isPresenting) {
        Ye("WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      Se = s, be = M, t.width = Math.floor(s * me), t.height = Math.floor(M * me), F === true && (t.style.width = s + "px", t.style.height = M + "px"), Y !== null && Y.setSize(t.width, t.height), this.setViewport(0, 0, s, M);
    }, this.getDrawingBufferSize = function(s) {
      return s.set(Se * me, be * me).floor();
    }, this.setDrawingBufferSize = function(s, M, F) {
      Se = s, be = M, me = F, t.width = Math.floor(s * F), t.height = Math.floor(M * F), this.setViewport(0, 0, s, M);
    }, this.setEffects = function(s) {
      if (U === Xt) {
        at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
        return;
      }
      if (s) {
        for (let M = 0; M < s.length; M++) if (s[M].isOutputPass === true) {
          Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
          break;
        }
      }
      Y.setEffects(s || []);
    }, this.getCurrentViewport = function(s) {
      return s.copy(ie);
    }, this.getViewport = function(s) {
      return s.copy(we);
    }, this.setViewport = function(s, M, F, D) {
      s.isVector4 ? we.set(s.x, s.y, s.z, s.w) : we.set(s, M, F, D), ce.viewport(ie.copy(we).multiplyScalar(Ot()).round());
    }, this.getScissor = function(s) {
      return s.copy(et);
    }, this.setScissor = function(s, M, F, D) {
      s.isVector4 ? et.set(s.x, s.y, s.z, s.w) : et.set(s, M, F, D), ce.scissor(Re.copy(et).multiplyScalar(Ot()).round());
    }, this.getScissorTest = function() {
      return qe;
    }, this.setScissorTest = function(s) {
      ce.setScissorTest(qe = s);
    }, this.setOpaqueSort = function(s) {
      Ne = s;
    }, this.setTransparentSort = function(s) {
      Ct = s;
    }, this.getClearColor = function(s) {
      return s.copy(g.getClearColor());
    }, this.setClearColor = function() {
      g.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return g.getClearAlpha();
    }, this.setClearAlpha = function() {
      g.setClearAlpha(...arguments);
    }, this.clear = function(s = true, M = true, F = true) {
      let D = 0;
      if (s) {
        let I = false;
        if (fe !== null) {
          const le = fe.texture.format;
          I = d.has(le);
        }
        if (I) {
          const le = fe.texture.type, _e = c.has(le), oe = g.getClearColor(), he = g.getClearAlpha(), Ee = oe.r, Pe = oe.g, Be = oe.b;
          _e ? (m[0] = Ee, m[1] = Pe, m[2] = Be, m[3] = he, A.clearBufferuiv(A.COLOR, 0, m)) : (E[0] = Ee, E[1] = Pe, E[2] = Be, E[3] = he, A.clearBufferiv(A.COLOR, 0, E));
        } else D |= A.COLOR_BUFFER_BIT;
      }
      M && (D |= A.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(true)), F && (D |= A.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), D !== 0 && A.clear(D);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.setNodesHandler = function(s) {
      s.setRenderer(this), z = s;
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", Me, false), t.removeEventListener("webglcontextrestored", Le, false), t.removeEventListener("webglcontextcreationerror", de, false), g.dispose(), se.dispose(), G.dispose(), Ce.dispose(), Te.dispose(), u.dispose(), Z.dispose(), y.dispose(), ne.dispose(), xe.dispose(), X.dispose(), Q.dispose(), Q.removeEventListener("sessionstart", Pi), Q.removeEventListener("sessionend", Li), nn.stop();
    };
    function Me(s) {
      s.preventDefault(), zi("WebGLRenderer: Context Lost."), N = true;
    }
    function Le() {
      zi("WebGLRenderer: Context Restored."), N = false;
      const s = ht.autoReset, M = ae.enabled, F = ae.autoUpdate, D = ae.needsUpdate, I = ae.type;
      De(), ht.autoReset = s, ae.enabled = M, ae.autoUpdate = F, ae.needsUpdate = D, ae.type = I;
    }
    function de(s) {
      at("WebGLRenderer: A WebGL context could not be created. Reason: ", s.statusMessage);
    }
    function Xe(s) {
      const M = s.target;
      M.removeEventListener("dispose", Xe), St(M);
    }
    function St(s) {
      Qt(s), Te.remove(s);
    }
    function Qt(s) {
      const M = Te.get(s).programs;
      M !== void 0 && (M.forEach(function(F) {
        X.releaseProgram(F);
      }), s.isShaderMaterial && X.releaseShaderCache(s));
    }
    this.renderBufferDirect = function(s, M, F, D, I, le) {
      M === null && (M = Ut);
      const _e = I.isMesh && I.matrixWorld.determinantAffine() < 0, oe = Jr(s, M, F, D, I);
      ce.setMaterial(D, _e);
      let he = F.index, Ee = 1;
      if (D.wireframe === true) {
        if (he = y.getWireframeAttribute(F), he === void 0) return;
        Ee = 2;
      }
      const Pe = F.drawRange, Be = F.attributes.position;
      let ge = Pe.start * Ee, Ge = (Pe.start + Pe.count) * Ee;
      le !== null && (ge = Math.max(ge, le.start * Ee), Ge = Math.min(Ge, (le.start + le.count) * Ee)), he !== null ? (ge = Math.max(ge, 0), Ge = Math.min(Ge, he.count)) : Be != null && (ge = Math.max(ge, 0), Ge = Math.min(Ge, Be.count));
      const ft = Ge - ge;
      if (ft < 0 || ft === 1 / 0) return;
      ne.setup(I, D, oe, F, he);
      let je, $e = B;
      if (he !== null && (je = o.get(he), $e = re, $e.setIndex(je)), I.isMesh) D.wireframe === true ? (ce.setLineWidth(D.wireframeLinewidth * Ot()), $e.setMode(A.LINES)) : $e.setMode(A.TRIANGLES);
      else if (I.isLine) {
        let Tt = D.linewidth;
        Tt === void 0 && (Tt = 1), ce.setLineWidth(Tt * Ot()), I.isLineSegments ? $e.setMode(A.LINES) : I.isLineLoop ? $e.setMode(A.LINE_LOOP) : $e.setMode(A.LINE_STRIP);
      } else I.isPoints ? $e.setMode(A.POINTS) : I.isSprite && $e.setMode(A.TRIANGLES);
      if (I.isBatchedMesh) if (nt.get("WEBGL_multi_draw")) $e.renderMultiDraw(I._multiDrawStarts, I._multiDrawCounts, I._multiDrawCount);
      else {
        const Tt = I._multiDrawStarts, ve = I._multiDrawCounts, bt = I._multiDrawCount, ze = he ? o.get(he).bytesPerElement : 1, an = Te.get(D).currentProgram.getUniforms();
        for (let Rt = 0; Rt < bt; Rt++) an.setValue(A, "_gl_DrawID", Rt), $e.render(Tt[Rt] / ze, ve[Rt]);
      }
      else if (I.isInstancedMesh) $e.renderInstances(ge, ft, I.count);
      else if (F.isInstancedBufferGeometry) {
        const Tt = F._maxInstanceCount !== void 0 ? F._maxInstanceCount : 1 / 0, ve = Math.min(F.instanceCount, Tt);
        $e.renderInstances(ge, ft, ve);
      } else $e.render(ge, ft);
    };
    function Ci(s, M, F, D) {
      z !== null && s.isNodeMaterial && z.setObject(D, s), ut === true && H.setState(s, F, false), s.transparent === true && s.side === $t && s.forceSinglePass === false ? (s.side = It, s.needsUpdate = true, xn(s, M, D), s.side = bn, s.needsUpdate = true, xn(s, M, D), s.side = $t) : xn(s, M, D);
    }
    this.compile = function(s, M, F = null) {
      F === null && (F = s), z !== null && z.renderStart(s, M, F), x = G.get(F), x.init(M), p.push(x), F.traverseVisible(function(I) {
        I.isLight && I.layers.test(M.layers) && (x.pushLight(I), I.castShadow && x.pushShadow(I));
      }), s !== F && s.traverseVisible(function(I) {
        I.isLight && I.layers.test(M.layers) && (x.pushLight(I), I.castShadow && x.pushShadow(I));
      }), x.setupLights(), z !== null && z.updateLights(x.state.lightsArray), Pt = this.localClippingEnabled, ut = H.init(this.clippingPlanes, Pt), ut === true && H.setGlobalState(this.clippingPlanes, M), z !== null && ae.render(x.state.shadowsArray, F, M);
      const D = /* @__PURE__ */ new Set();
      return s.traverse(function(I) {
        if (!(I.isMesh || I.isPoints || I.isLine || I.isSprite)) return;
        const le = I.material;
        if (le) if (Array.isArray(le)) for (let _e = 0; _e < le.length; _e++) {
          const oe = le[_e];
          Ci(oe, F, M, I), D.add(oe);
        }
        else Ci(le, F, M, I), D.add(le);
      }), x = p.pop(), z !== null && z.renderEnd(), D;
    }, this.compileAsync = function(s, M, F = null) {
      const D = this.compile(s, M, F);
      return new Promise((I) => {
        function le() {
          if (D.forEach(function(_e) {
            const he = Te.get(_e).currentProgram;
            (he === void 0 || he.isReady()) && D.delete(_e);
          }), D.size === 0) {
            I(s);
            return;
          }
          setTimeout(le, 10);
        }
        nt.get("KHR_parallel_shader_compile") !== null ? le() : setTimeout(le, 10);
      });
    };
    let Qn = null;
    function jr(s) {
      Qn && Qn(s);
    }
    function Pi() {
      nn.stop();
    }
    function Li() {
      nn.start();
    }
    const nn = new Gr();
    nn.setAnimationLoop(jr), typeof self < "u" && nn.setContext(self), this.setAnimationLoop = function(s) {
      Qn = s, Q.setAnimationLoop(s), s === null ? nn.stop() : nn.start();
    }, Q.addEventListener("sessionstart", Pi), Q.addEventListener("sessionend", Li), this.render = function(s, M) {
      if (M !== void 0 && M.isCamera !== true) {
        at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (N === true) return;
      z !== null && z.renderStart(s, M);
      const F = Q.enabled === true && Q.isPresenting === true, D = Y !== null && (fe === null || F) && Y.begin(L, fe);
      if (s.matrixWorldAutoUpdate === true && s.updateMatrixWorld(), M.parent === null && M.matrixWorldAutoUpdate === true && M.updateMatrixWorld(), Q.enabled === true && Q.isPresenting === true && (Y === null || Y.isCompositing() === false) && (Q.cameraAutoUpdate === true && Q.updateCamera(M), M = Q.getCamera()), s.isScene === true && s.onBeforeRender(L, s, M, fe), x = G.get(s, p.length), x.init(M), x.state.textureUnits = Ce.getTextureUnits(), p.push(x), ot.multiplyMatrices(M.projectionMatrix, M.matrixWorldInverse), M.isArrayCamera ? xt.setFromArrayCamera(M) : Fe.setFromProjectionMatrix(ot, Wi, M.reversedDepth), Pt = this.localClippingEnabled, ut = H.init(this.clippingPlanes, Pt), w = se.get(s, l.length), w.init(), l.push(w), this.info.render.frame++, Q.enabled === true && Q.isPresenting === true) {
        const _e = L.xr.getDepthSensingMesh();
        _e !== null && Jn(_e, M, -1 / 0, L.sortObjects);
      }
      Jn(s, M, 0, L.sortObjects), w.finish(), z !== null && z.updateLights(x.state.lightsArray), L.sortObjects === true && w.sort(Ne, Ct), Nt = Q.enabled === false || Q.isPresenting === false || Q.hasDepthSensing() === false, Nt && g.addToRenderList(w, s), this.info.autoReset === true && this.info.reset(), ut === true && H.beginShadows();
      const I = x.state.shadowsArray;
      if (ae.render(I, s, M), ut === true && H.endShadows(), (D && Y.hasRenderPass()) === false) {
        const _e = w.opaque, oe = w.transmissive;
        if (x.setupLights(), M.isArrayCamera) {
          const he = M.cameras;
          if (oe.length > 0) for (let Ee = 0, Pe = he.length; Ee < Pe; Ee++) {
            const Be = he[Ee];
            yi(_e, oe, s, Be);
          }
          Nt && g.render(s);
          for (let Ee = 0, Pe = he.length; Ee < Pe; Ee++) {
            const Be = he[Ee];
            Di(w, s, Be, Be.viewport);
          }
        } else oe.length > 0 && yi(_e, oe, s, M), Nt && g.render(s), Di(w, s, M);
      }
      fe !== null && V === 0 && (Ce.updateMultisampleRenderTarget(fe), Ce.updateRenderTargetMipmap(fe)), D && Y.end(L), s.isScene === true && s.onAfterRender(L, s, M), ne.resetDefaultState(), K = -1, J = null, p.pop(), p.length > 0 ? (x = p[p.length - 1], Ce.setTextureUnits(x.state.textureUnits), ut === true && H.setGlobalState(L.clippingPlanes, x.state.camera)) : x = null, l.pop(), l.length > 0 ? w = l[l.length - 1] : w = null, z !== null && z.renderEnd();
    };
    function Jn(s, M, F, D) {
      if (s.visible === false) return;
      if (s.layers.test(M.layers)) {
        if (s.isGroup) F = s.renderOrder;
        else if (s.isLOD) s.autoUpdate === true && s.update(M);
        else if (s.isLight) x.pushLight(s), s.castShadow && x.pushShadow(s);
        else if (s.isSprite) {
          const _e = M.isArrayCamera ? xt : Fe;
          if (!s.frustumCulled || s.intersectsFrustum(_e)) {
            D && vt.setFromMatrixPosition(s.matrixWorld).applyMatrix4(ot);
            const oe = Z.update(s), he = s.material;
            he.visible && w.push(s, oe, he, F, vt.z, null, M);
          }
        } else if (s.isMesh || s.isLine || s.isPoints) {
          const _e = M.isArrayCamera ? xt : Fe;
          if (!s.frustumCulled || s.intersectsFrustum(_e)) {
            const oe = Z.update(s), he = s.material;
            if (D && (s.boundingSphere !== void 0 ? (s.boundingSphere === null && s.computeBoundingSphere(), vt.copy(s.boundingSphere.center)) : (oe.boundingSphere === null && oe.computeBoundingSphere(), vt.copy(oe.boundingSphere.center)), vt.applyMatrix4(s.matrixWorld).applyMatrix4(ot)), Array.isArray(he)) {
              const Ee = oe.groups;
              for (let Pe = 0, Be = Ee.length; Pe < Be; Pe++) {
                const ge = Ee[Pe], Ge = he[ge.materialIndex];
                Ge && Ge.visible && w.push(s, oe, Ge, F, vt.z, ge, M);
              }
            } else he.visible && w.push(s, oe, he, F, vt.z, null, M);
          }
        }
      }
      const le = s.children;
      for (let _e = 0, oe = le.length; _e < oe; _e++) Jn(le[_e], M, F, D);
    }
    function Di(s, M, F, D) {
      const { opaque: I, transmissive: le, transparent: _e } = s;
      x.setupLightsView(F), ut === true && H.setGlobalState(L.clippingPlanes, F), D && ce.viewport(ie.copy(D)), I.length > 0 && yn(I, M, F), le.length > 0 && yn(le, M, F), _e.length > 0 && yn(_e, M, F), ce.buffers.depth.setTest(true), ce.buffers.depth.setMask(true), ce.buffers.color.setMask(true), ce.setPolygonOffset(false);
    }
    function yi(s, M, F, D) {
      if ((F.isScene === true ? F.overrideMaterial : null) !== null) return;
      if (x.state.transmissionRenderTarget[D.id] === void 0) {
        const ge = nt.has("EXT_color_buffer_half_float") || nt.has("EXT_color_buffer_float");
        x.state.transmissionRenderTarget[D.id] = new Yt(1, 1, { generateMipmaps: true, type: ge ? jt : Xt, minFilter: on, samples: Math.max(4, it.samples), stencilBuffer: r, resolveDepthBuffer: false, resolveStencilBuffer: false, storeMultisampledDepthBuffer: false, storeMultisampledStencilBuffer: false, colorSpace: lt.workingColorSpace });
      }
      const le = x.state.transmissionRenderTarget[D.id], _e = D.viewport || ie;
      le.setSize(_e.z * L.transmissionResolutionScale, _e.w * L.transmissionResolutionScale);
      const oe = L.getRenderTarget(), he = L.getActiveCubeFace(), Ee = L.getActiveMipmapLevel();
      L.setRenderTarget(le), L.getClearColor(W), pe = L.getClearAlpha(), pe < 1 && L.setClearColor(16777215, 0.5), L.clear(), Nt && g.render(F);
      const Pe = L.toneMapping;
      L.toneMapping = Zt;
      const Be = D.viewport;
      if (D.viewport !== void 0 && (D.viewport = void 0), x.setupLightsView(D), ut === true && H.setGlobalState(L.clippingPlanes, D), yn(s, F, D), Ce.updateMultisampleRenderTarget(le), Ce.updateRenderTargetMipmap(le), nt.has("WEBGL_multisampled_render_to_texture") === false) {
        let ge = false;
        for (let Ge = 0, ft = M.length; Ge < ft; Ge++) {
          const je = M[Ge], { object: $e, geometry: Tt, material: ve, group: bt } = je;
          if (ve.side === $t && $e.layers.test(D.layers)) {
            const ze = ve.side;
            ve.side = It, ve.needsUpdate = true, Ii($e, F, D, Tt, ve, bt), ve.side = ze, ve.needsUpdate = true, ge = true;
          }
        }
        ge === true && (Ce.updateMultisampleRenderTarget(le), Ce.updateRenderTargetMipmap(le));
      }
      L.setRenderTarget(oe, he, Ee), L.setClearColor(W, pe), Be !== void 0 && (D.viewport = Be), L.toneMapping = Pe;
    }
    function yn(s, M, F) {
      const D = M.isScene === true ? M.overrideMaterial : null;
      for (let I = 0, le = s.length; I < le; I++) {
        const _e = s[I], { object: oe, geometry: he, group: Ee } = _e;
        let Pe = _e.material;
        Pe.allowOverride === true && D !== null && (Pe = D), oe.layers.test(F.layers) && Ii(oe, M, F, he, Pe, Ee);
      }
    }
    function Ii(s, M, F, D, I, le) {
      z !== null && I.isNodeMaterial && z.setObject(s, I), s.onBeforeRender(L, M, F, D, I, le), s.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse, s.matrixWorld), s.normalMatrix.getNormalMatrix(s.modelViewMatrix), I.onBeforeRender(L, M, F, D, s, le), I.transparent === true && I.side === $t && I.forceSinglePass === false ? (I.side = It, I.needsUpdate = true, L.renderBufferDirect(F, M, D, I, s, le), I.side = bn, I.needsUpdate = true, L.renderBufferDirect(F, M, D, I, s, le), I.side = $t) : L.renderBufferDirect(F, M, D, I, s, le), s.onAfterRender(L, M, F, D, I, le);
    }
    function Ui(s) {
      let M = 0;
      for (const F of s) F.texture !== null && M++;
      return M;
    }
    function xn(s, M, F) {
      M.isScene !== true && (M = Ut);
      const D = Te.get(s), I = x.state.lights, le = x.state.shadowsArray, _e = I.state.version, oe = X.getParameters(s, I.state, le, M, F, x.state.lightProbeGridArray), he = X.getProgramCacheKey(oe);
      let Ee = D.programs;
      D.environment = s.isMeshStandardMaterial || s.isMeshLambertMaterial || s.isMeshPhongMaterial ? M.environment : null, D.fog = M.fog;
      const Pe = s.isMeshStandardMaterial || s.isMeshLambertMaterial && !s.envMap || s.isMeshPhongMaterial && !s.envMap;
      D.envMap = u.get(s.envMap || D.environment, Pe), D.envMapRotation = D.environment !== null && s.envMap === null ? M.environmentRotation : s.envMapRotation, Ee === void 0 && (s.addEventListener("dispose", Xe), Ee = /* @__PURE__ */ new Map(), D.programs = Ee, D.programVariants = /* @__PURE__ */ new Map());
      let Be = Ee.get(he);
      if (Be !== void 0) {
        if (D.currentProgram === Be && D.lightsStateVersion === _e) return Oi(s, oe), Be;
      } else oe.uniforms = X.getUniforms(s), z !== null && s.isNodeMaterial && z.build(s, F, oe), s.onBeforeCompile(oe, L), Be = X.acquireProgram(oe, he), Ee.set(he, Be), D.uniforms = oe.uniforms;
      const ge = D.uniforms;
      return (!s.isShaderMaterial && !s.isRawShaderMaterial || s.clipping === true) && (ge.clippingPlanes = H.uniform), Oi(s, oe), D.needsLights = to(s), D.lightsStateVersion = _e, D.needsLights && (ge.ambientLightColor.value = I.state.ambient, ge.lightProbe.value = I.state.probe, ge.sunLights.value = I.state.sun, ge.sunLightShadows.value = I.state.sunShadow, ge.directionalLights.value = I.state.directional, ge.directionalLightShadows.value = I.state.directionalShadow, ge.spotLights.value = I.state.spot, ge.spotLightShadows.value = I.state.spotShadow, ge.rectAreaLights.value = I.state.rectArea, ge.ltc_1.value = I.state.rectAreaLTC1, ge.ltc_2.value = I.state.rectAreaLTC2, ge.pointLights.value = I.state.point, ge.pointLightShadows.value = I.state.pointShadow, ge.hemisphereLights.value = I.state.hemi, ge.sunShadowMatrix.value = I.state.sunShadowMatrix, ge.sunShadowCascade.value = I.state.sunShadowCascade, ge.directionalShadowMatrix.value = I.state.directionalShadowMatrix, ge.spotLightMatrix.value = I.state.spotLightMatrix, ge.spotLightMap.value = I.state.spotLightMap, ge.pointShadowMatrix.value = I.state.pointShadowMatrix), D.numLightProbeGrids = Ui(x.state.lightProbeGridArray), D.currentProgram = Be, D.uniformsList = null, Be;
    }
    function Qr(s, M, F, D, I) {
      const le = Te.get(s), _e = le.currentProgram.id + "," + D + "," + I;
      let oe = le.programVariants.get(_e);
      return oe === void 0 ? (oe = xn(s, M, F), le.programVariants.set(_e, oe)) : (le.currentProgram = oe, le.uniformsList = null, le.outputColorSpace = D, le.toneMapping = I), oe;
    }
    function Ni(s) {
      if (s.uniformsList === null) {
        const M = s.currentProgram.getUniforms();
        s.uniformsList = Vn.seqWithValue(M.seq, s.uniforms);
      }
      return s.uniformsList;
    }
    function Oi(s, M) {
      const F = Te.get(s);
      F.outputColorSpace = M.outputColorSpace, F.batching = M.batching, F.batchingColor = M.batchingColor, F.instancing = M.instancing, F.instancingColor = M.instancingColor, F.instancingMorph = M.instancingMorph, F.skinning = M.skinning, F.morphTargets = M.morphTargets, F.morphNormals = M.morphNormals, F.morphColors = M.morphColors, F.morphTargetsCount = M.morphTargetsCount, F.numClippingPlanes = M.numClippingPlanes, F.numIntersection = M.numClipIntersection, F.vertexAlphas = M.vertexAlphas, F.vertexTangents = M.vertexTangents, F.toneMapping = M.toneMapping;
    }
    function Jr(s, M, F, D, I) {
      M.isScene !== true && (M = Ut), Ce.resetTextureUnits();
      const le = M.fog, _e = D.isMeshStandardMaterial || D.isMeshLambertMaterial || D.isMeshPhongMaterial ? M.environment : null, oe = fe === null ? L.outputColorSpace : fe.isXRRenderTarget === true ? fe.texture.colorSpace : lt.workingColorSpace, he = D.isMeshStandardMaterial || D.isMeshLambertMaterial && !D.envMap || D.isMeshPhongMaterial && !D.envMap, Ee = u.get(D.envMap || _e, he), Pe = D.vertexColors === true && !!F.attributes.color && F.attributes.color.itemSize === 4, Be = !!F.attributes.tangent && (!!D.normalMap || D.anisotropy > 0), ge = !!F.morphAttributes.position, Ge = !!F.morphAttributes.normal, ft = !!F.morphAttributes.color;
      let je = Zt;
      D.toneMapped && (fe === null || fe.isXRRenderTarget === true) && (je = L.toneMapping);
      const $e = F.morphAttributes.position || F.morphAttributes.normal || F.morphAttributes.color, Tt = $e !== void 0 ? $e.length : 0, ve = Te.get(D), bt = x.state.lights;
      if (ut === true && (Pt === true || s !== J)) {
        const st = s === J && D.id === K;
        H.setState(D, s, st);
      }
      let ze = false, an = false;
      D.version === ve.__version ? ve.needsLights && ve.lightsStateVersion !== bt.state.version || I.isBatchedMesh && ve.batching === false || !I.isBatchedMesh && ve.batching === true || I.isBatchedMesh && ve.batchingColor === true && I._colorsTexture === null || I.isBatchedMesh && ve.batchingColor === false && I._colorsTexture !== null || I.isInstancedMesh && ve.instancing === false || !I.isInstancedMesh && ve.instancing === true || I.isSkinnedMesh && ve.skinning === false || !I.isSkinnedMesh && ve.skinning === true || I.isInstancedMesh && ve.instancingColor === true && I.instanceColor === null || I.isInstancedMesh && ve.instancingColor === false && I.instanceColor !== null || I.isInstancedMesh && ve.instancingMorph === true && I.morphTexture === null || I.isInstancedMesh && ve.instancingMorph === false && I.morphTexture !== null || ve.envMap !== Ee || D.fog === true && ve.fog !== le || ve.numClippingPlanes !== void 0 && (ve.numClippingPlanes !== H.numPlanes || ve.numIntersection !== H.numIntersection) || ve.vertexAlphas !== Pe || ve.vertexTangents !== Be || ve.morphTargets !== ge || ve.morphNormals !== Ge || ve.morphColors !== ft || ve.morphTargetsCount !== Tt || ve.numLightProbeGrids !== Ui(x.state.lightProbeGridArray) ? ze = true : (ve.outputColorSpace !== oe || ve.toneMapping !== je) && (an = true) : (ze = true, ve.__version = D.version);
      let Rt = ve.currentProgram;
      (ze === true || an === true) && (Rt = an === true ? Qr(D, M, I, oe, je) : xn(D, M, I), z && D.isNodeMaterial && z.onUpdateProgram(D, Rt, ve));
      let In = false, Jt = false, rn = false;
      const ke = Rt.getUniforms(), Mt = ve.uniforms;
      if (ce.useProgram(Rt.program) && (In = true, Jt = true, rn = true), D.id !== K && (K = D.id, Jt = true), In || J !== s) {
        ce.buffers.depth.getReversed() && s.reversedDepth !== true && (s._reversedDepth = true, s.updateProjectionMatrix()), ke.setValue(A, "projectionMatrix", s.projectionMatrix), ke.setValue(A, "viewMatrix", s.matrixWorldInverse);
        const Et = ke.map.cameraPosition;
        Et !== void 0 && Et.setValue(A, kt.setFromMatrixPosition(s.matrixWorld)), it.logarithmicDepthBuffer && ke.setValue(A, "logDepthBufFC", 2 / (Math.log(s.far + 1) / Math.LN2)), (D.isMeshPhongMaterial || D.isMeshToonMaterial || D.isMeshLambertMaterial || D.isMeshBasicMaterial || D.isMeshStandardMaterial || D.isShaderMaterial) && ke.setValue(A, "isOrthographic", s.isOrthographicCamera === true), J !== s && (J = s, Jt = true, rn = true);
      }
      if (ve.needsLights && (bt.state.sunShadowMap.length > 0 && ke.setValue(A, "sunShadowMap", bt.state.sunShadowMap, Ce), bt.state.directionalShadowMap.length > 0 && ke.setValue(A, "directionalShadowMap", bt.state.directionalShadowMap, Ce), bt.state.spotShadowMap.length > 0 && ke.setValue(A, "spotShadowMap", bt.state.spotShadowMap, Ce), bt.state.pointShadowMap.length > 0 && ke.setValue(A, "pointShadowMap", bt.state.pointShadowMap, Ce)), I.isSkinnedMesh) {
        ke.setOptional(A, I, "bindMatrix"), ke.setOptional(A, I, "bindMatrixInverse");
        const st = I.skeleton;
        st && (st.boneTexture === null && st.computeBoneTexture(), ke.setValue(A, "boneTexture", st.boneTexture, Ce));
      }
      I.isBatchedMesh && (ke.setOptional(A, I, "batchingTexture"), ke.setValue(A, "batchingTexture", I._matricesTexture, Ce), ke.setOptional(A, I, "batchingIdTexture"), ke.setValue(A, "batchingIdTexture", I._indirectTexture, Ce), ke.setOptional(A, I, "batchingColorTexture"), I._colorsTexture !== null && ke.setValue(A, "batchingColorTexture", I._colorsTexture, Ce));
      const Ht = F.morphAttributes;
      if ((Ht.position !== void 0 || Ht.normal !== void 0 || Ht.color !== void 0) && k.update(I, F, Rt), (Jt || ve.receiveShadow !== I.receiveShadow) && (ve.receiveShadow = I.receiveShadow, ke.setValue(A, "receiveShadow", I.receiveShadow)), (D.isMeshStandardMaterial || D.isMeshLambertMaterial || D.isMeshPhongMaterial) && D.envMap === null && M.environment !== null && (Mt.envMapIntensity.value = M.environmentIntensity), Mt.dfgLUT !== void 0 && (Mt.dfgLUT.value = dp()), Jt) {
        if (ke.setValue(A, "toneMappingExposure", L.toneMappingExposure), ve.needsLights && eo(Mt, rn), le && D.fog === true && te.refreshFogUniforms(Mt, le), te.refreshMaterialUniforms(Mt, D, me, be, x.state.transmissionRenderTarget[s.id]), ve.needsLights && ve.numLightProbeGrids > 0) {
          const st = v;
          let Et = 0;
          for (const Kt of x.state.lightProbeGridArray) Kt.texture !== null && (st.textures[Et] = Kt.texture, st.min[Et] = Kt.boundingBox.min, st.max[Et] = Kt.boundingBox.max, st.resolution[Et] = Kt.resolution, Et++);
          for (const Kt in st) st[Kt].length = Et;
          Mt.probesSH.value = st.textures, Mt.probesMin.value = st.min, Mt.probesMax.value = st.max, Mt.probesResolution.value = st.resolution;
        }
        Vn.upload(A, Ni(ve), Mt, Ce);
      }
      if (D.isShaderMaterial && D.uniformsNeedUpdate === true && (Vn.upload(A, Ni(ve), Mt, Ce), D.uniformsNeedUpdate = false), D.isSpriteMaterial && ke.setValue(A, "center", I.center), ke.setValue(A, "modelViewMatrix", I.modelViewMatrix), ke.setValue(A, "normalMatrix", I.normalMatrix), ke.setValue(A, "modelMatrix", I.matrixWorld), D.uniformsGroups !== void 0) {
        const st = D.uniformsGroups;
        for (let Et = 0, Kt = st.length; Et < Kt; Et++) {
          const Bi = st[Et];
          xe.update(Bi, Rt), xe.bind(Bi, Rt);
        }
      }
      return Rt;
    }
    function eo(s, M) {
      s.ambientLightColor.needsUpdate = M, s.lightProbe.needsUpdate = M, s.sunLights.needsUpdate = M, s.sunLightShadows.needsUpdate = M, s.directionalLights.needsUpdate = M, s.directionalLightShadows.needsUpdate = M, s.pointLights.needsUpdate = M, s.pointLightShadows.needsUpdate = M, s.spotLights.needsUpdate = M, s.spotLightShadows.needsUpdate = M, s.rectAreaLights.needsUpdate = M, s.hemisphereLights.needsUpdate = M;
    }
    function to(s) {
      return s.isMeshLambertMaterial || s.isMeshToonMaterial || s.isMeshPhongMaterial || s.isMeshStandardMaterial || s.isShadowMaterial || s.isShaderMaterial && s.lights === true;
    }
    this.getActiveCubeFace = function() {
      return $;
    }, this.getActiveMipmapLevel = function() {
      return V;
    }, this.getRenderTarget = function() {
      return fe;
    }, this.setRenderTargetTextures = function(s, M, F) {
      const D = Te.get(s);
      D.__autoAllocateDepthBuffer = s.resolveDepthBuffer === false, D.__autoAllocateDepthBuffer === false && (D.__useRenderToTexture = false), Te.get(s.texture).__webglTexture = M, Te.get(s.depthTexture).__webglTexture = D.__autoAllocateDepthBuffer ? void 0 : F, D.__hasExternalTextures = true;
    }, this.setRenderTargetFramebuffer = function(s, M) {
      const F = Te.get(s);
      F.__webglFramebuffer = M, F.__useDefaultFramebuffer = M === void 0;
    }, this.setRenderTarget = function(s, M = 0, F = 0) {
      fe = s, $ = M, V = F;
      let D = null, I = false, le = false;
      if (s) {
        const oe = Te.get(s);
        if (oe.__useDefaultFramebuffer !== void 0) {
          ce.bindFramebuffer(A.FRAMEBUFFER, oe.__webglFramebuffer), ie.copy(s.viewport), Re.copy(s.scissor), Oe = s.scissorTest, ce.viewport(ie), ce.scissor(Re), ce.setScissorTest(Oe), K = -1;
          return;
        } else if (oe.__webglFramebuffer === void 0) Ce.setupRenderTarget(s);
        else if (oe.__hasExternalTextures) Ce.rebindTextures(s, Te.get(s.texture).__webglTexture, Te.get(s.depthTexture).__webglTexture);
        else if (s.depthBuffer) {
          const Pe = s.depthTexture;
          if (oe.__boundDepthTexture !== Pe) {
            if (Pe !== null && Te.has(Pe) && (s.width !== Pe.image.width || s.height !== Pe.image.height)) throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
            Ce.setupDepthRenderbuffer(s);
          }
        }
        const he = s.texture;
        (he.isData3DTexture || he.isDataArrayTexture || he.isCompressedArrayTexture) && (le = true);
        const Ee = Te.get(s).__webglFramebuffer;
        s.isWebGLCubeRenderTarget ? (Array.isArray(Ee[M]) ? D = Ee[M][F] : D = Ee[M], I = true) : s.samples > 0 && Ce.useMultisampledRTT(s) === false ? D = Te.get(s).__webglMultisampledFramebuffer : Array.isArray(Ee) ? D = Ee[F] : D = Ee, ie.copy(s.viewport), Re.copy(s.scissor), Oe = s.scissorTest;
      } else ie.copy(we).multiplyScalar(me).floor(), Re.copy(et).multiplyScalar(me).floor(), Oe = qe;
      if (F !== 0 && (D = q), ce.bindFramebuffer(A.FRAMEBUFFER, D) && ce.drawBuffers(s, D), ce.viewport(ie), ce.scissor(Re), ce.setScissorTest(Oe), I) {
        const oe = Te.get(s.texture);
        A.framebufferTexture2D(A.FRAMEBUFFER, A.COLOR_ATTACHMENT0, A.TEXTURE_CUBE_MAP_POSITIVE_X + M, oe.__webglTexture, F);
      } else if (le) {
        const oe = M;
        for (let he = 0; he < s.textures.length; he++) {
          const Ee = Te.get(s.textures[he]);
          A.framebufferTextureLayer(A.FRAMEBUFFER, A.COLOR_ATTACHMENT0 + he, Ee.__webglTexture, F, oe);
        }
      } else if (s !== null && F !== 0) {
        const oe = Te.get(s.texture);
        A.framebufferTexture2D(A.FRAMEBUFFER, A.COLOR_ATTACHMENT0, A.TEXTURE_2D, oe.__webglTexture, F);
      }
      K = -1;
    };
    function Fi(s) {
      const M = Te.get(s);
      return (M.__readFormat !== s.format || M.__readType !== s.type) && (M.__readFormat = s.format, M.__readType = s.type, M.__formatReadable = it.textureFormatReadable(s.format), M.__typeReadable = it.textureTypeReadable(s.type)), M;
    }
    this.readRenderTargetPixels = function(s, M, F, D, I, le, _e, oe = 0) {
      if (!(s && s.isWebGLRenderTarget)) {
        at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let he = Te.get(s).__webglFramebuffer;
      if (s.isWebGLCubeRenderTarget && _e !== void 0 && (he = he[_e], Array.isArray(he) && (he = he[0])), he) {
        ce.bindFramebuffer(A.FRAMEBUFFER, he);
        try {
          const Ee = s.textures[oe], Pe = Ee.format, Be = Ee.type;
          s.textures.length > 1 && A.readBuffer(A.COLOR_ATTACHMENT0 + oe);
          const ge = Fi(Ee);
          if (ge.__formatReadable === false) {
            at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (ge.__typeReadable === false) {
            at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          M >= 0 && M <= s.width - D && F >= 0 && F <= s.height - I && A.readPixels(M, F, D, I, ee.convert(Pe), ee.convert(Be), le);
        } finally {
          const Ee = fe !== null ? Te.get(fe).__webglFramebuffer : null;
          ce.bindFramebuffer(A.FRAMEBUFFER, Ee);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(s, M, F, D, I, le, _e, oe = 0) {
      if (!(s && s.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let he = Te.get(s).__webglFramebuffer;
      if (s.isWebGLCubeRenderTarget && _e !== void 0 && (he = he[_e], Array.isArray(he) && (he = he[0])), he) if (M >= 0 && M <= s.width - D && F >= 0 && F <= s.height - I) {
        ce.bindFramebuffer(A.FRAMEBUFFER, he);
        const Ee = s.textures[oe], Pe = Ee.format, Be = Ee.type;
        s.textures.length > 1 && A.readBuffer(A.COLOR_ATTACHMENT0 + oe);
        const ge = Fi(Ee);
        if (ge.__formatReadable === false) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (ge.__typeReadable === false) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        const Ge = A.createBuffer();
        A.bindBuffer(A.PIXEL_PACK_BUFFER, Ge), A.bufferData(A.PIXEL_PACK_BUFFER, le.byteLength, A.STREAM_READ), A.readPixels(M, F, D, I, ee.convert(Pe), ee.convert(Be), 0), A.bindBuffer(A.PIXEL_PACK_BUFFER, null);
        const ft = fe !== null ? Te.get(fe).__webglFramebuffer : null;
        ce.bindFramebuffer(A.FRAMEBUFFER, ft);
        const je = A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return A.flush(), await Ao(A, je, 4), A.bindBuffer(A.PIXEL_PACK_BUFFER, Ge), A.getBufferSubData(A.PIXEL_PACK_BUFFER, 0, le), A.bindBuffer(A.PIXEL_PACK_BUFFER, null), A.deleteBuffer(Ge), A.deleteSync(je), le;
      } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(s, M = null, F = 0) {
      const D = Math.pow(2, -F), I = Math.floor(s.image.width * D), le = Math.floor(s.image.height * D), _e = M !== null ? M.x : 0, oe = M !== null ? M.y : 0;
      Ce.setTexture2D(s, 0), A.copyTexSubImage2D(A.TEXTURE_2D, F, 0, 0, _e, oe, I, le), ce.unbindTexture();
    }, this.copyTextureToTexture = function(s, M, F = null, D = null, I = 0, le = 0) {
      let _e, oe, he, Ee, Pe, Be, ge, Ge, ft;
      const je = s.isCompressedTexture ? s.mipmaps[le] : s.image;
      if (F !== null) _e = F.max.x - F.min.x, oe = F.max.y - F.min.y, he = F.isBox3 ? F.max.z - F.min.z : 1, Ee = F.min.x, Pe = F.min.y, Be = F.isBox3 ? F.min.z : 0;
      else {
        const ke = Math.pow(2, -I);
        _e = Math.floor(je.width * ke), oe = Math.floor(je.height * ke), s.isDataArrayTexture ? he = je.depth : s.isData3DTexture ? he = Math.floor(je.depth * ke) : he = 1, Ee = 0, Pe = 0, Be = 0;
      }
      D !== null ? (ge = D.x, Ge = D.y, ft = D.z) : (ge = 0, Ge = 0, ft = 0);
      const $e = ee.convert(M.format), Tt = ee.convert(M.type);
      let ve;
      M.isData3DTexture ? (Ce.setTexture3D(M, 0), ve = A.TEXTURE_3D) : M.isDataArrayTexture || M.isCompressedArrayTexture ? (Ce.setTexture2DArray(M, 0), ve = A.TEXTURE_2D_ARRAY) : (Ce.setTexture2D(M, 0), ve = A.TEXTURE_2D), ce.activeTexture(A.TEXTURE0), ce.pixelStorei(A.UNPACK_FLIP_Y_WEBGL, M.flipY), ce.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL, M.premultiplyAlpha), ce.pixelStorei(A.UNPACK_ALIGNMENT, M.unpackAlignment);
      const bt = ce.getParameter(A.UNPACK_ROW_LENGTH), ze = ce.getParameter(A.UNPACK_IMAGE_HEIGHT), an = ce.getParameter(A.UNPACK_SKIP_PIXELS), Rt = ce.getParameter(A.UNPACK_SKIP_ROWS), In = ce.getParameter(A.UNPACK_SKIP_IMAGES);
      ce.pixelStorei(A.UNPACK_ROW_LENGTH, je.width), ce.pixelStorei(A.UNPACK_IMAGE_HEIGHT, je.height), ce.pixelStorei(A.UNPACK_SKIP_PIXELS, Ee), ce.pixelStorei(A.UNPACK_SKIP_ROWS, Pe), ce.pixelStorei(A.UNPACK_SKIP_IMAGES, Be);
      const Jt = s.isDataArrayTexture || s.isData3DTexture, rn = M.isDataArrayTexture || M.isData3DTexture;
      if (s.isDepthTexture) {
        const ke = Te.get(s), Mt = Te.get(M), Ht = Te.get(ke.__renderTarget), st = Te.get(Mt.__renderTarget);
        ce.bindFramebuffer(A.READ_FRAMEBUFFER, Ht.__webglFramebuffer), ce.bindFramebuffer(A.DRAW_FRAMEBUFFER, st.__webglFramebuffer);
        for (let Et = 0; Et < he; Et++) Jt && (A.framebufferTextureLayer(A.READ_FRAMEBUFFER, A.COLOR_ATTACHMENT0, Te.get(s).__webglTexture, I, Be + Et), A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER, A.COLOR_ATTACHMENT0, Te.get(M).__webglTexture, le, ft + Et)), A.blitFramebuffer(Ee, Pe, Ee + _e, Pe + oe, ge, Ge, ge + _e, Ge + oe, A.DEPTH_BUFFER_BIT, A.NEAREST);
        ce.bindFramebuffer(A.READ_FRAMEBUFFER, null), ce.bindFramebuffer(A.DRAW_FRAMEBUFFER, null);
      } else if (I !== 0 || s.isRenderTargetTexture || Te.has(s)) {
        const ke = Te.get(s), Mt = Te.get(M);
        ce.bindFramebuffer(A.READ_FRAMEBUFFER, C), ce.bindFramebuffer(A.DRAW_FRAMEBUFFER, j);
        for (let Ht = 0; Ht < he; Ht++) Jt ? A.framebufferTextureLayer(A.READ_FRAMEBUFFER, A.COLOR_ATTACHMENT0, ke.__webglTexture, I, Be + Ht) : A.framebufferTexture2D(A.READ_FRAMEBUFFER, A.COLOR_ATTACHMENT0, A.TEXTURE_2D, ke.__webglTexture, I), rn ? A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER, A.COLOR_ATTACHMENT0, Mt.__webglTexture, le, ft + Ht) : A.framebufferTexture2D(A.DRAW_FRAMEBUFFER, A.COLOR_ATTACHMENT0, A.TEXTURE_2D, Mt.__webglTexture, le), I !== 0 ? A.blitFramebuffer(Ee, Pe, Ee + _e, Pe + oe, ge, Ge, ge + _e, Ge + oe, A.COLOR_BUFFER_BIT, A.NEAREST) : rn ? A.copyTexSubImage3D(ve, le, ge, Ge, ft + Ht, Ee, Pe, _e, oe) : A.copyTexSubImage2D(ve, le, ge, Ge, Ee, Pe, _e, oe);
        ce.bindFramebuffer(A.READ_FRAMEBUFFER, null), ce.bindFramebuffer(A.DRAW_FRAMEBUFFER, null);
      } else rn ? s.isDataTexture || s.isData3DTexture ? A.texSubImage3D(ve, le, ge, Ge, ft, _e, oe, he, $e, Tt, je.data) : M.isCompressedArrayTexture ? A.compressedTexSubImage3D(ve, le, ge, Ge, ft, _e, oe, he, $e, je.data) : A.texSubImage3D(ve, le, ge, Ge, ft, _e, oe, he, $e, Tt, je) : s.isDataTexture ? A.texSubImage2D(A.TEXTURE_2D, le, ge, Ge, _e, oe, $e, Tt, je.data) : s.isCompressedTexture ? A.compressedTexSubImage2D(A.TEXTURE_2D, le, ge, Ge, je.width, je.height, $e, je.data) : A.texSubImage2D(A.TEXTURE_2D, le, ge, Ge, _e, oe, $e, Tt, je);
      ce.pixelStorei(A.UNPACK_ROW_LENGTH, bt), ce.pixelStorei(A.UNPACK_IMAGE_HEIGHT, ze), ce.pixelStorei(A.UNPACK_SKIP_PIXELS, an), ce.pixelStorei(A.UNPACK_SKIP_ROWS, Rt), ce.pixelStorei(A.UNPACK_SKIP_IMAGES, In), le === 0 && M.generateMipmaps === true && M.mipmapsAutoUpdate === true && A.generateMipmap(ve), ce.unbindTexture();
    }, this.initRenderTarget = function(s) {
      Te.get(s).__webglFramebuffer === void 0 && Ce.setupRenderTarget(s);
    }, this.initTexture = function(s) {
      s.isCubeTexture ? Ce.setTextureCube(s, 0) : s.isData3DTexture ? Ce.setTexture3D(s, 0) : s.isDataArrayTexture || s.isCompressedArrayTexture ? Ce.setTexture2DArray(s, 0) : Ce.setTexture2D(s, 0), ce.unbindTexture();
    }, this.resetState = function() {
      $ = 0, V = 0, fe = null, ce.reset(), ne.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return Wi;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(n) {
    this._outputColorSpace = n;
    const t = this.getContext();
    t.drawingBufferColorSpace = lt._getDrawingBufferColorSpace(n), t.unpackColorSpace = lt._getUnpackColorSpace();
  }
}
const _ct = class _ct {
  static initialize(n) {
    _ct.storage = n, _ct.config = { sceneSplitSize: 0.8, cad: { bgColor: 0 } };
    for (let t of Object.keys(_ct.config)) _ct.storage.getConfigItem(t).then((i) => {
      if (i === null) _ct.storage.setConfigItem(t, _ct.config[t]);
      else {
        let a = i;
        _ct.config[t] && typeof _ct.config[t] == "object" && (a = Object.assign({}, _ct.config[t], i)), _ct.config[t] = a, a !== i && _ct.storage.setConfigItem(t, a);
      }
    }).catch(() => {
      _ct.storage.setConfigItem(t, _ct.config[t]);
    });
  }
  static getKey(n) {
    return _ct.config[n];
  }
  static setKey(...n) {
    for (let t = 0, i = n.length; t < i; t += 2) {
      const a = n[t], r = n[t + 1];
      _ct.config[a] = r, _ct.storage.setConfigItem(a, r);
    }
  }
  static clear() {
    for (let n of Object.keys(_ct.config)) _ct.storage.removeConfigItem(n);
  }
};
__publicField(_ct, "storage");
__publicField(_ct, "config");
let ct = _ct;
const qp = (e) => ct.initialize(e), ir = { type: "change" }, wi = { type: "start" }, Zr = { type: "end" }, Fn = new Vs(), ar = new mr(), hp = Math.cos(70 * ks.DEG2RAD), pt = new Ie(), Lt = 2 * Math.PI, We = { NONE: -1, ROTATE: 0, DOLLY: 1, PAN: 2, TOUCH_ROTATE: 3, TOUCH_PAN: 4, TOUCH_DOLLY_PAN: 5, TOUCH_DOLLY_ROTATE: 6 }, ui = 1e-6;
class pp extends Hs {
  constructor(n, t = null) {
    super(n, t), this.state = We.NONE, this.target = new Ie(), this.cursor = new Ie(), this.minDistance = 0, this.maxDistance = 1 / 0, this.minZoom = 0, this.maxZoom = 1 / 0, this.minTargetRadius = 0, this.maxTargetRadius = 1 / 0, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.minAzimuthAngle = -1 / 0, this.maxAzimuthAngle = 1 / 0, this.enableDamping = false, this.dampingFactor = 0.05, this.enableZoom = true, this.zoomSpeed = 1, this.enableRotate = true, this.rotateSpeed = 1, this.keyRotateSpeed = 1, this.enablePan = true, this.panSpeed = 1, this.screenSpacePanning = true, this.keyPanSpeed = 7, this.zoomToCursor = false, this.autoRotate = false, this.autoRotateSpeed = 2, this.keys = { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" }, this.mouseButtons = { LEFT: pn.ROTATE, MIDDLE: pn.DOLLY, RIGHT: pn.PAN }, this.touches = { ONE: un.ROTATE, TWO: un.DOLLY_PAN }, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._cursorStyle = "auto", this._domElementKeyEvents = null, this._lastPosition = new Ie(), this._lastQuaternion = new La(), this._lastTargetPosition = new Ie(), this._quat = new La().setFromUnitVectors(n.up, new Ie(0, 1, 0)), this._quatInverse = this._quat.clone().invert(), this._spherical = new Da(), this._sphericalDelta = new Da(), this._scale = 1, this._panOffset = new Ie(), this._rotateStart = new Ke(), this._rotateEnd = new Ke(), this._rotateDelta = new Ke(), this._panStart = new Ke(), this._panEnd = new Ke(), this._panDelta = new Ke(), this._dollyStart = new Ke(), this._dollyEnd = new Ke(), this._dollyDelta = new Ke(), this._dollyDirection = new Ie(), this._mouse = new Ke(), this._performCursorZoom = false, this._pointers = [], this._pointerPositions = {}, this._controlActive = false, this._onPointerMove = _p.bind(this), this._onPointerDown = mp.bind(this), this._onPointerUp = gp.bind(this), this._onContextMenu = Rp.bind(this), this._onMouseWheel = Ep.bind(this), this._onKeyDown = xp.bind(this), this._onTouchStart = Mp.bind(this), this._onTouchMove = Tp.bind(this), this._onMouseDown = vp.bind(this), this._onMouseMove = Sp.bind(this), this._interceptControlDown = Ap.bind(this), this._interceptControlUp = bp.bind(this), this.domElement !== null && this.connect(this.domElement), this.update();
  }
  set cursorStyle(n) {
    this._cursorStyle = n, n === "grab" ? this.domElement.style.cursor = "grab" : this.domElement.style.cursor = "auto";
  }
  get cursorStyle() {
    return this._cursorStyle;
  }
  connect(n) {
    super.connect(n), this.domElement.addEventListener("pointerdown", this._onPointerDown), this.domElement.addEventListener("pointercancel", this._onPointerUp), this.domElement.addEventListener("contextmenu", this._onContextMenu), this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: false }), this.domElement.ownerDocument.addEventListener("keydown", this._interceptControlDown, { passive: true, capture: true }), this.domElement.style.touchAction = "none";
  }
  disconnect() {
    this.state = We.NONE, this.domElement.removeEventListener("pointerdown", this._onPointerDown), this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp), this.domElement.removeEventListener("pointercancel", this._onPointerUp), this.domElement.removeEventListener("wheel", this._onMouseWheel), this.domElement.removeEventListener("contextmenu", this._onContextMenu), this.stopListenToKeyEvents(), this.domElement.ownerDocument.removeEventListener("keydown", this._interceptControlDown, { capture: true }), this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, { capture: true }), this._controlActive = false, this._pointers.length = 0, this._pointerPositions = {}, this.domElement.style.touchAction = "", this.domElement.style.cursor = "auto";
  }
  dispose() {
    this.disconnect();
  }
  getPolarAngle() {
    return this._spherical.phi;
  }
  getAzimuthalAngle() {
    return this._spherical.theta;
  }
  getDistance() {
    return this.object.position.distanceTo(this.target);
  }
  listenToKeyEvents(n) {
    n.addEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = n;
  }
  stopListenToKeyEvents() {
    this._domElementKeyEvents !== null && (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = null);
  }
  saveState() {
    this.target0.copy(this.target), this.position0.copy(this.object.position), this.zoom0 = this.object.zoom;
  }
  reset() {
    this.target.copy(this.target0), this.object.position.copy(this.position0), this.object.zoom = this.zoom0, this.object.updateProjectionMatrix(), this.dispatchEvent(ir), this.update(), this.state = We.NONE;
  }
  pan(n, t) {
    this._pan(n, t), this.update();
  }
  dollyIn(n) {
    this._dollyIn(n), this.update();
  }
  dollyOut(n) {
    this._dollyOut(n), this.update();
  }
  rotateLeft(n) {
    this._rotateLeft(n), this.update();
  }
  rotateUp(n) {
    this._rotateUp(n), this.update();
  }
  update(n = null) {
    const t = this.object.position;
    pt.copy(t).sub(this.target), pt.applyQuaternion(this._quat), this._spherical.setFromVector3(pt), this.autoRotate && this.state === We.NONE && this._rotateLeft(this._getAutoRotationAngle(n)), this.enableDamping ? (this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor, this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor) : (this._spherical.theta += this._sphericalDelta.theta, this._spherical.phi += this._sphericalDelta.phi);
    let i = this.minAzimuthAngle, a = this.maxAzimuthAngle;
    isFinite(i) && isFinite(a) && (i < -Math.PI ? i += Lt : i > Math.PI && (i -= Lt), a < -Math.PI ? a += Lt : a > Math.PI && (a -= Lt), i <= a ? this._spherical.theta = Math.max(i, Math.min(a, this._spherical.theta)) : this._spherical.theta = this._spherical.theta > (i + a) / 2 ? Math.max(i, this._spherical.theta) : Math.min(a, this._spherical.theta)), this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi)), this._spherical.makeSafe(), this.enableDamping === true ? this.target.addScaledVector(this._panOffset, this.dampingFactor) : this.target.add(this._panOffset), this.target.sub(this.cursor), this.target.clampLength(this.minTargetRadius, this.maxTargetRadius), this.target.add(this.cursor);
    let r = false;
    if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera) this._spherical.radius = this._clampDistance(this._spherical.radius);
    else {
      const f = this._spherical.radius;
      this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale), r = f != this._spherical.radius;
    }
    if (pt.setFromSpherical(this._spherical), pt.applyQuaternion(this._quatInverse), t.copy(this.target).add(pt), this.object.lookAt(this.target), this.enableDamping === true ? (this._sphericalDelta.theta *= 1 - this.dampingFactor, this._sphericalDelta.phi *= 1 - this.dampingFactor, this._panOffset.multiplyScalar(1 - this.dampingFactor)) : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)), this.zoomToCursor && this._performCursorZoom) {
      let f = null;
      if (this.object.isPerspectiveCamera) {
        const h = pt.length();
        f = this._clampDistance(h * this._scale);
        const P = h - f;
        this.object.position.addScaledVector(this._dollyDirection, P), this.object.updateMatrixWorld(), r = !!P;
      } else if (this.object.isOrthographicCamera) {
        const h = new Ie(this._mouse.x, this._mouse.y, 0);
        h.unproject(this.object);
        const P = this.object.zoom;
        this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), this.object.updateProjectionMatrix(), r = P !== this.object.zoom;
        const T = new Ie(this._mouse.x, this._mouse.y, 0);
        T.unproject(this.object), this.object.position.sub(T).add(h), this.object.updateMatrixWorld(), f = pt.length();
      } else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), this.zoomToCursor = false;
      f !== null && (this.screenSpacePanning ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(f).add(this.object.position) : (Fn.origin.copy(this.object.position), Fn.direction.set(0, 0, -1).transformDirection(this.object.matrix), Math.abs(this.object.up.dot(Fn.direction)) < hp ? this.object.lookAt(this.target) : (ar.setFromNormalAndCoplanarPoint(this.object.up, this.target), Fn.intersectPlane(ar, this.target))));
    } else if (this.object.isOrthographicCamera) {
      const f = this.object.zoom;
      this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), f !== this.object.zoom && (this.object.updateProjectionMatrix(), r = true);
    }
    return this._scale = 1, this._performCursorZoom = false, r || this._lastPosition.distanceToSquared(this.object.position) > ui || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > ui || this._lastTargetPosition.distanceToSquared(this.target) > ui ? (this.dispatchEvent(ir), this._lastPosition.copy(this.object.position), this._lastQuaternion.copy(this.object.quaternion), this._lastTargetPosition.copy(this.target), true) : false;
  }
  _getAutoRotationAngle(n) {
    return n !== null ? Lt / 60 * this.autoRotateSpeed * n : Lt / 60 / 60 * this.autoRotateSpeed;
  }
  _getZoomScale(n) {
    const t = Math.abs(n * 0.01);
    return Math.pow(0.95, this.zoomSpeed * t);
  }
  _rotateLeft(n) {
    this._sphericalDelta.theta -= n;
  }
  _rotateUp(n) {
    this._sphericalDelta.phi -= n;
  }
  _panLeft(n, t) {
    pt.setFromMatrixColumn(t, 0), pt.multiplyScalar(-n), this._panOffset.add(pt);
  }
  _panUp(n, t) {
    this.screenSpacePanning === true ? pt.setFromMatrixColumn(t, 1) : (pt.setFromMatrixColumn(t, 0), pt.crossVectors(this.object.up, pt)), pt.multiplyScalar(n), this._panOffset.add(pt);
  }
  _pan(n, t) {
    const i = this.domElement;
    if (this.object.isPerspectiveCamera) {
      const a = this.object.position;
      pt.copy(a).sub(this.target);
      let r = pt.length();
      r *= Math.tan(this.object.fov / 2 * Math.PI / 180), this._panLeft(2 * n * r / i.clientHeight, this.object.matrix), this._panUp(2 * t * r / i.clientHeight, this.object.matrix);
    } else this.object.isOrthographicCamera ? (this._panLeft(n * (this.object.right - this.object.left) / this.object.zoom / i.clientWidth, this.object.matrix), this._panUp(t * (this.object.top - this.object.bottom) / this.object.zoom / i.clientHeight, this.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), this.enablePan = false);
  }
  _dollyOut(n) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale /= n : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = false);
  }
  _dollyIn(n) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale *= n : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = false);
  }
  _updateZoomParameters(n, t) {
    if (!this.zoomToCursor) return;
    this._performCursorZoom = true;
    const i = this.domElement.getBoundingClientRect(), a = n - i.left, r = t - i.top, f = i.width, h = i.height;
    this._mouse.x = a / f * 2 - 1, this._mouse.y = -(r / h) * 2 + 1, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
  }
  _clampDistance(n) {
    return Math.max(this.minDistance, Math.min(this.maxDistance, n));
  }
  _handleMouseDownRotate(n) {
    this._rotateStart.set(n.clientX, n.clientY);
  }
  _handleMouseDownDolly(n) {
    this._updateZoomParameters(n.clientX, n.clientY), this._dollyStart.set(n.clientX, n.clientY);
  }
  _handleMouseDownPan(n) {
    this._panStart.set(n.clientX, n.clientY);
  }
  _handleMouseMoveRotate(n) {
    this._rotateEnd.set(n.clientX, n.clientY), this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const t = this.domElement;
    this._rotateLeft(Lt * this._rotateDelta.x / t.clientHeight), this._rotateUp(Lt * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd), this.update();
  }
  _handleMouseMoveDolly(n) {
    this._dollyEnd.set(n.clientX, n.clientY), this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart), this._dollyDelta.y > 0 ? this._dollyOut(this._getZoomScale(this._dollyDelta.y)) : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)), this._dollyStart.copy(this._dollyEnd), this.zoomToCursor && (this._performCursorZoom = true, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize()), this.update();
  }
  _handleMouseMovePan(n) {
    this._panEnd.set(n.clientX, n.clientY), this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd), this.update();
  }
  _handleMouseWheel(n) {
    this._updateZoomParameters(n.clientX, n.clientY), n.deltaY < 0 ? this._dollyIn(this._getZoomScale(n.deltaY)) : n.deltaY > 0 && this._dollyOut(this._getZoomScale(n.deltaY)), this.update();
  }
  _handleKeyDown(n) {
    let t = false;
    switch (n.code) {
      case this.keys.UP:
        n.ctrlKey || n.metaKey || n.shiftKey ? this.enableRotate && this._rotateUp(Lt * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, this.keyPanSpeed), t = true;
        break;
      case this.keys.BOTTOM:
        n.ctrlKey || n.metaKey || n.shiftKey ? this.enableRotate && this._rotateUp(-Lt * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, -this.keyPanSpeed), t = true;
        break;
      case this.keys.LEFT:
        n.ctrlKey || n.metaKey || n.shiftKey ? this.enableRotate && this._rotateLeft(Lt * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(this.keyPanSpeed, 0), t = true;
        break;
      case this.keys.RIGHT:
        n.ctrlKey || n.metaKey || n.shiftKey ? this.enableRotate && this._rotateLeft(-Lt * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(-this.keyPanSpeed, 0), t = true;
        break;
    }
    t && (n.preventDefault(), this.update());
  }
  _handleTouchStartRotate(n) {
    if (this._pointers.length === 1) this._rotateStart.set(n.pageX, n.pageY);
    else {
      const t = this._getSecondPointerPosition(n), i = 0.5 * (n.pageX + t.x), a = 0.5 * (n.pageY + t.y);
      this._rotateStart.set(i, a);
    }
  }
  _handleTouchStartPan(n) {
    if (this._pointers.length === 1) this._panStart.set(n.pageX, n.pageY);
    else {
      const t = this._getSecondPointerPosition(n), i = 0.5 * (n.pageX + t.x), a = 0.5 * (n.pageY + t.y);
      this._panStart.set(i, a);
    }
  }
  _handleTouchStartDolly(n) {
    const t = this._getSecondPointerPosition(n), i = n.pageX - t.x, a = n.pageY - t.y, r = Math.sqrt(i * i + a * a);
    this._dollyStart.set(0, r);
  }
  _handleTouchStartDollyPan(n) {
    this.enableZoom && this._handleTouchStartDolly(n), this.enablePan && this._handleTouchStartPan(n);
  }
  _handleTouchStartDollyRotate(n) {
    this.enableZoom && this._handleTouchStartDolly(n), this.enableRotate && this._handleTouchStartRotate(n);
  }
  _handleTouchMoveRotate(n) {
    if (this._pointers.length == 1) this._rotateEnd.set(n.pageX, n.pageY);
    else {
      const i = this._getSecondPointerPosition(n), a = 0.5 * (n.pageX + i.x), r = 0.5 * (n.pageY + i.y);
      this._rotateEnd.set(a, r);
    }
    this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const t = this.domElement;
    this._rotateLeft(Lt * this._rotateDelta.x / t.clientHeight), this._rotateUp(Lt * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd);
  }
  _handleTouchMovePan(n) {
    if (this._pointers.length === 1) this._panEnd.set(n.pageX, n.pageY);
    else {
      const t = this._getSecondPointerPosition(n), i = 0.5 * (n.pageX + t.x), a = 0.5 * (n.pageY + t.y);
      this._panEnd.set(i, a);
    }
    this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd);
  }
  _handleTouchMoveDolly(n) {
    const t = this._getSecondPointerPosition(n), i = n.pageX - t.x, a = n.pageY - t.y, r = Math.sqrt(i * i + a * a);
    this._dollyEnd.set(0, r), this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed)), this._dollyOut(this._dollyDelta.y), this._dollyStart.copy(this._dollyEnd);
    const f = (n.pageX + t.x) * 0.5, h = (n.pageY + t.y) * 0.5;
    this._updateZoomParameters(f, h);
  }
  _handleTouchMoveDollyPan(n) {
    this.enableZoom && this._handleTouchMoveDolly(n), this.enablePan && this._handleTouchMovePan(n);
  }
  _handleTouchMoveDollyRotate(n) {
    this.enableZoom && this._handleTouchMoveDolly(n), this.enableRotate && this._handleTouchMoveRotate(n);
  }
  _addPointer(n) {
    this._pointers.push(n.pointerId);
  }
  _removePointer(n) {
    delete this._pointerPositions[n.pointerId];
    for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == n.pointerId) {
      this._pointers.splice(t, 1);
      return;
    }
  }
  _isTrackingPointer(n) {
    for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == n.pointerId) return true;
    return false;
  }
  _trackPointer(n) {
    let t = this._pointerPositions[n.pointerId];
    t === void 0 && (t = new Ke(), this._pointerPositions[n.pointerId] = t), t.set(n.pageX, n.pageY);
  }
  _getSecondPointerPosition(n) {
    const t = n.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
    return this._pointerPositions[t];
  }
  _customWheelEvent(n) {
    const t = n.deltaMode, i = { clientX: n.clientX, clientY: n.clientY, deltaY: n.deltaY };
    switch (t) {
      case 1:
        i.deltaY *= 16;
        break;
      case 2:
        i.deltaY *= 100;
        break;
    }
    return n.ctrlKey && !this._controlActive && (i.deltaY *= 10), i;
  }
}
function mp(e) {
  this.enabled !== false && (this._pointers.length === 0 && (this.domElement.setPointerCapture(e.pointerId), this.domElement.ownerDocument.addEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.addEventListener("pointerup", this._onPointerUp)), !this._isTrackingPointer(e) && (this._addPointer(e), e.pointerType === "touch" ? this._onTouchStart(e) : this._onMouseDown(e), this._cursorStyle === "grab" && (this.domElement.style.cursor = "grabbing")));
}
function _p(e) {
  this.enabled !== false && (e.pointerType === "touch" ? this._onTouchMove(e) : this._onMouseMove(e));
}
function gp(e) {
  switch (this._removePointer(e), this._pointers.length) {
    case 0:
      this.domElement.releasePointerCapture(e.pointerId), this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp), this.dispatchEvent(Zr), this.state = We.NONE, this._cursorStyle === "grab" && (this.domElement.style.cursor = "grab");
      break;
    case 1:
      const n = this._pointers[0], t = this._pointerPositions[n];
      this._onTouchStart({ pointerId: n, pageX: t.x, pageY: t.y });
      break;
  }
}
function vp(e) {
  let n;
  switch (e.button) {
    case 0:
      n = this.mouseButtons.LEFT;
      break;
    case 1:
      n = this.mouseButtons.MIDDLE;
      break;
    case 2:
      n = this.mouseButtons.RIGHT;
      break;
    default:
      n = -1;
  }
  switch (n) {
    case pn.DOLLY:
      if (this.enableZoom === false) return;
      this._handleMouseDownDolly(e), this.state = We.DOLLY;
      break;
    case pn.ROTATE:
      if (e.ctrlKey || e.metaKey || e.shiftKey) {
        if (this.enablePan === false) return;
        this._handleMouseDownPan(e), this.state = We.PAN;
      } else {
        if (this.enableRotate === false) return;
        this._handleMouseDownRotate(e), this.state = We.ROTATE;
      }
      break;
    case pn.PAN:
      if (e.ctrlKey || e.metaKey || e.shiftKey) {
        if (this.enableRotate === false) return;
        this._handleMouseDownRotate(e), this.state = We.ROTATE;
      } else {
        if (this.enablePan === false) return;
        this._handleMouseDownPan(e), this.state = We.PAN;
      }
      break;
    default:
      this.state = We.NONE;
  }
  this.state !== We.NONE && this.dispatchEvent(wi);
}
function Sp(e) {
  switch (this.state) {
    case We.ROTATE:
      if (this.enableRotate === false) return;
      this._handleMouseMoveRotate(e);
      break;
    case We.DOLLY:
      if (this.enableZoom === false) return;
      this._handleMouseMoveDolly(e);
      break;
    case We.PAN:
      if (this.enablePan === false) return;
      this._handleMouseMovePan(e);
      break;
  }
}
function Ep(e) {
  this.enabled === false || this.enableZoom === false || this.state !== We.NONE || (e.preventDefault(), this.dispatchEvent(wi), this._handleMouseWheel(this._customWheelEvent(e)), this.dispatchEvent(Zr));
}
function xp(e) {
  this.enabled !== false && this._handleKeyDown(e);
}
function Mp(e) {
  switch (this._trackPointer(e), this._pointers.length) {
    case 1:
      switch (this.touches.ONE) {
        case un.ROTATE:
          if (this.enableRotate === false) {
            this.state = We.NONE;
            break;
          }
          this._handleTouchStartRotate(e), this.state = We.TOUCH_ROTATE;
          break;
        case un.PAN:
          if (this.enablePan === false) {
            this.state = We.NONE;
            break;
          }
          this._handleTouchStartPan(e), this.state = We.TOUCH_PAN;
          break;
        default:
          this.state = We.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case un.DOLLY_PAN:
          if (this.enableZoom === false && this.enablePan === false) return;
          this._handleTouchStartDollyPan(e), this.state = We.TOUCH_DOLLY_PAN;
          break;
        case un.DOLLY_ROTATE:
          if (this.enableZoom === false && this.enableRotate === false) return;
          this._handleTouchStartDollyRotate(e), this.state = We.TOUCH_DOLLY_ROTATE;
          break;
        default:
          this.state = We.NONE;
      }
      break;
    default:
      this.state = We.NONE;
  }
  this.state !== We.NONE && this.dispatchEvent(wi);
}
function Tp(e) {
  switch (this._trackPointer(e), this.state) {
    case We.TOUCH_ROTATE:
      if (this.enableRotate === false) return;
      this._handleTouchMoveRotate(e), this.update();
      break;
    case We.TOUCH_PAN:
      if (this.enablePan === false) return;
      this._handleTouchMovePan(e), this.update();
      break;
    case We.TOUCH_DOLLY_PAN:
      if (this.enableZoom === false && this.enablePan === false) return;
      this._handleTouchMoveDollyPan(e), this.update();
      break;
    case We.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === false && this.enableRotate === false) return;
      this._handleTouchMoveDollyRotate(e), this.update();
      break;
    default:
      this.state = We.NONE;
  }
}
function Rp(e) {
  this.enabled !== false && e.preventDefault();
}
function Ap(e) {
  e.key === "Control" && (this._controlActive = true, this.domElement.ownerDocument.addEventListener("keyup", this._interceptControlUp, { passive: true, capture: true }));
}
function bp(e) {
  e.key === "Control" && (this._controlActive = false, this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, { passive: true, capture: true }));
}
function wp(e) {
  if (Array.isArray(e)) {
    const n = [];
    for (let t = 0; t < e.length; t++) n.push(e[t].name);
    return n.join(",");
  }
  return e.name;
}
function Cp() {
  let e = [];
  function n(t) {
    t.parent && (e.unshift(t.parent.name), n(t.parent));
  }
  return n(Ae.selected), e.join(" !! ");
}
function $p(e, n) {
  const t = new Ie();
  t.set(e / window.viewer.container.offsetWidth * 2 - 1, -(n / window.viewer.container.offsetHeight) * 2 + 1, 0.5), t.unproject(Ae.camera);
  const i = t.sub(Ae.camera.position).normalize(), a = -Ae.camera.position.z / i.z;
  return Ae.camera.position.clone().add(i.multiplyScalar(a));
}
function Zp(e) {
  const n = e.attributes.uv;
  if (!n) return;
  const t = { min: new Ke(1 / 0, 1 / 0), max: new Ke(-1 / 0, -1 / 0) };
  for (let r = 0; r < n.count; r++) {
    const f = n.getX(r), h = n.getY(r);
    t.min.x = Math.min(t.min.x, f), t.min.y = Math.min(t.min.y, h), t.max.x = Math.max(t.max.x, f), t.max.y = Math.max(t.max.y, h);
  }
  const i = new Ke(0 - t.min.x, 0 - t.min.y), a = new Ke(t.max.x - t.min.x, t.max.y - t.min.y);
  for (let r = 0; r < n.count; r++) {
    const f = n.getX(r), h = n.getY(r), P = (f + i.x) / a.x, T = (h + i.y) / a.y;
    n.setXY(r, P, T);
  }
  n.needsUpdate = true;
}
function jp(e) {
  let n = new zs(), t = new Gn(60, e.offsetWidth / e.offsetHeight, 0.1, 1e3);
  t.position.set(0, 2, 8), t.lookAt(0, 0, 0);
  let i = new up({ antialias: true, powerPreference: "high-performance" });
  i.setSize(e.offsetWidth, e.offsetHeight), i.setClearColor(790822), i.setPixelRatio(window.devicePixelRatio), e.appendChild(i.domElement);
  const a = new Ws(4210752, 2);
  n.add(a);
  const r = new ya(16777215, 1);
  r.position.set(5, 5, 5), n.add(r);
  const f = new ya(16777215, 0.5);
  f.position.set(-5, -5, -5), n.add(f);
  let h = new pp(t, i.domElement);
  h.enableDamping = true, h.dampingFactor = 0.05, h.screenSpacePanning = true;
  let P = null, T = new ResizeObserver(() => {
    P || (P = setTimeout(function() {
      t.aspect = e.offsetWidth / e.offsetHeight, t.updateProjectionMatrix(), i.setSize(e.offsetWidth, e.offsetHeight), P = null;
    }, 16));
  });
  T.observe(e);
  const O = () => {
    h.update(), i.render(n, t);
  };
  return i.setAnimationLoop(O), { scene: n, camera: t, renderer: i, controls: h, dispose: () => {
    T.unobserve(e), T.disconnect(), T = null, i.setAnimationLoop(null), i.dispose(), i = null, h.dispose(), h = null, t.clear(), t = null, n.clear(), n = null;
  } };
}
let hi;
class Pp {
  constructor(n, t) {
    __publicField(this, "canvas");
    __publicField(this, "parentElement");
    __publicField(this, "ctx");
    __publicField(this, "list");
    __publicField(this, "selectRectIndex", -1);
    __publicField(this, "hoverRectIndex", -1);
    __publicField(this, "sX", 0);
    __publicField(this, "sY", 0);
    __publicField(this, "downClientX", 0);
    __publicField(this, "downClientY", 0);
    __publicField(this, "zoom", 100);
    __publicField(this, "leftMouseDown", false);
    __publicField(this, "isCanvasDrag", false);
    __publicField(this, "canvasOffsetX", 0);
    __publicField(this, "canvasOffsetY", 0);
    __publicField(this, "isDrag", false);
    __publicField(this, "isDraged", false);
    __publicField(this, "rectColor", "#15FF00");
    __publicField(this, "rectSelectColor", "#ff0000");
    __publicField(this, "dragRect", { x: 0, y: 0, w: 0, h: 0, color: this.rectColor });
    this.canvas = n, this.parentElement = t, this.list = Ae.project.getKey("drawing.markList"), this.ctx = this.canvas.getContext("2d"), this.ctx.strokeStyle = this.rectColor, this.ctx.lineWidth = 1, this.canvas.onmousemove = Hi.throttle(this.onmousemove.bind(this), 10), this.canvas.onmousedown = this.onmousedown.bind(this), this.canvas.onmouseup = this.onmouseup.bind(this), this.canvas.onmouseleave = this.onmouseleave.bind(this), hi = this.onmousewheel.bind(this), this.canvas.addEventListener("mousewheel", hi);
    const i = this.parentElement.parentElement;
    i.onmousedown = this.onParentMouseDown.bind(this), i.onmousemove = Hi.throttle(this.onParentMouseMove.bind(this), 16), i.onmouseup = this.onParentMouseUp.bind(this), i.onmouseleave = this.onParentMouseLeave.bind(this), this.init();
  }
  init() {
    this.list.length !== 0 && this.list.forEach((n) => {
      this.ctx.beginPath(), this.ctx.strokeStyle = n.color, this.ctx.rect(n.x, n.y, n.w, n.h), this.ctx.stroke();
    });
  }
  addRect() {
    this.canvas.style.cursor = "crosshair", Ae.project.setKey("drawing.isDrawingRect", true);
  }
  exitRect() {
    this.canvas.style.cursor = "default", Ae.project.setKey("drawing.isDrawingRect", false);
  }
  deleteRect() {
    this.list.splice(this.selectRectIndex, 1), this.hoverRectIndex = -1, this.selectRectIndex = -1, this.reDrawCanvas();
  }
  canvasReset() {
    this.parentElement.style.left = "0px", this.parentElement.style.top = "0px", this.canvasOffsetX = 0, this.canvasOffsetY = 0, this.canvas.style.transform = "scale(1)", this.zoom = 100;
  }
  setRectColor(n) {
    this.rectColor = n, this.list[this.selectRectIndex].color = n, this.reDrawCanvas(true), setTimeout(() => {
      this.reDrawCanvas(false);
    }, 800);
  }
  get selectRectColor() {
    var _a2;
    return (_a2 = this.list[this.selectRectIndex]) == null ? void 0 : _a2.color;
  }
  selectRect(n) {
    this.selectRectIndex = -1, this.list.forEach((t, i) => {
      if (t.modelUuid !== n || (this.selectRectIndex = i, this.isDrag)) return;
      const a = (h) => {
        setTimeout(() => {
          const P = t.x + t.w / 2, T = t.y + t.h / 2;
          this.parentElement.style.transition = "all .6s", this.canvasOffsetX = (-P + this.canvas.offsetWidth / 2) * h, this.canvasOffsetY = (-T + this.canvas.offsetHeight / 2) * h, this.parentElement.style.left = this.canvasOffsetX + "px", this.parentElement.style.top = this.canvasOffsetY + "px", setTimeout(() => {
            this.parentElement.style.transition = "none", this.canvas.style.transition = "transform 16ms";
          }, 600);
        }, 200);
      }, r = Math.max(t.w, t.h);
      if (r < 100) {
        const h = 1e4 / r;
        this.zoom = h < 50 ? 50 : h > 800 ? 800 : h;
      } else this.zoom = 100;
      const f = this.zoom / 100;
      this.canvas.style.transition = "transform .35s", this.canvas.style.transform = "scale(" + f + ")", a(f);
    }), this.reDrawCanvas(), Ae.project.setKey("drawing.selectedRectIndex", this.selectRectIndex);
  }
  onmousemove(n) {
    if (n.button === 0 && !this.isCanvasDrag) {
      if (Ae.project.getKey("drawing.isDrawingRect")) {
        this.canvas.style.cursor = "crosshair", this.leftMouseDown && (this.selectRectIndex !== -1 ? (this.list.splice(this.selectRectIndex, 1, { x: this.sX, y: this.sY, w: n.offsetX - this.sX, h: n.offsetY - this.sY, color: this.list[this.selectRectIndex].color, modelUuid: this.list[this.selectRectIndex].modelUuid, modelPath: this.list[this.selectRectIndex].modelPath }), this.reDrawCanvas()) : (this.reDrawCanvas(), this.ctx.beginPath(), this.ctx.setLineDash([8, 4]), this.ctx.rect(this.sX, this.sY, n.offsetX - this.sX, n.offsetY - this.sY), this.ctx.stroke()));
        return;
      }
      if (this.isDrag) {
        this.list.splice(this.selectRectIndex, 1, { x: this.dragRect.x + (n.offsetX - this.sX), y: this.dragRect.y + (n.offsetY - this.sY), w: this.dragRect.w, h: this.dragRect.h, color: this.dragRect.color, modelUuid: this.dragRect.modelUuid, modelPath: this.dragRect.modelPath }), this.reDrawCanvas(), this.isDraged = true;
        return;
      }
      this.sX = n.offsetX, this.sY = n.offsetY, this.list.length !== 0 && this.list.forEach((t, i) => {
        let a = new Path2D();
        this.selectRectIndex === i ? a.rect(t.x - 4, t.y - 4, t.w + 8, t.h + 8) : a.rect(t.x, t.y, t.w, t.h), this.ctx.isPointInPath(a, n.offsetX, n.offsetY) ? (this.hoverRectIndex = i, this.canvas.style.cursor = "pointer") : (this.hoverRectIndex === i && (this.hoverRectIndex = -1), this.canvas.style.cursor = "default"), this.reDrawCanvas();
      });
    }
  }
  onmousedown(n) {
    n.stopPropagation(), n.button === 0 && (this.isDraged = false, this.leftMouseDown = true, this.sX = n.offsetX, this.sY = n.offsetY, this.downClientX = n.clientX, this.downClientY = n.clientY, !Ae.project.getKey("drawing.isDrawingRect") && (this.hoverRectIndex !== -1 ? ((this.selectRectIndex === -1 || this.hoverRectIndex !== this.selectRectIndex) && (this.selectRectIndex = this.hoverRectIndex), this.handleMouseDown(n.offsetX, n.offsetY)) : (this.selectRectIndex = -1, this.isCanvasDrag = true), Ae.project.setKey("drawing.selectedRectIndex", this.selectRectIndex), this.reDrawCanvas()));
  }
  handleMouseDown(n, t) {
    const i = this.list[this.selectRectIndex], a = n - i.x, r = t - i.y;
    if (a < 5 && r < 5) this.sX = i.x + i.w, this.sY = i.y + i.h, Ae.project.setKey("drawing.isDrawingRect", true);
    else if (a > this.list[this.selectRectIndex].w - 5 && r < 5) this.sX = i.x, this.sY = i.y + i.h, Ae.project.setKey("drawing.isDrawingRect", true);
    else if (a < 10 && r > this.list[this.selectRectIndex].h - 5) this.sX = i.x + i.w, this.sY = i.y, Ae.project.setKey("drawing.isDrawingRect", true);
    else if (a > this.list[this.selectRectIndex].w - 5 && r > this.list[this.selectRectIndex].h - 5) this.sX = i.x, this.sY = i.y, Ae.project.setKey("drawing.isDrawingRect", true);
    else if (this.canvas.style.cursor = "move", this.dragRect = i, this.isDrag = true, i.modelUuid) {
      const f = Ae.getObjectByUuid(i.modelUuid);
      Je.useDispatchSignal("objectFocused", f), Je.useDispatchSignal("objectSelected", f);
    }
  }
  onmouseup(n) {
    var _a2;
    if (n.button === 0) {
      if (this.leftMouseDown = false, this.isCanvasDrag = false, Ae.project.getKey("drawing.isDrawingRect")) {
        if (this.selectRectIndex === -1) {
          const t = n.offsetX - this.sX, i = n.offsetY - this.sY;
          if (Math.abs(t) > 5 && Math.abs(i) > 5) {
            const a = { x: t > 0 ? this.sX : this.sX + t, y: i > 0 ? this.sY : this.sY + i, w: Math.abs(t), h: Math.abs(i), color: this.rectColor, modelUuid: (_a2 = Ae.selected) == null ? void 0 : _a2.uuid, modelPath: Cp() };
            this.list.push(a), Je.useDispatchSignal("drawingMarkDone", "add", a);
          }
        } else {
          const t = { x: this.list[this.selectRectIndex].w > 0 ? this.sX : this.sX + this.list[this.selectRectIndex].w, y: this.list[this.selectRectIndex].h > 0 ? this.sY : this.sY + this.list[this.selectRectIndex].h, w: Math.abs(this.list[this.selectRectIndex].w), h: Math.abs(this.list[this.selectRectIndex].h), color: this.list[this.selectRectIndex].color, modelUuid: this.list[this.selectRectIndex].modelUuid, modelPath: this.list[this.selectRectIndex].modelPath };
          this.list.splice(this.selectRectIndex, 1, t), Je.useDispatchSignal("drawingMarkDone", "update", t);
        }
        this.reDrawCanvas(), this.exitRect();
        return;
      }
      if (this.isDrag) {
        this.isDraged && Je.useDispatchSignal("drawingMarkDone", "update", this.list[this.selectRectIndex]), this.isDrag = false, this.canvas.style.cursor = "default";
        return;
      }
    }
  }
  onmouseleave() {
    this.isDrag = false;
  }
  onmousewheel(n) {
    let t = n.wheelDelta;
    Math.abs(n.wheelDelta) > 120 && (t = n.wheelDelta > 0 ? 120 : -120);
    const i = this.zoom;
    return this.zoom += t / 12, this.zoom >= 50 && this.zoom <= 800 ? this.canvas.style.transform = "scale(" + this.zoom / 100 + ")" : this.zoom = i, false;
  }
  reDrawCanvas(n = false) {
    this.ctx.setLineDash([8, 0]), this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height), this.list.forEach((t, i) => {
      if (i === this.selectRectIndex) {
        const a = t.w > 10 ? 4 : 2;
        this.ctx.beginPath(), this.ctx.strokeStyle = n ? t.color : this.rectSelectColor, this.ctx.rect(t.x, t.y, t.w, t.h), this.ctx.fillStyle = "RGBA(102,102,102,0.2)", this.ctx.fillRect(t.x, t.y, t.w, t.h), this.ctx.stroke(), this.ctx.beginPath(), this.ctx.strokeStyle = this.rectSelectColor, this.ctx.arc(t.x, t.y, a, 0, Math.PI * 2), this.ctx.fillStyle = this.rectSelectColor, this.ctx.fill(), this.ctx.stroke(), this.ctx.beginPath(), this.ctx.arc(t.x, t.y + t.h, a, 0, Math.PI * 2), this.ctx.fillStyle = this.rectSelectColor, this.ctx.fill(), this.ctx.stroke(), this.ctx.beginPath(), this.ctx.arc(t.x + t.w, t.y + t.h, a, 0, Math.PI * 2), this.ctx.fillStyle = this.rectSelectColor, this.ctx.fill(), this.ctx.stroke(), this.ctx.beginPath(), this.ctx.arc(t.x + t.w, t.y, a, 0, Math.PI * 2), this.ctx.fillStyle = this.rectSelectColor, this.ctx.fill(), this.ctx.stroke();
      } else this.hoverRectIndex === i ? (this.ctx.beginPath(), this.ctx.strokeStyle = t.color, this.ctx.rect(t.x, t.y, t.w, t.h), this.ctx.fillStyle = "RGBA(102,102,102,0.2)", this.ctx.fillRect(t.x, t.y, t.w, t.h), this.ctx.stroke()) : (this.ctx.beginPath(), this.ctx.strokeStyle = t.color, this.ctx.rect(t.x, t.y, t.w, t.h), this.ctx.stroke());
    }), Ae.project.setKey("drawing.markList", this.list);
  }
  onParentMouseDown(n) {
    this.downClientX = n.clientX, this.downClientY = n.clientY, this.isCanvasDrag = true;
  }
  onParentMouseUp() {
    this.isCanvasDrag = false, this.canvasOffsetX = this.parentElement.offsetLeft, this.canvasOffsetY = this.parentElement.offsetTop;
  }
  onParentMouseMove(n) {
    if (this.isCanvasDrag) {
      this.parentElement.style.left = this.canvasOffsetX + n.clientX - this.downClientX + "px", this.parentElement.style.top = this.canvasOffsetY + n.clientY - this.downClientY + "px";
      return;
    }
  }
  onParentMouseLeave() {
    this.isCanvasDrag = false;
  }
  dispose() {
    this.canvas.onmousemove = null, this.canvas.onmousedown = null, this.canvas.onmouseup = null, this.canvas.onmouseleave = null, this.canvas.removeEventListener("mousewheel", hi);
    const n = this.parentElement.parentElement;
    n.onmousedown = null, n.onmousemove = null, n.onmouseup = null, n.onmouseleave = null;
  }
}
const Lp = { class: "drawing-tool-bar" }, Dp = tt({ __name: "Image", setup(e) {
  var _a2;
  const n = qn("drawingInfo"), t = kn(() => [{ key: "reset", name: dt("drawing.toolbar.Reset"), icon: Or, active: false, disabled: false }, { key: "mark", name: dt("drawing.toolbar['Add mark']"), icon: Fr, active: false, disabled: false }, { key: "colorPicker", name: dt("drawing.toolbar['Mark color']"), icon: ql, active: false, disabled: n.value.selectedRectIndex === -1 }, { key: "delete", name: dt("drawing.toolbar.Delete"), icon: Br, active: false, disabled: n.value.selectedRectIndex === -1 }]), i = mt(((_a2 = window.DrawViewer) == null ? void 0 : _a2.rectColor) || "#15FF00"), a = mt(false);
  Ln(() => {
    Je.useAddSignal("drawingMarkDone", h);
  }), Yn(() => {
    Je.useRemoveSignal("drawingMarkDone", h);
  });
  function r(T) {
    var _a3, _b, _c2, _d2, _e, _f2;
    if (!T.disabled) switch (T.key) {
      case "reset":
        (_a3 = window.DrawViewer) == null ? void 0 : _a3.canvasReset();
        break;
      case "mark":
        T.active = !T.active, T.active ? f(T) : (_b = window.DrawViewer) == null ? void 0 : _b.exitRect();
        break;
      case "colorPicker":
        if (a.value) return;
        ((_c2 = window.DrawViewer) == null ? void 0 : _c2.selectRectIndex) === -1 ? (_d2 = window.$message) == null ? void 0 : _d2.warning(dt("drawing['Select the mark whose color you want to change!']")) : (i.value = (_e = window.DrawViewer) == null ? void 0 : _e.selectRectColor, a.value = true);
        break;
      case "delete":
        (_f2 = window.DrawViewer) == null ? void 0 : _f2.deleteRect();
        break;
    }
  }
  function f(T) {
    var _a3, _b, _c2, _d2, _e;
    const O = Ae.selected;
    if (!O) {
      (_a3 = window.$message) == null ? void 0 : _a3.warning(dt("drawing['Please select the model you want to tag']")), T.active = false;
      return;
    }
    for (const b of n.value.markList) if (b.modelUuid === O.uuid) {
      (_b = window.$message) == null ? void 0 : _b.warning(dt("drawing['The current model has been tagged']")), T.active = false, (_c2 = window.DrawViewer) == null ? void 0 : _c2.selectRect(O.uuid);
      return;
    }
    (_d2 = window.DrawViewer) == null ? void 0 : _d2.addRect(), (_e = window.$message) == null ? void 0 : _e.info(dt("drawing['Left-drag to add a mark']"));
  }
  function h(T, O) {
    switch (T) {
      case "add":
        const b = t.value.find((_) => _.key === "mark");
        b && (b.active = false);
        break;
    }
  }
  function P(T) {
    var _a3;
    (_a3 = window.DrawViewer) == null ? void 0 : _a3.setRectColor(T);
  }
  return (T, O) => {
    const b = $n, _ = sr, S = lr, R = or;
    return Ue(), Ze("div", Lp, [(Ue(true), Ze(Kn, null, Ei(t.value, (U) => (Ue(), Gt(S, { trigger: "hover", placement: "bottom", key: U.name }, { trigger: At(() => [wt(_, { quaternary: "", type: U.active ? "primary" : "default", disabled: U.disabled, size: "small", onClick: (d) => r(U) }, { icon: At(() => [wt(b, null, { default: At(() => [(Ue(), Gt(rr(U.icon)))]), _: 2 }, 1024)]), _: 2 }, 1032, ["type", "disabled", "onClick"])]), default: At(() => [xi(" " + Mi(U.name), 1)]), _: 2 }, 1024))), 128)), wt(R, { placement: "top-start", size: "small", show: a.value, "onUpdate:show": O[0] || (O[0] = (U) => a.value = U), value: i.value, "onUpdate:value": [O[1] || (O[1] = (U) => i.value = U), P], "show-alpha": false, modes: ["hex"] }, null, 8, ["show", "value"])]);
  };
} });
function yp(e) {
  const n = e & 255, t = e >> 8 & 255;
  return `rgb(${e >> 16 & 255}, ${t}, ${n})`;
}
const Ip = { className: "flex items-center mb-15px" }, Up = { className: "ml-5px" }, Np = tt({ __name: "CadLayers", props: { show: { type: Boolean, default: false } }, emits: ["update:show", "close"], setup(e, { emit: n }) {
  const t = e, i = n, a = qn("drawingInfo"), r = Gi("triggerRef"), f = Gi("popoverRef"), h = mt(true);
  Ln(() => {
    const O = document.getElementById("drawing-tool-bar-layers");
    Ti().then(() => {
      O && r.value && (r.value.style.left = `${O.offsetLeft + O.clientWidth / 2}px`);
    });
  }), po(f, () => {
    t.show && i("close");
  });
  function P(O) {
    h.value = O, Object.keys(a.value.layers).forEach((b) => {
      T(b, O);
    });
  }
  function T(O, b) {
    var _a2;
    a.value.layers[O].visible = b, (_a2 = window.DrawViewer) == null ? void 0 : _a2.callMethod("setLayerVisible", { layerName: O, visible: b }), Ae.project.setDrawingLayerVisible(O, b);
  }
  return (O, b) => {
    const _ = $n, S = mo;
    return Ue(), Gt(S, { trigger: "manual", show: e.show }, { trigger: At(() => [Ve("span", { class: "absolute", ref_key: "triggerRef", ref: r }, null, 512)]), default: At(() => [Ve("div", { class: "overflow-y-auto h-500px", ref_key: "popoverRef", ref: f }, [Ve("div", Ip, [h.value ? (Ue(), Gt(_, { key: 0, size: "16", color: "#CACACA" }, { default: At(() => [wt(Bt(Na), { className: "cursor-pointer", onClick: b[0] || (b[0] = (R) => P(false)) })]), _: 1 })) : (Ue(), Gt(_, { key: 1, size: "16", color: "#CACACA" }, { default: At(() => [wt(Bt(Ua), { className: "cursor-pointer", onClick: b[1] || (b[1] = (R) => P(true)) })]), _: 1 })), b[2] || (b[2] = Ve("span", { className: "ml-5px" }, "\u5168\u90E8\u56FE\u5C42", -1))]), (Ue(true), Ze(Kn, null, Ei(Object.keys(Bt(a).layers), (R) => (Ue(), Ze("div", { key: R, className: "flex items-center mt-10px" }, [Bt(a).layers[R].visible ? (Ue(), Gt(_, { key: 0, size: "16", color: "#CACACA" }, { default: At(() => [wt(Bt(Na), { className: "cursor-pointer", onClick: (U) => T(R, false) }, null, 8, ["onClick"])]), _: 2 }, 1024)) : (Ue(), Gt(_, { key: 1, size: "16", color: "#CACACA" }, { default: At(() => [wt(Bt(Ua), { className: "cursor-pointer", onClick: (U) => T(R, true) }, null, 8, ["onClick"])]), _: 2 }, 1024)), Ve("div", { className: "w-15px h-15px mx-5px", style: no({ backgroundColor: Bt(yp)(Bt(a).layers[R].color) }) }, null, 4), Ve("span", Up, Mi(Bt(a).layers[R].name), 1)]))), 128))], 512)]), _: 1 }, 8, ["show"]);
  };
} }), Op = { class: "drawing-tool-bar" }, Fp = tt({ __name: "CAD", setup(e) {
  var _a2;
  const n = qn("drawingInfo"), t = kn(() => [{ key: "reset", name: dt("drawing.toolbar.Reset"), icon: Or, active: false, disabled: false }, { key: "layers", name: dt("drawing.toolbar.Layer"), icon: sc, active: false, disabled: false }, { key: "mark", name: dt("drawing.toolbar['Add mark']"), icon: Fr, active: false, disabled: false }, { key: "delete", name: dt("drawing.toolbar.Delete"), icon: Br, active: false, disabled: true }]), i = mt(false), a = mt(((_a2 = window.DrawViewer) == null ? void 0 : _a2.rectColor) || "#15FF00"), r = mt(false);
  Ln(() => {
    Je.useAddSignal("drawingMarkDone", T);
  }), Yn(() => {
    Je.useRemoveSignal("drawingMarkDone", T);
  });
  function f(b) {
    var _a3, _b, _c2, _d2, _e, _f2;
    if (!b.disabled) switch (b.key) {
      case "reset":
        (_a3 = window.DrawViewer) == null ? void 0 : _a3.callMethod("resetCamera");
        break;
      case "layers":
        i.value = !b.active, b.active = !b.active;
        break;
      case "mark":
        b.active = !b.active, b.active ? P(b) : (_b = window.DrawViewer) == null ? void 0 : _b.exitRect();
        break;
      case "colorPicker":
        if (r.value) return;
        ((_c2 = window.DrawViewer) == null ? void 0 : _c2.selectRectIndex) === -1 ? (_d2 = window.$message) == null ? void 0 : _d2.warning(dt("drawing['Select the mark whose color you want to change!']")) : (a.value = (_e = window.DrawViewer) == null ? void 0 : _e.selectRectColor, r.value = true);
        break;
      case "delete":
        (_f2 = window.DrawViewer) == null ? void 0 : _f2.deleteRect();
        break;
    }
  }
  function h() {
    i.value = false;
    const b = t.value.find((_) => _.key === "layers");
    b && (b.active = false);
  }
  function P(b) {
    var _a3, _b, _c2, _d2, _e;
    const _ = Ae.selected;
    if (!_) {
      (_a3 = window.$message) == null ? void 0 : _a3.warning(dt("drawing['Please select the model you want to tag']")), b.active = false;
      return;
    }
    console.log(`\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680}\u{1F680} ~ \x1B[32mCAD.vue:\x1B[34m102\x1B[0m
`, "drawingInfo.value.markList =", n.value.markList);
    for (const S of n.value.markList) if (S.modelUuid === _.uuid) {
      (_b = window.$message) == null ? void 0 : _b.warning(dt("drawing['The current model has been tagged']")), b.active = false, (_c2 = window.DrawViewer) == null ? void 0 : _c2.selectRect(_.uuid);
      return;
    }
    (_d2 = window.DrawViewer) == null ? void 0 : _d2.callMethod("callModuleMethod", { moduleName: "drawRect", methodName: "addRect", modelUuid: _.uuid }), (_e = window.$message) == null ? void 0 : _e.info(dt("drawing['Left-drag to add a mark']"));
  }
  function T(b, _) {
    switch (b) {
      case "add":
        const S = t.value.find((R) => R.key === "mark");
        S && (S.active = false);
        break;
    }
  }
  function O(b) {
    var _a3;
    (_a3 = window.DrawViewer) == null ? void 0 : _a3.setRectColor(b);
  }
  return (b, _) => {
    const S = $n, R = sr, U = lr, d = or;
    return Ue(), Ze("div", Op, [(Ue(true), Ze(Kn, null, Ei(t.value, (c) => (Ue(), Gt(U, { trigger: "hover", placement: "bottom", key: c.name }, { trigger: At(() => [wt(R, { quaternary: "", type: c.active ? "primary" : "default", disabled: c.disabled, size: "small", onClick: (m) => f(c), id: "drawing-tool-bar-" + c.key }, { icon: At(() => [wt(S, null, { default: At(() => [(Ue(), Gt(rr(c.icon)))]), _: 2 }, 1024)]), _: 2 }, 1032, ["type", "disabled", "onClick", "id"])]), default: At(() => [xi(" " + Mi(c.name), 1)]), _: 2 }, 1024))), 128)), wt(d, { placement: "top-start", size: "small", show: r.value, "onUpdate:show": _[0] || (_[0] = (c) => r.value = c), value: a.value, "onUpdate:value": [_[1] || (_[1] = (c) => a.value = c), O], "show-alpha": false, modes: ["hex"] }, null, 8, ["show", "value"]), wt(Np, { show: i.value, "onUpdate:show": _[2] || (_[2] = (c) => i.value = c), onClose: h }, null, 8, ["show"])]);
  };
} }), Bp = tt({ __name: "Drawing", setup(e) {
  ao((_) => ({ v4320874e: t.value, v666b1bd3: i.value }));
  const n = go(), t = kn(() => n.value.baseColor), i = kn(() => n.value.borderColor), a = qn("drawingInfo"), r = mt(), f = mt(), h = mt(true);
  function P(_) {
    return _.preventDefault(), false;
  }
  function T(_, S) {
    let R;
    function U() {
      var _a2, _b, _c2;
      const m = new co(R, _, S.offsetWidth, S.offsetHeight, () => {
        h.value = false, window.DrawViewer = m;
      });
      if ((_b = (_a2 = R.tables) == null ? void 0 : _a2.layer) == null ? void 0 : _b.layers) {
        const E = (_c2 = ct.getKey("cad")) == null ? void 0 : _c2.bgColor;
        if (E) {
          const v = Number(E), w = v === 0 ? 16777215 : 0, x = R.tables.layer.layers;
          Object.keys(x).forEach((l) => {
            x[l].color === v && (x[l].color = w);
          });
        }
        a.value.layers = R.tables.layer.layers;
      }
    }
    let d = window.$notification.info({ title: window.$t("drawing['Get the drawing data']") + "...", content: window.$t("other.Loading") + "...", closable: false });
    const c = new lo();
    fetch(a.value.imgSrc).then((m) => m.text()).then((m) => {
      d.content = window.$t("scene['Parsing to editor']"), R = c.parse(m), U(), setTimeout(() => {
        d.destroy();
      }, 800);
    });
  }
  async function O() {
    if (!a.value.imgSrc) return;
    let _ = f.value;
    const S = r.value;
    if (a.value.isCad) T(_, S);
    else {
      let R = new Image();
      R.src = a.value.imgSrc, R.onload = () => {
        const U = r.value.offsetHeight;
        _.height = U, _.width = R.width * (U / R.height), _.style.backgroundImage = `url(${a.value.imgSrc})`, _.style.backgroundRepeat = "no-repeat", _.style.backgroundPosition = "top left", _.style.backgroundSize = "100% 100%", a.value.imgInfo = { width: _.width, height: _.height }, window.DrawViewer = new Pp(_, S), h.value = false;
      };
    }
  }
  function b(_) {
    var _a2;
    !_ || !window.DrawViewer || ((_a2 = window.DrawViewer) == null ? void 0 : _a2.selectRect(_.uuid));
  }
  return io(() => a.value.imgSrc, async () => {
    var _a2;
    if (!f.value) return;
    const _ = document.createElement("canvas");
    (_a2 = window.DrawViewer) == null ? void 0 : _a2.dispose(), f.value.remove(), f.value = null, r.value.append(_), f.value = _, await O();
  }), Ln(async () => {
    await Ti(), await O(), Je.useAddSignal("objectSelected", b);
  }), Yn(() => {
    var _a2;
    Je.useRemoveSignal("objectSelected", b), (_a2 = window.DrawViewer) == null ? void 0 : _a2.dispose(), window.DrawViewer = void 0;
  }), (_, S) => {
    var _a2;
    const R = _o;
    return Ue(), Ze("div", { id: "drawing", class: "!w-full !h-full", onContextmenu: P }, [wt(R, { show: h.value }, { description: At(() => [...S[0] || (S[0] = [xi("\u52A0\u8F7D\u4E2D...", -1)])]), default: At(() => [Ve("div", { class: "drawing-container", ref_key: "containerRef", ref: r }, [Ve("canvas", { ref_key: "canvasRef", ref: f }, null, 512)], 512)]), _: 1 }, 8, ["show"]), ((_a2 = Bt(a)) == null ? void 0 : _a2.isCad) ? (Ue(), Gt(Fp, { key: 1 })) : (Ue(), Gt(Dp, { key: 0 }))], 32);
  };
} }), Qp = Ri(Bp, [["__scopeId", "data-v-50b77225"]]), Gp = tt({ __name: "EsContextmenu", props: { options: { default: [] } }, emits: ["select"], setup(e, { expose: n, emit: t }) {
  const i = t, a = ro(), r = mt(false), f = mt(0), h = mt(0);
  function P() {
    r.value = false;
  }
  function T(b) {
    i("select", b), r.value = false;
  }
  function O(b, _) {
    f.value = b, h.value = _, r.value = true;
  }
  return n({ show: O }), (b, _) => {
    const S = vo;
    return Ue(), Gt(S, oo(Bt(a), { x: f.value, y: h.value, options: e.options, show: r.value, "on-clickoutside": P, onSelect: T }), null, 16, ["x", "y", "options", "show"]);
  };
} }), Hp = tt({ __name: "SceneTree", setup(e) {
  const n = mt(), t = mt(""), i = mt([{ label: window.$cpt("core.editor['Default Camera']"), key: 0, isLeaf: true, disabled: false, prefix: P("PerspectiveCamera") }, { label: window.$cpt("core.editor['Default Scene']"), key: 1, isLeaf: true, disabled: false, prefix: P("Scene") }]), a = mt([]), r = mt([]);
  function f(m) {
    var _a2;
    if (m !== null && m.parent !== null) {
      let E = function(v) {
        v.parent.id !== Ae.scene.id && (r.value.push(v.parent.id), E(v.parent));
      };
      a.value = [m.id], r.value = [Ae.scene.id], E(m), (_a2 = n.value) == null ? void 0 : _a2.scrollTo({ key: m.id });
    } else a.value = [];
  }
  function h() {
    const m = Ae.camera, E = Ae.scene, v = [];
    v.push({ label: window.$cpt("core.editor['Default Camera']"), key: m.id, isLeaf: true, disabled: Ae.locked && Ae.locked.uuid !== m.uuid, prefix: P(m.type) });
    const w = Ae.locked && Ae.locked.uuid !== E.uuid;
    v.push({ label: window.$cpt("core.editor['Default Scene']"), key: E.id, isLeaf: false, disabled: w, prefix: P(E.type), children: l(E, w) }), r.value.length === 0 && (r.value = [E.id]);
    function x(p, Y = true) {
      const L = { label: ci(p.name), key: p.id, isLeaf: p.children.length === 0, disabled: Ae.locked ? Y : false, prefix: P(p.type) };
      if (L.isLeaf || (L.children = l(p, Y)), p.isMesh) {
        const N = p.geometry, z = p.material;
        L.suffix = () => qt("div", { class: "ml-4 text-12px" }, [qt(Vi, { dot: true, type: "success" }, {}), qt(ki, { class: "!max-w-100px" }, { default: () => qt("span", { class: "ml-1 mr-2" }, { default: () => ci(N.name) }) }), qt(Vi, { dot: true, type: "warning" }, {}), qt(ki, { class: "!max-w-100px" }, { default: () => qt("span", { class: "ml-1 mr-2" }, { default: () => ci(wp(z)) }) })]);
      }
      return L;
    }
    function l(p, Y = true) {
      const L = [];
      if (p.ignore) return L;
      for (let N = 0, z = p.children.length; N < z; N++) {
        let q = Y;
        const C = p.children[N];
        C.ignore || (q && (q = Ae.locked && Ae.locked.uuid !== C.uuid), L.push(x(C, q)));
      }
      return L;
    }
    Ae.selected !== null && (a.value = [Ae.selected.id]), i.value = v;
  }
  function P(m) {
    const E = (v) => qt($n, { size: 16 }, { default: () => qt(v) });
    switch (m) {
      case "PerspectiveCamera":
      case "OrthographicCamera":
        return () => E(js);
      case "Light":
      case "AmbientLight":
      case "DirectionalLight":
      case "HemisphereLight":
      case "PointLight":
      case "SpotLight":
      case "RectAreaLight":
        return () => E(Ml);
      case "Scene":
        return () => E(Fl);
      case "Group":
        return () => E(cl);
      case "Mesh":
      case "SkinnedMesh":
        return () => E(Ia);
      case "BatchedMesh":
      case "InstancedMesh":
        return () => E(Ys);
      case "Line":
      case "LineLoop":
      case "LineSegments":
        return () => E(tl);
      case "Points":
        return () => E(Il);
      case "Bone":
        return () => E(rl);
      case "Skeleton":
        return () => E(Wl);
      case "Sprite":
        return () => E(vl);
      case "Particle":
        return () => E(hl);
      case "Billboard":
        return () => E(Xs);
      case "HtmlPanel":
      case "HtmlSprite":
        return () => E(Pl);
      default:
        return () => E(Ia);
    }
  }
  function T(m, E, v) {
    v === null && (v = void 0);
    let w = false;
    m.traverse(function(x) {
      x === E && (w = true);
    }), !w && Ae.execute(new ho(m, E, v));
  }
  function O({ node: m, dragNode: E, dropPosition: v }) {
    var _a2, _b;
    if (m.label === window.$t("core.editor['Default Camera']") || m.label === window.$t("core.editor['Default Scene']")) return;
    const w = Ae.scene.getObjectById(Number(m.key));
    if (!w) return;
    const x = Ae.scene.getObjectById(Number(E.key)), [l, p] = li(E, i.value);
    if (!(l === null || p === null)) {
      switch (l.splice(p, 1), v) {
        case "inside":
          m.children ? m.children.unshift(E) : (m.children = [E], m.isLeaf = false), T(x, w, null);
          break;
        case "before":
          const [Y, L] = li(m, i.value);
          if (Y === null || L === null) return;
          Y.splice(L, 0, E), T(x, w.parent, w);
          break;
        case "after":
          const [N, z] = li(m, i.value);
          if (N === null || z === null) return;
          N.splice(z + 1, 0, E), T(x, w.parent, (_b = w.parent) == null ? void 0 : _b.children[((_a2 = w.parent) == null ? void 0 : _a2.children.indexOf(w)) + 1]);
          break;
      }
      i.value = Array.from(i.value);
    }
  }
  function b({ dropPosition: m, node: E }) {
    if (m === "inside") {
      const v = Ae.scene.getObjectById(Number(E.key));
      if ((v == null ? void 0 : v.type) !== "Group" && (v == null ? void 0 : v.type) !== "Scene") return false;
    }
    return true;
  }
  function _(m, E, v) {
    a.value = m, v.action === "select" ? Ae.selectById(m[0]) : Ae.deselect();
  }
  function S({ option: m }) {
    return { onContextmenu(E) {
      var _a2;
      E.preventDefault(), ![Ae.camera.id, Ae.scene.id].includes(m.key) && ((_a2 = R.value) == null ? void 0 : _a2.show(E.clientX, E.clientY), d.value = m);
    } };
  }
  const R = mt(), U = [{ label: dt("other.Focus"), key: "focus" }], d = mt(null);
  function c(m) {
    var _a2;
    if (!d) return;
    const E = Ae.scene.getObjectById((_a2 = d.value) == null ? void 0 : _a2.key);
    if (E) switch (m) {
      case "focus":
        Ae.focus(E);
        break;
      case "delete":
        E.parent !== null && Ae.execute(new uo(E));
        break;
      case "clone":
        const w = Ae.cloneObject(E);
        Ae.execute(new fo(w));
        break;
    }
  }
  return Ln(async () => {
    Je.useAddOnceSignal("viewerInitCompleted", (m) => {
      var _a2;
      ((_a2 = m.edit) == null ? void 0 : _a2.enabled) && U.push({ label: dt("home.Delete"), key: "delete" }, { label: dt("layout.header.Clone"), key: "clone" });
    }), await Ti(), h(), Je.useAddSignal("sceneCleared", h), Je.useAddSignal("sceneTreeChange", h), Je.useAddSignal("objectAdded", h), Je.useAddSignal("objectRemoved", h), Je.useAddSignal("objectSelected", f), Je.useAddSignal("objectLocked", h), Je.useAddSignal("objectUnlocked", h);
  }), Yn(() => {
    Je.useRemoveSignal("sceneCleared", h), Je.useRemoveSignal("sceneTreeChange", h), Je.useRemoveSignal("objectAdded", h), Je.useRemoveSignal("objectRemoved", h), Je.useRemoveSignal("objectSelected", f), Je.useRemoveSignal("objectLocked", h), Je.useRemoveSignal("objectUnlocked", h);
  }), (m, E) => {
    const v = So, w = Eo;
    return Ue(), Ze(Kn, null, [wt(v, { value: t.value, "onUpdate:value": E[0] || (E[0] = (x) => t.value = x), placeholder: Bt(dt)("layout.sider.scene.Search") }, null, 8, ["value", "placeholder"]), wt(w, { ref_key: "sceneTreeRef", ref: n, "virtual-scroll": "", pattern: t.value, data: i.value, "selected-keys": a.value, "onUpdate:selectedKeys": [E[1] || (E[1] = (x) => a.value = x), _], "show-irrelevant-nodes": false, "expanded-keys": r.value, "onUpdate:expandedKeys": E[2] || (E[2] = (x) => r.value = x), draggable: "", "allow-drop": b, "node-props": S, onDrop: O, "block-line": "" }, null, 8, ["pattern", "data", "selected-keys", "expanded-keys"]), wt(Gp, { ref_key: "contextmenuRef", ref: R, placement: "right-start", trigger: "manual", size: "small", options: U, onSelect: c }, null, 512)], 64);
  };
} }), Jp = Ri(Hp, [["__scopeId", "data-v-d0ae8c26"]]), Vp = { key: 0, class: "w-full h-full flex flex-col justify-center items-center bg-#1D82B8 relative z-9999" }, kp = tt({ __name: "EsCubeLoading", props: { visible: { type: Boolean, default: false } }, setup(e) {
  return (n, t) => e.visible ? (Ue(), Ze("div", Vp, [...t[0] || (t[0] = [Sn('<div class="es-folding-cube bg-#fff" data-v-780524a6><div class="es-cube1 es-cube" data-v-780524a6></div><div class="es-cube2 es-cube" data-v-780524a6></div><div class="es-cube4 es-cube" data-v-780524a6></div><div class="es-cube3 es-cube" data-v-780524a6></div></div>', 1)])])) : so("", true);
} }), em = Ri(kp, [["__scopeId", "data-v-780524a6"]]);
export {
  ct as C,
  Qp as D,
  em as E,
  hl as H,
  vl as I,
  Pl as L,
  Jp as S,
  up as W,
  Gp as _,
  tl as a,
  jp as c,
  qp as i,
  Zp as r,
  $p as s
};

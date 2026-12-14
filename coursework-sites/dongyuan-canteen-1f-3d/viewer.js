import { GLTFLoader } from "./libs/three.js/loaders/GLTFLoader.js";

const status = document.querySelector("#status");
const renderArea = document.querySelector("#potree_render_area");
const buttons = { orbit: document.querySelector("#orbit"), top: document.querySelector("#top") };
const layers = [
  ["floor", "地坪与台阶", "#ded7c6"],
  ["walls", "墙体与立柱", "#e9e5d6"],
  ["openings", "门窗与隔断", "#80a9a7"],
  ["furniture", "餐区家具", "#ac7651"],
  ["equipment", "厨房与餐饮设施", "#95a59e"],
  ["ceiling", "天花轮廓", "#b9cdc5", false],
];

async function loadModel() {
  const viewer = new Potree.Viewer(renderArea);
  viewer.setControls(viewer.orbitControls);
  viewer.setEDLEnabled(false);
  viewer.setBackground(null);
  viewer.setFOV(43);
  viewer.renderer.setClearColor(0xeaf0ea, 0);

  const gltf = await new GLTFLoader().loadAsync("model.glb");
  const model = gltf.scene;
  model.rotation.x = Math.PI / 2;
  viewer.scene.scene.add(model);
  model.updateMatrixWorld(true);

  const fill = new THREE.HemisphereLight(0xfafcff, 0x9baba8, 0.88);
  const sun = new THREE.DirectionalLight(0xfff9ee, 0.67);
  sun.position.set(-25, -30, 65);
  viewer.scene.scene.add(fill, sun);

  const bounds = new THREE.Box3().setFromObject(model);
  const center = bounds.getCenter(new THREE.Vector3());
  const size = bounds.getSize(new THREE.Vector3());
  center.z = Math.min(center.z, 0.8);
  function setView(mode) {
    const aspect = renderArea.clientWidth / Math.max(1, renderArea.clientHeight);
    const distance = Math.max(size.x / Math.max(aspect, 0.4), size.y, size.x * 0.7) * 1.48;
    const view = viewer.scene.view;
    if (mode === "top") {
      view.position.set(center.x, center.y - 0.001, center.z + distance);
      viewer.setCameraMode(Potree.CameraMode.ORTHOGRAPHIC);
    } else {
      view.position.set(center.x + distance * 0.32, center.y - distance * 0.57, center.z + distance * 0.85);
      viewer.setCameraMode(Potree.CameraMode.PERSPECTIVE);
    }
    view.lookAt(center);
    if (mode === "top") view.radius = Math.max(size.x, size.y * aspect) * 0.59;
    viewer.setMoveSpeed(Math.max(size.x, size.y) / 4);
    Object.entries(buttons).forEach(([key, element]) => element.setAttribute("aria-pressed", String(key === mode)));
  }

  for (const [id, label, color, initiallyVisible = true] of layers) {
    const object = model.getObjectByName(id);
    if (!object) continue;
    const row = document.createElement("label");
    row.className = "layer";
    const toggle = document.createElement("input");
    toggle.type = "checkbox";
    toggle.checked = initiallyVisible;
    object.visible = initiallyVisible;
    toggle.addEventListener("change", () => { object.visible = toggle.checked; });
    const swatch = document.createElement("span");
    swatch.className = "swatch";
    swatch.style.setProperty("--swatch", color);
    row.append(toggle, swatch, document.createTextNode(label));
    document.querySelector("#layers").append(row);
  }
  buttons.orbit.addEventListener("click", () => setView("orbit"));
  buttons.top.addEventListener("click", () => setView("top"));
  document.querySelector("#reset").addEventListener("click", () => setView("orbit"));
  setView("orbit");
  status.hidden = true;
  document.body.dataset.loaded = "true";
}

loadModel().catch((error) => {
  console.error(error);
  status.textContent = "模型加载失败。请用启动脚本打开，并确认浏览器支持 WebGL。";
});

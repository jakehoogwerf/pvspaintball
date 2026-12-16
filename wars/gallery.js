import * as T from "three";
import { cast } from "./sculpt.js";
import { model } from "./models.js";

// One small reusable stage. Cache the stills, never a WebGL context per card.
let studio;
const images = new Map();
function setup() {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1.36, 1.36, 1.36, -1.36, 0.1, 30);
  camera.position.set(0, 1.75, 7);
  camera.lookAt(0, 0.9, 0);
  const sun = new T.DirectionalLight(0xffefd2, 2.4);
  sun.position.set(-4, 8, 6);
  scene.add(sun, new T.HemisphereLight(0xfffaff, 0x968bc4, 2));
  return { renderer, scene, camera, actors: cast(scene, model) };
}
function paint(canvas, id, team, angle, detail) {
  const { renderer, scene, camera, actors } = (studio ??= setup());
  const size = canvas.width;
  if (renderer.domElement.width !== size) renderer.setSize(size, size, false);
  actors.start();
  actors.render(
    id,
    detail,
    new T.Matrix4().makeRotationY(angle),
    team ? 0xed4863 : 0x3aa8ff,
    { t: 0 },
    0,
  );
  actors.flush();
  renderer.render(scene, camera);
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, size, size);
  ctx.drawImage(renderer.domElement, 0, 0);
}
export function portraits(root, team) {
  const jobs = [...root.querySelectorAll("[data-model]")];
  function next() {
    const el = jobs.shift();
    if (!el?.isConnected) return;
    const id = +el.dataset.model,
      key = id + 100 * team;
    if (!images.has(key)) {
      const c = document.createElement("canvas");
      c.width = c.height = 112;
      paint(c, id, team, 0.43, 1);
      images.set(key, c);
    }
    el.getContext("2d").drawImage(images.get(key), 0, 0);
    if (jobs.length) requestAnimationFrame(next);
  }
  requestAnimationFrame(next);
}
export function turntable(c, id, team) {
  let angle = 0.42,
    last;
  const render = () => paint(c, id, team, angle, 2);
  c.onpointerdown = (e) => {
    last = e.clientX;
    c.setPointerCapture(e.pointerId);
  };
  c.onlostpointercapture = () => (last = undefined);
  c.onpointermove = (e) => {
    if (last === undefined) return;
    angle += (e.clientX - last) * 0.014;
    last = e.clientX;
    render();
  };
  c.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      angle += e.key === "ArrowLeft" ? -0.2 : 0.2;
      render();
    }
  };
  render();
  c.focus();
}

/* global AFRAME */

(function () {
  if (!window.AFRAME) return;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  window.addEventListener("DOMContentLoaded", () => {
    const scene = document.querySelector("#scene");
    const model = document.querySelector("#model");
    if (!scene || !model) return;

    const base = {
      position: model.object3D.position.clone(),
      rotation: model.object3D.rotation.clone(),
      scale: model.object3D.scale.clone(),
    };

    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onDown = (e) => {
      if (e.button !== 0) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      if (e.shiftKey) {
        model.object3D.position.x += dx * 0.01;
        model.object3D.position.y -= dy * 0.01;
      } else {
        model.object3D.rotation.y += dx * 0.01;
        model.object3D.rotation.x = clamp(model.object3D.rotation.x + dy * 0.01, -Math.PI / 2, Math.PI / 2);
      }
    };

    const onUp = () => {
      dragging = false;
    };

    const onWheel = (e) => {
      if (e.ctrlKey) return;
      e.preventDefault();
      const current = model.object3D.scale.x || 1;
      const next = clamp(current * (1 - e.deltaY * 0.001), 0.1, 10);
      model.object3D.scale.setScalar(next);
    };

    const onDblClick = () => {
      model.object3D.position.copy(base.position);
      model.object3D.rotation.copy(base.rotation);
      model.object3D.scale.copy(base.scale);
    };

    const bind = () => {
      const canvas = scene.canvas;
      if (!canvas) return;
      canvas.addEventListener("pointerdown", onDown);
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("dblclick", onDblClick);
    };

    if (scene.hasLoaded) bind();
    else scene.addEventListener("loaded", bind, { once: true });
  });
})();

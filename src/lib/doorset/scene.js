// @ts-nocheck
import { gapLabelsOnScreen } from './build/gapMarkers.js';
import { createViewport } from './viewport.js';
import { createDoorsetModel } from './doorsetModel.js';
import { createCameraRig } from './cameraRig.js';
import { createClosingAction } from './closing.js';
import { createRenderLoop } from './renderLoop.js';
import { doorsetControls } from './sceneControls.js';

/** @typedef {{ onLabels?: (labels: { key: string, label: string, x: number, y: number }[]) => void, onClosing?: (progress: { seconds: number, isClosed: boolean }) => void }} SceneListeners */

/** @param {ReturnType<typeof createViewport>} viewport @param {ReturnType<typeof createDoorsetModel>} model @param {HTMLCanvasElement} canvas @param {SceneListeners['onLabels']} onLabels */
function reportGapLabels({ camera }, { gapMarkers }, canvas, onLabels) {
  if (!gapMarkers.visible || !onLabels) return;
  onLabels(gapLabelsOnScreen(camera, canvas.clientWidth, canvas.clientHeight));
}

/** @param {HTMLCanvasElement} canvas @param {SceneListeners} listeners */
export function createDoorsetScene(canvas, listeners = {}) {
  const viewport = createViewport(canvas);
  const model = createDoorsetModel();
  viewport.scene.add(model.group);
  const rig = createCameraRig(canvas, viewport.camera, model);
  const closingAction = createClosingAction(listeners.onClosing);

  function drawFrame() {
    const shownExplode = model.animate(closingAction.angleNow(performance.now()));
    rig.widen(shownExplode);
    rig.follow();
    rig.step();
    viewport.draw();
    reportGapLabels(viewport, model, canvas, listeners.onLabels);
  }

  const loop = createRenderLoop(drawFrame);
  viewport.resize();
  loop.start();
  return doorsetControls({ viewport, model, rig, closingAction, loop });
}

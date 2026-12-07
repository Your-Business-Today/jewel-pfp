// @ts-nocheck

const gapsView = { turn: 0, tilt: 0.05 };

/**
 * @param {{
 *   viewport: ReturnType<typeof import('./viewport.js').createViewport>,
 *   model: ReturnType<typeof import('./doorsetModel.js').createDoorsetModel>,
 *   rig: ReturnType<typeof import('./cameraRig.js').createCameraRig>,
 *   closingAction: ReturnType<typeof import('./closing.js').createClosingAction>,
 *   loop: ReturnType<typeof import('./renderLoop.js').createRenderLoop>
 * }} scene
 */
export function doorsetControls({ viewport, model, rig, closingAction, loop }) {
  return {
    resize: viewport.resize,
    partAt: rig.partAt,
    drag: rig.drag,
    setChoices: model.setChoices,
    setExplode: model.setExplode,
    choose: (/** @type {string} */ key) => {
      model.choose(key);
      rig.choose(key);
    },
    startClosing: () => closingAction.start(performance.now()),
    holdOpen: (/** @type {boolean} */ isOpen) => closingAction.hold(isOpen),
    setGapsShown: (/** @type {boolean} */ isShown) => {
      model.showGaps(isShown);
      if (isShown) rig.lookFrom(gapsView);
    },
    destroy: () => {
      loop.stop();
      viewport.destroy();
    }
  };
}

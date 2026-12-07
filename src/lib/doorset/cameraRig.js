// @ts-nocheck
import { createOrbit } from './orbit.js';
import { createPicker } from './picker.js';
import { createFocus } from './focus.js';

/** @param {HTMLCanvasElement} canvas @param {import('three').PerspectiveCamera} camera @param {ReturnType<typeof import('./doorsetModel.js').createDoorsetModel>} model */
export function createCameraRig(canvas, camera, model) {
  const orbit = createOrbit(camera);
  const picker = createPicker(canvas, camera, model.group);
  const focus = createFocus(orbit, model.parts);
  return { ...orbit, partAt: picker.partAt, choose: focus.choose, follow: focus.follow };
}

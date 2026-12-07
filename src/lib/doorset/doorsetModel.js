// @ts-nocheck
import * as THREE from 'three';
import { buildDoorset } from './assembly.js';
import { explodeParts, showChoices } from './parts.js';
import { highlightParts } from './highlight.js';
import { doorTypes } from './doorTypes.js';
import { sealConfigurations } from './seals.js';
import { buildGapMarkers } from './build/gapMarkers.js';
import { swingParts } from './swing.js';

const explodeEase = 0.1;

export function createDoorsetModel() {
  const parts = buildDoorset();
  showChoices(parts, { doorType: doorTypes.flush, sealConfiguration: sealConfigurations.twoIntumescent });
  const group = new THREE.Group();
  parts.forEach((part) => group.add(part.group));
  const gapMarkers = buildGapMarkers();
  group.add(gapMarkers);
  const state = { explode: 0, shownExplode: 0, chosen: '' };

  /** @param {number} swingAngle */
  function animate(swingAngle) {
    state.shownExplode += (state.explode - state.shownExplode) * explodeEase;
    explodeParts(parts, state.shownExplode);
    swingParts(parts, swingAngle);
    highlightParts(parts, state.chosen);
    return state.shownExplode;
  }

  return {
    parts,
    group,
    gapMarkers,
    animate,
    choose: (/** @type {string} */ key) => (state.chosen = key),
    showGaps: (/** @type {boolean} */ isShown) => (gapMarkers.visible = isShown),
    setChoices: (/** @type {{ doorType: number, sealConfiguration: string }} */ choices) => showChoices(parts, choices),
    setExplode: (/** @type {number} */ amount) => (state.explode = amount)
  };
}

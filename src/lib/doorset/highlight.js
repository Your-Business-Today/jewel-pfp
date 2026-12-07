// @ts-nocheck
import { markerColours, palette } from './palette.js';

const glowWhenChosen = 0.35;
const fadedOpacity = 0.15;
const easeRate = 0.15;

/** @typedef {import('./parts.js').DoorPart} DoorPart */

/**
 * @param {DoorPart[]} parts
 * @param {string} chosenKey
 */
export function highlightParts(parts, chosenKey) {
  const isLookingInside = parts.some((part) => part.key === chosenKey && part.isBuried);
  for (const part of parts) {
    const isChosen = part.key === chosenKey;
    const isFaded = isLookingInside && !isChosen;
    for (const mesh of part.meshes) paintMesh(mesh, isChosen, isFaded);
  }
}

/**
 * @param {import('three').Mesh} mesh
 * @param {boolean} isChosen
 * @param {boolean} isFaded
 */
function paintMesh(mesh, isChosen, isFaded) {
  const material = /** @type {import('three').MeshStandardMaterial} */ (mesh.material);
  const glow = isChosen ? glowWhenChosen : 0;
  material.emissive.setHex(isChosen ? palette.gold : palette.ink);
  material.emissiveIntensity += (glow - material.emissiveIntensity) * easeRate;
  const { userData } = mesh;
  const opacity = isFaded ? fadedOpacity : userData.opacity;
  material.opacity += (opacity - material.opacity) * easeRate;
  material.depthWrite = !isFaded;
  const { outline } = userData;
  if (outline) paintOutline(outline, isChosen);
}

/**
 * @param {import('three').LineSegments} outline
 * @param {boolean} isChosen
 */
function paintOutline({ material, userData }, isChosen) {
  const colour = isChosen ? markerColours.yellow : userData.colour;
  material.color.setHex(colour);
}

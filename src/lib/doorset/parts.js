// @ts-nocheck
import * as THREE from 'three';
import { everyDoorType } from './doorTypes.js';
import { everySealConfiguration } from './seals.js';

const easing = (/** @type {number} */ t) => t * t * (3 - 2 * t);
const clampToUnit = (/** @type {number} */ t) => Math.min(1, Math.max(0, t));

/**
 * @typedef {{ key: string, doorTypes: number[], sealConfigurations: string[], isBuried: boolean, group: THREE.Group, explode: THREE.Vector3, range: [number, number], meshes: THREE.Mesh[], add: (mesh: THREE.Mesh, x?: number, y?: number, z?: number) => THREE.Mesh }} DoorPart
 */

/**
 * @param {string} key
 * @param {[number, number, number]} explode
 * @param {[number, number]} range
 * @param {number[]} [doorTypes]
 * @returns {DoorPart}
 */
export function createPart(key, explode, range, doorTypes = everyDoorType) {
  const group = new THREE.Group();
  Object.assign(group.userData, { partKey: key });
  /** @type {THREE.Mesh[]} */
  const meshes = [];
  const add = (/** @type {THREE.Mesh} */ mesh, x = 0, y = 0, z = 0) => {
    if (x || y || z) mesh.position.set(x, y, z);
    Object.assign(mesh.userData, { partKey: key });
    group.add(mesh);
    meshes.push(mesh);
    return mesh;
  };
  return { key, doorTypes, sealConfigurations: everySealConfiguration, isBuried: false, group, explode: new THREE.Vector3(...explode), range, meshes, add };
}

/**
 * @param {DoorPart[]} parts
 * @param {number} progress
 */
export function explodeParts(parts, progress) {
  for (const part of parts) {
    const [start, end] = part.range;
    const isAnchor = end <= start;
    const share = isAnchor ? 0 : easing(clampToUnit((progress - start) / (end - start)));
    const { group, explode } = part;
    group.position.copy(explode).multiplyScalar(share);
  }
}

/**
 * @param {DoorPart} part
 * @param {{ doorType: number, sealConfiguration: string }} choices
 */
function suitsChoices({ doorTypes, sealConfigurations }, { doorType, sealConfiguration }) {
  return doorTypes.includes(doorType) && sealConfigurations.includes(sealConfiguration);
}

/**
 * @param {DoorPart[]} parts
 * @param {{ doorType: number, sealConfiguration: string }} choices
 */
export function showChoices(parts, choices) {
  for (const part of parts) {
    const { group } = part;
    group.visible = suitsChoices(part, choices);
  }
}

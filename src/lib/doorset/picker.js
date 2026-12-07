// @ts-nocheck
import * as THREE from 'three';

/** @param {THREE.Object3D | null} object */
function isShown(object) {
  for (let node = object; node; node = node.parent) if (!node.visible) return false;
  return true;
}

/** @param {THREE.Intersection} hit */
function partKeyOf(hit) {
  const { userData } = hit.object;
  return userData.partKey;
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {THREE.Camera} camera
 * @param {THREE.Object3D} root
 */
export function createPicker(canvas, camera, root) {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  /** @param {number} clientX @param {number} clientY @returns {string} */
  function partAt(clientX, clientY) {
    const bounds = canvas.getBoundingClientRect();
    pointer.set(((clientX - bounds.left) / bounds.width) * 2 - 1, -((clientY - bounds.top) / bounds.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObject(root, true).filter((hit) => isShown(hit.object) && partKeyOf(hit));
    const [nearest] = hits;
    return nearest ? partKeyOf(nearest) : '';
  }

  return { partAt };
}

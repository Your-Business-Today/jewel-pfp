// @ts-nocheck
import * as THREE from 'three';

const ease = 0.08;
const dragSpeed = 0.006;
const tiltLimit = 1.2;
const minimumRadius = 0.6;
const focusDistance = 2.2;
const spreadDistance = 2.2;
const overviewRadius = 4.2;

/** @param {{ target: THREE.Vector3, radius: number, turn: number, tilt: number }} now @param {typeof now} aim @param {number} spread */
function easeTowards(now, aim, spread) {
  now.target.lerp(aim.target, ease);
  now.radius += (aim.radius + spread * spreadDistance - now.radius) * ease;
  now.turn += (aim.turn - now.turn) * ease;
  now.tilt += (aim.tilt - now.tilt) * ease;
}

/** @param {THREE.PerspectiveCamera} camera @param {{ target: THREE.Vector3, radius: number, turn: number, tilt: number }} view */
function placeCamera(camera, { target, radius, turn, tilt }) {
  const flat = radius * Math.cos(tilt);
  camera.position.set(target.x + flat * Math.sin(turn), target.y + radius * Math.sin(tilt), target.z + flat * Math.cos(turn));
  camera.lookAt(target);
}

/** @param {{ target: THREE.Vector3, radius: number }} aim @param {THREE.Box3} bounds */
function aimAt(aim, bounds) {
  const size = bounds.getSize(new THREE.Vector3()).length();
  bounds.getCenter(aim.target);
  aim.radius = Math.max(minimumRadius, size * focusDistance);
}

/** @param {{ turn: number, tilt: number }} aim @param {number} across @param {number} down */
function turnAim(aim, across, down) {
  aim.turn -= across * dragSpeed;
  aim.tilt = Math.min(tiltLimit, Math.max(-tiltLimit, aim.tilt + down * dragSpeed));
}

/** @param {THREE.PerspectiveCamera} camera */
export function createOrbit(camera) {
  const target = new THREE.Vector3(0, 1.05, 0);
  const aim = { target: target.clone(), radius: overviewRadius, turn: -0.5, tilt: 0.12 };
  const now = { target: target.clone(), radius: aim.radius, turn: aim.turn, tilt: aim.tilt };
  let spread = 0;

  function step() {
    easeTowards(now, aim, spread);
    placeCamera(camera, now);
  }

  function overview() {
    aim.target.copy(target);
    aim.radius = overviewRadius;
  }

  return {
    step,
    overview,
    focusOn: (/** @type {THREE.Box3} */ bounds) => aimAt(aim, bounds),
    drag: (/** @type {number} */ across, /** @type {number} */ down) => turnAim(aim, across, down),
    lookFrom: (/** @type {{ turn?: number, tilt?: number, radius?: number }} */ view) => {
      Object.assign(aim, view);
    },
    widen: (/** @type {number} */ amount) => {
      spread = amount;
    }
  };
}

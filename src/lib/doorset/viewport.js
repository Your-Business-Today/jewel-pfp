// @ts-nocheck
import * as THREE from 'three';
import { palette } from './palette.js';
import { addLighting, disposeOf } from './stage.js';

/** @param {HTMLCanvasElement} canvas */
export function createViewport(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(palette.ink, 1);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 40);
  addLighting(scene);

  function resize() {
    const width = canvas.clientWidth || 1;
    const height = canvas.clientHeight || 1;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  function destroy() {
    scene.traverse((object) => disposeOf(object));
    renderer.dispose();
  }

  return { scene, camera, resize, destroy, draw: () => renderer.render(scene, camera) };
}

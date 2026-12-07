/** @param {() => void} drawFrame */
export function createRenderLoop(drawFrame) {
  const loop = { frame: 0, isStopped: false };

  function tick() {
    if (loop.isStopped) return;
    loop.frame = requestAnimationFrame(tick);
    drawFrame();
  }

  function stop() {
    loop.isStopped = true;
    cancelAnimationFrame(loop.frame);
  }

  return { start: tick, stop };
}

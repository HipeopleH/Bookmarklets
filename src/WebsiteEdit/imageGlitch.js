/**
 * Image Glitch - Animates images around the screen in a glitchy pattern.
 */

function calculatePosition(R, index, params) {
  const { x1, y1, x2, y2, x3, y3, x4, y4, x5, y5 } = params;
  const left = Math.sin(R * x1 + index * x2 + x3) * x4 + x5;
  const top = Math.cos(R * y1 + index * y2 + y3) * y4 + y5;
  return { left, top };
}

function getDefaultParams() {
  return {
    x1: 0.1, y1: 0.05,
    x2: 0.25, y2: 0.24,
    x3: 1.6, y3: 0.24,
    x4: 300, y4: 200,
    x5: 300, y5: 200
  };
}

function applyGlitchFrame(images, R, params) {
  const p = params || getDefaultParams();
  const positions = [];

  for (var i = 0; i < images.length; i++) {
    const pos = calculatePosition(R, i, p);
    images[i].style.position = 'absolute';
    images[i].style.left = pos.left + "px";
    images[i].style.top = pos.top + "px";
    positions.push(pos);
  }

  return positions;
}

module.exports = { calculatePosition, getDefaultParams, applyGlitchFrame };

/**
 * Gravity - Simulates gravity on page elements.
 */

function getInitialPositions(elements) {
  const positions = [];
  for (var i = 0; i < elements.length; i++) {
    var rect = elements[i].getBoundingClientRect();
    positions.push({ x: rect.x, y: rect.y });
  }
  return positions;
}

function applyGravity(elements, gravityStrength) {
  const gravity = gravityStrength || 0.1;
  for (var i = 0; i < elements.length; i++) {
    var rect = elements[i].getBoundingClientRect();
    elements[i].style.top = (rect.y + gravity) + "px";
  }
}

function resetElementPosition(element, initialY) {
  element.style.top = initialY + "px";
}

function shouldReset(element, screenBottom) {
  var rect = element.getBoundingClientRect();
  return rect.bottom >= screenBottom;
}

module.exports = { getInitialPositions, applyGravity, resetElementPosition, shouldReset };

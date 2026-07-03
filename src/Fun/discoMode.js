/**
 * Disco Mode - Makes all elements flash random colors.
 */

const DISCO_COLORS = ["red", "orange", "yellow", "green", "blue", "purple", "pink"];

function getRandomColor(colors) {
  const palette = colors || DISCO_COLORS;
  return palette[Math.floor(Math.random() * palette.length)];
}

function applyColorToElements(doc, color) {
  const elements = doc.querySelectorAll("*");
  let count = 0;
  for (var i = 0; i < elements.length; i++) {
    elements[i].style.backgroundColor = color;
    count++;
  }
  return count;
}

function clearColors(doc) {
  const elements = doc.querySelectorAll("*");
  for (var i = 0; i < elements.length; i++) {
    elements[i].style.backgroundColor = "";
  }
  return elements.length;
}

module.exports = { getRandomColor, applyColorToElements, clearColors, DISCO_COLORS };

/**
 * Force Dark Mode - Inverts colors on the page to create a dark mode effect.
 */

function invertColor(colorString, type) {
  if (!colorString || !colorString.includes("(")) {
    return colorString || "";
  }

  const parts = colorString.split("(");
  const values = parts[1].split(")")[0].split(",");

  values.forEach(function(val, idx) {
    if (idx < 3) {
      values[idx] = (type === "color" && 255 - parseInt(val) < 50)
        ? 120
        : 255 - parseInt(val);
    }
  });

  return parts[0] + "(" + values.join(",") + ")";
}

function applyDarkMode(doc) {
  const elements = doc.querySelectorAll("*:not([invTouch])");
  let count = 0;

  elements.forEach(function(el) {
    const style = (doc.defaultView || window).getComputedStyle(el);
    el.style.backgroundColor = invertColor(style.backgroundColor, "back");
    el.style.color = invertColor(style.color, "color");
    el.setAttribute("invTouch", "true");
    count++;
  });

  return count;
}

module.exports = { invertColor, applyDarkMode };

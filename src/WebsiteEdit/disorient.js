/**
 * Disorient - Applies random rotation transforms to page elements.
 */

const VENDOR_PREFIXES = ['', '-ms-', '-webkit-', '-o-', '-moz-'];
const TARGET_SELECTORS = 'div,p,span,img,a,body';

function getRandomRotation() {
  return Math.floor(Math.random() * 3) - 1;
}

function applyDisorient(doc, selectors) {
  const targetSelectors = selectors || TARGET_SELECTORS;
  const elements = Array.prototype.slice.call(doc.querySelectorAll(targetSelectors));
  let count = 0;

  VENDOR_PREFIXES.forEach(function(prefix) {
    elements.forEach(function(el) {
      const deg = getRandomRotation();
      el.style[prefix + 'transform'] = 'rotate(' + deg + 'deg)';
      count++;
    });
  });

  return { elementsAffected: elements.length, transformsApplied: count };
}

module.exports = { getRandomRotation, applyDisorient, VENDOR_PREFIXES, TARGET_SELECTORS };

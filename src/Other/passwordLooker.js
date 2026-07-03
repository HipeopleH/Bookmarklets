/**
 * Password Looker - Reveals password fields by changing their type to text.
 */

function revealPasswords(doc) {
  const inputs = Array.prototype.slice.call(doc.querySelectorAll("input[type='password']"));
  inputs.forEach(function(el) {
    el.setAttribute('type', 'text');
  });
  return inputs.length;
}

module.exports = { revealPasswords };

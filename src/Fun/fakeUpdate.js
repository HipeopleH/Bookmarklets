/**
 * Fake Update - Creates a fake Chrome update dialog overlay.
 */

function createOverlay() {
  const overlay = {
    tagName: 'div',
    style: {
      position: 'fixed',
      top: '0',
      left: '0',
      width: '100%',
      height: '100%',
      background: '#FFFFFF',
      opacity: '0.95',
      zIndex: '9999999'
    }
  };
  return overlay;
}

function createDialog() {
  return {
    tagName: 'div',
    style: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '450px',
      padding: '20px',
      background: '#FFFFFF',
      border: '1px solid #333333',
      borderRadius: '5px',
      boxShadow: '0 0 10px rgba(0,0,0,0.5)',
      zIndex: '99999999'
    },
    title: 'Google Chrome Update',
    message: 'Your version of Google Chrome is outdated. Please click the button below to update now.',
    buttonText: 'Update Now',
    buttonUrl: 'https://google.com/chrome'
  };
}

function buildFakeUpdateDOM(doc) {
  var overlay = doc.createElement("div");
  overlay.style.position = "fixed";
  overlay.style.top = "0";
  overlay.style.left = "0";
  overlay.style.width = "100%";
  overlay.style.height = "100%";
  overlay.style.background = "#FFFFFF";
  overlay.style.opacity = "0.95";
  overlay.style.zIndex = "9999999";

  var dialog = doc.createElement("div");
  dialog.style.position = "absolute";
  dialog.style.top = "50%";
  dialog.style.left = "50%";
  dialog.style.transform = "translate(-50%, -50%)";
  dialog.style.width = "450px";
  dialog.style.padding = "20px";
  dialog.style.background = "#FFFFFF";
  dialog.style.border = "1px solid #333333";
  dialog.style.borderRadius = "5px";
  dialog.style.boxShadow = "0 0 10px rgba(0,0,0,0.5)";
  dialog.style.zIndex = "99999999";

  var title = doc.createElement("h1");
  title.innerHTML = "Google Chrome Update";
  title.style.marginTop = "0";
  title.style.textAlign = "center";
  dialog.appendChild(title);

  var message = doc.createElement("p");
  message.innerHTML = "Your version of Google Chrome is outdated. Please click the button below to update now.";
  message.style.margin = "20px 0";
  message.style.textAlign = "center";
  dialog.appendChild(message);

  var button = doc.createElement("button");
  button.innerHTML = "Update Now";
  button.style.background = "#0078D7";
  button.style.border = "none";
  button.style.color = "#FFFFFF";
  button.style.padding = "10px 20px";
  button.style.borderRadius = "5px";
  button.style.cursor = "pointer";
  dialog.appendChild(button);

  overlay.appendChild(dialog);
  doc.body.appendChild(overlay);

  return { overlay, dialog, title, message, button };
}

module.exports = { createOverlay, createDialog, buildFakeUpdateDOM };

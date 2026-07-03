javascript:(function() {
    var U = window.BookmarkletUtils;

    var overlay = U.createOverlay({
        background: "#FFFFFF",
        opacity: "0.95"
    });

    var dialog = U.createCenteredElement("div", {
        position: "absolute",
        width: "450px",
        padding: "20px",
        background: "#FFFFFF",
        border: "1px solid #333333",
        borderRadius: "5px",
        boxShadow: "0 0 10px rgba(0,0,0,0.5)",
        zIndex: "99999999"
    });

    var title = document.createElement("h1");
    title.innerHTML = "Google Chrome Update";
    U.applyStyles(title, { marginTop: "0", textAlign: "center" });
    dialog.appendChild(title);

    var message = document.createElement("p");
    message.innerHTML = "Your version of Google Chrome is outdated. Please click the button below to update now.";
    U.applyStyles(message, { margin: "20px 0", textAlign: "center" });
    dialog.appendChild(message);

    var button = document.createElement("button");
    button.innerHTML = "Update Now";
    U.applyStyles(button, {
        background: "#0078D7",
        border: "none",
        color: "#FFFFFF",
        padding: "10px 20px",
        borderRadius: "5px",
        cursor: "pointer"
    });
    button.addEventListener("click", function() {
        window.location.href = "https://google.com/chrome";
    });
    dialog.appendChild(button);

    overlay.appendChild(dialog);
})();

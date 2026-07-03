javascript:(function(){
    var U = window.BookmarkletUtils;

    U.injectCSS("body { font-family: 'Comic Sans MS', 'Marker Felt', fantasy; color: #ff0000; }");

    var message = U.createOverlay({
        background: "black",
        color: "white",
        fontSize: "60px",
        fontFamily: "Impact",
        textAlign: "center",
        paddingTop: "200px"
    });
    message.innerHTML = "Error: Page has been corrupted";

    U.forEachElement("img", function(img) {
        img.style.animation = "imageShift 2s infinite";
        img.style.animationTimingFunction = "ease-in-out";
    });

    U.forEachElement("*", function(el) {
        if (el.tagName !== "IMG") {
            el.style.animation = "spinAndBounce 1s infinite";
            el.style.animationTimingFunction = "ease-in-out";
        }
    });

    U.injectCSS(
        "@keyframes imageShift {" +
        "  0% { transform: translateX(0px); }" +
        "  50% { transform: translateX(20px); }" +
        "  100% { transform: translateX(0px); }" +
        "}" +
        "@keyframes spinAndBounce {" +
        "  0% { transform: rotate(0deg) scale(1); }" +
        "  50% { transform: rotate(180deg) scale(1.2); }" +
        "  100% { transform: rotate(360deg) scale(1); }" +
        "}"
    );
})();

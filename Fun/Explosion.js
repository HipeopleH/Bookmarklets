javascript:(function() {
    var U = window.BookmarkletUtils;
    var countdown = 3;
    var gifUrl = "https://i.gifer.com/origin/a0/a07ad08920f303f655251b1a0b353b86_w200.gif";

    var countdownEl = U.createCenteredElement("div", {
        fontSize: "4rem",
        color: "white",
        textShadow: "1px 1px black"
    });
    countdownEl.innerHTML = countdown;
    document.body.appendChild(countdownEl);

    var countdownInterval = setInterval(function() {
        countdown--;
        countdownEl.innerHTML = countdown;
        if (countdown <= 0) {
            clearInterval(countdownInterval);
            document.body.removeChild(countdownEl);
            explode();
        }
    }, 1000);

    function explode() {
        var explosionEl = U.createCenteredElement("div", {
            width: "100vw",
            height: "100vh",
            backgroundColor: "black",
            backgroundImage: "url('" + gifUrl + "')",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "contain",
            animation: "explode 1s forwards"
        });
        document.body.appendChild(explosionEl);

        U.forEachElement("*", function(el) {
            var rect = el.getBoundingClientRect();
            var dx = rect.left - window.innerWidth / 2;
            var dy = rect.top - window.innerHeight / 2;
            var distance = Math.sqrt(dx*dx + dy*dy);
            var angle = Math.atan2(dy, dx);
            var force = 10000 / distance;
            var fx = Math.cos(angle) * force;
            var fy = Math.sin(angle) * force;
            el.style.transition = "transform 1s";
            el.style.transform = "translate(" + fx + "px, " + fy + "px)";
        });
    }
})();

javascript:(function() {
    var U = window.BookmarkletUtils;
    var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    var canvas = document.createElement("canvas");
    var ctx = canvas.getContext("2d");
    var columns = Math.floor(window.innerWidth / 10);
    var drops = [];

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    U.applyStyles(canvas, {
        position: "fixed",
        top: "0",
        left: "0",
        zIndex: "99999",
        pointerEvents: "none"
    });
    document.body.appendChild(canvas);

    for (var i = 0; i < columns; i++) {
        drops[i] = Math.floor(Math.random() * canvas.height);
    }

    function drawMatrix() {
        ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#0F0";
        ctx.font = "10px monospace";

        for (var i = 0; i < drops.length; i++) {
            var char = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(char, i * 10, drops[i] * 10);
            if (drops[i] * 10 > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    U.createToggleEffect("_matrixInterval",
        function() {
            return setInterval(drawMatrix, 33);
        },
        function(intervalId) {
            clearInterval(intervalId);
            document.body.removeChild(canvas);
        }
    );
})();

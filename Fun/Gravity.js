javascript:(function(){
    var U = window.BookmarkletUtils;
    var elements = document.querySelectorAll("*");
    var initialPositions = [];
    for (var i = 0; i < elements.length; i++) {
        var rect = elements[i].getBoundingClientRect();
        initialPositions.push({ x: rect.x, y: rect.y });
    }

    var gravity = 0.1;
    function fall() {
        for (var i = 0; i < elements.length; i++) {
            var rect = elements[i].getBoundingClientRect();
            elements[i].style.top = rect.y + gravity + "px";
        }
    }

    U.createToggleEffect("_gravityTimer",
        function() {
            return setInterval(function() {
                fall();
                var screenBottom = window.innerHeight;
                for (var i = 0; i < elements.length; i++) {
                    var rect = elements[i].getBoundingClientRect();
                    if (rect.bottom >= screenBottom) {
                        elements[i].style.top = initialPositions[i].y + "px";
                    }
                }
            }, 30);
        },
        function(intervalId) {
            clearInterval(intervalId);
        }
    );
})();

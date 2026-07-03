javascript:(function() {
    var U = window.BookmarkletUtils;
    var colors = ["red", "orange", "yellow", "green", "blue", "purple", "pink"];

    U.createToggleEffect("_discoInterval",
        function() {
            return setInterval(function() {
                var color = colors[Math.floor(Math.random() * colors.length)];
                U.forEachElement("*", function(el) {
                    el.style.backgroundColor = color;
                });
            }, 100);
        },
        function(intervalId) {
            clearInterval(intervalId);
            U.forEachElement("*", function(el) {
                el.style.backgroundColor = "";
            });
        }
    );
})();

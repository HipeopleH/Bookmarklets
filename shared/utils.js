/**
 * Shared utility functions for bookmarklets.
 *
 * Bookmarklets can load this file from the repo's raw GitHub URL
 * and then call window.BookmarkletUtils.<method>(...).
 */
(function() {
    var Utils = {};

    /**
     * Play audio from a URL.
     * Returns the Audio element so callers can control it further.
     */
    Utils.playAudio = function(url, loop) {
        var audio = new Audio(url);
        if (loop) {
            audio.loop = true;
        }
        audio.play();
        return audio;
    };

    /**
     * Replace the src of every <img> on the page.
     */
    Utils.replaceAllImages = function(newSrc) {
        var imgs = document.getElementsByTagName("img");
        for (var i = 0; i < imgs.length; i++) {
            imgs[i].src = newSrc;
        }
    };

    /**
     * Inject a <style> element with the given CSS text.
     * Returns the created style element.
     */
    Utils.injectCSS = function(cssText) {
        var style = document.createElement("style");
        style.type = "text/css";
        style.innerHTML = cssText;
        (document.head || document.body).appendChild(style);
        return style;
    };

    /**
     * Create a fixed, full-screen overlay and append it to <body>.
     * `styles` is an optional object of extra CSS properties to apply.
     * Returns the overlay element.
     */
    Utils.createOverlay = function(styles) {
        var overlay = document.createElement("div");
        overlay.style.position = "fixed";
        overlay.style.top = "0";
        overlay.style.left = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.zIndex = "9999999";
        if (styles) {
            for (var key in styles) {
                if (styles.hasOwnProperty(key)) {
                    overlay.style[key] = styles[key];
                }
            }
        }
        document.body.appendChild(overlay);
        return overlay;
    };

    /**
     * Create a DOM element, apply inline styles, and optionally center it
     * on screen using position:fixed + translate(-50%,-50%).
     * Returns the element (not yet appended to the DOM).
     */
    Utils.createCenteredElement = function(tag, styles) {
        var el = document.createElement(tag || "div");
        el.style.position = "fixed";
        el.style.top = "50%";
        el.style.left = "50%";
        el.style.transform = "translate(-50%, -50%)";
        if (styles) {
            for (var key in styles) {
                if (styles.hasOwnProperty(key)) {
                    el.style[key] = styles[key];
                }
            }
        }
        return el;
    };

    /**
     * Call `callback(element, index)` for every element matching `selector`
     * (defaults to "*").
     */
    Utils.forEachElement = function(selector, callback) {
        var elements = document.querySelectorAll(selector || "*");
        for (var i = 0; i < elements.length; i++) {
            callback(elements[i], i);
        }
    };

    /**
     * Set up a toggle-able interval effect.
     * `startFn()` should start the effect and return the interval ID.
     * `stopFn(intervalId)` should clean up when toggled off.
     * `storageKey` is a unique key on `window` to track state.
     */
    Utils.createToggleEffect = function(storageKey, startFn, stopFn) {
        if (window[storageKey]) {
            stopFn(window[storageKey]);
            window[storageKey] = null;
        } else {
            window[storageKey] = startFn();
        }
    };

    /**
     * Apply a set of inline styles from an object to a DOM element.
     */
    Utils.applyStyles = function(el, styles) {
        for (var key in styles) {
            if (styles.hasOwnProperty(key)) {
                el.style[key] = styles[key];
            }
        }
    };

    window.BookmarkletUtils = Utils;
})();

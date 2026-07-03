/**
 * URL Compressor - Generates a TinyURL for the current page.
 */

function getTinyUrlEndpoint(url) {
  return 'http://tinyurl.com/create.php?url=' + encodeURIComponent(url);
}

module.exports = { getTinyUrlEndpoint };

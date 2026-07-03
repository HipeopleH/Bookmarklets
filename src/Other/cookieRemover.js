/**
 * Cookie Remover - Expires all cookies on the current domain.
 */

function buildCookieExpiryString(cookieName, domain, path) {
  return cookieName + "; domain=" + domain + "; path=" + path + "; expires=" + new Date(new Date().getTime() - 1e11).toGMTString();
}

function getDomainVariations(host) {
  const variations = [];
  let domain = "." + host;
  while (domain) {
    variations.push(domain);
    domain = domain.replace(/^(?:\.|[^.]+)/, "");
  }
  return variations;
}

function getPathVariations(pathname) {
  const variations = [];
  let path = pathname;
  while (path) {
    variations.push(path);
    path = path.replace(/.$/, "");
  }
  return variations;
}

function removeCookies(doc, location) {
  const cookies = doc.cookie.split("; ");
  let count = 0;

  for (let e = 0; e < cookies.length && cookies[e]; e++) {
    count++;
    const domains = getDomainVariations(location.host);
    for (let d = 0; d < domains.length; d++) {
      const paths = getPathVariations(location.pathname);
      for (let p = 0; p < paths.length; p++) {
        doc.cookie = buildCookieExpiryString(cookies[e], domains[d], paths[p]);
      }
    }
  }

  return count;
}

module.exports = { removeCookies, getDomainVariations, getPathVariations, buildCookieExpiryString };

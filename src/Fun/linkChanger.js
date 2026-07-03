/**
 * Link Changer - Replaces all links on a page with random fun websites.
 */

const DEFAULT_WEBSITES = [
  'https://longdogechallenge.com/',
  'https://puginarug.com/',
  'https://onesquareminesweeper.com/'
];

function changeLinks(doc, websites) {
  const targetSites = websites || DEFAULT_WEBSITES;
  const links = doc.getElementsByTagName('a');
  const changed = [];

  for (var i = 0; i < links.length; i++) {
    var randomWebsite = targetSites[Math.floor(Math.random() * targetSites.length)];
    links[i].href = randomWebsite;
    changed.push(randomWebsite);
  }

  return { count: links.length, urls: changed };
}

function getRandomWebsite(websites) {
  const targetSites = websites || DEFAULT_WEBSITES;
  return targetSites[Math.floor(Math.random() * targetSites.length)];
}

module.exports = { changeLinks, getRandomWebsite, DEFAULT_WEBSITES };

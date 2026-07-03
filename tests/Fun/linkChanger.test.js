const { changeLinks, getRandomWebsite, DEFAULT_WEBSITES } = require('../../src/Fun/linkChanger');

describe('LinkChanger', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  describe('DEFAULT_WEBSITES', () => {
    it('should contain exactly 3 websites', () => {
      expect(DEFAULT_WEBSITES).toHaveLength(3);
    });

    it('should contain valid URLs', () => {
      DEFAULT_WEBSITES.forEach(url => {
        expect(url).toMatch(/^https?:\/\//);
      });
    });
  });

  describe('getRandomWebsite', () => {
    it('should return a website from the default list', () => {
      const result = getRandomWebsite();
      expect(DEFAULT_WEBSITES).toContain(result);
    });

    it('should return a website from a custom list', () => {
      const custom = ['https://a.com/', 'https://b.com/'];
      const result = getRandomWebsite(custom);
      expect(custom).toContain(result);
    });

    it('should return the only option from a single-item list', () => {
      const result = getRandomWebsite(['https://only.com/']);
      expect(result).toBe('https://only.com/');
    });
  });

  describe('changeLinks', () => {
    it('should change all link hrefs on the page', () => {
      document.body.innerHTML = `
        <a href="https://original1.com">Link 1</a>
        <a href="https://original2.com">Link 2</a>
        <a href="https://original3.com">Link 3</a>
      `;
      const result = changeLinks(document);
      expect(result.count).toBe(3);

      const links = document.getElementsByTagName('a');
      for (let i = 0; i < links.length; i++) {
        expect(DEFAULT_WEBSITES).toContain(links[i].href);
      }
    });

    it('should use custom websites when provided', () => {
      document.body.innerHTML = '<a href="https://old.com">Link</a>';
      const custom = ['https://custom.com/'];
      const result = changeLinks(document, custom);
      expect(result.count).toBe(1);
      expect(result.urls[0]).toBe('https://custom.com/');
    });

    it('should return count of 0 for page with no links', () => {
      document.body.innerHTML = '<p>No links here</p>';
      const result = changeLinks(document);
      expect(result.count).toBe(0);
      expect(result.urls).toEqual([]);
    });

    it('should handle a single link', () => {
      document.body.innerHTML = '<a href="https://single.com">Only one</a>';
      const result = changeLinks(document);
      expect(result.count).toBe(1);
      expect(result.urls.length).toBe(1);
    });
  });
});

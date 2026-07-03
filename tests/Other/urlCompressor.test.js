const { getTinyUrlEndpoint } = require('../../src/Other/urlCompressor');

describe('URLCompressor', () => {
  describe('getTinyUrlEndpoint', () => {
    it('should generate correct TinyURL endpoint for a simple URL', () => {
      const result = getTinyUrlEndpoint('https://example.com');
      expect(result).toBe('http://tinyurl.com/create.php?url=https%3A%2F%2Fexample.com');
    });

    it('should encode special characters in URLs', () => {
      const result = getTinyUrlEndpoint('https://example.com/path?query=hello world&foo=bar');
      expect(result).toContain('http://tinyurl.com/create.php?url=');
      expect(result).toContain(encodeURIComponent('https://example.com/path?query=hello world&foo=bar'));
    });

    it('should handle URLs with hash fragments', () => {
      const result = getTinyUrlEndpoint('https://example.com/page#section');
      expect(result).toContain(encodeURIComponent('https://example.com/page#section'));
    });

    it('should handle empty string', () => {
      const result = getTinyUrlEndpoint('');
      expect(result).toBe('http://tinyurl.com/create.php?url=');
    });

    it('should handle URLs with port numbers', () => {
      const result = getTinyUrlEndpoint('http://localhost:3000/api');
      expect(result).toContain(encodeURIComponent('http://localhost:3000/api'));
    });
  });
});

const { removeCookies, getDomainVariations, getPathVariations, buildCookieExpiryString } = require('../../src/Other/cookieRemover');

describe('CookieRemover', () => {
  describe('getDomainVariations', () => {
    it('should generate domain variations for a simple host', () => {
      const variations = getDomainVariations('example.com');
      expect(variations).toContain('.example.com');
      expect(variations.length).toBeGreaterThan(0);
    });

    it('should generate domain variations for a subdomain host', () => {
      const variations = getDomainVariations('sub.example.com');
      expect(variations[0]).toBe('.sub.example.com');
      expect(variations.length).toBeGreaterThan(1);
    });

    it('should handle single-level domain', () => {
      const variations = getDomainVariations('localhost');
      expect(variations[0]).toBe('.localhost');
    });
  });

  describe('getPathVariations', () => {
    it('should generate path variations for a simple path', () => {
      const variations = getPathVariations('/page');
      expect(variations[0]).toBe('/page');
      expect(variations).toContain('/pag');
      expect(variations).toContain('/pa');
      expect(variations).toContain('/p');
      expect(variations).toContain('/');
    });

    it('should generate path variations for nested paths', () => {
      const variations = getPathVariations('/a/b/c');
      expect(variations[0]).toBe('/a/b/c');
      expect(variations.length).toBe(6);
    });

    it('should handle root path', () => {
      const variations = getPathVariations('/');
      expect(variations).toContain('/');
      expect(variations.length).toBe(1);
    });

    it('should return empty array for empty path', () => {
      const variations = getPathVariations('');
      expect(variations).toEqual([]);
    });
  });

  describe('buildCookieExpiryString', () => {
    it('should build a valid cookie expiry string', () => {
      const result = buildCookieExpiryString('name=value', '.example.com', '/');
      expect(result).toContain('name=value');
      expect(result).toContain('domain=.example.com');
      expect(result).toContain('path=/');
      expect(result).toContain('expires=');
    });

    it('should set expiry in the past', () => {
      const result = buildCookieExpiryString('test=1', '.test.com', '/path');
      const expiryMatch = result.match(/expires=(.+)/);
      expect(expiryMatch).not.toBeNull();
      const expiryDate = new Date(expiryMatch[1]);
      expect(expiryDate.getTime()).toBeLessThan(Date.now());
    });
  });

  describe('removeCookies', () => {
    it('should return 0 when there are no cookies', () => {
      const mockDoc = { cookie: '' };
      const mockLocation = { host: 'example.com', pathname: '/' };
      const count = removeCookies(mockDoc, mockLocation);
      expect(count).toBe(0);
    });

    it('should count cookies correctly', () => {
      const mockDoc = { cookie: 'a=1; b=2; c=3' };
      const mockLocation = { host: 'example.com', pathname: '/' };
      const count = removeCookies(mockDoc, mockLocation);
      expect(count).toBe(3);
    });

    it('should handle single cookie', () => {
      const mockDoc = { cookie: 'session=abc123' };
      const mockLocation = { host: 'site.com', pathname: '/app' };
      const count = removeCookies(mockDoc, mockLocation);
      expect(count).toBe(1);
    });
  });
});

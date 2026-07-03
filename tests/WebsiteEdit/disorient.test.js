const { getRandomRotation, applyDisorient, VENDOR_PREFIXES, TARGET_SELECTORS } = require('../../src/WebsiteEdit/disorient');

describe('Disorient', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  describe('VENDOR_PREFIXES', () => {
    it('should contain 5 vendor prefixes', () => {
      expect(VENDOR_PREFIXES).toHaveLength(5);
    });

    it('should include standard and vendor-specific prefixes', () => {
      expect(VENDOR_PREFIXES).toContain('');
      expect(VENDOR_PREFIXES).toContain('-webkit-');
      expect(VENDOR_PREFIXES).toContain('-moz-');
      expect(VENDOR_PREFIXES).toContain('-ms-');
      expect(VENDOR_PREFIXES).toContain('-o-');
    });
  });

  describe('TARGET_SELECTORS', () => {
    it('should target common HTML elements', () => {
      expect(TARGET_SELECTORS).toContain('div');
      expect(TARGET_SELECTORS).toContain('p');
      expect(TARGET_SELECTORS).toContain('span');
      expect(TARGET_SELECTORS).toContain('img');
      expect(TARGET_SELECTORS).toContain('a');
      expect(TARGET_SELECTORS).toContain('body');
    });
  });

  describe('getRandomRotation', () => {
    it('should return a value between -1 and 1', () => {
      for (let i = 0; i < 100; i++) {
        const rotation = getRandomRotation();
        expect(rotation).toBeGreaterThanOrEqual(-1);
        expect(rotation).toBeLessThanOrEqual(1);
      }
    });

    it('should return an integer', () => {
      for (let i = 0; i < 50; i++) {
        const rotation = getRandomRotation();
        expect(Number.isInteger(rotation)).toBe(true);
      }
    });
  });

  describe('applyDisorient', () => {
    it('should apply transforms to matching elements', () => {
      document.body.innerHTML = '<div>A</div><p>B</p><span>C</span>';
      const result = applyDisorient(document);
      expect(result.elementsAffected).toBeGreaterThan(0);
      expect(result.transformsApplied).toBeGreaterThan(0);
    });

    it('should apply all vendor prefixes', () => {
      document.body.innerHTML = '<div id="test">Test</div>';
      applyDisorient(document);
      const el = document.getElementById('test');
      // At least the standard transform should be set
      expect(el.style.transform).toMatch(/rotate\(-?[01]deg\)/);
    });

    it('should affect body element', () => {
      document.body.innerHTML = '<div>Content</div>';
      applyDisorient(document);
      expect(document.body.style.transform).toMatch(/rotate\(-?[01]deg\)/);
    });

    it('should handle custom selectors', () => {
      document.body.innerHTML = '<h1>Title</h1><h2>Subtitle</h2>';
      const result = applyDisorient(document, 'h1,h2');
      expect(result.elementsAffected).toBe(2);
    });

    it('should handle page with no matching elements', () => {
      document.body.innerHTML = '';
      // body itself matches 'body' in the selector
      const result = applyDisorient(document, 'table,tr,td');
      expect(result.elementsAffected).toBe(0);
    });

    it('should apply transforms proportional to prefixes × elements', () => {
      document.body.innerHTML = '<div>1</div><div>2</div>';
      const result = applyDisorient(document, 'div');
      // 2 divs × 5 prefixes = 10
      expect(result.transformsApplied).toBe(10);
    });
  });
});

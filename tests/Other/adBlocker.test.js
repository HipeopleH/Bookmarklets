const { removeAds, getAdSelectors, AD_SELECTORS } = require('../../src/Other/adBlocker');

describe('AdBlocker', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  describe('AD_SELECTORS', () => {
    it('should contain selectors for common ad elements', () => {
      expect(AD_SELECTORS).toContain('#ads');
      expect(AD_SELECTORS).toContain('.ad');
      expect(AD_SELECTORS).toContain('.advertisement');
      expect(AD_SELECTORS).toContain('.advert');
    });

    it('should contain selectors for tracking/social elements', () => {
      expect(AD_SELECTORS).toContain('.social-buttons');
      expect(AD_SELECTORS).toContain('.OUTBRAIN');
    });

    it('should contain selectors for modal/popup elements', () => {
      expect(AD_SELECTORS).toContain('.FullPageModal__scroller');
      expect(AD_SELECTORS).toContain('div[data-test-id="fullPageSignupModal"]');
    });
  });

  describe('getAdSelectors', () => {
    it('should return the full list of selectors', () => {
      const selectors = getAdSelectors();
      expect(selectors).toBe(AD_SELECTORS);
      expect(selectors.length).toBeGreaterThan(0);
    });
  });

  describe('removeAds', () => {
    it('should remove elements matching ID selectors', () => {
      document.body.innerHTML = '<div id="ads">Ad content</div><div id="content">Real content</div>';
      const removed = removeAds(document);
      expect(removed).toBeGreaterThanOrEqual(1);
      expect(document.getElementById('ads')).toBeNull();
      expect(document.getElementById('content')).not.toBeNull();
    });

    it('should remove elements matching class selectors', () => {
      document.body.innerHTML = '<div class="ad">Ad</div><div class="advertisement">Ad2</div><div class="content">Real</div>';
      const removed = removeAds(document);
      expect(removed).toBeGreaterThanOrEqual(2);
      expect(document.querySelector('.ad')).toBeNull();
      expect(document.querySelector('.advertisement')).toBeNull();
      expect(document.querySelector('.content')).not.toBeNull();
    });

    it('should remove elements matching attribute selectors', () => {
      document.body.innerHTML = '<div data-google-query-id="abc123">Ad</div><div class="content">Real</div>';
      const removed = removeAds(document);
      expect(removed).toBeGreaterThanOrEqual(1);
      expect(document.querySelector('[data-google-query-id]')).toBeNull();
    });

    it('should remove aside elements', () => {
      document.body.innerHTML = '<aside>Sidebar ad</aside><main>Content</main>';
      const removed = removeAds(document);
      expect(removed).toBeGreaterThanOrEqual(1);
      expect(document.querySelector('aside')).toBeNull();
      expect(document.querySelector('main')).not.toBeNull();
    });

    it('should return 0 when no ad elements are present', () => {
      document.body.innerHTML = '<div class="content">Real content</div><p>Paragraph</p>';
      const removed = removeAds(document);
      expect(removed).toBe(0);
    });

    it('should handle multiple nested ad elements', () => {
      document.body.innerHTML = `
        <div id="ads">
          <div class="ad">Nested Ad</div>
        </div>
        <div class="content">Real</div>
      `;
      const removed = removeAds(document);
      expect(removed).toBeGreaterThanOrEqual(1);
      expect(document.getElementById('ads')).toBeNull();
    });

    it('should handle empty document', () => {
      document.body.innerHTML = '';
      const removed = removeAds(document);
      expect(removed).toBe(0);
    });
  });
});

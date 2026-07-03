const { createOverlay, createDialog, buildFakeUpdateDOM } = require('../../src/Fun/fakeUpdate');

describe('FakeUpdate', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  describe('createOverlay', () => {
    it('should return overlay configuration with fixed position', () => {
      const overlay = createOverlay();
      expect(overlay.style.position).toBe('fixed');
    });

    it('should cover full viewport', () => {
      const overlay = createOverlay();
      expect(overlay.style.width).toBe('100%');
      expect(overlay.style.height).toBe('100%');
      expect(overlay.style.top).toBe('0');
      expect(overlay.style.left).toBe('0');
    });

    it('should have high z-index', () => {
      const overlay = createOverlay();
      expect(parseInt(overlay.style.zIndex)).toBeGreaterThan(999999);
    });

    it('should be nearly opaque', () => {
      const overlay = createOverlay();
      expect(parseFloat(overlay.style.opacity)).toBeGreaterThan(0.9);
    });
  });

  describe('createDialog', () => {
    it('should have Chrome update title', () => {
      const dialog = createDialog();
      expect(dialog.title).toBe('Google Chrome Update');
    });

    it('should have update message', () => {
      const dialog = createDialog();
      expect(dialog.message).toContain('outdated');
      expect(dialog.message).toContain('update');
    });

    it('should have Update Now button text', () => {
      const dialog = createDialog();
      expect(dialog.buttonText).toBe('Update Now');
    });

    it('should link to Chrome download page', () => {
      const dialog = createDialog();
      expect(dialog.buttonUrl).toBe('https://google.com/chrome');
    });

    it('should be centered with transform', () => {
      const dialog = createDialog();
      expect(dialog.style.transform).toBe('translate(-50%, -50%)');
      expect(dialog.style.top).toBe('50%');
      expect(dialog.style.left).toBe('50%');
    });
  });

  describe('buildFakeUpdateDOM', () => {
    it('should append overlay to document body', () => {
      buildFakeUpdateDOM(document);
      expect(document.body.children.length).toBe(1);
    });

    it('should create h1 with correct title', () => {
      const { title } = buildFakeUpdateDOM(document);
      expect(title.innerHTML).toBe('Google Chrome Update');
      expect(title.tagName).toBe('H1');
    });

    it('should create message paragraph', () => {
      const { message } = buildFakeUpdateDOM(document);
      expect(message.tagName).toBe('P');
      expect(message.innerHTML).toContain('outdated');
    });

    it('should create update button', () => {
      const { button } = buildFakeUpdateDOM(document);
      expect(button.tagName).toBe('BUTTON');
      expect(button.innerHTML).toBe('Update Now');
    });

    it('should style button with blue background', () => {
      const { button } = buildFakeUpdateDOM(document);
      // jsdom normalizes hex to rgb
      expect(button.style.background).toMatch(/rgb\(0,\s*120,\s*215\)|#0078D7/i);
      expect(button.style.color).toMatch(/rgb\(255,\s*255,\s*255\)|#FFFFFF/i);
    });

    it('should nest dialog inside overlay', () => {
      const { overlay, dialog } = buildFakeUpdateDOM(document);
      expect(overlay.contains(dialog)).toBe(true);
    });
  });
});

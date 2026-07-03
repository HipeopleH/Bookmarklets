const { invertColor, applyDarkMode } = require('../../src/Fun/forceDarkMode');

describe('ForceDarkMode', () => {
  describe('invertColor', () => {
    it('should invert white to black for background', () => {
      const result = invertColor('rgb(255,255,255)', 'back');
      expect(result).toBe('rgb(0,0,0)');
    });

    it('should invert black to white for background', () => {
      const result = invertColor('rgb(0,0,0)', 'back');
      expect(result).toBe('rgb(255,255,255)');
    });

    it('should invert a mid-tone color', () => {
      const result = invertColor('rgb(100,150,200)', 'back');
      expect(result).toBe('rgb(155,105,55)');
    });

    it('should handle color type near-white threshold', () => {
      // When type is "color" and 255 - value < 50 (value > 205), use 120
      const result = invertColor('rgb(210,220,230)', 'color');
      expect(result).toBe('rgb(120,120,120)');
    });

    it('should not apply threshold for background type', () => {
      const result = invertColor('rgb(210,220,230)', 'back');
      expect(result).toBe('rgb(45,35,25)');
    });

    it('should preserve alpha channel', () => {
      const result = invertColor('rgba(100,100,100,0.5)', 'back');
      expect(result).toContain('rgba(');
      expect(result).toContain('0.5');
    });

    it('should handle rgb with spaces', () => {
      const result = invertColor('rgb(0, 0, 0)', 'back');
      // spaces in values are preserved in the join
      expect(result).toBe('rgb(255,255,255)');
    });
  });

  describe('applyDarkMode', () => {
    beforeEach(() => {
      document.body.innerHTML = '';
    });

    it('should mark elements with invTouch attribute', () => {
      document.body.innerHTML = '<div id="test" style="background-color: rgb(100,100,100); color: rgb(50,50,50);">Hello</div>';
      applyDarkMode(document);
      const el = document.getElementById('test');
      expect(el.getAttribute('invTouch')).toBe('true');
    });

    it('should not re-process elements with invTouch', () => {
      document.body.innerHTML = '<div invTouch="true" id="test" style="background-color: rgb(100,100,100); color: rgb(50,50,50);">Hello</div>';
      const count = applyDarkMode(document);
      // Should not select elements that already have invTouch
      expect(count).toBe(0);
    });

    it('should return count of processed elements', () => {
      document.body.innerHTML = '<div style="background-color: rgb(0,0,0); color: rgb(0,0,0);">A</div><span style="background-color: rgb(0,0,0); color: rgb(0,0,0);">B</span>';
      const count = applyDarkMode(document);
      expect(count).toBeGreaterThan(0);
    });
  });
});

const { getRandomColor, applyColorToElements, clearColors, DISCO_COLORS } = require('../../src/Fun/discoMode');

describe('DiscoMode', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  describe('DISCO_COLORS', () => {
    it('should contain 7 colors', () => {
      expect(DISCO_COLORS).toHaveLength(7);
    });

    it('should contain expected colors', () => {
      expect(DISCO_COLORS).toContain('red');
      expect(DISCO_COLORS).toContain('blue');
      expect(DISCO_COLORS).toContain('green');
      expect(DISCO_COLORS).toContain('purple');
    });
  });

  describe('getRandomColor', () => {
    it('should return a color from the default palette', () => {
      const color = getRandomColor();
      expect(DISCO_COLORS).toContain(color);
    });

    it('should return a color from a custom palette', () => {
      const custom = ['cyan', 'magenta'];
      const color = getRandomColor(custom);
      expect(custom).toContain(color);
    });

    it('should return the only color from a single-item palette', () => {
      const color = getRandomColor(['red']);
      expect(color).toBe('red');
    });
  });

  describe('applyColorToElements', () => {
    it('should set background color on all elements', () => {
      document.body.innerHTML = '<div>A</div><span>B</span><p>C</p>';
      const count = applyColorToElements(document, 'red');
      expect(count).toBeGreaterThan(0);

      const elements = document.querySelectorAll('div, span, p');
      elements.forEach(el => {
        expect(el.style.backgroundColor).toBe('red');
      });
    });

    it('should return count of affected elements', () => {
      document.body.innerHTML = '<div>1</div><div>2</div><div>3</div>';
      const count = applyColorToElements(document, 'blue');
      // includes html, head, body, plus the 3 divs
      expect(count).toBeGreaterThanOrEqual(3);
    });

    it('should handle empty document', () => {
      document.body.innerHTML = '';
      const count = applyColorToElements(document, 'green');
      // Still has html, head, body
      expect(count).toBeGreaterThan(0);
    });
  });

  describe('clearColors', () => {
    it('should reset background colors to empty string', () => {
      document.body.innerHTML = '<div style="background-color: red;">A</div>';
      clearColors(document);
      const div = document.querySelector('div');
      expect(div.style.backgroundColor).toBe('');
    });

    it('should return count of elements cleared', () => {
      document.body.innerHTML = '<div>A</div><div>B</div>';
      const count = clearColors(document);
      expect(count).toBeGreaterThanOrEqual(2);
    });
  });
});

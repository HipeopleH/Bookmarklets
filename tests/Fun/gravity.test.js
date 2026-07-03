const { getInitialPositions, applyGravity, resetElementPosition, shouldReset } = require('../../src/Fun/gravity');

describe('Gravity', () => {
  describe('getInitialPositions', () => {
    it('should return array of position objects', () => {
      const mockElements = [
        { getBoundingClientRect: () => ({ x: 10, y: 20 }) },
        { getBoundingClientRect: () => ({ x: 30, y: 40 }) },
      ];
      const positions = getInitialPositions(mockElements);
      expect(positions).toEqual([
        { x: 10, y: 20 },
        { x: 30, y: 40 }
      ]);
    });

    it('should handle empty element list', () => {
      const positions = getInitialPositions([]);
      expect(positions).toEqual([]);
    });

    it('should handle single element', () => {
      const mockElements = [
        { getBoundingClientRect: () => ({ x: 100, y: 200 }) }
      ];
      const positions = getInitialPositions(mockElements);
      expect(positions).toEqual([{ x: 100, y: 200 }]);
    });
  });

  describe('applyGravity', () => {
    it('should move elements down by gravity amount', () => {
      const mockElements = [
        { getBoundingClientRect: () => ({ y: 100 }), style: {} },
        { getBoundingClientRect: () => ({ y: 200 }), style: {} }
      ];
      applyGravity(mockElements, 0.1);
      expect(mockElements[0].style.top).toBe('100.1px');
      expect(mockElements[1].style.top).toBe('200.1px');
    });

    it('should use default gravity of 0.1 when not specified', () => {
      const mockElements = [
        { getBoundingClientRect: () => ({ y: 50 }), style: {} }
      ];
      applyGravity(mockElements);
      expect(mockElements[0].style.top).toBe('50.1px');
    });

    it('should apply custom gravity strength', () => {
      const mockElements = [
        { getBoundingClientRect: () => ({ y: 0 }), style: {} }
      ];
      applyGravity(mockElements, 5);
      expect(mockElements[0].style.top).toBe('5px');
    });

    it('should handle empty element list', () => {
      expect(() => applyGravity([], 0.1)).not.toThrow();
    });
  });

  describe('resetElementPosition', () => {
    it('should set element top to initial Y position', () => {
      const element = { style: {} };
      resetElementPosition(element, 50);
      expect(element.style.top).toBe('50px');
    });

    it('should handle zero position', () => {
      const element = { style: {} };
      resetElementPosition(element, 0);
      expect(element.style.top).toBe('0px');
    });
  });

  describe('shouldReset', () => {
    it('should return true when element bottom reaches screen bottom', () => {
      const element = { getBoundingClientRect: () => ({ bottom: 800 }) };
      expect(shouldReset(element, 768)).toBe(true);
    });

    it('should return true when element bottom equals screen bottom', () => {
      const element = { getBoundingClientRect: () => ({ bottom: 768 }) };
      expect(shouldReset(element, 768)).toBe(true);
    });

    it('should return false when element is above screen bottom', () => {
      const element = { getBoundingClientRect: () => ({ bottom: 500 }) };
      expect(shouldReset(element, 768)).toBe(false);
    });
  });
});

const { calculatePosition, getDefaultParams, applyGlitchFrame } = require('../../src/WebsiteEdit/imageGlitch');

describe('ImageGlitch', () => {
  describe('getDefaultParams', () => {
    it('should return all required parameters', () => {
      const params = getDefaultParams();
      expect(params).toHaveProperty('x1');
      expect(params).toHaveProperty('y1');
      expect(params).toHaveProperty('x2');
      expect(params).toHaveProperty('y2');
      expect(params).toHaveProperty('x3');
      expect(params).toHaveProperty('y3');
      expect(params).toHaveProperty('x4');
      expect(params).toHaveProperty('y4');
      expect(params).toHaveProperty('x5');
      expect(params).toHaveProperty('y5');
    });

    it('should have correct default values', () => {
      const params = getDefaultParams();
      expect(params.x1).toBe(0.1);
      expect(params.y1).toBe(0.05);
      expect(params.x4).toBe(300);
      expect(params.y4).toBe(200);
      expect(params.x5).toBe(300);
      expect(params.y5).toBe(200);
    });
  });

  describe('calculatePosition', () => {
    it('should return left and top properties', () => {
      const params = getDefaultParams();
      const pos = calculatePosition(0, 0, params);
      expect(pos).toHaveProperty('left');
      expect(pos).toHaveProperty('top');
    });

    it('should return numeric values', () => {
      const params = getDefaultParams();
      const pos = calculatePosition(10, 5, params);
      expect(typeof pos.left).toBe('number');
      expect(typeof pos.top).toBe('number');
    });

    it('should produce different positions for different R values', () => {
      const params = getDefaultParams();
      const pos1 = calculatePosition(0, 0, params);
      const pos2 = calculatePosition(100, 0, params);
      // Due to sin/cos, positions should differ
      expect(pos1.left).not.toBe(pos2.left);
    });

    it('should produce different positions for different indices', () => {
      const params = getDefaultParams();
      const pos1 = calculatePosition(0, 0, params);
      const pos2 = calculatePosition(0, 5, params);
      expect(pos1.left).not.toBe(pos2.left);
    });

    it('should stay within reasonable bounds with default params', () => {
      const params = getDefaultParams();
      for (let R = 0; R < 100; R += 10) {
        const pos = calculatePosition(R, 0, params);
        // With x4=300, x5=300: range is [0, 600]
        expect(pos.left).toBeGreaterThanOrEqual(0);
        expect(pos.left).toBeLessThanOrEqual(600);
        // With y4=200, y5=200: range is [0, 400]
        expect(pos.top).toBeGreaterThanOrEqual(0);
        expect(pos.top).toBeLessThanOrEqual(400);
      }
    });

    it('should use sin for left and cos for top', () => {
      const params = { x1: 1, y1: 1, x2: 0, y2: 0, x3: 0, y3: 0, x4: 1, y4: 1, x5: 0, y5: 0 };
      const pos = calculatePosition(0, 0, params);
      expect(pos.left).toBeCloseTo(Math.sin(0), 5);
      expect(pos.top).toBeCloseTo(Math.cos(0), 5);
    });
  });

  describe('applyGlitchFrame', () => {
    it('should set position, left, and top on each image', () => {
      const mockImages = [
        { style: {} },
        { style: {} }
      ];
      applyGlitchFrame(mockImages, 0);
      expect(mockImages[0].style.position).toBe('absolute');
      expect(mockImages[0].style.left).toMatch(/px$/);
      expect(mockImages[0].style.top).toMatch(/px$/);
      expect(mockImages[1].style.position).toBe('absolute');
    });

    it('should return array of positions', () => {
      const mockImages = [{ style: {} }, { style: {} }, { style: {} }];
      const positions = applyGlitchFrame(mockImages, 5);
      expect(positions).toHaveLength(3);
      positions.forEach(pos => {
        expect(pos).toHaveProperty('left');
        expect(pos).toHaveProperty('top');
      });
    });

    it('should handle empty image array', () => {
      const positions = applyGlitchFrame([], 0);
      expect(positions).toEqual([]);
    });

    it('should use custom params when provided', () => {
      const customParams = { x1: 0, y1: 0, x2: 0, y2: 0, x3: 0, y3: 0, x4: 100, y4: 100, x5: 50, y5: 50 };
      const mockImages = [{ style: {} }];
      const positions = applyGlitchFrame(mockImages, 0, customParams);
      // sin(0)*100+50 = 50, cos(0)*100+50 = 150
      expect(positions[0].left).toBeCloseTo(50, 5);
      expect(positions[0].top).toBeCloseTo(150, 5);
    });
  });
});

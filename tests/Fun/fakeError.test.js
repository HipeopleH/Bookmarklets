const { getRandomError, applyErrorStyling, ERROR_MESSAGES } = require('../../src/Fun/fakeError');

describe('FakeError', () => {
  describe('ERROR_MESSAGES', () => {
    it('should contain 5 error messages', () => {
      expect(ERROR_MESSAGES).toHaveLength(5);
    });

    it('should all start with "Error:"', () => {
      ERROR_MESSAGES.forEach(msg => {
        expect(msg).toMatch(/^Error:/);
      });
    });

    it('should contain specific error types', () => {
      const messages = ERROR_MESSAGES.join(' ');
      expect(messages).toContain('Server not found');
      expect(messages).toContain('Connection lost');
      expect(messages).toContain('Page not found');
      expect(messages).toContain('Invalid input');
      expect(messages).toContain('System overload');
    });
  });

  describe('getRandomError', () => {
    it('should return a message from the default list', () => {
      const error = getRandomError();
      expect(ERROR_MESSAGES).toContain(error);
    });

    it('should return a message from a custom list', () => {
      const custom = ['Custom Error 1', 'Custom Error 2'];
      const error = getRandomError(custom);
      expect(custom).toContain(error);
    });

    it('should return the only message from a single-item list', () => {
      const error = getRandomError(['Only Error']);
      expect(error).toBe('Only Error');
    });
  });

  describe('applyErrorStyling', () => {
    it('should set background to magenta', () => {
      const mockBody = { style: {} };
      const result = applyErrorStyling(mockBody);
      expect(mockBody.style.backgroundColor).toBe('magenta');
      expect(result.backgroundColor).toBe('magenta');
    });

    it('should set text color to yellow', () => {
      const mockBody = { style: {} };
      const result = applyErrorStyling(mockBody);
      expect(mockBody.style.color).toBe('yellow');
      expect(result.color).toBe('yellow');
    });
  });
});

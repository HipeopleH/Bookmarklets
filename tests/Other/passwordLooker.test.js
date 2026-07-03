const { revealPasswords } = require('../../src/Other/passwordLooker');

describe('PasswordLooker', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  describe('revealPasswords', () => {
    it('should change password inputs to text type', () => {
      document.body.innerHTML = '<input type="password" id="pass1" />';
      const count = revealPasswords(document);
      expect(count).toBe(1);
      expect(document.getElementById('pass1').getAttribute('type')).toBe('text');
    });

    it('should reveal multiple password fields', () => {
      document.body.innerHTML = `
        <input type="password" class="pw" />
        <input type="password" class="pw" />
        <input type="password" class="pw" />
      `;
      const count = revealPasswords(document);
      expect(count).toBe(3);
      const inputs = document.querySelectorAll('.pw');
      inputs.forEach(input => {
        expect(input.getAttribute('type')).toBe('text');
      });
    });

    it('should not affect non-password inputs', () => {
      document.body.innerHTML = `
        <input type="text" id="text1" />
        <input type="email" id="email1" />
        <input type="password" id="pass1" />
      `;
      const count = revealPasswords(document);
      expect(count).toBe(1);
      expect(document.getElementById('text1').getAttribute('type')).toBe('text');
      expect(document.getElementById('email1').getAttribute('type')).toBe('email');
      expect(document.getElementById('pass1').getAttribute('type')).toBe('text');
    });

    it('should return 0 when no password fields exist', () => {
      document.body.innerHTML = '<input type="text" /><input type="email" />';
      const count = revealPasswords(document);
      expect(count).toBe(0);
    });

    it('should handle empty document', () => {
      document.body.innerHTML = '';
      const count = revealPasswords(document);
      expect(count).toBe(0);
    });
  });
});

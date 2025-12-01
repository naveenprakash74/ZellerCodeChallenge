import { validateName, validateEmail, validateUserForm } from '../validation';

describe('Validation Utils', () => {
  describe('validateName', () => {
    it('should return error for empty name', () => {
      const result = validateName('');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Name should not be empty');
    });

    it('should return error for name with only spaces', () => {
      const result = validateName('   ');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Name should not be empty');
    });

    it('should return error for name exceeding 50 characters', () => {
      const longName = 'a'.repeat(51);
      const result = validateName(longName);
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Name must not exceed 50 characters');
    });

    it('should return error for name with special characters', () => {
      const result = validateName('John@Doe');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe(
        'Name cannot contain special characters (only alphabets and spaces allowed)'
      );
    });

    it('should return error for name with numbers', () => {
      const result = validateName('John123');
      expect(result.isValid).toBe(false);
    });

    it('should return valid for correct name', () => {
      const result = validateName('John Doe');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it('should return valid for name with exactly 50 characters', () => {
      const name = 'a'.repeat(50);
      const result = validateName(name);
      expect(result.isValid).toBe(true);
    });
  });

  describe('validateEmail', () => {
    it('should return valid for empty email (optional)', () => {
      const result = validateEmail('');
      expect(result.isValid).toBe(true);
    });

    it('should return valid for undefined email', () => {
      const result = validateEmail(undefined);
      expect(result.isValid).toBe(true);
    });

    it('should return error for invalid email format', () => {
      const result = validateEmail('invalid-email');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Email must be in valid format');
    });

    it('should return error for email without @', () => {
      const result = validateEmail('testexample.com');
      expect(result.isValid).toBe(false);
    });

    it('should return error for email without domain', () => {
      const result = validateEmail('test@');
      expect(result.isValid).toBe(false);
    });

    it('should return valid for correct email', () => {
      const result = validateEmail('test@example.com');
      expect(result.isValid).toBe(true);
    });
  });

  describe('validateUserForm', () => {
    it('should return error for invalid name', () => {
      const result = validateUserForm('', 'test@example.com');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Name should not be empty');
    });

    it('should return error for invalid email', () => {
      const result = validateUserForm('John Doe', 'invalid-email');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Email must be in valid format');
    });

    it('should return valid for correct form data', () => {
      const result = validateUserForm('John Doe', 'john@example.com');
      expect(result.isValid).toBe(true);
    });

    it('should return valid for form without email', () => {
      const result = validateUserForm('John Doe');
      expect(result.isValid).toBe(true);
    });
  });
});


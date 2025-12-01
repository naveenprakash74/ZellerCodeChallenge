export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export const validateName = (name: string): ValidationResult => {
  if (!name || name.trim().length === 0) {
    return { isValid: false, error: 'Name should not be empty' };
  }

  if (name.length > 50) {
    return { isValid: false, error: 'Name must not exceed 50 characters' };
  }

  // Only alphabets and spaces allowed
  const nameRegex = /^[a-zA-Z\s]+$/;
  if (!nameRegex.test(name)) {
    return {
      isValid: false,
      error: 'Name cannot contain special characters (only alphabets and spaces allowed)',
    };
  }

  return { isValid: true };
};

export const validateEmail = (email?: string): ValidationResult => {
  if (!email || email.trim().length === 0) {
    return { isValid: true }; // Email is optional
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Email must be in valid format' };
  }

  return { isValid: true };
};

export const validateUserForm = (
  name: string,
  email?: string
): ValidationResult => {
  const nameValidation = validateName(name);
  if (!nameValidation.isValid) {
    return nameValidation;
  }

  const emailValidation = validateEmail(email);
  if (!emailValidation.isValid) {
    return emailValidation;
  }

  return { isValid: true };
};


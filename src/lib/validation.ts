const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_BYTES = 72;

export const passwordByteLength = (value: string): number =>
  new TextEncoder().encode(value).length;

export const isValidEmail = (value: string): boolean =>
  EMAIL_PATTERN.test(value.trim());

export const validateName = (value: string): string | undefined => {
  if (value.trim().length < 2) return "Use at least 2 characters.";
  if (value.trim().length > 100) return "Names are limited to 100 characters.";
  return undefined;
};

export const validateEmail = (
  value: string,
  requiredMessage = "Enter your email address.",
): string | undefined => {
  if (!value.trim()) return requiredMessage;
  if (!isValidEmail(value)) return "Enter a valid email address.";
  return undefined;
};

interface PasswordValidationOptions {
  required?: boolean;
  requiredMessage?: string;
}

export const validatePassword = (
  value: string,
  {
    required = true,
    requiredMessage = "Enter your password.",
  }: PasswordValidationOptions = {},
): string | undefined => {
  if (!value) return required ? requiredMessage : undefined;
  if (value.length < PASSWORD_MIN_LENGTH) {
    return `Use at least ${PASSWORD_MIN_LENGTH} characters.`;
  }
  if (passwordByteLength(value) > PASSWORD_MAX_BYTES) {
    return "Passwords must be 72 bytes or fewer.";
  }
  return undefined;
};

export const areStringArraysEqual = (
  first: readonly string[],
  second: readonly string[],
): boolean =>
  first.length === second.length &&
  first.every((value, index) => value === second[index]);

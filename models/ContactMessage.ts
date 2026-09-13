export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  createdAt: Date;
}

export interface ContactMessageInput {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

export interface ValidationResult {
  isValid: boolean;
  errors: {
    name?: string;
    email?: string;
    message?: string;
  };
  sanitizedData?: {
    name: string;
    email: string;
    message: string;
  };
}

export function validateContactInput(input: ContactMessageInput): ValidationResult {
  const errors: { name?: string; email?: string; message?: string } = {};

  if (!input.name || typeof input.name !== "string" || input.name.trim().length === 0) {
    errors.name = "Name is required.";
  } else if (input.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (input.name.trim().length > 100) {
    errors.name = "Name cannot exceed 100 characters.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email || typeof input.email !== "string" || input.email.trim().length === 0) {
    errors.email = "Email address is required.";
  } else if (!emailRegex.test(input.email.trim())) {
    errors.email = "Please provide a valid email address.";
  } else if (input.email.trim().length > 120) {
    errors.email = "Email cannot exceed 120 characters.";
  }

  if (!input.message || typeof input.message !== "string" || input.message.trim().length === 0) {
    errors.message = "Message is required.";
  } else if (input.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  } else if (input.message.trim().length > 3000) {
    errors.message = "Message cannot exceed 3,000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: {},
    sanitizedData: {
      name: (input.name as string).trim(),
      email: (input.email as string).trim().toLowerCase(),
      message: (input.message as string).trim(),
    },
  };
}

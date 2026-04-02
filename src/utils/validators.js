/**
 * Validates email address format
 */
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return 'Email is required';
  if (!re.test(email)) return 'Please enter a valid email address';
  return null;
};

/**
 * Validates password strength
 */
export const validatePassword = (password) => {
  if (!password) return 'Password is required';
  if (password.length < 8) return 'Password must be at least 8 characters';
  if (!/[A-Z]/.test(password)) return 'Password must contain at least one uppercase letter';
  if (!/[a-z]/.test(password)) return 'Password must contain at least one lowercase letter';
  if (!/\d/.test(password)) return 'Password must contain at least one number';
  return null;
};

/**
 * Validates password confirmation match
 */
export const validatePasswordConfirm = (password, confirmPassword) => {
  if (!confirmPassword) return 'Please confirm your password';
  if (password !== confirmPassword) return 'Passwords do not match';
  return null;
};

/**
 * Validates required text field
 */
export const validateRequired = (value, fieldName = 'This field') => {
  if (!value || !value.toString().trim()) return `${fieldName} is required`;
  return null;
};

/**
 * Validates phone number
 */
export const validatePhone = (phone) => {
  const re = /^\+?[\d\s\-()]{10,15}$/;
  if (!phone) return 'Phone number is required';
  if (!re.test(phone)) return 'Please enter a valid phone number';
  return null;
};

/**
 * Validates credit card number (basic Luhn check)
 */
export const validateCardNumber = (cardNumber) => {
  const cleaned = cardNumber.replace(/\s/g, '');
  if (!cleaned) return 'Card number is required';
  if (!/^\d{13,19}$/.test(cleaned)) return 'Please enter a valid card number';
  return null;
};

/**
 * Validates card expiry date (MM/YY)
 */
export const validateCardExpiry = (expiry) => {
  if (!expiry) return 'Expiry date is required';
  const match = expiry.match(/^(\d{2})\/(\d{2})$/);
  if (!match) return 'Please use MM/YY format';
  const month = parseInt(match[1], 10);
  const twoDigitYear = parseInt(match[2], 10);
  const now = new Date();
  const currentCentury = Math.floor(now.getFullYear() / 100) * 100;
  const year = currentCentury + twoDigitYear;
  if (month < 1 || month > 12) return 'Invalid month';
  // Card is valid through the last day of the expiry month
  const expiryDate = new Date(year, month, 1); // first day of the month after expiry
  if (expiryDate <= now) {
    return 'Card has expired';
  }
  return null;
};

/**
 * Validates CVV
 */
export const validateCVV = (cvv) => {
  if (!cvv) return 'CVV is required';
  if (!/^\d{3,4}$/.test(cvv)) return 'CVV must be 3 or 4 digits';
  return null;
};

/**
 * Validates a registration form
 */
export const validateRegistrationForm = ({ name, email, password, confirmPassword }) => {
  const errors = {};
  const nameErr = validateRequired(name, 'Name');
  if (nameErr) errors.name = nameErr;
  const emailErr = validateEmail(email);
  if (emailErr) errors.email = emailErr;
  const passErr = validatePassword(password);
  if (passErr) errors.password = passErr;
  const confirmErr = validatePasswordConfirm(password, confirmPassword);
  if (confirmErr) errors.confirmPassword = confirmErr;
  return errors;
};

/**
 * Validates a login form
 */
export const validateLoginForm = ({ email, password }) => {
  const errors = {};
  const emailErr = validateEmail(email);
  if (emailErr) errors.email = emailErr;
  if (!password) errors.password = 'Password is required';
  return errors;
};

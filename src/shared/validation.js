export const isValidEmail = value =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const digitsOnly = value => value.replace(/\D/g, '');

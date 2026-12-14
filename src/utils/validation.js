export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateUsername = (username) => {
  return username.length >= 3 && username.length <= 20;
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const validateFullName = (fullName) => {
  return fullName.trim().length >= 2;
};
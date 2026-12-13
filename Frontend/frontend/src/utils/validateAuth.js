const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateAuthFields = ({ name, email, password }, { requireName = false } = {}) => {
  const errors = {};

  if (requireName && !String(name || "").trim()) {
    errors.name = "Name is required";
  }

  const trimmedEmail = String(email || "").trim();
  if (!trimmedEmail) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Enter a valid email";
  }

  const trimmedPassword = String(password || "").trim();
  if (!trimmedPassword) {
    errors.password = "Password is required";
  } else if (trimmedPassword.length < 6) {
    errors.password = "Password must be at least 6 characters long";
  }

  return errors;
};

import { body, validationResult } from "express-validator";

function validate(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array(),
    });
  }

  next();
}

const ALLOWED_LANGUAGES = ["javascript", "python", "java", "c", "cpp"];

const validateCreateEditor = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ max: 60 })
    .withMessage("Title must be at most 60 characters"),

  body("language")
    .trim()
    .toLowerCase()
    .notEmpty()
    .withMessage("Language is required")
    .isIn(ALLOWED_LANGUAGES)
    .withMessage(`Language must be one of: ${ALLOWED_LANGUAGES.join(", ")}`),

  validate,
];

export { validateCreateEditor };
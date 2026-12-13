import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { createEditor } from "@/api/editor.api";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import Modal from "@/components/common/Modal";
import Select from "@/components/common/Select";
import { LANGUAGES } from "@/constants/languages";
import { getEditorPath } from "@/constants/routes";
import { formShake, slideIn } from "@/lib/motion";
import { getErrorMessage, getFieldErrors } from "@/utils/getErrorMessage";

const DEFAULT_LANGUAGE = LANGUAGES[0].value;

const NewEditorModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState(DEFAULT_LANGUAGE);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const resetForm = () => {
    setTitle("");
    setLanguage(DEFAULT_LANGUAGE);
    setFieldErrors({});
    setServerError("");
    setIsShaking(false);
  };

  const handleClose = () => {
    if (isSubmitting) return;
    resetForm();
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const errors = {};

    if (!trimmedTitle) {
      errors.title = "Title is required";
    } else if (trimmedTitle.length > 60) {
      errors.title = "Title must be at most 60 characters";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setIsShaking(true);
      return;
    }

    setIsSubmitting(true);
    setServerError("");

    try {
      const data = await createEditor({ title: trimmedTitle, language });
      toast.success("Editor created");
      resetForm();
      onClose();
      navigate(getEditorPath(data.editor._id));
    } catch (error) {
      const apiFieldErrors = getFieldErrors(error);
      if (Object.keys(apiFieldErrors).length > 0) {
        setFieldErrors(apiFieldErrors);
      }
      setServerError(getErrorMessage(error, "Failed to create editor"));
      setIsShaking(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="New editor"
      description="Create a collaborative workspace for up to two developers."
    >
      <motion.form
        noValidate
        onSubmit={handleSubmit}
        variants={formShake}
        animate={isShaking ? "shake" : "idle"}
        onAnimationComplete={() => setIsShaking(false)}
        className="space-y-4"
      >
        <AnimatePresence mode="wait">
          {serverError && (
            <motion.div
              key="server-error"
              role="alert"
              variants={slideIn.up}
              initial="initial"
              animate="animate"
              exit="exit"
              className="rounded-xl border border-danger/40 bg-danger/10 px-3.5 py-2.5 text-sm text-danger"
            >
              {serverError}
            </motion.div>
          )}
        </AnimatePresence>

        <Input
          label="Title"
          name="title"
          autoFocus
          maxLength={60}
          placeholder="e.g. Binary Search Practice"
          helperText={`${title.trim().length}/60 characters`}
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (fieldErrors.title) {
              setFieldErrors((prev) => ({ ...prev, title: "" }));
            }
            if (serverError) setServerError("");
          }}
          error={fieldErrors.title}
          disabled={isSubmitting}
        />

        <Select
          label="Language"
          name="language"
          options={LANGUAGES}
          value={language}
          onChange={(e) => {
            setLanguage(e.target.value);
            if (fieldErrors.language) {
              setFieldErrors((prev) => ({ ...prev, language: "" }));
            }
          }}
          error={fieldErrors.language}
          disabled={isSubmitting}
        />

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <Button
            variant="ghost"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            Create editor
          </Button>
        </div>
      </motion.form>
    </Modal>
  );
};

export default NewEditorModal;

import mongoose from "mongoose";

const editorContentSchema = new mongoose.Schema(
  {
    editor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Editor",
      required: true,
      unique: true,
    },
    yjsState: {
      type: Buffer,
    },
  },
  { timestamps: true }
);

const editorContentModel = mongoose.model("EditorContent", editorContentSchema);
export default editorContentModel;
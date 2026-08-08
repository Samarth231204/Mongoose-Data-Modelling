import mongoose from "mongoose";

const toDoSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    complete: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: mongoose.schema.Types.ObjectId,
      ref: "User",
    },
    subToDos: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SubtoDo",
      },
    ], //Array of Sub ToDos
  },
  { timestamps: true }
);

export const ToDo = mongoose.model("Todo", toDoSchema);

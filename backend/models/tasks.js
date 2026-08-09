import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

   priority: {
    type: String,
    required: true,
  },

  deadline: {
    type: String,
    required: true,
  },

  completed: {
    type: Boolean,
    default: false,
  },

  subjectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject",
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  }
})

export const Task = mongoose.model('Task', taskSchema);
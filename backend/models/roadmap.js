import mongoose from "mongoose";

const roadmapSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    goal: {
      type: String,
      required: true,
    },

    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      required: true,
    },

    duration: {
      type: Number,
      required: true,
    },

    roadmap: {
      type: String, // AI response stored as text
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Roadmap", roadmapSchema);
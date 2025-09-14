import mongoose from "mongoose";

const bricksSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    basePrice: { type: Number, required: true, min: 0 },
    description: { type: String, default: "" },
    colors: { type: [String], default: [] },
    image: { type: String, default: "🧱" },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model("bricks", bricksSchema);
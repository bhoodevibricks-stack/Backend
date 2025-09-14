import Bricks from "../model/bircksModel.js";

export const createBrick = async (req, res) => {
  try {
    const { name } = req.body;
    const existing = await Bricks.findOne({ name });
    if (existing) {
      return res.status(400).json({ message: "Brick with this name already exists" });
    }
    const brick = await Bricks.create(req.body);
    res.status(201).json(brick);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBricks = async (_req, res) => {
  try {
    const bricks = await Bricks.find().sort({ createdAt: -1 });
    res.status(200).json(bricks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBrickById = async (req, res) => {
  try {
    const { id } = req.params;
    const brick = await Bricks.findById(id);
    if (!brick) return res.status(404).json({ message: "Brick not found" });
    res.status(200).json(brick);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBrick = async (req, res) => {
  try {
    const { id } = req.params;
    const brick = await Bricks.findByIdAndUpdate(id, req.body, { new: true });
    if (!brick) return res.status(404).json({ message: "Brick not found" });
    res.status(200).json(brick);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteBrick = async (req, res) => {
  try {
    const { id } = req.params;
    const brick = await Bricks.findByIdAndDelete(id);
    if (!brick) return res.status(404).json({ message: "Brick not found" });
    res.status(200).json({ message: "Brick deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



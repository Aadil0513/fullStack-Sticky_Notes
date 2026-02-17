import noteModel from "../models/note.js";

// Create Note
export const createNote = async (req, res) => {
  try {
    const { title, note } = req.body;

    const newNote = await noteModel.create({
      title,
      note,
      user: req.user.id,
    });

    res.status(201).json({ success: true, note: newNote });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get All Notes
export const allNotes = async (req, res) => {
  try {
    const notes = await noteModel.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, notes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Delete single note
export const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    await noteModel.findOneAndDelete({ _id: id, user: req.user.id });
    res.status(200).json({ success: true, message: "Note deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Delete all notes
export const deleteAllNotes = async (req, res) => {
  try {
    await noteModel.deleteMany({ user: req.user.id });
    res.status(200).json({ success: true, message: "All notes deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Edit note
export const editNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, note } = req.body;

    const updatedNote = await noteModel.findOneAndUpdate(
      { _id: id, user: req.user.id },
      { title, note },
      { new: true }
    );

    res.status(200).json({ success: true, note: updatedNote });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


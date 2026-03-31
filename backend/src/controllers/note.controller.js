import Note from "../models/note.model.js";

export const getNotes = async (req, res) => {
  try {
    const allNotes = await Note.find().sort({ createdAt: -1 });
    return res.status(200).json(allNotes);
  } catch (error) {
    console.error("Error in Get Notes Controller:", error);
    return res.status(500).json({ error: error.message });
  }
};

export const getOneNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found!" });
    return res.status(200).json(note);
  } catch (error) {
    console.error("Error in Get One Note Controller:", error);
    return res.status(500).json({ error: error.message });
  }
};

export const newNote = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(401).json({ message: "All feilds are required!" });
    }
    const note = new Note({ title, description });
    await note.save();
    return res.status(201).json({ message: "Note created successfully", note });
  } catch (error) {
    console.error("Error in New Note Controller:", error);
    return res.status(500).json({ error: error.message });
  }
};

export const updateNote = async (req, res) => {
  try {
    const { title, description } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, description },
      { new: true },
    );
    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found!" });
    }
    return res
      .status(200)
      .json({ message: "Note updated successfully", updatedNote });
  } catch (error) {
    console.error("Error in Update Note Controller:", error);
    return res.status(500).json({ error: error.message });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    if (!deleteNote)
      return res.status(400).json({ message: "Note not found!" });
    return res
      .status(200)
      .json({ message: `${deletedNote.title} deleted Successfully` });
  } catch (error) {
    console.error("Error in Delete Note Controller:", error);
    return res.status(500).json({ error: error.message });
  }
};

// controller/notesController.js
import Note from '../models/Note.js';

// ======================= GET ALL NOTES (with optional search/filter) =======================
export const getAllNotes = async (req, res) => {
  try {
    const { search, tag, important } = req.query;

    let filter = {};

    // Search by title/content
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } }
      ];
    }

    // Filter by tag
    if (tag) {
      filter.tags = tag;
    }

    // Filter by important
    if (important) {
      filter.important = important === "true";
    }

    const notes = await Note.find(filter).sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error in getAllNotes: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ======================= GET NOTE BY ID =======================
export const getNoteById = async (req, res) => {
  try {
    const noteId = req.params.id;
    const note = await Note.findById(noteId);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json(note);
  } catch (error) {
    console.error("Error in getNoteById: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ======================= CREATE NOTE =======================
export const createNotes = async (req, res) => {
  try {
    const { title, content, important, tags } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const note = new Note({
      title,
      content,
      important: important || false,
      tags: tags || [],
    });

    const savedNote = await note.save();
    res.status(201).json(savedNote);
  } catch (error) {
    console.error("Error in createNotes: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ======================= UPDATE NOTE =======================
export const updateNotes = async (req, res) => {
  try {
    const { title, content, important, tags } = req.body;
    const noteId = req.params.id;

    const updatedNote = await Note.findByIdAndUpdate(
      noteId,
      {
        title,
        content,
        important,
        tags,
      },
      { new: true } // return the updated document
    );

    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found!" });
    }

    res.status(200).json(updatedNote);
  } catch (error) {
    console.error("Error in updateNotes: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ======================= DELETE NOTE =======================
export const deleteNotes = async (req, res) => {
  try {
    const noteId = req.params.id;
    const deletedNote = await Note.findByIdAndDelete(noteId);

    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
    console.error("Error in deleteNotes: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

import { useState, useEffect } from "react";
import { createNote, getNotes } from "../lib/noteService.js";

import NavBar from "../components/NavBar.jsx";
import NoteCard from "../components/NoteCard.jsx";
import NotesNotFound from "../components/NotesNotFound.jsx";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    const fetchNotes = async () => {
      const data = await getNotes();
      setNotes(data);
    };
    fetchNotes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) return;

    const newNote = { title, content };
    const savedNote = await createNote(newNote);
    setNotes([...notes, savedNote]);

    setTitle("");
    setContent("");
  };

  return (
    <div>
      <NavBar />

      <h1 className="text-3xl font-bold my-4 text-center">My Notes</h1>

      {/* Create Note Form */}
      <form onSubmit={handleSubmit} className="max-w-lg mx-auto mb-8 flex flex-col gap-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="input input-bordered"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Content"
          className="textarea textarea-bordered"
        />
        <button type="submit" className="btn btn-primary">Add Note</button>
      </form>

      {/* Notes List */}
      {notes.length === 0 ? (
        <NotesNotFound />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {notes.map((note) => (
            <NoteCard key={note._id} note={note} setNotes={setNotes} />
          ))}
        </div>
      )}
    </div>
  );
}

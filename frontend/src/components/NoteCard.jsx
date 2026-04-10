import { Link } from "react-router";
import { PenSquareIcon, Trash2Icon, StarIcon } from "lucide-react";
import { formatDate } from "../lib/utils";
import api from '../lib/axios';
import toast from 'react-hot-toast';
import React from "react";

export const NoteCard = ({ note, setNotes }) => {

  const handleDelete = async (e) => {
    e.preventDefault();
    if (!window.confirm("Delete this note?")) return;

    try {
      await api.delete(`/notes/${note._id}`);
      setNotes(prev => prev.filter(n => n._id !== note._id));
      toast.success("Note deleted");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete");
    }
  };

  const toggleImportant = async (e) => {
    e.preventDefault();
    try {
      const updated = await api.put(`/notes/${note._id}`, { important: !note.important });
      setNotes(prev => prev.map(n => n._id === note._id ? updated.data : n));
      toast.success(`Marked as ${updated.data.important ? "Important" : "Not Important"}`);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update importance");
    }
  };

  return (
    <Link to={`/note/${note._id}`} className="card bg-base-100 hover:shadow-lg border-t-4 border-[#00FF9D]">
      <div className="card-body">
        <h3 className="card-title flex justify-between items-center">
          {note.title}
          <button onClick={toggleImportant}>
            <StarIcon size={20} color={note.important ? "gold" : "#ccc"} />
          </button>
        </h3>
        <p>{note.content}</p>
        {note.tags?.length > 0 && (
          <div className="flex gap-2 mt-2 flex-wrap">
            {note.tags.map(tag => <span key={tag} className="badge badge-outline">{tag}</span>)}
          </div>
        )}
        <div className="card-actions justify-between mt-4">
          <span className="text-sm text-base-content/60">{formatDate(new Date(note.createdAt))}</span>
          <div className="flex gap-1 items-center">
            <PenSquareIcon className="size-4" />
            <button className="btn btn-ghost btn-xs text-error" onClick={handleDelete}>
              <Trash2Icon className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

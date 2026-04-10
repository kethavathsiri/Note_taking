import api from "./axios.js";

// Create a new note
export const createNote = async (note) => {
  const response = await api.post("/notes", note);
  return response.data;
};

// Get all notes
export const getNotes = async () => {
  const response = await api.get("/notes");
  return response.data;
};

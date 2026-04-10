import { useEffect, useState } from 'react';
import NavBar from '../components/NavBar';
import { NoteCard } from '../components/NoteCard';
import RateLimitedUI from '../components/RateLimitedUI';
import toast from 'react-hot-toast';
import api from '../lib/axios';
import NotesNotFound from '../components/NotesNotFound';

const HomePage = () => {
  const [isRateLimit, setRateLimit] = useState(false);
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchNotes = async () => {
    setIsLoading(true);
    try {
      const response = await api.get("/notes", { params: { search: searchQuery } });
      setNotes(response.data);
      setRateLimit(false);
    } catch (error) {
      console.error("Fetch error:", error.toJSON());
      if (error.response?.status === 429) setRateLimit(true);
      else toast.error("Failed to load notes");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [searchQuery]);

  return (
    <div className='min-h-screen'>
      <NavBar />
      {isRateLimit && <RateLimitedUI />}
      <div className='max-w-7xl mx-auto p-4 mt-6'>
        {/* SearchNote removed */}
        {isLoading && <div className='text-center text-primary py-10'>Loading notes...</div>}
        {!isLoading && notes.length === 0 && !isRateLimit && <NotesNotFound />}
        {!isLoading && notes.length > 0 && !isRateLimit && (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} setNotes={setNotes} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;

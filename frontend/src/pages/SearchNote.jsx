import React, { useState } from "react";

const SearchNote = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value); // parent filters notes
  };

  return (
    <input
      type="text"
      placeholder="Search notes by title or content..."
      value={query}
      onChange={handleChange}
      className="input input-bordered w-full mb-4"
    />
  );
};

export default SearchNote;

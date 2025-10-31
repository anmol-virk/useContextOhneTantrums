import React, { useState } from "react";
import { useBookContext } from "../contexts/BookContext";

const BookForm = () => {
  const { addBook } = useBookContext();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() && author.trim()) {
      addBook(title, author);
      setTitle("");
      setAuthor("");
    }
  };

  return (
    <div className="container py-4">
      <form className="col-md-6" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          className="form-control"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Author"
          className="form-control"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
        <button className="btn btn-primary" type="submit">
          Add Book
        </button>
      </form>
    </div>
  );
};

export default BookForm;

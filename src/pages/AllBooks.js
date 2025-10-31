import React, { useState } from "react";
import { useBookContext } from "../contexts/BookContext";

const AllBooks = () => {
  const { books, toggleStatus, deleteBook } = useBookContext();
  const [filter, setFilter] = useState("All");

  const filteredBooks = books.filter((book) =>
    filter === "All" ? true : book.status === filter
  );

  return (
    <div className="container py-4">
      <h2>Book Library</h2>

      <div>
        <button
          className="btn btn-primary mb-4"
          onClick={() => setFilter("All")}
        >
          All Books ({books.length})
        </button>
        <button
          className="btn btn-primary mb-4"
          onClick={() => setFilter("Read")}
        >
          Read Books ({books.filter((b) => b.status === "Read").length})
        </button>
        <button
          className="btn btn-primary mb-4"
          onClick={() => setFilter("Unread")}
        >
          Unread Books ({books.filter((b) => b.status === "Unread").length})
        </button>
      </div>

      {filteredBooks.length === 0 ? (
        <p>No books found.</p>
      ) : (
        <ul>
          {filteredBooks.map((book) => (
            <li key={book.id}>
              <strong>{book.title}</strong> by {book.author} - {book.status}
              <button onClick={() => toggleStatus(book.id)}>
                Mark as {book.status === "Read" ? "Unread" : "Read"}
              </button>
              <button onClick={() => deleteBook(book.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AllBooks;

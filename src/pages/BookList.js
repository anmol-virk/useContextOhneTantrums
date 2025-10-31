import React, { useEffect } from "react";
import { useBookContext } from "../contexts/BookContext";
import "bootstrap/dist/css/bootstrap.min.css";

const BookList = () => {
  const { books, toggleStatus, deleteBook } = useBookContext();
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);
  return (
    <div className="container py-4">
      <h2>Book Library</h2>
      {books.length === 0 ? (
        <p>No books added yet.</p>
      ) : (
        <ul>
          {books.map((book) => (
            <li key={book.id}>
              <strong>{book.title}</strong> by {book.author} - {book.status}
              <button
                className="btn btn-primary"
                onClick={() => toggleStatus(book.id)}
              >
                Mark as {book.status === "Read" ? "Unread" : "Read"}
              </button>
              <button
                className="btn btn-primary"
                onClick={() => deleteBook(book.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default BookList;

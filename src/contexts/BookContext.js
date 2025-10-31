import { createContext, useContext, useState, useEffect } from "react";

const BookContext = createContext();
export const useBookContext = () => useContext(BookContext);

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState(() => {
    const storedBooks = localStorage.getItem("books");
    return storedBooks ? JSON.parse(storedBooks) : [];
  });

  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  const addBook = (title, author) => {
    setBooks([...books, { id: Date.now(), title, author, status: "Unread" }]);
  };

  const toggleStatus = (id) => {
    const updatedStatus = books.map((book) =>
      book.id === id
        ? { ...book, status: book.status === "Read" ? "Unread" : "Read" }
        : book
    );
    setBooks(updatedStatus);
  };

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  return (
    <BookContext.Provider value={{ books, addBook, toggleStatus, deleteBook }}>
      {children}
    </BookContext.Provider>
  );
};

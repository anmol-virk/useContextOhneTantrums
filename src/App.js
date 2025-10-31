import "bootstrap/dist/css/bootstrap.min.css";
//import "./styles.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { BookProvider } from "./contexts/BookContext";
import BookForm from "./pages/BookForm";
import BookList from "./pages/BookList";
import AllBooks from "./pages/AllBooks";
import Navbar from "./components/Nav";

export default function App() {
  return (
    <BookProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/bookForm" element={<BookForm />} />
          <Route path="/bookList" element={<BookList />} />
          <Route path="/all" element={<AllBooks />} />
        </Routes>
      </Router>
    </BookProvider>
  );
}

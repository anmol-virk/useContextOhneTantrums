import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px",
        background: "#eee",
      }}
    >
      <Link className="btn btn-primary" to="/all">
        All Books
      </Link>
      <Link className="btn btn-primary" to="/bookForm">
        Add Book
      </Link>
    </nav>
  );
};

export default Navbar;

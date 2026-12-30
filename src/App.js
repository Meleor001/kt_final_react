import "./App.css";
import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfile } from "./features/authSlice";

import Header from "./components/Header";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Book from "./pages/Book";
import Category from "./pages/Category";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddBook from "./pages/AddBook";
import EditBook from "./pages/EditBook";

function Hero() {
  return (
    <div className="hero">
      <h1>The Book Lover's Dreamland Awaits!</h1>
      <p>
        Welcome to the ultimate book lover's paradise! Join our community and
        contribute to the ever-evolving library of stories, where every book has
        a chance to inspire someone new.
      </p>
      <div className="search">
        <input type="text" placeholder="Search a Book" />
        <button type="button">Search</button>
      </div>
    </div>
  );
}

function Protected({ children }) {
  const { user, token } = useSelector((state) => state.auth);
  if (!user && !token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  const dispatch = useDispatch();
  const { token, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token && !user) {
      dispatch(fetchProfile());
    }
  }, [token, user, dispatch]);

  return (
    <div className="page">
      <div className="top">
        <Header />
        <Routes>
          <Route path="/" element={<Hero />} />
        </Routes>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/book/:id" element={<Book />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/add"
          element={
            <Protected>
              <AddBook />
            </Protected>
          }
        />
        <Route
          path="/category"
          element={
            <Protected>
              <Category />
            </Protected>
          }
        />
        <Route
          path="/edit/:id"
          element={
            <Protected>
              <EditBook />
            </Protected>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;

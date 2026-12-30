import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBooks } from "../features/bookSlice";
import BookCard from "../components/BookCard";

function Shop() {
  const dispatch = useDispatch();

  const { books, loading } = useSelector((state) => state.books);

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  return (
    <section className="picks">
      <h2>Магазин</h2>

      {loading && books.length === 0 && <p className="hint">Загрузка...</p>}
      {!loading && books.length === 0 && (
        <p className="hint">Книг нет</p>
      )}

      <div className="books">
        {books.map((book, index) => (
          <BookCard key={book._id} book={book} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Shop;

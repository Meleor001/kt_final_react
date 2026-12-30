import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBooks } from "../features/bookSlice";
import shelf from "../images/last_block.png";
import BookCard from "../components/BookCard";

function Home() {
  const dispatch = useDispatch();
  const { books, loading } = useSelector((state) => state.books);

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  return (
    <section className="picks">
      <h2>Our Best Picks</h2>

      {loading && books.length === 0 && <p className="hint">Загрузка...</p>}

      <div className="books">
        {books.slice(0, 4).map((book, index) => (
          <BookCard key={book._id} book={book} index={index} />
        ))}
      </div>

      <div className="dots">
        <span></span>
        <span className="active"></span>
        <span></span>
      </div>

      <section className="bottom">
        <img className="shelf" src={shelf} alt="Find magic within the pages" />
      </section>
    </section>
  );
}

export default Home;

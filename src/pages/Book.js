import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fetchOneBook, deleteBook } from "../features/bookSlice";
import { bookCover } from "../utils/bookImage";

function Book() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { current, loading, error } = useSelector((state) => state.books);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchOneBook(id));
  }, [dispatch, id]);

  const handleDelete = () => {
    dispatch(deleteBook(id));
    navigate("/shop");
  };

  if (loading && !current) {
    return <p className="book-page">Загрузка...</p>;
  }

  if (error) {
    return <p className="book-page">{error}</p>;
  }

  if (!current) {
    return null;
  }

  return (
    <div className="book-page">
      <img src={bookCover(current)} alt={current.title} />
      <h2>{current.title}</h2>
      <p>{current.author}</p>
      {current.category && <p>{current.category.name}</p>}
      <p>{current.description}</p>
      <p>{current.price} руб.</p>
      <p>В наличии: {current.quantity}</p>
      {user && (user.role === "admin" || (current.user && current.user._id === user.id)) && (
        <p>
          <Link to={`/edit/${current._id}`}>Изменить</Link>
          <button onClick={handleDelete}>Удалить</button>
        </p>
      )}
      <p>
        <Link to="/shop">Назад</Link>
      </p>
    </div>
  );
}

export default Book;

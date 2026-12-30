import { Link } from "react-router-dom";
import { bookCover } from "../utils/bookImage";

function BookCard({ book, index }) {
  return (
    <div className="book">
      <Link to={`/book/${book._id}`}>
        <img src={bookCover(book, index)} alt={book.title} />
        <h3>{book.title}</h3>
      </Link>
      <p>{book.author}</p>
      <p>{book.price} руб.</p>
    </div>
  );
}

export default BookCard;

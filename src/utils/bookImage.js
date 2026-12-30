import book1 from "../images/1-book.png";
import book2 from "../images/2-book.png";
import book3 from "../images/3-book.png";
import book4 from "../images/4-book.png";

export const FALLBACK_COVERS = [book1, book2, book3, book4];
export const API_URL = "http://localhost:5000";

export function bookCover(book, index = 0) {
  if (book && book.image) {
    if (book.image.startsWith("/uploads")) {
      return `${API_URL}${book.image}`;
    }
    return book.image;
  }
  return FALLBACK_COVERS[index % FALLBACK_COVERS.length];
}

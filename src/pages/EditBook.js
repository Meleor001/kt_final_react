import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { fetchOneBook, updateBook, fetchCategories } from "../features/bookSlice";

function EditBook() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { current, loading, error, categories } = useSelector(
    (state) => state.books
  );

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
    dispatch(fetchOneBook(id));
    dispatch(fetchCategories());
  }, [dispatch, id]);

  useEffect(() => {
    if (current) {
      setTitle(current.title);
      setAuthor(current.author);
      setDescription(current.description || "");
      setPrice(String(current.price));
      setQuantity(String(current.quantity));
      setCategory(current.category && current.category._id ? current.category._id : "");
    }
  }, [current]);

  const handleUpdate = async () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("author", author);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("quantity", quantity);
    formData.append("category", category);
    if (image) {
      formData.append("image", image);
    }

    const result = await dispatch(updateBook({ id, formData }));
    if (updateBook.fulfilled.match(result)) {
      navigate("/shop");
    }
  };

  return (
    <div className="form-page">
      <div className="form">
        <h1>Редактирование книги</h1>
        <input
          placeholder="Название"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Автор"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <input
          placeholder="Описание"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          placeholder="Цена"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="number"
          placeholder="Количество"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Без категории</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>
        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        {error && <p className="error-msg">{error}</p>}
        <button disabled={loading} onClick={handleUpdate}>
          Сохранить
        </button>
      </div>
    </div>
  );
}

export default EditBook;

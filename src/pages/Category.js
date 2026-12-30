import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories, addCategory } from "../features/bookSlice";

function Category() {
  const dispatch = useDispatch();

  const { categories, error } = useSelector((state) => state.books);

  const [name, setName] = useState("");

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleAdd = async () => {
    const result = await dispatch(addCategory(name));
    if (addCategory.fulfilled.match(result)) {
      setName("");
    }
  };

  return (
    <div className="form-page">
      <div className="form">
        <h1>Категории</h1>
        <input
          placeholder="Название категории"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {error && <p className="error-msg">{error}</p>}
        <button onClick={handleAdd}>Добавить</button>
        <ul>
          {categories.map((category) => (
            <li key={category._id}>{category.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Category;

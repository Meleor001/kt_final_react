import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "http://localhost:5000/api/book";
const CATEGORY_URL = "http://localhost:5000/api/category";

const authHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
});

export const fetchBooks = createAsyncThunk(
  "books/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/`);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Не удалось загрузить книги");
      }
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchOneBook = createAsyncThunk(
  "books/fetchOne",
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/${id}`);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Не удалось загрузить книгу");
      }
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const addBook = createAsyncThunk(
  "books/add",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/create`, {
        method: "POST",
        headers: authHeader(),
        body: formData,
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Не удалось добавить книгу");
      }
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateBook = createAsyncThunk(
  "books/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/update/${id}`, {
        method: "PATCH",
        headers: authHeader(),
        body: formData,
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Не удалось изменить книгу");
      }
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const deleteBook = createAsyncThunk(
  "books/delete",
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/delete/${id}`, {
        method: "DELETE",
        headers: authHeader(),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.message || "Не удалось удалить книгу");
      }
      return id;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchCategories = createAsyncThunk(
  "books/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${CATEGORY_URL}/`);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Не удалось загрузить категории");
      }
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const addCategory = createAsyncThunk(
  "books/addCategory",
  async (name, { rejectWithValue }) => {
    try {
      const response = await fetch(`${CATEGORY_URL}/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
        },
        body: JSON.stringify({ name }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Не удалось добавить категорию");
      }
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const bookSlice = createSlice({
  name: "books",
  initialState: {
    books: [],
    categories: [],
    current: null,
    error: null,
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.books = action.payload;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchOneBook.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOneBook.fulfilled, (state, action) => {
        state.loading = false;
        state.current = action.payload;
      })
      .addCase(fetchOneBook.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addBook.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addBook.fulfilled, (state, action) => {
        state.loading = false;
        state.books.push(action.payload);
      })
      .addCase(addBook.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateBook.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateBook.fulfilled, (state, action) => {
        state.loading = false;
        state.current = action.payload;
        state.books = state.books.map((b) =>
          b._id === action.payload._id ? action.payload : b
        );
      })
      .addCase(updateBook.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteBook.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.loading = false;
        state.books = state.books.filter((b) => b._id !== action.payload);
      })
      .addCase(deleteBook.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      .addCase(addCategory.fulfilled, (state, action) => {
        state.categories.push(action.payload);
      });
  },
});

export default bookSlice.reducer;

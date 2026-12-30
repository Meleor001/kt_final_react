import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import logo from "../images/logo.png";

function Header() {
  const { user } = useSelector((state) => state.auth);

  return (
    <header className="header">
      <div className="brand">
        <img src={logo} alt="logo" />
        <div>
          NETH<br />BOOKPOINT
        </div>
      </div>

      <nav className="nav">
        <Link to="/">Главная</Link>
        <Link to="/shop">Магазин</Link>
        {user && <Link to="/add">Добавить книгу</Link>}
        {user && <Link to="/category">Категории</Link>}
      </nav>

      <div className="user">
        {user ? (
          <span>{user.email}</span>
        ) : (
          <>
            <Link className="auth-link" to="/login">
              Вход
            </Link>
            <Link className="auth-link" to="/register">
              Регистрация
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;

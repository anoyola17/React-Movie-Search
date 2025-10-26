import { Link } from "react-router-dom";
import "../css/navbar.css";

function NavBar() {
  return (
    <>
      <nav>
        <ul id="navbar-style">
          <li className="navbar-item">
            <Link to="/">Movie Search</Link>
          </li>
          <li className="navbar-item">
            <Link to="/Results">Results</Link>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default NavBar;

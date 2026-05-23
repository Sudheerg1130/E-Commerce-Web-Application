import { Link } from "react-router-dom";

function Navbar() {
  return (

    <div style={styles.navbar}>

      <h2 style={styles.logo}>
        E-Shop
      </h2>

      <div>

        <Link to="/" style={styles.link}>
          Home
        </Link>

        <Link to="/login" style={styles.link}>
          Login
        </Link>

        <Link to="/register" style={styles.link}>
          Register
        </Link>

        <Link to="/cart" style={styles.link}>
          Cart
        </Link>

      </div>

    </div>
  );
}

const styles = {

  navbar: {
    background: "#333",
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  logo: {
    color: "white"
  },

  link: {
    color: "white",
    marginLeft: "20px",
    textDecoration: "none",
    fontSize: "18px"
  }

};

export default Navbar;
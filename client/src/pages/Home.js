import { useState } from "react";

function Home() {

  const [message, setMessage] = useState("");

  const products = [
    {
      id: 1,
      name: "Smart Watch",
      price: "₹1999",
      image: "https://via.placeholder.com/200"
    },

    {
      id: 2,
      name: "Headphones",
      price: "₹1499",
      image: "https://via.placeholder.com/200"
    },

    {
      id: 3,
      name: "Mobile Phone",
      price: "₹12999",
      image: "https://via.placeholder.com/200"
    }
  ];

  const handleCart = () => {
    setMessage("Product Added to Cart");
  };

  return (

    <div style={styles.container}>

      <h1 style={styles.title}>
        E-Commerce Store
      </h1>

      <p style={styles.message}>
        {message}
      </p>

      <div style={styles.productContainer}>

        {products.map((product) => (

          <div key={product.id} style={styles.card}>

            <img
              src={product.image}
              alt={product.name}
              style={styles.image}
            />

            <h2>{product.name}</h2>

            <p>{product.price}</p>

            <button
              style={styles.button}
              onClick={handleCart}
            >
              Add to Cart
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

const styles = {

  container: {
    padding: "40px",
    background: "#f5f5f5",
    minHeight: "100vh"
  },

  title: {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "40px"
  },

  message: {
    textAlign: "center",
    color: "green",
    marginBottom: "20px",
    fontSize: "18px"
  },

  productContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap"
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "15px",
    width: "250px",
    textAlign: "center",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  },

  image: {
    width: "100%",
    borderRadius: "10px"
  },

  button: {
    background: "#4facfe",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer"
  }

};

export default Home;
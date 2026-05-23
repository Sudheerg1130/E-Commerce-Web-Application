function Cart() {

  return (

    <div style={styles.container}>

      <h1>Your Cart</h1>

      <div style={styles.card}>

        <h2>Smart Watch</h2>

        <p>Price: ₹1999</p>

        <button style={styles.button}>
          Checkout
        </button>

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

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "15px",
    width: "300px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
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

export default Cart;
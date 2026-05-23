import { useState } from "react";

function Register() {

  const [message, setMessage] = useState("");

  const handleRegister = () => {
    setMessage("Registration Successful");
  };

  return (

    <div style={styles.container}>

      <div style={styles.box}>

        <h1>Register</h1>

        <input
          type="text"
          placeholder="Enter Name"
          style={styles.input}
        />

        <input
          type="email"
          placeholder="Enter Email"
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Enter Password"
          style={styles.input}
        />

        <button
          style={styles.button}
          onClick={handleRegister}
        >
          Register
        </button>

        <p>{message}</p>

      </div>

    </div>

  );
}

const styles = {

  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "90vh",
    background: "#f5f5f5"
  },

  box: {
    background: "white",
    padding: "40px",
    borderRadius: "15px",
    width: "300px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid gray"
  },

  button: {
    padding: "12px",
    background: "#4facfe",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  }

};

export default Register;
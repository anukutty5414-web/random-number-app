import React, { useState } from "react";

function RandomNumber() {
  // State to store random number
  const [number, setNumber] = useState(null);

  // Function to generate random number (1–100)
  const generateNumber = () => {
    const random = Math.floor(Math.random() * 100) + 1;
    setNumber(random);
  };

  return (
    <div style={styles.container}>
      <h2>🎲 Random Number Generator</h2>

      {/* Conditional Rendering */}
      {number === null ? (
        <p style={styles.text}>No number generated yet</p>
      ) : (
        <p style={styles.number}>Generated Number: {number}</p>
      )}

      <button style={styles.button} onClick={generateNumber}>
        Generate Random Number
      </button>
    </div>
  );
}

export default RandomNumber;

// Simple styling
const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial",
  },
  text: {
    fontSize: "18px",
    color: "#555",
  },
  number: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#2c3e50",
  },
  button: {
    marginTop: "20px",
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
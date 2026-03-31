import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <Navbar />

      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h1>Welcome to Fake Currency Detector</h1>
        <p>Upload and detect fake currency easily.</p>

        <button
          onClick={() => navigate("/camera")}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "8px",
            cursor: "pointer",
            backgroundColor: "#2196f3",
            color: "white",
            border: "none",
          }}
        >
          📷 Use Camera
        </button>
      </div>

      <Footer />
    </div>
  );
}

export default Home;
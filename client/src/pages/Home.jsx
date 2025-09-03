import React from "react";
import Navbar from "../components/Navbar"; // Update this path based on your file structure

const Home = () => {
  return (
    <div>
      <Navbar />
      <div style={{ padding: "20px", textAlign: "center", marginTop: "60px" }}>
        <h1>Welcome to Home Page 🎉</h1>
      </div>
    </div>
  );
};

export default Home;

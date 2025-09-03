import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";   // Import new About page
import Contact from "./pages/Contact.jsx"; // Import new Contact page

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Signup />} />
      <Route path="/home" element={<Home />} />
      <Route path="/about" element={<About />} />   {/* Add new route for About */}
      <Route path="/contact" element={<Contact />} /> {/* Add new route for Contact */}
    </Routes>
  );
};

export default App;
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';



const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // Send a request to the backend to handle the logout
      await axios.post('http://localhost:3001/logout');
      
      // Clear any local storage data
      localStorage.removeItem('token'); 
      
      alert("Logout successful!");
      
      // Redirect to the login page after a successful logout
      navigate('/'); 
    } catch (error) {
      console.error("Logout error:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Logout failed!");
    }
  };

  return (
    <nav className="bg-gray-800 p-4 text-white flex justify-between items-center">
      <div className="flex space-x-4">
        <Link to="/home" className="hover:text-gray-300">Home</Link>
        <Link to="/about" className="hover:text-gray-300">About</Link>
        <Link to="/contact" className="hover:text-gray-300">Contact</Link>
      </div>
      <div>
        <button 
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import "./App.css";
import "./index.css";
import Navbar from './components/Navbar.jsx';
import { useContext } from 'react';
import { ThemeContext } from './context/ThemeContext.jsx';

function App() {
  const {theme} = useContext(ThemeContext);

  return (
    <>
      <div className= {`App ${theme ==="dark" ? "dark-theme" : "light-theme"}`}>
        <Navbar />
        <Outlet />
        </div>
       
    </>
  )
}

export default App

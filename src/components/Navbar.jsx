import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "../index.css";
import {FiSun, FiMoon} from "react-icons/fi";

const Navbar = () => {
    const {theme, toggleTheme} = useContext(ThemeContext);
   
    return (
        <nav className= "navbar">
            <ul className="nav-itens">
                <Link to="/home" >Home</Link>
                   
                <Link to="/contact">Contato</Link>

                <button className="icon-mode" onClick={toggleTheme}>
                <FiMoon />
                </button>                
            

            </ul>
            
                
                   
        </nav>
    );
}
export default Navbar;


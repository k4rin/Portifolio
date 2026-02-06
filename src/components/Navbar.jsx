import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";
import {FiSun, FiMoon} from "react-icons/fi";
import "../index.css";

const Navbar = () => {
    const {theme, toggleTheme} = useContext(ThemeContext);
   
    return (
        <nav className= "navbar w-full flex  justify-between items-center p-4 ">
            <ul className="nav-itens x gap-8 text-lg">
                <Link to="/">Home</Link>
                   
                <Link to="/contato">Contact</Link>

                <button className="icon-mode" onClick={toggleTheme}>
                {theme === "light" ? <FiMoon size={15}/> : <FiSun size={15}/>}
                </button>                
            

            </ul>
            
                
                   
        </nav>
    );
}
export default Navbar;


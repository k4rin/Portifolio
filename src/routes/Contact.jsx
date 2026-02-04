import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";


const Contact = () => {
    const {theme, toggleTheme} = useContext(ThemeContext); //chamando o contexto para usar o tema e a função de troca de tema
  return (
    <div>       
        <h1>Página de contato</h1>
        <p>O tema atual é: {theme}</p>
    </div>
  );
}   

export default Contact;
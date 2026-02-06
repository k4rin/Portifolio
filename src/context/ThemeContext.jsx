import { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem("theme"); //verifica se tem um tema salvo no localStorage e aplica
        return savedTheme ? savedTheme : "light"; //se tiver um tema salvo, retorna ele, se não, retorna light
    });// light or dark

    
    useEffect(() => {
        localStorage.setItem("theme", theme);
    }, [theme]); //salva o tema no localStorage sempre que ele mudar

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));

    }; //função que verifica se o tema é light ou dark e troca

    return <ThemeContext.Provider value={{theme, toggleTheme}}>
        {children}
        </ThemeContext.Provider>
};

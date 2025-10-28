import { useState } from "react";
import { ThemeContext } from "./ThemeContext";
import { useEffect } from "react";

export default function ThemeContextProvider(props) {
    const [currentTheme, setCurrentTheme] = useState(localStorage.getItem('currentTheme') || 'light')
    useEffect(() => {
        document.documentElement.setAttribute("data-bs-theme", currentTheme);
        localStorage.setItem("currentTheme", currentTheme);
    }, [currentTheme])

    return <ThemeContext.Provider value={{ currentTheme, setCurrentTheme }}>
        {props.children}
    </ThemeContext.Provider>
}
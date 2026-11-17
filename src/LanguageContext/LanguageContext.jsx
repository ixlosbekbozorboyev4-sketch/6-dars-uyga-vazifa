import { createContext, useState } from "react";

const LanguageContext = createContext()

const Provider = ({ children }) => {
    const [language, setLanguage] = useState("uzb")

    return (
        <LanguageContext.Provider value={{ language, setLanguage }}>
            { children }
        </LanguageContext.Provider>
    )
}

export { LanguageContext, Provider }
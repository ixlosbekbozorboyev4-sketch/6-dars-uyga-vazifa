import { createContext, useState } from "react";

const LanguageContext = createContext()

const Provider = ({ children }) => {
    const [language, setLanguage] = useState("uz")

    return (
        <LanguageContext.Provider value={{ language, setLanguage }}>
            { children }
        </LanguageContext.Provider>
    )
}

export { LanguageContext, Provider }
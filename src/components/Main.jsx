import { useContext } from "react"
import { LanguageContext } from "../LanguageContext/LanguageContext"
import "./Main.css"

const translations = {
    uz: { title: "Tilni tanlang", text: "Salom Dunyo" },
    ru: { title: "Выберите язык", text: "Привет, мир" },
    eng: { title: "Selecting language", text: "Hello World" },
}

function Main() {
    const { language, setLanguage } = useContext(LanguageContext)
    const t = translations[language] ?? translations.uz

    return (
        <div className="container">
            <h2>{t.title}</h2>

            <select value={language} onChange={(evt) => setLanguage(evt.target.value)}>
                <option value="uz">UZ</option>
                <option value="ru">RU</option>
                <option value="eng">ENG</option>
            </select>

            <h2>{t.text}</h2>
        </div>
    )
}

export default Main

import { useContext, useState, useRef } from "react"
import React from 'react'
import { LanguageContext } from "../LanguageContext/LanguageContext"
import "./Main.css"
import { text } from "animejs"

function Main() {

    const {language, setLanguage} = useState(LanguageContext)

    const title = useRef(null)
    const text = useRef(null)

    const languageFunc = (evt) => {
        if (evt.target.value == "uz"){
            title.current.textContent = "Tilni tanlang"
            text.current.textContent = "Salom Dunyo"
        } else if (evt.target.value == "eng"){
            title.current.textContent = "Selecting language"
            text.current.textContent = "Hello World"
        } else{
            title.current.textContent = "Выберите язык"
            text.current.textContent = "Привет, мир"
        }
    }

  return (
    <>
        <div className="container">
            <h2 ref={title}>Tilni tanlang</h2>

            <select name="" id="" onChange={languageFunc}>
                <option value="uz">UZ</option>
                <option value="ru">RU</option>
                <option value="eng">ENG</option>
            </select>

            <h2 ref={text}>Salom Dunyo</h2>
        </div>
    </>
  )
}

export default Main
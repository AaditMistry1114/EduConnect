"use client"
import { useState, useEffect } from "react"
import { translations, type Language, type Translation } from "@/lib/translations"

export function useTranslation() {
  const [currentLanguage, setCurrentLanguage] = useState<Language>("en")
  const [t, setT] = useState<Translation>(translations.en)

  useEffect(() => {
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem("edu-connect-language") as Language
    if (savedLanguage && translations[savedLanguage]) {
      setCurrentLanguage(savedLanguage)
      setT(translations[savedLanguage])
    }
  }, [])

  const changeLanguage = (language: Language) => {
    if (translations[language]) {
      setCurrentLanguage(language)
      setT(translations[language])
      localStorage.setItem("edu-connect-language", language)
    }
  }

  return {
    t,
    currentLanguage,
    changeLanguage,
  }
}

import { I18n } from "i18n-js"
import { createContext, Dispatch, SetStateAction, useContext, useEffect, useState } from "react"

// Language
import { getStoredData, storeData } from "@/features/storage"
import en from "../locales/en"
import es from "../locales/es"

interface I18nContextType {
  language: string | null
  setLanguage: Dispatch<SetStateAction<string | null>>
  Traductor: I18n | null
  error: string | null
  loading: boolean
}

const I18nContext = createContext<I18nContextType>({
  language: "en",
  setLanguage: () => { },
  Traductor: null,
  error: null,
  loading: false
})

export default function I18nCtxProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [Traductor, setTraductor] = useState<I18n | null>(null)

  const initI18n = (currentLeng: string) => {
    const translations = {
      en,
      es
      // ...ja,
    };
    const Appi18n = new I18n(translations);

    Appi18n.locale = currentLeng
    Appi18n.enableFallback = true;

    setTraductor(Appi18n)
  }

  const storeLanguage = async () => {
    await storeData("leng", language ?? "en")
  }

  useEffect(() => {
    (async () => {
      try {
        setError(null)
        setLoading(true)

        const storeLeng = await getStoredData("leng")

        const leng = storeLeng ?? "en"

        await storeLanguage()
        setLanguage(leng)
        initI18n(leng)

        setLoading(false)
      } catch (e) {
        setError(`${e}`)
        setLoading(false)
      }
    })()
  }, [])

  useEffect(() => {
    if (language) {
      (async () => {
        try {
          setLoading(true)
          setError(null)

          await storeLanguage()
          initI18n(language)

          setLoading(false)
        } catch (e) { 
          setError(`${e}`)
          setLoading(false)
        }
      })()
    }
  }, [language])

  return (
    <I18nContext.Provider value={{
      language, setLanguage,
      Traductor,
      error, loading
    }}>
      {children}
    </I18nContext.Provider>
  )
}

export const useI18n = () => useContext(I18nContext)

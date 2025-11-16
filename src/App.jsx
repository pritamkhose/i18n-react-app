import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { useTranslation } from "react-i18next";

function App() {
  const { t, i18n } = useTranslation();
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>{t("welcome")}</h1>
      <button onClick={() => changeLanguage("en")}>English</button>
      <button onClick={() => changeLanguage("fr")}>Français</button>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          {t('count_is', { count })}
        </button>
        <p>
          {t('edit')} <code>{t('filepath')}</code> {t('editsave')}
           {t('learn_more')} 
        </p>
      </div>
      <p className="read-the-docs">
        {t('learn_more')} 
      </p>
    </>
  )
}

export default App

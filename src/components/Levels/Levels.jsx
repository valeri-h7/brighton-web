import React from 'react';
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import './levels.css';

export default function Levels() {
    const { t } = useTranslation();
  return (
    <section className="levels">
        
        <div className='level-card-inicial'>
            <h3>{t("levels.sustitulo1")}</h3>
            <p>{t("levels.parrafo1")}</p>
            <Link to="/IngresoJardin">{t("levels.frase")}</Link>
            </div>
            
        
        <div className="level-card-primario">
            <h3>{t("levels.sustitulo2")}</h3>
            <p>{t("levels.parrafo2")}</p>
            <Link to="/ingresoPrimario">{t("levels.frase")}</Link>
        </div>
        <div className="level-card-secundario">
            <h3>{t("levels.sustitulo3")}</h3>
            <p>{t("levels.parrafo3")}</p>
            <Link to="/ingresoSecundario">{t("levels.frase")}</Link>
        </div>

    </section>
  )
}

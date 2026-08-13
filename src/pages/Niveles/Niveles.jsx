import React from 'react'
import { useTranslation } from "react-i18next";
import Header from "../../components/Header/Header"
import Partners from "../../components/Partners/Partners"
import Footer from "../../components/Footer/Footer"
import "./niveles.css"

export default function Niveles() {
  const { t } = useTranslation();
  return (
      <>

        <Header />

        <section className="niveles">

<div className="niveles-container">
    <h2>{t("niveles.titulo")}</h2>
    <p className="niveles-subtitle">{t("niveles.sustitulo1")}</p>

    <div className="instituto">
        <h3>{t("niveles.sustitulo2")}</h3>
        <p>{t("niveles.parrafo1")}</p>
        <span>{t("niveles.frase")}</span>
    </div>

    <div className="niveles-grid">

        <div className="nivel-card">
            <h3>{t("niveles.inicial.titulo")}</h3>
            <h4>{t("niveles.inicial.subtitulo1")}</h4>
            <p>{t("niveles.inicial.parrafo1")}</p>
            <p>{t("niveles.inicial.parrafo2")}</p>

            <h4>{t("niveles.inicial.subtitulo2")}</h4>
            <p>{t("niveles.inicial.parrafo3")}</p>
            <p>{t("niveles.inicial.parrafo4")}</p>
        </div>

        <div className="nivel-card">
            <h3>{t("niveles.primaria.titulo")}</h3>
            <h4>{t("niveles.primaria.subtitulo")}</h4>
            <p>{t("niveles.primaria.parrafo1")}</p>
            <p>{t("niveles.primaria.parrafo2")}</p>
            <p>{t("niveles.primaria.parrafo3")}</p>
        </div>

        <div className="nivel-card">
            <h3>{t("niveles.secundaria1.titulo")}</h3>
            <h4>{t("niveles.secundaria1.subtitulo")}</h4>
            <p>{t("niveles.secundaria1.parrafo1")}</p>
            <p>{t("niveles.secundaria1.parrafo2")}</p>
            <p>{t("niveles.secundaria1.parrafo3")}</p>
        </div>

        <div className="nivel-card destacado">
            <h3>{t("niveles.secundaria2.titulo")}</h3>
            <h4>{t("niveles.secundaria2.subtitulo")}</h4>
            <p>{t("niveles.secundaria2.parrafo1")}</p>
            <p>{t("niveles.secundaria2.parrafo2")}</p>
            <p>{t("niveles.secundaria2.parrafo3")}</p>
            <p>{t("niveles.secundaria2.parrafo4")}</p>
        </div>

    </div>

                    

          </div>

        </section>

        <Partners />

        <Footer />
      </>
  );
}

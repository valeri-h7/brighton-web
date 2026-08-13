import React from "react"
import Header from "../../components/Header/Header"
import Footer from "../../components/Footer/Footer"
import "./bilinguismo.css";
import { useTranslation } from "react-i18next";
import img from "../../assets/images/back-img-1.jfif"

export default function Bilinguismo() {
  const { t } = useTranslation();
  return (
    <>
      <Header />

      <section className="bilinguismo">
        <div className="bilinguismo-container">
          <h2>{t("bilinguismo.titulo")}</h2>
          <div className="bilinguismo-intro">
            <div className="intro-img">
              <img 
              src={img}
              alt="Bilingüismo Brighton" />
            </div>

            <div className="intro-text">
              <p>{t("bilinguismo.parrafo1")}</p>
              <p>{t("bilinguismo.parrafo2")}</p>
            </div>
          </div>

          <div className="bilinguismo-content">
            <p>{t("bilinguismo.parrafo3")}</p>
            <p>{t("bilinguismo.parrafo4")}</p>
            <p>{t("bilinguismo.parrafo5")}</p>
            <p>{t("bilinguismo.parrafo6")}</p>
            <p>{t("bilinguismo.parrafo7")}</p>
            <p>{t("bilinguismo.parrafo8")}</p>
            <p>{t("bilinguismo.parrafo9")}</p>
            <p>{t("bilinguismo.parrafo10")}</p> 
            <p>{t("bilinguismo.parrafo11")}</p>
            <p>{t("bilinguismo.parrafo12")}</p>

          </div>

        </div>
      </section>

      <Footer/>
    </>
  )
}
 
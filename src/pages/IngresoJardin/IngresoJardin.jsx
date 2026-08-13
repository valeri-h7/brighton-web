import React from "react";
import { useTranslation } from "react-i18next";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import "../Ingreso-styles/ingreso.css";

export default function IngresoJardin() {
  const { t } = useTranslation();
  return (
    <>
    <Header />
    <section className="ingreso">

    <div className="ingreso-container">
  <h2>{t("ingresoInicial.titulo")}</h2>

  <p className="ingreso-subtitle">
    {t("ingresoInicial.subtitulo")} • {t("ingresoInicial.desde")}{" "}
    <strong>{t("ingresoInicial.edad")}</strong>
  </p>

  <div className="ingreso-card">

    <h3>
      {t("ingresoInicial.documentacion")}
      <br />
      {t("ingresoInicial.nivel")}
    </h3>

    <div className="ingreso-info">

      <div className="ingreso-block">

        <h4>{t("ingresoInicial.inscripcion")}</h4>

        <ul>
          <li>{t("ingresoInicial.lista1.item1")}</li>
          <li>{t("ingresoInicial.lista1.item2")}</li>
          <li>{t("ingresoInicial.lista1.item3")}</li>
          <li>{t("ingresoInicial.lista1.item4")}</li>
          <li>{t("ingresoInicial.lista1.item5")}</li>
          <li>{t("ingresoInicial.lista1.item6")}</li>
          <li>{t("ingresoInicial.lista1.item7")}</li>
        </ul>

      </div>

      <div className="ingreso-block">

        <h4>{t("ingresoInicial.inicio")}</h4>

        <ul>
          <li>{t("ingresoInicial.lista2.item1")}</li>
          <li>{t("ingresoInicial.lista2.item2")}</li>
          <li>{t("ingresoInicial.lista2.item3")}</li>
          <li>{t("ingresoInicial.lista2.item4")}</li>
          <li>{t("ingresoInicial.lista2.item5")}</li>
        </ul>

      </div>

    </div>

  </div>

</div>
         

    </section>
    <Footer />
    </>
    
    
  )
}

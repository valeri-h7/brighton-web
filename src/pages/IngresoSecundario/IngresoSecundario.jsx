import React from "react"
import { useTranslation } from "react-i18next";
import Header from "../../components/Header/Header"
import Footer from "../../components/Footer/Footer"
import "../Ingreso-styles/ingreso.css"

export default function IngresoSecundario() {
    const { t } = useTranslation();
  return (
    <>
      <Header />
      <section className="ingreso">

    <div className="ingreso-container">

    <h2>{t("ingresoSecundario.titulo")}</h2>

    <p className="ingreso-subtitle">
        {t("ingresoSecundario.subtitulo")}
    </p>

    <div className="ingreso-card">

        <h3>{t("ingresoSecundario.documentacion")}</h3>

        <div className="ingreso-info">

            <div className="ingreso-block">

                <h4>{t("ingresoSecundario.inscripcion")}</h4>

                <ul>
                    <li>{t("ingresoSecundario.lista1.item1")}</li>
                    <li>{t("ingresoSecundario.lista1.item2")}</li>
                    <li>{t("ingresoSecundario.lista1.item3")}</li>
                    <li>{t("ingresoSecundario.lista1.item4")}</li>
                    <li>{t("ingresoSecundario.lista1.item5")}</li>
                    <li>{t("ingresoSecundario.lista1.item6")}</li>
                    <li>{t("ingresoSecundario.lista1.item7")}</li>
                    <li>{t("ingresoSecundario.lista1.item8")}</li>
                    <li>{t("ingresoSecundario.lista1.item9")}</li>
                    <li>{t("ingresoSecundario.lista1.item10")}</li>
                    <li>{t("ingresoSecundario.lista1.item11")}</li>
                </ul>

            </div>

            <div className="ingreso-block">

                <h4>{t("ingresoSecundario.inicio")}</h4>

                <ul>
                    <li>{t("ingresoSecundario.lista2.item1")}</li>
                    <li>{t("ingresoSecundario.lista2.item2")}</li>
                    <li>{t("ingresoSecundario.lista2.item3")}</li>
                    <li>{t("ingresoSecundario.lista2.item4")}</li>
                    <li>{t("ingresoSecundario.lista2.item5")}</li>
                    <li>{t("ingresoSecundario.lista2.item6")}</li>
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

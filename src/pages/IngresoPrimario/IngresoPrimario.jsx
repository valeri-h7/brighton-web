import React from "react"
import { useTranslation } from "react-i18next";
import Header from "../../components/Header/Header"
import Footer from "../../components/Footer/Footer"
import "../Ingreso-styles/ingreso.css"

export default function IngresoPrimario() {
    const { t } = useTranslation();
  return (
    <>
        <Header />
        <section className="ingreso">

    <div className="ingreso-container">

    <h2>{t("ingresoPrimario.titulo")}</h2>

    <p className="ingreso-subtitle">
        {t("ingresoPrimario.subtitulo")}
    </p>

    <div className="ingreso-card">

        <h3>
            {t("ingresoPrimario.documentacion")}
        </h3>

        <div className="ingreso-info">

            <div className="ingreso-block">

                <h4>{t("ingresoPrimario.inscripcion")}</h4>

                <ul>
                    <li>{t("ingresoPrimario.lista1.item1")}</li>
                    <li>{t("ingresoPrimario.lista1.item2")}</li>
                    <li>{t("ingresoPrimario.lista1.item3")}</li>
                    <li>{t("ingresoPrimario.lista1.item4")}</li>
                    <li>{t("ingresoPrimario.lista1.item5")}</li>
                    <li>{t("ingresoPrimario.lista1.item6")}</li>
                    <li>{t("ingresoPrimario.lista1.item7")}</li>
                    <li>{t("ingresoPrimario.lista1.item8")}</li>
                </ul>

            </div>

            <div className="ingreso-block">

                <h4>{t("ingresoPrimario.inicio")}</h4>

                <ul>
                    <li>{t("ingresoPrimario.lista2.item1")}</li>
                    <li>{t("ingresoPrimario.lista2.item2")}</li>
                    <li>{t("ingresoPrimario.lista2.item3")}</li>
                    <li>{t("ingresoPrimario.lista2.item4")}</li>
                    <li>{t("ingresoPrimario.lista2.item5")}</li>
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

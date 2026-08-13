import { useState } from "react";
import Header from "../../components/Header/Header"
import Footer from "../../components/Footer/Footer";
import "./uniforme.css";
import { useTranslation } from "react-i18next";
import uniforme1 from "../../assets/images/uniforme1.jpg";
import uniforme2 from "../../assets/images/uniforme2.jpg";
import uniforme3 from "../../assets/images/uniforme3.jpg";
import uniforme4 from "../../assets/images/uniforme4.jpg";
import uniforme5 from "../../assets/images/uniforme5.jpg";
import uniforme6 from "../../assets/images/uniforme6.jpg";
import uniforme7 from "../../assets/images/uniforme7.jpg";
import uniforme8 from "../../assets/images/uniforme8.jpg";
import uniforme9 from "../../assets/images/uniforme9.jpg";

const IMAGENES = [
  uniforme1,
  uniforme2,
  uniforme3,
  uniforme4,
  uniforme5,
  uniforme6,
  uniforme7,
  uniforme8,
  uniforme9
];

const TOTAL_PAGINAS = Math.ceil(IMAGENES.length / 3);

export default function Uniforme() {
  const [actual, setActual] = useState(0);
  const { t } = useTranslation();

  return (
    <>
    <Header />
      <section className="uniforme">
        <div className="uniforme-container">

    <h2>{t("uniforme.titulo")}</h2>

    <p className="uniforme-subtitle">
        {t("uniforme.subtitulo")}
    </p>

    <div className="uniforme-content">

        <div className="uniforme-info">

            <div className="uniforme-card">

                <h3>{t("uniforme.mujeres.titulo")}</h3>

                <ul>
                    <li>{t("uniforme.mujeres.item1")}</li>
                    <li>{t("uniforme.mujeres.item2")}</li>
                    <li>{t("uniforme.mujeres.item3")}</li>
                    <li>{t("uniforme.mujeres.item4")}</li>
                    <li>{t("uniforme.mujeres.item5")}</li>
                    <li>{t("uniforme.mujeres.item6")}</li>
                    <li>{t("uniforme.mujeres.item7")}</li>
                    <li>{t("uniforme.mujeres.item8")}</li>
                    <li>{t("uniforme.mujeres.item9")}</li>
                </ul>

            </div>

            <div className="uniforme-card">

                <h3>{t("uniforme.varones.titulo")}</h3>

                <ul>
                    <li>{t("uniforme.varones.item1")}</li>
                    <li>{t("uniforme.varones.item2")}</li>
                    <li>{t("uniforme.varones.item3")}</li>
                    <li>{t("uniforme.varones.item4")}</li>
                    <li>{t("uniforme.varones.item5")}</li>
                    <li>{t("uniforme.varones.item6")}</li>
                    <li>{t("uniforme.varones.item7")}</li>
                    <li>{t("uniforme.varones.item8")}</li>
                </ul>

            </div>

        </div>

            <div className="uniforme-slider">
              <div className="slider-images-container">
                {IMAGENES[actual * 3] && (
                  <img
                    src={IMAGENES[actual * 3]}
                    alt={`Uniforme ${actual * 3 + 1}`}
                    className="slider-image"
                  />
                )}

                {IMAGENES[actual * 3 + 1] && (
                  <img
                    src={IMAGENES[actual * 3 + 1]}
                    alt={`Uniforme ${actual * 3 + 2}`}
                    className="slider-image"
                  />
                )}

                {IMAGENES[actual * 3 + 2] && (
                  <img
                    src={IMAGENES[actual * 3 + 2]}
                    alt={`Uniforme ${actual * 3 + 3}`}
                    className="slider-image"
                  />
                )}
              </div>

              <div className="slider-navigation">
                {Array.from({ length: TOTAL_PAGINAS }).map((_, index) => (
                  <span
                    key={index}
                    className={actual === index ? "dot active" : "dot"}
                    onClick={() => setActual(index)}
                    role="button"
                    aria-label={`Ir a página ${index + 1}`}
                  />
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
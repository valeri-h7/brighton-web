
import React, { useState, useEffect } from "react";
import "./hero.css";
import { useTranslation } from "react-i18next";
import img1 from "../../assets/images/back-img-1.jfif";
import img2 from "../../assets/images/back-img-2.jfif";
import img3 from "../../assets/images/back-img-3.jfif";
import img4 from "../../assets/images/back-img-4.jfif";
import img5 from "../../assets/images/back-img-5.jpg";

export default function Hero() {

  const { t } = useTranslation();

  const slides = t("hero.slides", { returnObjects: true });

  const diapositivas = [
        {
            image: img1,
            ...slides[0]
        },
        {
            image: img2,
            ...slides[1]
        },
        {
            image: img3,
            ...slides[2]
        },
        {
            image: img4,
            ...slides[3]
        },
        {
            image: img5,
            ...slides[4]
        }
    ];


  const [indiceActual, setIndiceActual] = useState(0);

  useEffect(() => {

    const intervalo = setInterval(() => {

      setIndiceActual((prev) => (prev + 1) % diapositivas.length);

    }, 6000);

    return () => clearInterval(intervalo);

  }, []);

  return (

    <section className="hero">

      <div className="hero-banner">

        <img
          src={diapositivas[indiceActual].image}
          alt={diapositivas[indiceActual].school}
          className="hero-image"
        />

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <div className="hero-left">

            <span className="hero-small">
              {diapositivas[indiceActual].title}
            </span>

            <h1>
              {diapositivas[indiceActual].school}
            </h1>

            <p>
              {diapositivas[indiceActual].description}
            </p>

          </div>

          <div className="hero-card">

            <h3>
              {diapositivas[indiceActual].cardTitle}
            </h3>

            <p>
              {diapositivas[indiceActual].cardText}
            </p>

          </div>

        </div>

        <div className="hero-dots">
          {diapositivas.map((_, indice) => (
            <button
            key={indice}
            className={`dot ${indice === indiceActual ? "active" : ""}`}
            onClick={() => setIndiceActual(indice)}
            aria-label={`Ir a la diapositiva ${indice + 1}`}
            />
            ))}
        </div>

      </div>

      

    </section>

  );

}


import React from "react";
import { useTranslation } from "react-i18next";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

import "./galeria.css";

import img1 from "../../assets/images/back-img-1.jfif";
import img2 from "../../assets/images/back-img-2.jfif";
import img3 from "../../assets/images/back-img-3.jfif";
import img4 from "../../assets/images/back-img-4.jfif";
import img5 from "../../assets/images/back-img-5.jpg";

import historia1 from "../../assets/images/img-historia.jfif";
import historia2 from "../../assets/images/img-historia2.jfif";

import history from "../../assets/images/history-img.png"



export default function Galeria() {

    const { t } = useTranslation();

    const imagenes = [
        img1,
        img2,
        img3,
        img4,
        img5,
        historia1,
        historia2,
        history
   
    ];

    return (
        <>
            <Header />

            <section className="galeria">

                <div className="galeria-container">

                    <h2>{t("galeria.titulo")}</h2>

                    <p className="galeria-subtitle">
                        {t("galeria.descripcion")}
                    </p>

                    <div className="galeria-grid">

                        {imagenes.map((imagen, index) => (
                            <div className="galeria-item" key={index}>

                                <img
                                    src={imagen}
                                    alt={`Galería ${index + 1}`}
                                />

                            </div>
                        ))}

                    </div>

                </div>

            </section>

            <Footer />
        </>
    );
}
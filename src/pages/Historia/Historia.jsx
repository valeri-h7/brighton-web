import React from "react";
import { useTranslation } from "react-i18next";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import  "./historia.css";
import imgH from "../../assets/images/back-img-5.jpg"
import img1 from "../../assets/images/img-historia.jfif"
import img2 from "../../assets/images/img-historia2.jfif"
import img from "../../assets/images/logo-br.png"

export default function Historia() {
    const { t } = useTranslation();
  return (
    <>
    <Header/>

    <section className="historia">

        <div className="historia-container">

            <h2>{t("historia.titulo")}</h2>

            <div className="historia-intro">

                <div className="intro-img"><img
                 src={imgH}
                 alt="Historia del Colegio Brighton" /></div>

                 <div className="intro-text"><p>{t("historia.parrafo1")}</p>
                <p>{t("historia.parrafo2")}</p>
                <p>{t("historia.parrafo3")}</p>
                </div>
                
                
                
            </div>
            <div className="historia-info">
                <div className="info-text">
                    <p>{t("historia.parrafo4")}</p>
                    <p>{t("historia.parrafo5")}</p>
                </div>
                
                <div className="imgs-historia">
                    <img 
                    src={img1}
                    alt="colegio Brighton" />
                    <img 
                    src={img2}
                    alt="colegio Brighton" />
                </div>
                
            </div>

            <div className="historia-final">
                <img 
                src={img} 
                alt="Escudo Brighton" />
                <p>{t("historia.parrafo6")}</p>
                <p></p>
                
            </div>
            <h3>{t("historia.sustitulo")}</h3>
            
        </div>
    </section>
        
    <Footer/>
    </>
  )
}

import React from "react";
import { useTranslation } from "react-i18next";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import "./contacto.css";

export default function Contacto() {
  const { t } = useTranslation();
  return (
    <>
    <Header />
    <section className="contacto">

      <div className="contacto-container">
        <h2>{t("contacto.titulo")}</h2>
        <div className="contacto-info">

          <div className="contacto-item">
            <h3>{t("contacto.sustitulo1")}</h3>
            <a 
               href="https://www.google.com/maps/place/Colegio+Ingl%C3%A9s+Brighton+-+Instituto+Brighton+DIPREGEP+571%2F4943/@-34.6050727,-58.530693,17z/data=!3m1!4b1!4m6!3m5!1s0x95bcb7c3d05a2589:0x74001e02bb9bec3a!8m2!3d-34.6050727!4d-58.5281181!16s%2Fg%2F12cnp08jw"
               target="_blank" 
               rel="noopener noreferrer"
               style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <p>
                <i className="bi bi-geo-alt"></i>
                Nuestra Señora del Carmen 2405/15<br />
                Villa Raffo, Sáenz Peña<br />
                Provincia de Buenos Aires<br />
                República Argentina<br />
                C.P. 1674
              </p>
            </a>
          </div>

          
          <div className="contacto-item">
            <h3>{t("contacto.sustitulo2")}</h3>
            <a 
            href="https://wa.me" 
            className="telefono-link"
            target="_blank" 
            rel="noopener noreferrer"
            >
              <i className="bi bi-whatsapp"></i> +54 11 4757-0654 
            </a>
          </div>

          <div className="contacto-item">
            <h3>{t("contacto.sustitulo3")}</h3>
            <a href="mailto:secretariaepbrighton@gmail.com">
              <i className="bi bi-envelope"></i>
              secretariaepbrighton@gmail.com</a>
          </div>

          <div className="contacto-item">
            <h3>{t("contacto.sustitulo4")}</h3>
            <a href="mailto:secundariabrighton@gmail.com">
              <i className="bi bi-envelope"></i>
              secundariabrighton@gmail.com</a>
          </div>

        </div>

      </div>

    </section>
    <Footer />
    </>
  )
}

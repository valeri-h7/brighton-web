import React from 'react';
import "./partners.css";
import { useTranslation } from "react-i18next";
import uca from "../../assets/images/UCA_Logo.png";
import uade from "../../assets/images/UADE.-Logo-png.png";

export default function Partners() {
  const { t } = useTranslation();
  return (
    <section className="partners">
      <h2>{t("partners.titulo")}</h2>
      <div className="partners-content">
        <a
          href="https://www.uca.edu.ar/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src={uca}
            alt="Universidad Católica Argentina"
            className="partner-logo"
          />
        </a>

         <a
          href="https://www.uade.edu.ar/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src={uade}
            alt="Universidad Argentina de la Empresa"
            className="partner-logo"
          />
        </a>
      </div>
    </section>
  );
}

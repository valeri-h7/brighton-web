import React from 'react'
import { Link } from 'react-router-dom';
import "./footer.css"
import { useTranslation } from "react-i18next";
import logo from "../../assets/images/logo-br.png"

export default function Footer() {

  const { t } = useTranslation();

  return (
     <footer className="footer">

      <div className="footer-content">

        <div className="footer-logo">

          <img
            src={logo}
            alt="Colegio Brighton"
          />

        </div>

        <div className="footer-info">

          <p>
            <i className="bi bi-geo-alt-fill"></i>
            Nuestra Señora del Carmen 2405/15 Villa Raffo, Sáenz Peña, Provincia de Buenos Aires
          </p>

          <p>
            <i className="bi bi-telephone-fill"></i>
            (+54) 11 4757-0654
          </p>

          <p>
            <i className="bi bi-envelope-fill"></i>
            secretariaepbrighton@gmail.com
          </p>

        </div>

        <nav className="footer-links">

          <Link to="/">{t("menu.principal")}</Link>

          <Link to="/historia">{t("menu.historia")}</Link>

          <Link to="/niveles">{t("menu.niveles")}</Link>

          <Link to="/contacto">{t("menu.contacto")}</Link>

        </nav>

      </div>

      <div className="footer-copy">

        <p>
          © 2026 Colegio Brighton. Todos los derechos reservados.
        </p>

      </div>

    </footer>
  )
}

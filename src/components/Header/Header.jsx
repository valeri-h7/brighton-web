import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import logo from "../../assets/images/logo-br.png";

import "./Header.css";

export default function Header() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const { t, i18n } = useTranslation();

    const cerrarMenu = () => setIsMenuOpen(false);

    const cambiarAEspanol = () => {
        i18n.changeLanguage("es");
    };

    const cambiarAIngles = () => {
        i18n.changeLanguage("en");
    };

    return (

        <header className="header">
            <div className="header-container">
                <div className="logo">
                    <Link to="/" onClick={cerrarMenu}>
                        <img
                            src={logo}
                            alt="Escudo del Colegio Brighton"
                        />
                    </Link>
                </div>

                <nav className={`navbar ${isMenuOpen ? "activo" : ""}`}>

                    <ul className="menu">

                        <li>
                            <Link to="/" onClick={cerrarMenu}>
                                {t("menu.principal")}
                            </Link>
                        </li>

                        <li className="dropdown">

                            {t("menu.colegio")}

                            <i className="bi bi-chevron-down"></i>

                            <ul className="submenu">

                                <li>
                                    <Link to="/Historia" onClick={cerrarMenu}>
                                        {t("menu.historia")}
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/Bilinguismo" onClick={cerrarMenu}>
                                        {t("menu.bilinguismo")}
                                    </Link>
                                </li>

                            </ul>

                        </li>

                        <li>
                            <Link to="/Niveles" onClick={cerrarMenu}>
                                {t("menu.niveles")}
                            </Link>
                        </li>

                        <li className="dropdown">

                            {t("menu.ingreso")}

                            <i className="bi bi-chevron-down"></i>

                            <ul className="submenu">

                                <li>
                                    <Link to="/IngresoJardin" onClick={cerrarMenu}>
                                        {t("menu.jardin")}
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/IngresoPrimario" onClick={cerrarMenu}>
                                        {t("menu.primario")}
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/IngresoSecundario" onClick={cerrarMenu}>
                                        {t("menu.secundario")}
                                    </Link>
                                </li>

                            </ul>

                        </li>

                        <li>
                            <Link to="/Uniforme" onClick={cerrarMenu}>
                                {t("menu.uniforme")}
                            </Link>
                        </li>

                        <li>
                            <Link to="/Contacto" onClick={cerrarMenu}>
                                {t("menu.contacto")}
                            </Link>
                        </li>

                    </ul>

                </nav>

                <div className="language">

                    <button
                        type="button"
                        onClick={cambiarAEspanol}
                    >
                        ES
                    </button>

                    <span>|</span>

                    <button
                        type="button"
                        onClick={cambiarAIngles}
                    >
                        <i className="bi bi-globe-americas"></i> EN
                    </button>

                </div>

                <button
                    className="menu-toggle"
                    type="button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <i
                        className={`bi ${isMenuOpen ? "bi-x" : "bi-list"}`}
                    ></i>
                </button>

            </div>

        </header>

    );

}

/*import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from 'react-router-dom';
import logo from '../../assets/images/logo-br.png';
import './Header.css';

export default function Header() {

  
  const [isMenuOpen, setIsMenuOpen] = useState(false);


  const cerrarMenu = () => setIsMenuOpen(false);

  return (
    <header className="header">
      <div className="header-container">

       
        <div className="logo">
          <Link to="/" onClick={cerrarMenu}>
            <img src={logo} alt="Escudo del Colegio Brighton"/>
          </Link>
        </div>

        
        <nav className={`navbar ${isMenuOpen ? 'activo' : ''}`}>
          <ul className="menu">
            <li><Link to="/" onClick={cerrarMenu}>Principal</Link></li>

            <li className="dropdown">
              El Colegio <i className="bi bi-chevron-down"></i>
              <ul className="submenu">
                <li><Link to="/Historia" onClick={cerrarMenu}>Historia</Link></li>

                <li><Link to="/Bilinguismo" onClick={cerrarMenu}>Bilingüismo y Trilingüismo</Link></li>
              </ul>
            </li>

            <li><Link to="/Niveles" onClick={cerrarMenu}>Niveles</Link></li>

            <li className="dropdown">
              Ingreso <i className="bi bi-chevron-down"></i>
              <ul className="submenu">
                <li><Link to="/IngresoJardin" onClick={cerrarMenu}>Jardín</Link></li>
                <li><Link to="/IngresoPrimario" onClick={cerrarMenu}>Primario</Link></li>
                <li><Link to="/IngresoSecundario" onClick={cerrarMenu}>Secundario</Link></li>
              </ul>
            </li>

            <li><Link to="/Uniforme" onClick={cerrarMenu}>Uniforme</Link></li>
            <li><Link to="/Contacto" onClick={cerrarMenu}>Contacto</Link></li>
          </ul>
        </nav>

       
        <div className="language">
          <button type="button">ES</button>
          <span>|</span>
          <button type="button">
            <i class="bi bi-globe-americas"></i>EN</button>
        </div>

        
        <button 
          className="menu-toggle" 
          type="button" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <i className={`bi ${isMenuOpen ? 'bi-x' : 'bi-list'}`}></i>
        </button>

      </div>
    </header>
  );
}
*/

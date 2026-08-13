import React from 'react'
import "./history.css"
import { useTranslation } from "react-i18next";
import img from "../../assets/images/history-img.png"

import { Link } from "react-router-dom";

export default function History() {
  const { t } = useTranslation();
  return (
    <section className="history">
      <div className="history-content">
        <div className='history-top'>
          <div className="history-text">
            <h1>{t("history.titulo")}</h1>
            <p>{t("history.parrafo1")}</p>
            <p>{t("history.parrafo2")}</p>
            <p>{t("history.parrafo3")}</p>
          </div>
          <div className="history-image">
            <img
            src={img}
            alt="Historia del Colegio Brighton"
            className="history-img"/>
          </div>
        </div >

        

        <div className="history-links">
         <a
         href="https://primariabrighton.blogspot.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="history-card"
        >
        <i className="bi bi-journal-text"></i>

        <div>
          <h3>{t("history.sustitulo1")}</h3>
        </div>
        </a>


        <a
        href="https://secundariabrighton.blogspot.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="history-card"
        >
        <i className="bi bi-journal-bookmark"></i>

        <div>
          <h3>{t("history.sustitulo2")}</h3>
        </div>
        </a>


        <Link
        to="/Galeria"
        className="history-card"
        >
          <i className="bi bi-images"></i>
          <div>
            <h3>{t("history.sustitulo3")}</h3>
            <p>{t("history.parrafo4")}</p>
          </div>
        </Link>

      </div>
         
      </div>

      

    </section>

     
   
  )
}

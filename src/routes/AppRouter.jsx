import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Historia from "../pages/Historia/Historia";
import Bilinguismo from "../pages/Bilinguismo/Bilinguismo";
import Niveles from "../pages/Niveles/Niveles";
import IngresoJardin from "../pages/IngresoJardin/IngresoJardin";
import IngresoPrimario from "../pages/IngresoPrimario/IngresoPrimario";
import IngresoSecundario from "../pages/IngresoSecundario/IngresoSecundario";
import Uniforme from "../pages/Uniforme/Uniforme";
import Contacto from "../pages/Contacto/Contacto";
import Galeria from "../pages/Galeria/Galeria";



function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/Historia" element={<Historia />} />

                <Route path="/Bilinguismo" element={<Bilinguismo />} />

                <Route path="/Niveles" element={<Niveles />} />

                <Route path="/IngresoJardin" element={<IngresoJardin />} />

                <Route path="/IngresoPrimario" element={<IngresoPrimario />} />

                <Route path="/IngresoSecundario" element={<IngresoSecundario />} />

                <Route path="/Uniforme" element={<Uniforme />} />

                <Route path="/Contacto" element={<Contacto />} />

                <Route path="/Galeria" element={<Galeria />} />

            </Routes>
        </BrowserRouter>
    );
}

export default AppRouter;
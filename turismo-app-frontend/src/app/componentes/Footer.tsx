/* eslint-disable @next/next/no-html-link-for-pages */
"use client";

import { Plane,  Mail } from "lucide-react";
import "../home.css";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerContent">

        <div className="footerLeft">
          <h2>Sakura Travel</h2>
          <p>
            Experiencias de viaje únicas, diseñadas para explorar el mundo con estilo.
          </p>
        </div>

        <div className="footerCenter">
          <h3>Links</h3>
          <a href="/">Home</a>
          <a href="/perfil">Mi perfil</a>
          <a href="/login">Login</a>
        </div>

        <div className="footerRight">
          <h3>Contacto</h3>

          <div className="iconRow">
            <p>INSTAGRAM</p>
            <span>@sakura.travel</span>
          </div>

          <div className="iconRow">
            <Mail size={18} />
            <span>contacto@sakura.com</span>
          </div>

          <div className="iconRow">
            <Plane size={18} />
            <span>Viajes personalizados</span>
          </div>
        </div>

      </div>

      <div className="footerBottom">
        © {new Date().getFullYear()} Sakura Travel — Todos los derechos reservados
      </div>
    </footer>
  );
}
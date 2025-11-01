import React from "react";
import './Footer.css';
export default function Footer(){
  return (
    <footer id="contacto" className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>Información de Contacto</h4>
            <p className="small">123 Calle Falsa, Ciudad, País<br/>Teléfono: (123) 456-7890<br/>Email: contacto@firesafetyco.com</p>
          </div>
          <div>
            <h4>Enlaces Rápidos</h4>
            <p className="small">
            <a href="#servicios" style={{color:"inherit", textDecoration:"none"}}>Servicios</a><br/>
            <a href="#testimonios" style={{color:"inherit", textDecoration:"none"}}>Testimonios</a><br/>
            <a href="#contacto" style={{color:"inherit", textDecoration:"none"}}>Contacto</a></p>
          </div>
          <div>
            <h4>Síganos</h4>
            <p className="small">[iconos de redes]</p>
          </div>
        </div>

        <div style={{marginTop:20, borderTop:"1px solid rgba(255,255,255,0.04)", paddingTop:16, color:"#9aa2ab", fontSize:13}}>
          © 2024 Fire Safety Co. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}


import React from 'react';
import './Footer.css';
import { SITE_CONFIG } from '../config';

function Footer() {
  const currentYear = new Date().getFullYear();
  const { description, contact, social, name } = SITE_CONFIG;

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Acerca de nosotros</h3>
          <p>{description}</p>
        </div>
        
        <div className="footer-section">
          <h3>Enlaces rápidos</h3>
          <ul>
            <li><a href="/">Inicio</a></li>
            <li><a href="/historia">Historia</a></li>
            <li><a href="/carreras">Carreras</a></li>
            <li><a href="/contacto">Contacto</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Contacto</h3>
          <p>📍 Dirección: {contact.address}</p>
          <p>📞 Teléfono: {contact.phone}</p>
          <p>📧 Email: {contact.email}</p>
        </div>
        
        <div className="footer-section">
          <h3>Síguenos</h3>
          <div className="social-links">
            <a href={social.facebook} className="social-link" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={social.twitter} className="social-link" target="_blank" rel="noopener noreferrer">Twitter</a>
            <a href={social.instagram} className="social-link" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={social.linkedin} className="social-link" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {currentYear} {name}. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;

import React from 'react';
import './PageLayout.css';
import './Carreras.css';
import { SITE_CONFIG } from '../config';

function Carreras() {
  const carreras = SITE_CONFIG.programs;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Nuestras Carreras</h1>
        <p>Formación académica y técnica de calidad</p>
      </div>

      <div className="page-content container">
        <section className="careers-intro">
          <p>
            Ofrecemos una variedad de programas educativos diseñados para preparar 
            a nuestros estudiantes para los desafíos del mundo moderno. Desde educación 
            general hasta formación técnica especializada.
          </p>
        </section>

        <h2 style={{color: 'var(--guindo)', marginBottom: '40px', textAlign: 'center', marginTop: '50px'}}>
          Programas Académicos
        </h2>

        <div className="careers-grid">
          {carreras.map((carrera) => (
            <div key={carrera.id} className="career-card">
              <h3>{carrera.nombre}</h3>
              
              <div className="career-info">
                <div className="info-item">
                  <strong>Duración:</strong> {carrera.duracion}
                </div>
                <div className="info-item">
                  <strong>Requisito:</strong> {carrera.requisitos}
                </div>
              </div>

              <p className="career-description">{carrera.descripcion}</p>

              <div className="subjects">
                <strong>Principales Asignaturas:</strong>
                <ul>
                  {carrera.materias.map((materia, index) => (
                    <li key={index}>{materia}</li>
                  ))}
                </ul>
              </div>

              <button className="learn-more">Más información</button>
            </div>
          ))}
        </div>

        <section className="advantages">
          <h2 style={{color: 'var(--guindo)', marginBottom: '40px', textAlign: 'center'}}>
            Ventajas de Nuestros Programas
          </h2>

          <div className="advantages-grid">
            <div className="advantage-card">
              <h3>👨‍🏫 Docentes Calificados</h3>
              <p>
                Contamos con maestros especializados en sus áreas con experiencia 
                y pasión por la educación.
              </p>
            </div>

            <div className="advantage-card">
              <h3>🖥️ Infraestructura Moderna</h3>
              <p>
                Laboratorios equipados, biblioteca digital y espacios modernos 
                para el aprendizaje.
              </p>
            </div>

            <div className="advantage-card">
              <h3>🌍 Internacionalización</h3>
              <p>
                Oportunidades de intercambio y certificaciones internacionales 
                reconocidas globalmente.
              </p>
            </div>

            <div className="advantage-card">
              <h3>💼 Orientación Laboral</h3>
              <p>
                Programas de bolsa de empleo y pasantías en empresas aliadas 
                para inserción laboral.
              </p>
            </div>

            <div className="advantage-card">
              <h3>🎯 Formación Integral</h3>
              <p>
                Desarrollo no solo académico sino también de habilidades sociales 
                y emocionales.
              </p>
            </div>

            <div className="advantage-card">
              <h3>🏆 Reconocimiento</h3>
              <p>
                Diplomas y certificados reconocidos por instituciones nacionales 
                e internacionales.
              </p>
            </div>
          </div>
        </section>

        <section className="methodology">
          <h2 style={{color: 'var(--guindo)', marginBottom: '30px', textAlign: 'center'}}>
            Metodología Educativa
          </h2>

          <div className="methodology-content">
            <div className="method-item">
              <h3>Aprendizaje Basado en Proyectos</h3>
              <p>
                Los estudiantes trabajan en proyectos reales que aplican conocimientos 
                en contextos prácticos y relevantes.
              </p>
            </div>

            <div className="method-item">
              <h3>Enseñanza Colaborativa</h3>
              <p>
                Promovemos el trabajo en equipo y la colaboración como herramientas 
                fundamentales para el aprendizaje.
              </p>
            </div>

            <div className="method-item">
              <h3>Uso de Tecnología</h3>
              <p>
                Integración de herramientas digitales y plataformas educativas 
                en el proceso de enseñanza-aprendizaje.
              </p>
            </div>

            <div className="method-item">
              <h3>Evaluación Continua</h3>
              <p>
                Seguimiento constante del progreso del estudiante con retroalimentación 
                constructiva y personalizada.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Carreras;

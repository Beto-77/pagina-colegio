import React from 'react';
import './PageLayout.css';
import './PersonalAdministrativo.css';
import { SITE_CONFIG } from '../config';

function PersonalAdministrativo() {
  const staff = SITE_CONFIG.staff;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Personal Administrativo</h1>
        <p>Equipo dedicado a tu formación integral</p>
      </div>

      <div className="page-content container">
        <section className="intro-section">
          <p>
            Contamos con un equipo administrativo altamente capacitado y comprometido 
            con la excelencia educativa. Nuestro personal trabaja constantemente para 
            garantizar un ambiente seguro, inclusivo y propicio para el aprendizaje.
          </p>
        </section>

        <h2 style={{color: 'var(--guindo)', marginBottom: '40px', textAlign: 'center'}}>
          Directivas y Coordinadores
        </h2>

        <div className="staff-grid">
          {staff.map((member) => (
            <div key={member.id} className="staff-card">
              <div className="staff-avatar">{member.emoji}</div>
              <div className="staff-info">
                <h3>{member.nombre}</h3>
                <p style={{fontWeight: '600', color: 'var(--guindo)'}}>{member.cargo}</p>
                <p className="staff-bio">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>

        <section className="departments">
          <h2 style={{color: 'var(--guindo)', marginBottom: '40px', textAlign: 'center'}}>
            Departamentos
          </h2>
          
          <div className="departments-grid">
            <div className="dept-card">
              <h3>📚 Departamento Académico</h3>
              <p>
                Responsable de la planificación curricular, evaluación académica y 
                desarrollo de programas educativos innovadores.
              </p>
              <ul>
                <li>Diseño curricular</li>
                <li>Evaluación de desempeño</li>
                <li>Capacitación docente</li>
              </ul>
            </div>

            <div className="dept-card">
              <h3>🤝 Departamento de Admisiones</h3>
              <p>
                Encargado de recibir solicitudes, realizar entrevistas y coordinar 
                el proceso de ingreso de nuevos estudiantes.
              </p>
              <ul>
                <li>Evaluación de candidatos</li>
                <li>Tramite de documentos</li>
                <li>Orientación académica</li>
              </ul>
            </div>

            <div className="dept-card">
              <h3>💼 Departamento Administrativo</h3>
              <p>
                Gestión de recursos, mantenimiento de instalaciones y coordinación 
                de servicios generales.
              </p>
              <ul>
                <li>Gestión de recursos</li>
                <li>Mantenimiento</li>
                <li>Servicios generales</li>
              </ul>
            </div>

            <div className="dept-card">
              <h3>❤️ Departamento de Bienestar</h3>
              <p>
                Atención psicológica, orientación vocacional y programas de bienestar 
                integral para estudiantes.
              </p>
              <ul>
                <li>Apoyo psicológico</li>
                <li>Orientación vocacional</li>
                <li>Prevención de riesgos</li>
              </ul>
            </div>

            <div className="dept-card">
              <h3>💻 Departamento de Tecnología</h3>
              <p>
                Mantenimiento de plataformas digitales, soporte técnico y desarrollo 
                de soluciones tecnológicas educativas.
              </p>
              <ul>
                <li>Soporte técnico</li>
                <li>Desarrollo de plataformas</li>
                <li>Seguridad informática</li>
              </ul>
            </div>

            <div className="dept-card">
              <h3>🏆 Departamento de Actividades</h3>
              <p>
                Coordinación de eventos, actividades extracurriculares y programas 
                culturales y deportivos.
              </p>
              <ul>
                <li>Eventos académicos</li>
                <li>Actividades deportivas</li>
                <li>Programas culturales</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="policies">
          <h2 style={{color: 'var(--guindo)', marginBottom: '30px', textAlign: 'center'}}>
            Políticas Institucionales
          </h2>
          
          <div className="policies-list">
            <div className="policy-item">
              <h3>✓ Inclusión y Diversidad</h3>
              <p>
                Nuestro colegio promueve la inclusión de todos los estudiantes, 
                respetando sus diferencias y creando espacios donde cada uno pueda 
                desarrollar todo su potencial.
              </p>
            </div>

            <div className="policy-item">
              <h3>✓ Transparencia</h3>
              <p>
                Actuamos con transparencia en todas nuestras decisiones académicas 
                y administrativas, comunicando claramente a padres y estudiantes.
              </p>
            </div>

            <div className="policy-item">
              <h3>✓ Sostenibilidad</h3>
              <p>
                Implementamos prácticas sostenibles en nuestras operaciones educativas 
                y promovemos conciencia ambiental entre nuestra comunidad.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default PersonalAdministrativo;

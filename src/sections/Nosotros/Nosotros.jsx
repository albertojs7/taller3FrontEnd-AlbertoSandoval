import { FaUserCircle } from "react-icons/fa";
import "./Nosotros.css";

export default function Nosotros() {
  return (
    <section className="nosotros-section">
      <div className="nosotros-container">
        <FaUserCircle className="nosotros-icon" />
        <h1 className="nosotros-title">
          Sobre <span className="highlight">Nosotros</span>
        </h1>
        <div className="nosotros-content">
          <p className="nosotros-subtitle">
            Somos una academia apasionada por enseñar las tecnologías web modernas. Nuestro objetivo es que domines React y su ecosistema a través de proyectos reales y aprendizaje práctico.
          </p>
        </div>
      </div>
    </section>
  );
}

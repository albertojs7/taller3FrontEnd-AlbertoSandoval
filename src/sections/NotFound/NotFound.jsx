import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  return (
    <section className="not-found-section">
      <h1 className="not-found-title">404</h1>
      <p className="not-found-subtitle">Página no encontrada</p>
      <p className="not-found-text">Lo sentimos, la ruta que buscas no existe.</p>
      <Link to="/" className="not-found-link">Volver al inicio</Link>
    </section>
  );
}

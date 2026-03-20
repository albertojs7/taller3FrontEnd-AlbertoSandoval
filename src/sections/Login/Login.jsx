import { useState } from "react";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const isFormEmpty = !email.trim() || !password.trim();

  return (
    <section className="login-section">
      <div className="login-container">
        <h2 className="login-title">Iniciar Sesión</h2>
        
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <input 
              type="email" 
              placeholder="Correo" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitted}
              className="login-input"
            />
          </div>
          <div className="input-group">
            <input 
              type="password" 
              placeholder="Contraseña" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitted}
              className="login-input"
            />
          </div>
          
          <button 
            type="submit" 
            disabled={isFormEmpty || submitted}
            className={`login-button ${isFormEmpty || submitted ? "disabled" : ""}`}
          >
            {submitted ? "Ingresando..." : "Ingresar"}
          </button>
        </form>
      </div>
    </section>
  );
}

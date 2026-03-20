import { useNavigate } from "react-router-dom";
import "./Hero.css"
import Button from "../../components/Button/Button";
function Hero() {
    const navigate = useNavigate();
    
    return (
        <section className="hero">
            <div className="hero-container">
                <h1 className="hero-title">
                    Aprende <span className="React">React</span> desde cero
                </h1>
                <div className="subtitle-div">
                    <p className="hero-subtitle">
                        Domina la libreria más popular del frontend con proyectos prácticos y reales
                    </p>
                </div>

                <Button onClick={() => navigate("/cursos")}>Ver cursos</Button>
                
            </div>
        </section>
    )
}

export default Hero;
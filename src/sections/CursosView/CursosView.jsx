import "../../sections/Courses/Courses.css";
import "./CursosView.css";
import CourseCard from "../../components/CourseCard/CourseCard";
import { FaReact, FaFolder, FaRocket, FaGlobe, FaMobileAlt, FaServer, FaCogs, FaTools } from "react-icons/fa";
import { HiOutlineSwitchHorizontal } from "react-icons/hi";

export default function CursosView() {
    return (
        <section className="courses courses-view">
            <h2 className="courses-title">Todos Nuestros Cursos</h2>
            <p className="courses-subtitle">Explora nuestro catálogo completo especializado en el ecosistema React</p>
            <div className="courses-grid">
                <CourseCard icon={<FaReact/>} title="React Básico" description="Componentes, props, estado y eventos. Todo lo que necesitas para empezar." level="Principiante" />
                <CourseCard icon={<HiOutlineSwitchHorizontal/>} title="React Hooks" description="Profundiza en useState, useEffect y crea tus propios custom hooks." level="Intermedio" />
                <CourseCard icon={<FaFolder/>} title="Estado Global con Redux" description="Gestiona el estado complejo de tu aplicación usando Redux Toolkit." level="Intermedio" />
                <CourseCard icon={<FaRocket/>} title="React Avanzado" description="Rendimiento, patrones avanzados y arquitectura para proyectos grandes." level="Avanzado" />
                <CourseCard icon={<FaGlobe/>} title="React Router v6" description="Aprende a manejar el enrutamiento complejo en aplicaciones SPAs." level="Intermedio" />
                <CourseCard icon={<FaMobileAlt/>} title="React Native" description="Crea aplicaciones móviles nativas para iOS y Android usando React." level="Avanzado" />
                <CourseCard icon={<FaServer/>} title="Next.js SSR & SSG" description="Lleva tus apps al siguiente nivel con renderizado en el servidor." level="Avanzado" />
                <CourseCard icon={<FaCogs/>} title="Testing en React" description="Pruebas unitarias y de integración con Jest y React Testing Library." level="Intermedio" />
                <CourseCard icon={<FaTools/>} title="React Query" description="Sincronización de estado del servidor en aplicaciones React de forma sencilla." level="Avanzado" />
            </div>
        </section>
    );
}

import "./Courses.css"
import CourseCard from "../../components/CourseCard/CourseCard"
import { FaReact } from "react-icons/fa";
import { HiOutlineSwitchHorizontal } from "react-icons/hi";
import { FaFolder } from "react-icons/fa";
import { FaRocket } from "react-icons/fa";

function Courses() {
    return (
        <section className="courses">
            <h2 className="courses-title">Nuestros Cursos</h2>
            <p className="courses-subtitle">Elige el camino que mejor se adapte a ti</p>
            <div className="courses-grid">
                <CourseCard icon={<FaReact/>} title="React Básico" description="Componentes, props, estado y eventos. Todo lo que necesitas para empezar." level="Principiante" />
                <CourseCard icon={<HiOutlineSwitchHorizontal/>} title="React Hooks" description="Profundiza en useState, useEffect y crea tus propios custom hooks." level="Intermedio" />
                <CourseCard icon={<FaFolder/>} title="Estado Global" description="Gestiona el estado con Context API y aprende cuándo usarlo" level="Intermedio" />
                <CourseCard icon={<FaRocket/>} title="React Avanzado" description="Rendimiento, patrones avanzados y arquitectura para proyectos grandes" level="Avanzado" />
            </div>
        </section>
    )
}

export default Courses
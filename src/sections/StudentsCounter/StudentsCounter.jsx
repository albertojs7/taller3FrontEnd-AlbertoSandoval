import { useState } from "react";
import "./StudentsCounter.css"
import Button from "../../components/Button/Button";

function StudentsCounter() {
    const [count, setCount] = useState(0)

    function increase() {
        setCount(count+1)
    }
    function decrease() {
        if (count > 0) {
            setCount(count-1)
        }
    }

    return (
        <section className="studentsCounter">
            <h2 className="studentsCounter-title">Cúantos estudiantes van a inscribirse?</h2>
            <p className="studentsCounter-subtitle">Usa los botones para ajustar el número</p>

            <div className="studentsCounter-box">
                <Button className="counter-button" onClick={decrease}>-</Button>

                <span className="count">{count}</span>

                <Button className="counter-button" onClick={increase}>+</Button>
            </div>

            <p className="studentsCounter-footer">estudiantes inscritos</p>

        </section>
    )

}
export default StudentsCounter
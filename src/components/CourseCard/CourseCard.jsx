import "./CourseCard.css"

function CourseCard({icon, title, description, level}) {
    return (
        <div className="course-card">
            <div className="course-icon">
                {icon}
            </div>
            
            <h3 className="course-title">
                {title}
            </h3>

            <p className="course-description">
                {description}
            </p>

            <span className="course-level">
                {level}
            </span>
        </div>
    )
}

export default CourseCard
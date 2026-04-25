function StudentCard({ course }) {
    return (
        <div className="card">
            <h3>{course.name}</h3>
            <p>{course.credits}</p>
            <p>{course.grade}</p>
            <p>{course.attending ? "Yes" : "No"}</p>
            <p>{course.difficulty}</p>

            {course.grade < 50 && !course.attending && <p>At risk</p>}
            {course.grade >= 85 && <p>Distinction</p>}
        </div>
    )
}

export default StudentCard
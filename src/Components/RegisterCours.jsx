import { useState } from "react"

function RegisterCourse({ courses, setCourses, inputRef }) {
    const [name, setName] = useState("")
    const [credits, setCredits] = useState("")
    const [grade, setGrade] = useState("")
    const [attending, setAttending] = useState(false)
    const [difficulty, setDifficulty] = useState("Easy")

    const submit = (e) => {
        e.preventDefault()

        if (!name || grade < 5 || grade > 10) return

        setCourses([
            ...courses,
            {
                id: courses.length + 1,
                name,
                credits: Number(credits),
                grade: Number(grade),
                attending,
                difficulty
            }
        ])

        setName("")
        setCredits("")
        setGrade("")
        setAttending(false)
        setDifficulty("Easy")
    }

    return (
        <form onSubmit={submit}>
            <input
                ref={inputRef}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Course name"
            />

            <input
                value={credits}
                onChange={(e) => setCredits(e.target.value)}
                placeholder="Credits"
            />

            <input
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                placeholder="Grade"
            />

            <label>
                <input
                    type="checkbox"
                    checked={attending}
                    onChange={(e) => setAttending(e.target.checked)}
                />
                Attending
            </label>

            <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
            >
                <option>Easy</option>
                <option>Moderate</option>
                <option>Hard</option>
            </select>

            <button type="submit">Register</button>
        </form>
    )
}

export default RegisterCourse
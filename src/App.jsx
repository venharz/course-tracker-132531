import { useState, useRef, useCallback } from 'react'
import StudentCard from './components/StudentCard'
import RegisterCourse from './components/RegisterCours'

function App() {
  const [courses, setCourses] = useState([
    { id: 1, name: "Matematike", credits: 6, grade: 9, attending: true, difficulty: "Hard" },
    { id: 2, name: "Programim", credits: 5, grade: 8, attending: true, difficulty: "Moderate" },
    { id: 3, name: "Statistike", credits: 4, grade: 6, attending: false, difficulty: "Easy" }
  ])

  const inputRef = useRef(null)

  const focusInput = useCallback(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  return (
      <div style={{ padding: "20px" }}>
        <h1>Venhar Zendeli</h1>
        <h2>ID: 132531</h2>
        <p>Semester Course Tracker</p>

        <button onClick={focusInput}>Focus Input</button>

        {courses.map(c => (
            <StudentCard key={c.id} course={c} />
        ))}

        <RegisterCourse
            courses={courses}
            setCourses={setCourses}
            inputRef={inputRef}
        />
      </div>
  )
}

export default App
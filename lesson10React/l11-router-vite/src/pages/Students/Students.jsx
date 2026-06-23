import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
 
export const Students = () => {
 
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
 
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok')
        }
        return response.json()
      })
      .then((data) => {
        setStudents(data)
        setLoading(false)
      })
      .catch((error) => {
        setError(error.message)
        setLoading(false)
      })
  }, [])
 
  if (loading) return <p>Завантаження списку студентів...</p>
  if (error) return <p className="error-text">{error}</p>
 
  return (
    <section>
        <h2>Students Page</h2>
        <p>Оберіть студента зі списку, щоб перейти на сторінку деталей.</p>
 
      <ul className="list">
        {students.map((student) => (
          <li key={student.id} className="list-item">
            <Link to={`/students/${student.id}`}>{student.username}</Link>
          </li>
        ))}
      </ul>
    </section>  
    )
}
 
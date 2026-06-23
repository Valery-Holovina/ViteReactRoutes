import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
 
export const StudentDetail = () => {
    const { id } = useParams()
    const navigate = useNavigate()
 
    const [student, setStudent] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
 
    useEffect(() => {
        setLoading(true)
        setError('')
 
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error('Студента не знайдено')
                }
                return res.json()
            })
            .then((data) => setStudent(data))
            .catch((err) => {
                setStudent(null)
                setError(err.message)
            })
            .finally(() => setLoading(false))
    }, [id])
 
    { loading && <p>Завантаження даних...</p> }
    { !loading && error && <p className="error-text">{error}</p> }
 
    return (
        <section>
            <h2>Student Detail Page</h2>
            <p>Student ID: {id}</p>
 
            <div className="button-row">
                <button type="button" onClick={() => navigate('/')}>
                    На головну
                </button>
                <button type="button" onClick={() => navigate(-1)}>
                    Назад
                </button>
            </div>
 
            {!loading && student && (
                <div className="detail-card">
                    <h3>{student.name}</h3>
                    <p>
                        <strong>Username:</strong> {student.username}
                    </p>
                    <p>
                        <strong>Email:</strong> {student.email}
                    </p>
                    <p>
                        <strong>Phone:</strong> {student.phone}
                    </p>
                    <p>
                        <strong>Company:</strong> {student.company?.name}
                    </p>
                </div>
            )}
        </section>
    )
}
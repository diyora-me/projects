
export default function Card({ students }) {
    return (
        <div className="card-container">
            {students.map((student) => (
                <div className="card" key={student.id}>
                    <h2>{student.name}</h2>
                    {student.age && <p>Age: {student.age}</p>}
                    {student.model && <p>Model: {student.model}</p>}
                    {student.year && <p>Year: {student.year}</p>}
                    {student.email && <p>Email: {student.email}</p>}
                    {student.address && <p>Address: {student.address}</p>}
                </div>
            ))}
        </div>
    )
}
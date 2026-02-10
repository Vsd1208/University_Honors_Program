import { useEffect, useState } from "react";
import api from "../api/api";

export default function Student() {
  const [students, setStudents] = useState([]);
  const [student, setStudent] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    year: "",
    deptId: ""
  });

  useEffect(() => {
    api.get("/students").then(res => setStudents(res.data));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    api.post("/students", student).then(() => {
      alert("Student Added");
    });
  };

  return (
    <div>
      <h2>Students</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name" onChange={e => setStudent({...student, name:e.target.value})}/>
        <input placeholder="Email" onChange={e => setStudent({...student, email:e.target.value})}/>
        <input placeholder="Phone" onChange={e => setStudent({...student, phoneNumber:e.target.value})}/>
        <input placeholder="Year" onChange={e => setStudent({...student, year:e.target.value})}/>
        <input placeholder="Dept ID" onChange={e => setStudent({...student, deptId:e.target.value})}/>
        <button>Add Student</button>
      </form>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Year</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.studentId}>
              <td>{s.studentId}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.year}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

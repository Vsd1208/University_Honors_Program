import { useEffect, useState } from "react";
import api from "../api/api";

export default function Department() {
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    api.get("/departments").then(res => setDepartments(res.data));
  }, []);

  return (
    <div>
      <h2>Departments</h2>
      <ul>
        {departments.map(d => (
          <li key={d.departmentId}>
            {d.departmentName} (HOD: {d.hodName})
          </li>
        ))}
      </ul>
    </div>
  );
}

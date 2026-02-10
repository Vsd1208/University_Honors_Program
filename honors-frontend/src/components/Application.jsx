import { useState, useEffect } from "react";
import api from "../api/api";

export default function Application() {
  const [apps, setApps] = useState([]);
  const [app, setApp] = useState({
    studentId: "",
    programId: ""
  });

  useEffect(() => {
    api.get("/applications").then(res => setApps(res.data));
  }, []);

  const submit = e => {
    e.preventDefault();
    api.post("/applications", app);
  };

  return (
    <div>
      <h2>Applications</h2>

      <form onSubmit={submit}>
        <input placeholder="Student ID" onChange={e=>setApp({...app, studentId:e.target.value})}/>
        <input placeholder="Program ID" onChange={e=>setApp({...app, programId:e.target.value})}/>
        <button>Apply</button>
      </form>

      <ul>
        {apps.map(a => (
          <li key={a.applicationId}>
            Student {a.studentId} → Program {a.programId} ({a.status})
          </li>
        ))}
      </ul>
    </div>
  );
}

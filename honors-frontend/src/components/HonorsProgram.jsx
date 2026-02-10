import { useEffect, useState } from "react";
import api from "../api/api";

export default function HonorsProgram() {
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    api.get("/programs").then(res => setPrograms(res.data));
  }, []);

  return (
    <div>
      <h2>Honors Programs</h2>
      <ul>
        {programs.map(p => (
          <li key={p.programId}>
            {p.programName} | Seats: {p.maxSeats} | Status: {p.status}
          </li>
        ))}
      </ul>
    </div>
  );
}

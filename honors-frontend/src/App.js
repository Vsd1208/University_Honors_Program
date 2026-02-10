import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Student from "./components/Student";
import Application from "./components/Application";
import HonorsProgram from "./components/HonorsProgram";
import Department from "./components/Department";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Students</Link> |
        <Link to="/applications">Applications</Link> |
        <Link to="/programs">Programs</Link> |
        <Link to="/departments">Departments</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Student />} />
        <Route path="/applications" element={<Application />} />
        <Route path="/programs" element={<HonorsProgram />} />
        <Route path="/departments" element={<Department />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

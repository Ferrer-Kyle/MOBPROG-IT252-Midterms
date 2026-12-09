import { Routes, Route } from "react-router-dom";
import Profile from "./components/Profile";
import Projects from "./components/Projects";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Profile/>} />
      <Route path="/projects" element={<Projects/>} />
    </Routes>
  );
}

export default App;
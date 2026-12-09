import { Routes, Route } from "react-router-dom";
import Profile from "./components/Profile";
import Projects from "./components/Projects";
import Gallery from "./components/Gallery";
import Info from "./components/Info";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Profile/>} />
      <Route path="/projects" element={<Projects/>} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/info" element={<Info />} />
    </Routes>
  );
}

export default App;
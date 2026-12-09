import { Routes, Route } from "react-router-dom";
import Profile from "./components/Profile";
import Projects from "./components/Projects";
import Gallery from "./components/Gallery";
import Feedback from "./components/Feedback";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Profile/>} />
      <Route path="/Projects" element={<Projects/>} />
      <Route path="/Gallery" element={<Gallery />} />
      <Route path="/Feedback" element={<Feedback />} />
    </Routes>
  );
}

export default App;
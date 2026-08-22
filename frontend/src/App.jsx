import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import AmbientBackground from "./components/AmbientBackground";
import Landing from "./pages/Landing";
import Console from "./pages/Console";
import Architecture from "./pages/Architecture";
import Performance from "./pages/Performance";
import Team from "./pages/Team";

export default function App() {
  return (
    <div className="min-h-screen text-ink-950">
      <AmbientBackground />
      <NavBar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/console" element={<Console />} />
        <Route path="/architecture" element={<Architecture />} />
        <Route path="/performance" element={<Performance />} />
        <Route path="/team" element={<Team />} />
      </Routes>
    </div>
  );
}

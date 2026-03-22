import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./components/Login";
import TeamPage from "./pages/TeamPage";
import RoomPage from "./pages/RoomPage";
import MemberPage from "./pages/MemberPage";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/room/:roomId" element={<RoomPage />} />
        <Route path="/team/:teamId" element={<TeamPage />} />
        <Route path="/member/:teamId/:email" element={<MemberPage />} />
      </Routes> {/* ✅ THIS WAS MISSING */}
    </BrowserRouter>
  );
}

export default App;
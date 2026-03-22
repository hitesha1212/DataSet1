import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import RightPanel from "../components/RightPanel";
import ChatBot from "../components/ChatBot";
import CreateTeamModal from "../components/CreateTeamModal";
import CreateRoomModal from "../components/CreateRoomModal";
import { useNavigate } from "react-router-dom";
import JoinRoomModal from "../components/JoinRoomModal";

// 🔥 FIREBASE
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

function Dashboard() {
  const navigate = useNavigate();

  const [showJoinRoom, setShowJoinRoom] = useState(false);
  const [showCreateRoom, setShowCreateRoom] = useState(false);
  const [showCreateTeam, setShowCreateTeam] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const [teams, setTeams] = useState([]);
  const [rooms, setRooms] = useState([]);

  // 🔥 FETCH TEAMS
  useEffect(() => {
    const fetchTeams = async () => {
      const snapshot = await getDocs(collection(db, "teams"));
      const teamList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTeams(teamList);
    };

    fetchTeams();
  }, []);

  // 🔥 FETCH ROOMS
  useEffect(() => {
    const fetchRooms = async () => {
      const snapshot = await getDocs(collection(db, "rooms"));
      const roomList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setRooms(roomList);
    };

    fetchRooms();
  }, []);

  // 🔥 TEAM PROGRESS FUNCTION (STATIC)
  const calculateTeamProgress = (team) => {
    if (!team.stages || team.stages.length === 0) return 0;

    return Math.floor(
      team.stages.reduce((sum, stage) => {
        const submissions = stage.submissions || {};
        const values = Object.values(submissions);

        const avg =
          values.length > 0
            ? values.reduce((s, v) => s + (v.progress || 0), 0) / values.length
            : 0;

        return sum + avg;
      }, 0) / team.stages.length
    );
  };

  return (
    <div className="flex">

      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div className="flex-1 min-h-screen p-6 bg-[#FB9B8F]">

        <Navbar setIsOpen={setIsOpen} />

        <h1 className="text-2xl font-semibold text-gray-800 mt-6">
          Projects Dashboard
        </h1>

        <div className="mt-6 flex gap-6">

          {/* TEAMS */}
          <div className="w-1/2">

            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Teams
            </h2>

            <div className="space-y-4">
              {teams.length > 0 ? (
                teams.map((team) => (
                  <ProjectCard
                    key={team.id}
                    title={team.teamName || "Unnamed Team"}
                    progress={calculateTeamProgress(team)} // ✅ FIXED
                    onClick={() => navigate(`/team/${team.id}`)}
                  />
                ))
              ) : (
                <p className="text-gray-500">No teams yet 🚀</p>
              )}
            </div>

          </div>

          {/* ROOMS */}
          <div className="w-1/2">

            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Rooms
            </h2>

            <div className="space-y-4">
              {rooms.length > 0 ? (
                rooms.map((room) => (
                  <ProjectCard
                    key={room.id}
                    title={room.roomName || "Unnamed Room"}
                    progress={0}
                    onClick={() => navigate(`/room/${room.id}`)}
                  />
                ))
              ) : (
                <p className="text-gray-500">No rooms yet 🚀</p>
              )}
            </div>

          </div>

        </div>
      </div>

      <RightPanel setShowPopup={setShowPopup} setChatOpen={setChatOpen} />

      <ChatBot isOpen={chatOpen} setIsOpen={setChatOpen} />

      {showCreateTeam && <CreateTeamModal setShow={setShowCreateTeam} />}
      {showCreateRoom && <CreateRoomModal setShow={setShowCreateRoom} />}
      {showJoinRoom && (
        <JoinRoomModal setShow={setShowJoinRoom} teams={teams} />
      )}

    </div>
  );
}

export default Dashboard;
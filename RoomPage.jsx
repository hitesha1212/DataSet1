import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  doc,
  getDoc
} from "firebase/firestore";
import { db } from "../firebase";

function RoomPage() {
  const { roomId } = useParams();
  const navigate = useNavigate();

  const [room, setRoom] = useState(null);
  const [teams, setTeams] = useState([]);
  const [showMenu, setShowMenu] = useState(false); // ✅ KEEPED

  useEffect(() => {
    const fetchRoomAndTeams = async () => {
      try {
        const roomRef = doc(db, "rooms", roomId);
        const roomSnap = await getDoc(roomRef);

        if (roomSnap.exists()) {
          const roomData = roomSnap.data();
          setRoom(roomData);

          if (roomData.teams && roomData.teams.length > 0) {
            const teamPromises = roomData.teams.map((teamId) =>
              getDoc(doc(db, "teams", teamId))
            );

            const teamSnaps = await Promise.all(teamPromises);

            const teamList = teamSnaps
              .filter((snap) => snap.exists())
              .map((snap) => ({
                id: snap.id,
                ...snap.data()
              }));

            setTeams(teamList);
          }
        }

      } catch (error) {
        console.error("Error:", error);
      }
    };

    fetchRoomAndTeams();
  }, [roomId]);

  // 🔥 TEAM PROGRESS FUNCTION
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

  if (!room) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 min-h-screen bg-[#FFF7CD]">

      {/* HEADER */}
      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-xl font-semibold text-gray-800">
            {room.roomName}
          </h1>

          <p className="text-gray-600">
            Owner: {room.owner}
          </p>
        </div>

        {/* ✅ 3 DOT MENU BACK */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="text-xl text-gray-700"
          >
            ⋮
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 bg-white shadow-lg rounded-lg p-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(roomId);
                  alert("Room ID copied!");
                  setShowMenu(false);
                }}
                className="block px-4 py-2 hover:bg-gray-100"
              >
                Copy Room ID
              </button>
            </div>
          )}
        </div>

      </div>

      {/* TEAMS */}
      <div className="mt-6">
        <h2 className="text-lg font-semibold text-gray-800">
          Teams in this Room
        </h2>

        {teams.length > 0 ? (
          teams.map((team) => {
            const progress = calculateTeamProgress(team);

            return (
              <div
                key={team.id}
                className="mt-4 p-4 bg-white rounded-xl shadow-sm"
              >
                <h3 className="font-semibold text-gray-800">
                  {team.teamName}
                </h3>

                {/* 🔥 TEAM PROGRESS */}
                <p className="text-sm text-gray-600 mt-2">
                  Progress: {progress}%
                </p>

                <div className="mt-2 space-y-2">
                  {team.members?.map((member, index) => (
                    <div
                      key={index}
                      onClick={() =>
                        navigate(`/member/${team.id}/${member.email}`)
                      }
                      className="bg-gray-100 p-2 rounded cursor-pointer hover:bg-gray-200 transition"
                    >
                      {member.name}
                    </div>
                  ))}
                </div>

              </div>
            );
          })
        ) : (
          <p className="text-gray-500 mt-2">
            No teams added yet
          </p>
        )}
      </div>

    </div>
  );
}

export default RoomPage;
import { useState } from "react";
import {
  doc,
  updateDoc,
  arrayUnion,
  getDoc
} from "firebase/firestore";
import { db, auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function JoinRoomModal({ setShow, teams }) {
  const [roomId, setRoomId] = useState("");
  const [selectedTeams, setSelectedTeams] = useState([]);

  const navigate = useNavigate();
  const user = auth.currentUser;

  // 🔥 only leader teams
  const leaderTeams = teams.filter(
    (team) => team.owner === user?.email
  );

  const toggleTeam = (teamId) => {
    if (selectedTeams.includes(teamId)) {
      setSelectedTeams(selectedTeams.filter(id => id !== teamId));
    } else {
      setSelectedTeams([...selectedTeams, teamId]);
    }
  };

  const handleJoin = async () => {
    if (!roomId) {
      alert("Enter Room ID ⚠️");
      return;
    }

    if (selectedTeams.length === 0) {
      alert("Select at least one team ❌");
      return;
    }

    try {
      const roomRef = doc(db, "rooms", roomId);

      const roomSnap = await getDoc(roomRef);

      if (!roomSnap.exists()) {
        alert("Invalid Room ID ❌");
        return;
      }

      for (let teamId of selectedTeams) {
        await updateDoc(roomRef, {
          teams: arrayUnion(teamId)
        });
      }

      alert("Teams joined successfully ✅");

      setShow(false);
      navigate(`/room/${roomId}`);

    } catch (error) {
      console.error(error);
      alert("Error joining room ❌");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

      <div className="bg-white p-6 rounded-2xl w-[350px] space-y-4">

        <h2 className="text-lg font-semibold text-center">
          Join Room
        </h2>

        {/* ROOM ID */}
        <input
          type="text"
          placeholder="Enter Room ID"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
          className="w-full border p-2 rounded-lg"
        />

        {/* TEAM SELECTION */}
        <div>
          <p className="font-semibold mb-2">Select Team</p>

          {leaderTeams.length > 0 ? (
            leaderTeams.map((team) => (
              <div key={team.id} className="flex items-center gap-2 mb-2">
                <input
                  type="checkbox"
                  onChange={() => toggleTeam(team.id)}
                />
                <span>{team.teamName}</span>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-sm">
              No teams where you are leader
            </p>
          )}
        </div>

        {/* JOIN BUTTON */}
        <button
          onClick={handleJoin}
          className="w-full bg-black text-white py-2 rounded-lg"
        >
          Join Room
        </button>

      </div>

    </div>
  );
}

export default JoinRoomModal;
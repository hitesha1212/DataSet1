import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../firebase";

function CreateTeamModal({ setShow }) {
  const [teamName, setTeamName] = useState("");
  const [projectName, setProjectName] = useState("");

  const navigate = useNavigate();

  const handleCreate = async () => {
    if (!teamName || !projectName) {
      alert("Please fill all fields ⚠️");
      return;
    }

    const user = auth.currentUser;

    if (!user) {
      alert("User not logged in ❌");
      return;
    }

    try {
      const docRef = await addDoc(collection(db, "teams"), {
        teamName,
        projectName,
        owner: user.email,
        members: [user.email],
        createdAt: serverTimestamp()
      });

      setShow(false);
      navigate(`/team/${docRef.id}`);

    } catch (error) {
      console.error("Error creating team:", error);
      alert("Failed to create team ❌");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

      {/* MODAL */}
      <div className="bg-[#FFF7CD] p-6 rounded-2xl w-[350px] space-y-4 shadow-lg">

        <h2 className="text-lg font-semibold text-gray-800">
          Create Team
        </h2>

        <input
          type="text"
          placeholder="Team Name"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          className="w-full border border-gray-300 p-2 rounded-lg bg-white outline-none"
        />

        <input
          type="text"
          placeholder="Project Name"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          className="w-full border border-gray-300 p-2 rounded-lg bg-white outline-none"
        />

        <button
          onClick={handleCreate}
          className="w-full bg-[#6367FF] text-white py-2 rounded-lg hover:scale-105 transition"
        >
          Create
        </button>

      </div>

    </div>
  );
}

export default CreateTeamModal;
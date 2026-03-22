import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function CreateRoomModal({ setShow }) {
  const [roomName, setRoomName] = useState("");

  const navigate = useNavigate();

  const handleCreate = async () => {
    if (!roomName) {
      alert("Enter room name ⚠️");
      return;
    }

    const user = auth.currentUser;

    if (!user) {
      alert("User not logged in ❌");
      return;
    }

    try {
      const docRef = await addDoc(collection(db, "rooms"), {
        roomName,
        owner: user.email,
        members: [user.email],
        createdAt: serverTimestamp()
      });

      setShow(false);
      navigate(`/room/${docRef.id}`);

    } catch (error) {
      console.error("Error creating room:", error);
      alert(error.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

      {/* MODAL BOX */}
      <div className="bg-[#FFF7CD] p-6 rounded-2xl w-[350px] space-y-4 shadow-lg">

        <h2 className="text-lg font-semibold text-gray-800">
          Create Room
        </h2>

        <input
          type="text"
          placeholder="Room Name"
          value={roomName}
          onChange={(e) => setRoomName(e.target.value)}
          className="w-full border border-gray-300 p-2 rounded-lg bg-white outline-none"
        />

        <button
          onClick={handleCreate}
          className="w-full bg-[#6367FF] text-white py-2 rounded-lg hover:scale-105 transition"
        >
          Create Room
        </button>

      </div>

    </div>
  );
}

export default CreateRoomModal;
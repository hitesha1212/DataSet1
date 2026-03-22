import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc, updateDoc, arrayUnion } from "firebase/firestore";
import { db, auth } from "../firebase";

function TeamPage() {
  const { teamId } = useParams();
  const navigate = useNavigate();

  const [team, setTeam] = useState(null);

  const [showAddMember, setShowAddMember] = useState(false);
  const [name, setName] = useState("");
  const [emailInput, setEmailInput] = useState("");

  const [showAddStage, setShowAddStage] = useState(false);
  const [stageName, setStageName] = useState("");

  const [showStages, setShowStages] = useState(false);
  const [selectedStages, setSelectedStages] = useState([]);

  const user = auth.currentUser;

  useEffect(() => {
    const fetchTeam = async () => {
      const snap = await getDoc(doc(db, "teams", teamId));
      if (snap.exists()) setTeam(snap.data());
    };
    fetchTeam();
  }, [teamId]);

  if (!team) return <div className="p-6">Loading...</div>;

  const handleAddMember = async () => {
    if (!name || !emailInput) return;

    const newMember = { name, email: emailInput };

    await updateDoc(doc(db, "teams", teamId), {
      members: arrayUnion(newMember)
    });

    setTeam({
      ...team,
      members: [...team.members, newMember]
    });

    setName("");
    setEmailInput("");
    setShowAddMember(false);
  };

  const handleAddStage = async () => {
    if (!stageName) return;

    const newStage = {
      name: stageName,
      assignedTo: null,
      submissions: {}
    };

    await updateDoc(doc(db, "teams", teamId), {
      stages: arrayUnion(newStage)
    });

    setTeam({
      ...team,
      stages: [...(team.stages || []), newStage]
    });

    setStageName("");
    setShowAddStage(false);
  };

  const toggleStage = (index) => {
    if (selectedStages.includes(index)) {
      setSelectedStages(selectedStages.filter(i => i !== index));
    } else {
      setSelectedStages([...selectedStages, index]);
    }
  };

  const handleAssign = async () => {
    const updatedStages = [...team.stages];

    selectedStages.forEach(index => {
      if (!updatedStages[index].assignedTo) {
        updatedStages[index].assignedTo = user.email;
      }
    });

    await updateDoc(doc(db, "teams", teamId), {
      stages: updatedStages
    });

    setTeam({ ...team, stages: updatedStages });
    setSelectedStages([]);
    setShowStages(false);
  };

  return (
    <div className="p-6 min-h-screen bg-[#FFF7CD]">

      {/* BACK */}
      <button onClick={() => navigate(-1)} className="mb-4 text-blue-600">
        ← Back
      </button>

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">
            {team.teamName}
          </h1>
          <p className="text-gray-600">{team.projectName}</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setShowAddStage(!showAddStage)}
            className="bg-[#6367FF] text-white px-3 py-1 rounded"
          >
            + Stage
          </button>

          <button
            onClick={() => setShowStages(!showStages)}
            className="bg-black text-white px-3 py-1 rounded"
          >
            Stages
          </button>
        </div>
      </div>

      {/* ADD STAGE */}
      {showAddStage && (
        <div className="mt-3 flex gap-2">
          <input
            value={stageName}
            onChange={(e)=>setStageName(e.target.value)}
            placeholder="Stage name"
            className="border p-2 flex-1 rounded"
          />
          <button
            onClick={handleAddStage}
            className="bg-green-500 text-white px-3 rounded"
          >
            Add
          </button>
        </div>
      )}

      {/* STAGES */}
      {showStages && (
        <div className="mt-4 bg-white shadow rounded-lg p-3">
          {team.stages?.map((stage, index) => {
            const isAssigned = stage.assignedTo;

            return (
              <div
                key={index}
                className={`flex justify-between items-center p-2 rounded ${
                  isAssigned ? "bg-gray-200 opacity-60" : ""
                }`}
              >
                <div className="flex gap-2 items-center">
                  <input
                    type="checkbox"
                    disabled={isAssigned}
                    checked={selectedStages.includes(index)}
                    onChange={() => toggleStage(index)}
                  />
                  <span>{stage.name}</span>
                </div>

                {isAssigned && (
                  <span className="text-xs text-gray-600">
                    assigned
                  </span>
                )}
              </div>
            );
          })}

          <button
            onClick={handleAssign}
            className="mt-3 w-full bg-green-500 text-white py-2 rounded"
          >
            Assign Selected
          </button>
        </div>
      )}

      {/* ADD MEMBER */}
      <div className="mt-6">
        <button
          onClick={() => setShowAddMember(!showAddMember)}
          className="bg-black text-white px-4 py-2 rounded"
        >
          + Add Member
        </button>

        {showAddMember && (
          <div className="mt-3 space-y-2">
            <input
              placeholder="Name"
              value={name}
              onChange={(e)=>setName(e.target.value)}
              className="border p-2 w-full rounded"
            />
            <input
              placeholder="Email"
              value={emailInput}
              onChange={(e)=>setEmailInput(e.target.value)}
              className="border p-2 w-full rounded"
            />
            <button
              onClick={handleAddMember}
              className="bg-[#6367FF] text-white px-3 py-1 rounded"
            >
              Add
            </button>
          </div>
        )}
      </div>

      {/* MEMBERS */}
      <div className="mt-6">
        <h2 className="font-semibold mb-2 text-gray-800">Members</h2>

        {team.members?.map((member, index) => {

          const assignedCount = team.stages?.filter(
            s => s.assignedTo === member.email
          ).length;

          return (
            <div
              key={index}
              onClick={() => navigate(`/member/${teamId}/${member.email}`)}
              className="bg-white p-3 rounded-lg mb-2 cursor-pointer hover:bg-gray-100 transition shadow-sm"
            >
              <p className="font-medium text-gray-800">{member.name}</p>

              <p className="text-sm text-gray-500">
                {assignedCount > 0
                  ? `${assignedCount} stages assigned`
                  : "No stages"}
              </p>
            </div>
          );
        })}
      </div>

    </div>
  );
}

export default TeamPage;
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

function MemberPage() {
  const { teamId, email } = useParams();
  const navigate = useNavigate();

  const [team, setTeam] = useState(null);

  // 🔥 repo input per ORIGINAL index
  const [repoInputs, setRepoInputs] = useState({});

  useEffect(() => {
    const fetch = async () => {
      const snap = await getDoc(doc(db, "teams", teamId));
      if (snap.exists()) setTeam(snap.data());
    };
    fetch();
  }, [teamId]);

  if (!team) return <div className="p-6">Loading...</div>;

  // 🔥 IMPORTANT FIX: keep original index
  const assignedStages = team.stages
    ?.map((stage, index) => ({
      ...stage,
      originalIndex: index
    }))
    .filter(stage => stage.assignedTo === email) || [];

  // 🔥 INPUT CHANGE
  const handleRepoChange = (originalIndex, value) => {
    setRepoInputs(prev => ({
      ...prev,
      [originalIndex]: value
    }));
  };

  // 🔥 ANALYZE + SAVE
  const analyzeRepo = async (originalIndex) => {
    try {
      const repo = repoInputs[originalIndex];
      if (!repo) return;

      const repoPath = repo.split("github.com/")[1];

      const res = await fetch(
        `https://api.github.com/repos/${repoPath}/contents`
      );

      const data = await res.json();

      let progress = 0;
      let insight = "";

      const count = Array.isArray(data) ? data.length : 0;

      if (count > 10) {
        progress = 85;
        insight = "Strong development progress 🚀";
      } else if (count > 5) {
        progress = 60;
        insight = "Project is developing well ⚠️";
      } else if (count > 2) {
        progress = 40;
        insight = "Initial work started 🟡";
      } else {
        progress = 20;
        insight = "Very minimal progress ❌";
      }

      const updatedStages = [...team.stages];

      // 🔥 SAVE CORRECTLY
      updatedStages[originalIndex].submissions = {
        ...(updatedStages[originalIndex].submissions || {}),
        [email]: {
          repo,
          progress,
          insight,
          updatedAt: new Date().toISOString()
        }
      };

      await updateDoc(doc(db, "teams", teamId), {
        stages: updatedStages
      });

      setTeam({ ...team, stages: updatedStages });

    } catch (error) {
      console.error("GitHub error:", error);
    }
  };

  // 🔥 TOTAL PROGRESS (CORRECT)
  const totalProgress = assignedStages.length
    ? Math.floor(
        assignedStages.reduce((sum, stage) => {
          const p = stage.submissions?.[email]?.progress || 0;
          return sum + p;
        }, 0) / assignedStages.length
      )
    : 0;

  return (
    <div className="p-6">

      {/* BACK */}
      <button onClick={() => navigate(-1)} className="mb-4 text-blue-500">
        ← Back
      </button>

      {/* MEMBER */}
      <h1 className="text-xl font-semibold">{email}</h1>

      {/* PROGRESS */}
      <div className="mt-4">
        <div className="bg-gray-200 h-4 rounded">
          <div
            className="bg-green-500 h-4 rounded transition-all duration-300"
            style={{ width: `${totalProgress}%` }}
          />
        </div>
        <p className="text-sm mt-1">{totalProgress}%</p>
      </div>

      {/* STAGES */}
      <div className="mt-6">

        {assignedStages.map((stage) => {

          const saved = stage.submissions?.[email];

          return (
            <div
              key={stage.originalIndex}
              className="bg-gray-100 p-3 mb-3 rounded"
            >

              <p className="font-medium">{stage.name}</p>

              {/* INPUT */}
              <input
                value={
                  repoInputs[stage.originalIndex] ??
                  saved?.repo ??
                  ""
                }
                onChange={(e) =>
                  handleRepoChange(stage.originalIndex, e.target.value)
                }
                placeholder="Paste GitHub repo link"
                className="border p-2 w-full mt-2 rounded"
              />

              {/* BUTTON */}
              <button
                onClick={() => analyzeRepo(stage.originalIndex)}
                className="mt-2 bg-black text-white px-3 py-1 rounded"
              >
                Analyze Repo
              </button>

              {/* RESULT */}
              {saved && (
                <div className="mt-2">
                  <p className="text-green-600 text-sm">
                    {saved.progress}% progress
                  </p>

                  <p className="text-gray-600 text-sm">
                    {saved.insight}
                  </p>

                  <p className="text-xs text-gray-400">
                    Updated: {new Date(saved.updatedAt).toLocaleString()}
                  </p>
                </div>
              )}

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default MemberPage;
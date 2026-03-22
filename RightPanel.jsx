import { useState } from "react";

function RightPanel() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [open, setOpen] = useState(false);

  return (
    <>
      {/* 🔥 TOGGLE BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed right-0 top-1/2 transform -translate-y-1/2 bg-black text-white px-2 py-3 rounded-l-lg z-50"
      >
        {open ? ">" : "<"}
      </button>

      {/* 🔥 SLIDE PANEL (ONLY USER INFO) */}
      <div
        className={`fixed top-0 right-0 h-screen w-72 bg-gray-100 p-5 shadow-lg transition-transform duration-300 z-40
        ${open ? "translate-x-0" : "translate-x-full"}`}
      >

        <div className="flex items-center gap-3 mb-6">

          <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center">
            {user?.name?.charAt(0) || "U"}
          </div>

          <div>
            <p className="font-semibold">{user?.name}</p>
            <p className="text-sm text-gray-500">{user?.email}</p>
          </div>

        </div>

      </div>
    </>
  );
}

export default RightPanel;
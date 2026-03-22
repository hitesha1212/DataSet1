import { useState } from "react";
import { X } from "lucide-react";

function Sidebar({ isOpen, setIsOpen }) {
  const [showTheme, setShowTheme] = useState(false);
  const [theme, setTheme] = useState("system");

  const handleThemeChange = (value) => {
    setTheme(value);

    if (value === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div
  className={`fixed top-0 left-0 h-full w-64 bg-[#15173D] text-white p-5 transform transition-transform duration-300 z-50
  ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
>

      {/* CLOSE */}
      <div className="flex justify-end mb-6">
        <button onClick={() => setIsOpen(false)}>
          <X />
        </button>
      </div>

      {/* TITLE */}
      <h1 className="text-xl font-bold mb-10 text-white tracking-wide">
      ProjPulse AI
      </h1>

      {/* TOP */}
      <div className="space-y-6">
        <p className="cursor-pointer hover:text-gray-300">Calendar</p>
      </div>

      {/* 🔥 BOTTOM (FIXED ALIGNMENT) */}
      <div className="absolute bottom-6 left-5 right-5">

        <div className="space-y-4">

          {/* THEME */}
          <div>
            <p
              onClick={() => setShowTheme(!showTheme)}
              className="cursor-pointer hover:text-gray-300"
            >
              Theme
            </p>

            {showTheme && (
              <div className="mt-2 space-y-1 text-sm">

                <button
                  onClick={() => handleThemeChange("system")}
                  className={`block w-full text-left px-2 py-1 rounded ${
                    theme === "system" ? "bg-gray-700" : ""
                  }`}
                >
                  System Default
                </button>

                <button
                  onClick={() => handleThemeChange("dark")}
                  className={`block w-full text-left px-2 py-1 rounded ${
                    theme === "dark" ? "bg-gray-700" : ""
                  }`}
                >
                  Dark Mode
                </button>

                <button
                  onClick={() => handleThemeChange("light")}
                  className={`block w-full text-left px-2 py-1 rounded ${
                    theme === "light" ? "bg-gray-700" : ""
                  }`}
                >
                  Light Mode
                </button>

              </div>
            )}
          </div>

          {/* ACCOUNT */}
          <p className="cursor-pointer hover:text-gray-300">
            Account Settings
          </p>

          {/* ABOUT */}
          <p className="cursor-pointer hover:text-gray-300">
            About
          </p>

        </div>

      </div>

    </div>
  );
}

export default Sidebar;
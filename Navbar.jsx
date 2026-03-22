import { Menu } from "lucide-react";

function Navbar({ setIsOpen }) {
  return (
    <div className="flex justify-between items-center">

      {/* MENU BUTTON */}
      <button onClick={() => setIsOpen(true)}>
        <Menu size={28} className="text-black" />
      </button>

      <input
        type="text"
        placeholder="Search..."
        className="px-4 py-2 rounded-lg border outline-none"
      />

    </div>
  );
}

export default Navbar;
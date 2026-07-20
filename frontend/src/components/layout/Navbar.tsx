import { FaBell, FaSearch, FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="h-20 bg-slate-800 flex items-center justify-between px-8 border-b border-slate-700">

      <div className="flex items-center bg-slate-700 rounded-lg px-4 py-2 w-[420px]">
        <FaSearch className="mr-2" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none w-full"
        />
      </div>

      <div className="flex items-center gap-6 text-xl">
        <FaBell />
        <FaUserCircle className="text-3xl" />
      </div>

    </header>
  );
};

export default Navbar;
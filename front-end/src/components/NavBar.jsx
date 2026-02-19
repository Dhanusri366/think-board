import { PlusIcon } from "lucide-react";
import React from "react";
import { Link } from "react-router";

const NavBar = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <h1 className="text-2xl font-extrabold tracking-tight text-indigo-600">
            Think<span className="text-pink-500">Board</span>
          </h1>

          {/* Action button */}
          <Link
            to="/create"
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl 
                       hover:bg-indigo-700 transition shadow-md"
          >
            <PlusIcon size={18} />
            <span className="hidden sm:inline font-medium">
              New Board
            </span>
          </Link>

        </div>
      </div>
    </header>
  );
};

export default NavBar;

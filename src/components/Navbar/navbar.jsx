import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinux } from "@fortawesome/free-brands-svg-icons";

export default function Navbar() {
  const [isOpen, setOpen] = useState(false);

  return (
      <nav className="z-10 bg-surface-container-low/60 fixed top-7 left-1/2 w-[95%] -translate-x-1/2 rounded-full h-16 px-7 flex items-center border-b-1 border-muted-border justify-between backdrop-blur-md">
        <div className="flex items-center gap-1">
          <div className="flex align-centre">
            <FontAwesomeIcon icon={faLinux} className="text-brand text-xl" />
          </div>
          <h1 className="font-sans text-xl">Penguino</h1>
        </div>

        <button
          className="flex flex-col gap-1.5 md:hidden ease-in-out"
          onClick={() => setOpen(!isOpen)}
        >
          <div
            className={`block bg-white h-0.5 w-4.5 rounded-full transition-transform duration-300 ${
              isOpen ? "rotate-45 translate-y-1" : ""
            }`}
          />
          <div
            className={`block bg-accent h-0.5 w-4.5 rounded-full transition-transform ${
              isOpen ? "hidden" : ""
            }`}
          />
          <div
            className={`block bg-white h-0.5 w-4.5 rounded-full transition-transform duration-300 ${
              isOpen ? "-rotate-45 -translate-y-1" : ""
            }`}
          />
        </button>

        <div
          className={`bg-surface-container-low backdrop-blur-xl absolute top-[calc(100%+30px)] w-full h-auto p-5 rounded-3xl border-1 left-0 border-muted-border transition-all duration-400 ease-in-out md:visible md:static md:w-auto md:border-0 md:bg-transparent md:p-0 md:opacity-100 md:translate-y-0 ${
            isOpen
              ? "visible opacity-100 translate-y-0"
              : "invisible opacity-0 -translate-y-2"
          }`}
        >
          <ul className="text-center list-none gap-3 flex flex-col md:flex-row">
            <li>
              <a
                href="#home"
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#flavors"
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Flavors
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#footer"
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>
  );
}
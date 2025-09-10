import { useState, useRef, useEffect } from "react";
import {
  Bell,
  HelpCircle,
  Plus,
  User,
  Sparkles,
  Eye,
  Scissors,
  Box,
  Image,
  Wand2,
  Palette,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

export default function Header() {
  const [active, setActive] = useState("Generation");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const dropdownRef = useRef(null);

  // close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItems = [
    { name: "Generation", icon: Sparkles },
    { name: "Overview", icon: Eye },
    { name: "Segmentation", icon: Scissors },
    { name: "Retopology", icon: Box },
    { name: "Texture", icon: Image },
    { name: "Rigging", icon: Wand2 },
    { name: "Stylization", icon: Palette },
  ];

  return (
    <header className="flex items-center justify-between bg-black text-white px-6 py-5">
      {/* logo */}
      <div className="flex items-center">
        <img src="/vite.svg" alt="Logo" className="h-8 w-8" />
      </div>

      {/* Navigation (hidden on md and below) */}
      <nav className="hidden lg:flex md:gap-4 xl:gap-4 flex-wrap lg:gap-2">
        {navItems.map(({ name, icon: Icon }) => (
          <button
            key={name}
            onClick={() => setActive(name)}
            className={`flex items-center gap-2 rounded-full px-4 py-2 lg:px-3 lg:py-1.5 text-sm font-medium transition-colors
              ${
                active === name
                  ? "border-2 border-purple-500 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
          >
            <Icon size={16} />
            {name}
          </button>
        ))}
      </nav>

      {/* Right actions */}
      <div className="flex items-center gap-4">
        {/* buttons visible on xl */}
        <div className="hidden xl:flex items-center gap-4">
          <button className="p-2 hover:bg-gray-800 rounded-full">
            <HelpCircle size={18} />
          </button>
          <button className="p-2 hover:bg-gray-800 rounded-full">
            <Plus size={18} />
          </button>
          <button className="p-2 hover:bg-gray-800 rounded-full">
            <Bell size={18} />
          </button>
          <button className="ml-2 px-4 py-1 rounded-full bg-gray-800 hover:bg-gray-700">
            Sign up / Log in
          </button>
        </div>

        {/* Dropdown on lg */}
        <div ref={dropdownRef} className="relative xs:flex xl:hidden">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-1 p-2 hover:bg-gray-800 rounded-full"
          >
            <User size={20} />
            <ChevronDown size={16} />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-48 rounded-lg bg-gray-900 shadow-lg border border-gray-700">
              <button className="flex w-full items-center gap-2 px-4 py-2 hover:bg-gray-800 text-sm">
                <HelpCircle size={16} /> Help
              </button>
              <button className="flex w-full items-center gap-2 px-4 py-2 hover:bg-gray-800 text-sm">
                <Plus size={16} /> New
              </button>
              <button className="flex w-full items-center gap-2 px-4 py-2 hover:bg-gray-800 text-sm">
                <Bell size={16} /> Notifications
              </button>
              <button className="flex w-full items-center gap-2 px-4 py-2 hover:bg-gray-800 text-sm">
                <User size={16} /> Sign up / Log in
              </button>
            </div>
          )}
        </div>

        {/* Hamburger for md and below */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden p-2 hover:bg-gray-800 rounded-full"
        >
          <Menu size={22} />
        </button>
      </div>

      {/* Sidebar (md and below) */}
      {sidebarOpen && (
        <>
          {/* backdrop */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setSidebarOpen(false)}
          ></div>

          {/* sidebar */}
          <div className="fixed top-0 left-0 h-full w-64 bg-gray-900 z-50 shadow-lg flex flex-col">
            <div className="flex items-center justify-between px-4 py-4 border-b border-gray-700">
              <img src="/vite.svg" alt="Logo" className="h-8 w-8" />
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 hover:bg-gray-800 rounded-full"
              >
                <X size={22} />
              </button>
            </div>

            <nav className="flex flex-col gap-2 p-4">
              {navItems.map(({ name, icon: Icon }) => (
                <button
                  key={name}
                  onClick={() => {
                    setActive(name);
                    setSidebarOpen(false);
                  }}
                  className={`flex items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium transition-colors
                    ${
                      active === name
                        ? "bg-purple-600 text-white"
                        : "text-gray-300 hover:bg-gray-800"
                    }`}
                >
                  <Icon size={18} />
                  {name}
                </button>
              ))}
            </nav>
          </div>
        </>
      )}
    </header>
  );
}

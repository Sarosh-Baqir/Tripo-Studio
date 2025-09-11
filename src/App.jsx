import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import RightSidebar from "./components/RightSideBar";
import { Menu, X } from "lucide-react";

function App() {
  const [selectedTile, setSelectedTile] = useState("Image / Text to 3D");
  const [showStyleOptions, setShowStyleOptions] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedNav, setSelectedNav] = useState("Generation");

  const handleSidebar = () => {
    setShowStyleOptions(true);
    setIsSidebarOpen(!isSidebarOpen);
  };
  //console.log("selected nav in app: ", selectedNav);

  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <Header selectedNav={selectedNav} onSelectNav={setSelectedNav} />

      {/* Hamburger only on xs */}
      <div className="block md:hidden px-4 py-2">
        <button
          className="p-2 text-gray-300 hover:text-white"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className="flex flex-1 relative">
        <div
          className={`absolute top-0 left-0 right-0 z-40 bg-gray-950 flex flex-col gap-4 md:hidden transition-transform duration-300 ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <Sidebar
            selectedTile={selectedTile}
            onSelectTile={setSelectedTile}
            selectedStyle={selectedStyle}
            onOpenStyle={handleSidebar}
            selectedNav={selectedNav}
          />
          <RightSidebar />
        </div>

        <div className="hidden md:flex lg:hidden flex-col gap-4">
          <Sidebar
            selectedTile={selectedTile}
            onSelectTile={setSelectedTile}
            selectedStyle={selectedStyle}
            onOpenStyle={handleSidebar}
            selectedNav={selectedNav}
          />
          <RightSidebar />
        </div>

        <div
          className={`flex-1 lg:hidden transition-opacity duration-300 ${
            isSidebarOpen ? "hidden md:block" : "block"
          }`}
        >
          <MainContent
            selectedTile={selectedTile}
            showStyleOptions={showStyleOptions}
            setShowStyleOptions={setShowStyleOptions}
            selectedStyle={selectedStyle}
            setSelectedStyle={setSelectedStyle}
            setIsSidebarOpen={setIsSidebarOpen}
          />
        </div>

        {/* lg+: original layout */}
        <div className="hidden lg:flex flex-1">
          <Sidebar
            selectedTile={selectedTile}
            onSelectTile={setSelectedTile}
            selectedStyle={selectedStyle}
            onOpenStyle={handleSidebar}
            selectedNav={selectedNav}
          />
          <MainContent
            selectedTile={selectedTile}
            showStyleOptions={showStyleOptions}
            setShowStyleOptions={setShowStyleOptions}
            selectedStyle={selectedStyle}
            setSelectedStyle={setSelectedStyle}
            setIsSidebarOpen={setIsSidebarOpen}
          />
          <RightSidebar />
        </div>
      </div>
    </div>
  );
}

export default App;

import { useState } from "react";
import { Package, Settings, History } from "lucide-react";

export default function RightSidebar() {
  const [activeTab, setActiveTab] = useState("assets");

  return (
    <aside className="shrink-0 m-6 rounded-2xl border border-gray-800 bg-[#111113] p-6 w-full  md:w-80 xl:w-[360px] max-w-[90vw] shadow-lg flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-800">
        <h2 className="text-lg font-semibold capitalize">{activeTab}</h2>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === "assets" && (
          <div className="grid gap-4">
            <div className="relative rounded-lg border border-gray-700 bg-[#1a1a1a] p-4 flex flex-col items-center justify-center text-center">
              <div className="absolute top-0 right-0 bg-pink-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-bl-md">
                Beta
              </div>
              <div className="w-24 h-24 flex items-center justify-center border border-dashed border-gray-600 rounded-md text-gray-400">
                +
              </div>
              <p className="mt-2 text-sm text-white">Upload 3D Model</p>
              <p className="text-xs text-gray-400">
                GLB, OBJ, FBX, STL <br /> ≤50MB, ≤1 million faces
              </p>
            </div>
          </div>
        )}

        {activeTab === "property" && (
          <div className="text-gray-400">Property content goes here…</div>
        )}

        {activeTab === "history" && (
          <div className="text-gray-400">History content goes here…</div>
        )}
      </div>

      {/* Footer Icons as Tabs */}
      <div className="flex justify-around border-t border-gray-800 p-3 text-gray-400">
        <button
          onClick={() => setActiveTab("assets")}
          className={`flex flex-col items-center ${
            activeTab === "assets"
              ? "text-purple-600"
              : "text-gray-400 hover:text-white"
          }`}
        >
          <Package size={22} />
        </button>

        <button
          onClick={() => setActiveTab("property")}
          className={`flex flex-col items-center ${
            activeTab === "property"
              ? "text-purple-600"
              : "text-gray-400 hover:text-white"
          }`}
        >
          <Settings size={22} />
        </button>

        <button
          onClick={() => setActiveTab("history")}
          className={`flex flex-col items-center ${
            activeTab === "history"
              ? "text-purple-600"
              : "text-gray-400 hover:text-white"
          }`}
        >
          <History size={22} />
        </button>
      </div>
    </aside>
  );
}

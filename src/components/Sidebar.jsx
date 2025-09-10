import { useState } from "react";
import {
  Sparkles,
  Crown,
  Image,
  Box,
  Images,
  CircleHelp,
  Globe,
  Zap,
  Flame,
  ChevronUp,
} from "lucide-react";

export default function Sidebar({
  selectedTile,
  onSelectTile,
  selectedStyle,
  onOpenStyle,
}) {
  const [mode, setMode] = useState("build");
  const [privacy, setPrivacy] = useState("public");
  const [smartLowPoly, setSmartLowPoly] = useState(false);
  const [genInParts, setGenInParts] = useState(false);
  const [polycount, setPolycount] = useState(0);

  return (
    <aside
      className="
        shrink-0 m-6 rounded-2xl border border-gray-800 bg-[#111113] p-6 
        overflow-y-auto scrollbar-hide shadow-lg
        w-full md:w-80 xl:w-[360px] max-w-[90vw]
      "
    >
      {/* Title */}
      <div className="flex items-center gap-2 mb-4">
        <Sparkles size={16} className="text-white" />
        <h2 className="text-base font-semibold">Generate 3D Models</h2>
      </div>
      {/* Segmented control */}
      <div className="mb-4 flex rounded-full bg-[#1e1e1e] p-1">
        <button
          onClick={() => setMode("one")}
          className={`flex-1 rounded-full px-3 py-2 text-sm transition
            ${
              mode === "one"
                ? "bg-white text-black"
                : "text-white hover:text-gray-400"
            }`}
        >
          One-Click
        </button>
        <button
          onClick={() => setMode("build")}
          className={`flex-1 rounded-full px-3 py-2 text-sm transition
            ${
              mode === "build"
                ? "border bg-white text-black"
                : "text-white hover:text-gray-400"
            }`}
        >
          Build & Refine
        </button>
      </div>
      {/* Card: generation modes */}
      <div className="rounded-2xl border border-gray-700 bg-[#161617] overflow-hidden mb-5">
        <Tile
          selected={selectedTile === "Image / Text to 3D"}
          onClick={() => onSelectTile("Image / Text to 3D")}
          icon={<Image size={18} />}
          label="Image / Text to 3D"
        />
        <div className="h-px bg-gray-800" />
        <Tile
          selected={selectedTile === "Multi-views to 3D"}
          onClick={() => onSelectTile("Multi-views to 3D")}
          icon={<Box size={18} />}
          label="Multi-views to 3D"
          badge={<Crown size={14} className="text-yellow-400" />}
        />
        <div className="h-px bg-gray-800" />
        <Tile
          selected={selectedTile === "Batch 3D Gen"}
          onClick={() => onSelectTile("Batch 3D Gen")}
          icon={<Images size={18} />}
          label="Batch 3D Gen"
          badge={<Crown size={14} className="text-yellow-400" />}
        />
      </div>
      {/* Style Section */}
      {mode === "one" && (
        <div className="mb-5">
          <p className="mb-2 text-white">Style</p>
          <button
            type="button"
            onClick={onOpenStyle}
            className="w-full flex items-center justify-between rounded-lg border border-gray-700 bg-[#161617] px-3 py-2 hover:bg-[#1e1e1e] transition"
          >
            {/* Left Box */}
            <div className="flex items-center gap-3">
              <div className="rounded-md bg-[#1e1e1e] px-2 py-1 text-xs text-gray-400 w-10 h-10 flex items-center justify-center overflow-hidden">
                {selectedStyle ? (
                  <img
                    src={selectedStyle.img}
                    alt={selectedStyle.name}
                    className="w-8 h-8 object-cover rounded"
                  />
                ) : (
                  "N/A"
                )}
              </div>
              <span className="text-gray-300 text-sm">
                {selectedStyle ? selectedStyle.name : "None"}
              </span>
            </div>
            <ChevronUp size={16} className="text-gray-500 rotate-90" />
          </button>
        </div>
      )}
      {/* Mesh Resolution */}
      <SectionLabel label="Mesh Resolution" />
      <div className="mb-4 flex gap-2">
        <button
          disabled
          className="relative flex-1 rounded-lg bg-gray-850 px-3 py-3 text-sm text-gray-500 border border-gray-800 cursor-not-allowed"
        >
          <span
            className="absolute -top-2 right-2 rounded-md px-2 py-0.5 text-[10px] text-pink-300 border border-pink-800 bg-pink-700/70 pointer-events-none"
            style={{
              backdropFilter: "blur(3px)",
              opacity: 0.6,
            }}
          >
            Coming Soon
          </span>
          Ultra
        </button>

        <button className="relative flex-1 rounded-lg border-2 border-indigo-500 px-3 py-2 text-sm text-white">
          <span
            aria-hidden
            className="absolute inset-[2px] rounded-md pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(99,102,241,0.15), rgba(99,102,241,0.07))",
            }}
          />
          <span className="relative z-10">Standard</span>
        </button>
      </div>
      {/* Privacy */}
      <div className="mb-4 flex items-center justify-between">
        <SectionLabel label="Privacy" tooltip />
        <div className="flex items-center gap-2 text-white">
          <Globe size={16} />
          <span className=" capitalize">{privacy}</span>
        </div>
      </div>
      {/* Smart Low Poly */}
      <RowToggle
        label="Smart Low Poly"
        on={smartLowPoly}
        onChange={setSmartLowPoly}
        premium
      />
      {/* Generate in Parts */}
      <RowToggle
        label="Generate in Parts"
        on={genInParts}
        onChange={setGenInParts}
        className="mb-1"
        premium
      />
      {/* Polycount */}
      <div className="mt-2 mb-5">
        <p className="mb-2 text-white">Polycount</p>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={100}
            value={polycount}
            onChange={(e) => setPolycount(parseInt(e.target.value))}
            className="w-full accent-white"
          />
          <button className="rounded-lg border border-gray-700 px-3 py-1.5 text-xs text-gray-300">
            {polycount === 0 ? "Auto" : polycount}
          </button>
        </div>
      </div>
      {/* Version / beta */}
      <div className="mb-4 flex items-center justify-between text-[12px] text-gray-400">
        <div className="flex items-center gap-1 text-red-400">
          <Flame size={14} />
          <span>v3.0-20250812 (beta)</span>
        </div>
        <ChevronUp size={14} className="text-gray-500" />
      </div>
      {/* Generate button */}
      <button className="mt-auto w-full rounded-full bg-yellow-400 py-3 font-semibold text-black hover:bg-yellow-300 transition">
        <div className="flex items-center justify-center gap-2">
          <span>Generate</span>
          <Zap size={18} />
          <span>15</span>
        </div>
      </button>
    </aside>
  );
}

/* ---------- small UI pieces ---------- */

function SectionLabel({ label, tooltip }) {
  return (
    <div className="mb-2 flex items-center gap-1.5  text-white">
      <Crown size={14} className="text-yellow-400" />
      <span>{label}</span>
      {tooltip && <CircleHelp size={14} className="text-gray-500" />}
    </div>
  );
}

function Tile({ icon, label, selected, badge, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex w-full flex-col items-center justify-center gap-2 px-5 py-2 text-sm transition rounded-none
        ${
          selected
            ? "border-2 border-indigo-500 text-white"
            : "border border-transparent text-gray-400 hover:text-white"
        }`}
    >
      {selected && (
        <span
          aria-hidden
          className="absolute inset-[2px] rounded-sm pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(99,102,241,0.15), rgba(99,102,241,0.07))",
          }}
        />
      )}

      {/* Content stacked vertically */}
      <div className="relative z-10 flex flex-col items-center gap-2">
        <span className="text-2xl">{icon}</span>
        <span className="font-medium">{label}</span>
        {badge && <span className="mt-2">{badge}</span>}
      </div>
    </button>
  );
}

function RowToggle({ label, on, onChange, premium = false, className = "" }) {
  return (
    <div className={`mb-3 flex items-center justify-between ${className}`}>
      <div className="flex items-center gap-2  text-white">
        {premium && <Crown size={14} className="text-yellow-400" />}
        <span>{label}</span>
        <CircleHelp size={14} className="text-gray-500" />
      </div>

      <button
        onClick={() => onChange(!on)}
        className={`relative h-6 w-11 border border-gray-500 rounded-full transition
    ${on ? "bg-purple-600" : "bg-[#111113]"}`}
        aria-pressed={on}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition
      ${on ? "translate-x-5" : ""}`}
        />
      </button>
    </div>
  );
}

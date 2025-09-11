import { useState } from "react";
import {
  Brush,
  Droplets,
  ChevronUp,
  Flame,
  Zap,
  Lightbulb,
} from "lucide-react";
import RowToggle from "./RowToggle";

export default function TextureSidebar({ selectedStyle, onOpenStyle }) {
  const [mode, setMode] = useState("image");
  const [hdTexture, setHdTexture] = useState(false);
  const [textureAlignment, setTextureAlignment] = useState("image");
  const [textureSeed, setTextureSeed] = useState(false);

  return (
    <div className="shrink-0 m-6 w-full md:w-80 xl:w-[360px] max-w-[90vw] space-y-4">
      {/* Main aside */}
      <aside
        className="
          rounded-2xl border border-gray-800 bg-[#111113] p-6 
          overflow-y-auto scrollbar-hide shadow-lg
        "
      >
        {/* Header */}
        <h2 className="text-lg font-semibold">Texture Gen</h2>
        {/* Segmented control */}
        <div className="my-4 flex rounded-full bg-[#1e1e1e] p-1">
          <button
            onClick={() => setMode("text")}
            className={`flex-1 rounded-full px-3 py-2 text-sm transition
              ${
                mode === "text"
                  ? "bg-white text-black"
                  : "text-white hover:text-gray-400"
              }`}
          >
            Text
          </button>
          <button
            onClick={() => setMode("image")}
            className={`flex-1 rounded-full px-3 py-2 text-sm transition
              ${
                mode === "image"
                  ? "border bg-white text-black"
                  : "text-white hover:text-gray-400"
              }`}
          >
            Image
          </button>
        </div>
        {/* Upload Box OR Text Box */}
        {mode === "image" ? (
          <div className="border-2 border-dashed border-gray-700 rounded-lg bg-black flex items-center justify-center h-48">
            <div className="text-center text-gray-400 text-xs">
              <div className="text-2xl mb-2">🖼</div>
              <p>Drag or Upload Image</p>
              <p className="text-[10px]">JPG, PNG, WEBP Size ≤ 5MB</p>
            </div>
          </div>
        ) : (
          <div className="rounded-lg bg-black h-48 flex flex-col p-2">
            {/* Textarea */}
            <textarea
              className="flex-1 bg-transparent text-gray-200 resize-none outline-none p-3"
              placeholder="Enter texture description..."
              maxLength={1000}
            />

            {/* Footer with tips + counter */}
            <div className="flex items-center justify-between px-3 py-1 text-gray-400">
              {/* Tips button */}
              <button
                className={`relative p-2 rounded-full border-2 border-indigo-500 text-white`}
              >
                <span
                  aria-hidden
                  className="absolute inset-[2px] rounded-md pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(99,102,241,0.15), rgba(99,102,241,0.07))",
                  }}
                />
                <Lightbulb size={16} className="relative z-10" />
              </button>

              {/* Counter */}
              <span>1/1000</span>
            </div>
          </div>
        )}
        {/* Style Reference */}
        <div className="my-5">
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
        {/* HD Toggle */}
        <RowToggle
          label="HD Texture"
          on={hdTexture}
          onChange={setHdTexture}
          premium
        />
        {/* Texture Alignment */}
        <RowToggle
          label="Texture Alignment"
          on={textureAlignment}
          onChange={setTextureAlignment}
        />
        {/* Texture seed */}
        <RowToggle
          label="Texture Seed"
          on={textureSeed}
          onChange={setTextureSeed}
        />
        {/* Version / beta */}
        <div className="mb-4 flex items-center justify-between text-[12px] text-gray-400">
          <div className="flex items-center gap-1 text-red-400">
            <Flame size={14} />
            <span>v3.0-20250812 (beta)</span>
          </div>
          <ChevronUp size={14} className="text-red-500" />
        </div>
        {/* Generate Button */}
        <button
          disabled
          className="mt-auto w-full rounded-full bg-[#1e1e1e] py-3 font-semibold text-gray-500 transition"
        >
          <div className="flex items-center justify-center gap-2">
            <span>Generate Texture</span>
            <Zap size={18} />
            <span>10</span>
          </div>
        </button>
      </aside>

      {/* Extra Options */}
      <div className="mt-4 rounded-2xl border border-gray-800 bg-[#111113] p-4">
        <button className="w-full flex items-center gap-2 py-2 px-3 rounded-lg ">
          <Brush size={16} /> Magic Brush
        </button>
      </div>

      <div className="mt-4 rounded-2xl border border-gray-800 bg-[#111113] p-4">
        <button className="w-full flex items-center gap-2 py-2 px-3 rounded-lg">
          <Droplets size={16} /> PBR Generator
        </button>
      </div>
    </div>
  );
}

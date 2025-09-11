import { useState } from "react";

export default function PolycountControl({ value, onChange }) {
  return (
    <div className="mt-2 mb-5">
      <p className="mb-2 text-white">Polycount</p>
      <div className="flex items-center gap-3">
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full accent-white"
        />
        <button className="rounded-lg border border-gray-700 px-3 py-1.5 text-xs text-gray-300">
          {value === 0 ? "Auto" : value}
        </button>
      </div>
    </div>
  );
}

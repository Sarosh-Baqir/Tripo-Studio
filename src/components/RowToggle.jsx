import { Crown, CircleHelp, Image as ImageIcon, Box } from "lucide-react";

export default function RowToggle({
  label,
  on,
  onChange,
  premium = false,
  className = "",
}) {
  return (
    <div className={`mb-3 flex items-center justify-between ${className}`}>
      <div className="flex items-center gap-2  text-white">
        {premium && <Crown size={14} className="text-yellow-400" />}
        <span>{label}</span>
        <CircleHelp size={14} className="text-gray-500" />
      </div>

      {/* Right side (control) */}
      {label === "Texture Alignment" || label === "Topology" ? (
        <div className="flex items-center gap-2 p-2">
          {/* Structure icon */}
          <button
            onClick={() => onChange("structure")}
            className={`relative p-2 rounded-md ${
              on === "structure"
                ? "border-2 border-indigo-500 text-white"
                : "text-gray-400 hover:bg-[#1e1e1e] hover:text-white"
            }`}
          >
            {on === "structure" && (
              <span
                aria-hidden
                className="absolute inset-[2px] rounded-md pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(99,102,241,0.15), rgba(99,102,241,0.07))",
                }}
              />
            )}
            <Box size={18} className="relative z-10" />
          </button>

          {/* Image icon */}
          <button
            onClick={() => onChange("image")}
            className={`relative p-2 rounded-md ${
              on === "image"
                ? "border-2 border-indigo-500 text-white"
                : "text-gray-400 hover:bg-[#1e1e1e] hover:text-white"
            }`}
          >
            {on === "image" && (
              <span
                aria-hidden
                className="absolute inset-[2px] rounded-md pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(99,102,241,0.15), rgba(99,102,241,0.07))",
                }}
              />
            )}
            <ImageIcon size={18} className="relative z-10" />
          </button>
        </div>
      ) : (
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
      )}
    </div>
  );
}

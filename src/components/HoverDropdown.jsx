import { useState } from "react";

export default function HoverDropdown({
  children,
  label,
  description,
  videoSrc,
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {children}

      {open && (
        <div className="absolute left-0 top-full mt-2 w-72 rounded-lg bg-[#161617] border border-gray-700 shadow-lg z-50">
          {/* Video */}
          {videoSrc && (
            <video
              src={videoSrc}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-40 object-cover rounded-t-lg"
            />
          )}

          <div className="p-3">
            <h3 className="text-white font-semibold text-sm">{label}</h3>
            <p className="text-gray-400 text-xs mt-1">{description}</p>
          </div>
        </div>
      )}
    </div>
  );
}

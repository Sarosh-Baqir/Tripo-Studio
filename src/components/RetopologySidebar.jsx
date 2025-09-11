import { useState } from "react";
import { Box, Zap } from "lucide-react";
import RowToggle from "./RowToggle";
import PolycountControl from "./PolyCountControl";

export default function RetopologySidebar() {
  const [smartLowPoly, setSmartLowPoly] = useState(false);
  const [topology, setTopology] = useState("image");
  const [polycount, setPolycount] = useState(0);

  return (
    <aside
      className="
        shrink-0 m-6 rounded-2xl border border-gray-800 bg-[#111113] 
        flex flex-col shadow-lg
        w-full md:w-80 xl:w-[360px] max-w-[90vw]
      "
    >
      {/* Content (scrollable) */}
      <div className="p-6 overflow-y-auto scrollbar-hide flex-1">
        {/* Title */}
        <div className="flex items-center gap-2 mb-8">
          <Box size={16} className="text-white" />
          <h2 className=" font-semibold">Retopology</h2>
        </div>

        {/* Smart Low Poly */}
        <RowToggle
          label="Smart Low Poly"
          on={smartLowPoly}
          onChange={setSmartLowPoly}
          premium
        />

        {/* Topology */}
        <RowToggle label="Topology" on={topology} onChange={setTopology} />

        {/* Polycount */}
        <PolycountControl value={polycount} onChange={setPolycount} />
      </div>

      {/* Footer button */}
      <div className="p-6">
        <button
          disabled
          className="w-full rounded-full bg-[#1e1e1e] py-3 font-semibold text-gray-500 transition"
        >
          <div className="flex items-center justify-center gap-2">
            <span>Retopology</span>
            <Zap size={18} />
            <span>10</span>
          </div>
        </button>
      </div>
    </aside>
  );
}

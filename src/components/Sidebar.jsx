import GenerationSidebar from "./GenerationSidebar";
import TextureSidebar from "./TextureSidebar";
import RetopologySidebar from "./RetopologySidebar";

export default function Sidebar({
  selectedNav,
  selectedTile,
  onSelectTile,
  selectedStyle,
  onOpenStyle,
}) {
  //console.log("selected nav in sidebar: ", selectedNav);
  if (selectedNav === "Generation") {
    return (
      <GenerationSidebar
        selectedTile={selectedTile}
        onSelectTile={onSelectTile}
        selectedStyle={selectedStyle}
        onOpenStyle={onOpenStyle}
      />
    );
  }

  if (selectedNav === "Texture") {
    return (
      <TextureSidebar selectedStyle={selectedStyle} onOpenStyle={onOpenStyle} />
    );
  }

  if (selectedNav === "Retopology") {
    return <RetopologySidebar />;
  }

  if (selectedNav === "Segmentation") {
    return (
      <aside
        className="
        shrink-0 m-6 rounded-2xl border border-gray-800 bg-[#111113] p-6 
        overflow-y-auto scrollbar-hide shadow-lg
        w-full md:w-80 xl:w-[360px] max-w-[90vw]
      "
      >
        <h2 className="text-lg font-semibold text-white">Segmentation</h2>
        <p className="text-gray-400 mt-2">Sidebar for Segmentation</p>
      </aside>
    );
  }

  return (
    <aside
      className="
        shrink-0 m-6 rounded-2xl border border-gray-800 bg-[#111113] p-6 
        overflow-y-auto scrollbar-hide shadow-lg
        w-full md:w-80 xl:w-[360px] max-w-[90vw]
      "
    >
      <h2 className="text-lg font-semibold text-white">{selectedNav}</h2>
      <p className="text-gray-400 mt-2">Sidebar for {selectedNav}</p>
    </aside>
  );
}

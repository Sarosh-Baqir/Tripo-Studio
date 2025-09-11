import alienImg from "../assets/alien.jpeg";
import barbieImg from "../assets/barbie.jpg";
import cartoonImg from "../assets/cartoon.jpeg";
import christmasImg from "../assets/christmas.jpg";
import clayImg from "../assets/clay.jpg";
import steampunkImg from "../assets/steampunk.jpeg";

export default function MainContent({
  selectedTile,
  showStyleOptions,
  setShowStyleOptions,
  selectedStyle,
  setSelectedStyle,
}) {
  const styleOptions = [
    {
      id: 1,
      name: "Cartoon",
      img: cartoonImg,
    },
    {
      id: 2,
      name: "Barbie",
      img: barbieImg,
    },
    {
      id: 3,
      name: "Alien",
      img: alienImg,
    },
    { id: 4, name: "Christmas", img: christmasImg },
    {
      id: 5,
      name: "Clay",
      img: clayImg,
    },
    {
      id: 6,
      name: "Steampunk",
      img: steampunkImg,
    },
  ];

  return (
    <main className="flex-1 p-6 overflow-y-auto">
      <h1 className="text-xl font-bold">{selectedTile}</h1>

      <div className="mt-4 text-gray-400">
        {selectedTile === "Image / Text to 3D" && (
          <p>Upload an image or enter text to generate a 3D model.</p>
        )}
        {selectedTile === "Multi-views to 3D" && (
          <p>Combine multiple views to generate a detailed 3D model.</p>
        )}
        {selectedTile === "Batch 3D Gen" && (
          <p>Generate multiple 3D models at once with batch processing.</p>
        )}
      </div>

      {/* Style Selector Grid */}
      {showStyleOptions && (
        <div className="mt-6 border border-gray-700 rounded-xl bg-[#161617] p-5">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-white">Choose a Style</h2>
            <button
              onClick={() => setShowStyleOptions(false)}
              className="text-gray-400 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-2">
            {styleOptions.map((style) => (
              <button
                key={style.id}
                onClick={() => {
                  setSelectedStyle(style);
                }}
                className="flex flex-col items-center gap-2 text-sm text-gray-300 hover:text-white"
              >
                <img
                  src={style.img}
                  alt={style.name}
                  className={`w-full h-64 object-cover rounded-lg border ${
                    selectedStyle && selectedStyle.id === style.id
                      ? "border-indigo-500"
                      : "border-gray-600"
                  }`}
                />

                <span>{style.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}

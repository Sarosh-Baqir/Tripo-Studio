import { X } from "lucide-react";
import LoginForm from "./LoginForm";
import steampunkImg from "../assets/steampunk.jpeg";

export default function LoginModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Blurred backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative w-[90%] h-[90%] bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 text-white rounded-2xl flex items-center justify-center p-10 z-50">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-gray-800 hover:bg-gray-700 z-10"
        >
          <X size={20} />
        </button>

        {/* Row layout */}
        <div className="flex items-center justify-between w-full gap-10">
          {/* Image */}
          <div
            className="flex-1 flex justify-center 
                hidden md:flex"
          >
            <img
              src={steampunkImg}
              alt="3D Robot"
              className="max-w-[300px] w-full"
            />
          </div>

          {/* Text */}
          <div
            className="flex-1 relative flex flex-col justify-center 
                hidden xl:flex"
          >
            {/* Background heading text */}
            <h1 className="absolute text-7xl font-extrabold text-white/82 tracking-tight select-none">
              Your Controllable 3D Workspace with AI
            </h1>

            {/* Zig-zag spans */}
            <div className="relative flex flex-col gap-18 w-full mt-6 items-end">
              <span className="bg-black/50 px-3 py-1 rounded-full text-sm mr-16">
                High-Quality 3D Model Generator
              </span>
              <span className="bg-black/50 px-3 py-1 rounded-full text-sm mr-0">
                Smart Retopology
              </span>
              <span className="bg-black/50 px-3 py-1 rounded-full text-sm mr-16">
                AI Texturing
              </span>
              <span className="bg-black/50 px-3 py-1 rounded-full text-sm mr-0">
                Universal Rig & Animations
              </span>
            </div>

            {/* Footer */}
            <p className="mt-6 text-gray-300 text-sm self-end">
              AI-generated, Creator-directed
            </p>
          </div>

          {/* Login form */}
          <div className="flex-1 flex justify-center">
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}

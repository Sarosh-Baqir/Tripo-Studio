import { useState } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");

  const [mode, setMode] = useState("code");

  return (
    <div className="bg-white p-6 rounded-2xl w-full max-w-sm shadow-lg">
      <h2 className="text-gray-800 font-medium mb-4 flex items-center gap-2">
        <span className="inline-block w-4 h-4 bg-black rounded-sm"></span>
        Please log in below
      </h2>

      {/* Segmented control */}
      <div className="my-8 flex rounded-full text-black">
        <button
          onClick={() => setMode("code")}
          className={`flex-1 rounded-full px-3 py-2 text-sm transition
            ${
              mode === "code"
                ? "bg-purple-600 text-white"
                : "hover:text-gray-400"
            }`}
        >
          Verification Code
        </button>
        <button
          onClick={() => setMode("password")}
          className={`flex-1 rounded-full px-3 py-2 text-sm transition
            ${
              mode === "password"
                ? "bg-purple-600 text-white"
                : "hover:text-gray-400"
            }`}
        >
          Password
        </button>
      </div>

      {/* Email Input */}
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full mb-3 px-4 py-2 rounded-lg bg-gray-100 
             focus:outline-none focus:ring-2 focus:ring-purple-600 
             placeholder-gray-500 text-gray-800"
      />

      {/* Conditional Inputs */}
      {mode === "code" ? (
        <div className="flex flex-col sm:flex-row gap-2 mb-3">
          <input
            type="text"
            placeholder="6-digit Code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg bg-gray-100 
               focus:outline-none focus:ring-2 focus:ring-purple-600 
               placeholder-gray-500 text-gray-800"
          />
          <button className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-500">
            Send Code
          </button>
        </div>
      ) : (
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-3 px-4 py-2 rounded-lg bg-gray-100 
             focus:outline-none focus:ring-2 focus:ring-purple-600 
             placeholder-gray-500 text-gray-800"
        />
      )}

      {/* Login button */}
      <button className="w-full bg-yellow-400 text-black py-2 rounded-lg font-semibold hover:bg-yellow-500 mb-4">
        Login
      </button>

      <div className="flex items-center gap-2 text-gray-400 my-3">
        <div className="flex-1 h-px bg-gray-200"></div>
        <span className="text-sm">Or</span>
        <div className="flex-1 h-px bg-gray-200"></div>
      </div>

      <button className="w-full text-black flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg font-medium hover:bg-gray-100">
        <img
          src="https://www.svgrepo.com/show/355037/google.svg"
          alt="google"
          className="w-5 h-5"
        />
        Sign in with Google
      </button>

      <p className="text-sm text-center text-gray-500 mt-4">
        Don’t have an account?{" "}
        <a href="#" className="text-purple-600 font-medium hover:underline">
          Sign up for free
        </a>
      </p>
    </div>
  );
}

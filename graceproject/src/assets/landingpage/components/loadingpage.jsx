
import { useState } from "react";

export default function Landingpage() {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Welcome to Grace Project!");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5 bg-gradient-to-br from-sky-100 via-blue-100 to-slate-200">
      <div className="text-center">

        <div className="w-14 h-14 mx-auto mb-7 rounded-full bg-sky-200 border border-sky-300 flex items-center justify-center text-3xl text-sky-500">
          ✦
        </div>

        <h2 className="text-sky-400 text-2xl font-semibold tracking-[4px] mb-3">
          WELCOME TO
        </h2>

        <h1 className="text-sky-400 text-4xl md:text-6xl font-extrabold tracking-wide mb-5">
          GRACE PROJECT
        </h1>

        <div className="w-12 h-1 bg-sky-400 mx-auto rounded-full mb-6"></div>

        <p className="text-gray-700 mb-9">
          A simple project, lots of learnings.
        </p>

        <button
          onClick={handleClick}
          disabled={loading}
          className="bg-sky-500 hover:bg-sky-400 text-white text-sm font-semibold px-7 py-3 rounded-lg shadow-lg shadow-sky-500/20 hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-50"
        >
          {loading ? "Please wait..." : "Get Started →"}
        </button>

      </div>
    </div>
  );
}

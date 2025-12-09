// src/components/AomEditorHeader.js
"use client";

export default function AomEditorHeader() {
  return (
    <header className="w-full bg-stone-800 text-white py-8 border-b border-stone-700">
      <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-start gap-10">
        {/* ========================= LEFT – HOST PLAYER ========================= */}
        <div className="flex items-start justify-between gap-5">
          {/* COLUNA DE INPUTS */}
          <div className="flex-1">
            <label className="block text-sm mb-1">Host Name</label>
            <input className="w-full bg-white text-black rounded p-1 mb-2" />

            <label className="block text-sm mb-1">Select Host God</label>
            <input className="w-full bg-white text-black rounded p-1 mb-2" />

            <label className="block text-sm mb-1">Select Host Color</label>
            <input className="w-full bg-white text-black rounded p-1 mb-2" />
          </div>

          {/* COLUNA DO PLACAR */}
          <div className="flex flex-col items-center min-w-[150px]">
            {/* Score */}
            <div className="flex items-center gap-3 mb-3">
              <button className="px-3 py-1 bg-white text-black rounded">
                -
              </button>
              <span className="text-5xl font-bold leading-none">0</span>
              <button className="px-3 py-1 bg-white text-black rounded">
                +
              </button>
            </div>

            {/* Winner */}
            <button className="px-6 py-2 bg-white text-black font-semibold rounded text-lg">
              Winner
            </button>
          </div>
        </div>

        {/* ========================= CENTER – CURRENT MATCH ========================= */}
        <div className="w-1/6">
          <h2 className="text-center font-semibold text-xl mb-4">
            Current Match
          </h2>

          <label className="block text-sm mb-1">Select Map</label>
          <input className="w-full bg-white text-black rounded p-1 mb-2" />
        </div>

        {/* ========================= RIGHT – GUEST PLAYER ========================= */}
        <div className="flex items-start justify-between gap-5">
          {/* COLUNA DO PLACAR (AGORA À ESQUERDA) */}
          <div className="flex flex-col items-center min-w-[150px]">
            {/* Score */}
            <div className="flex items-center gap-3 mb-3">
              <button className="px-3 py-1 bg-white text-black rounded">
                -
              </button>
              <span className="text-5xl font-bold leading-none">0</span>
              <button className="px-3 py-1 bg-white text-black rounded">
                +
              </button>
            </div>

            {/* Winner */}
            <button className="px-6 py-2 bg-white text-black font-semibold rounded text-lg">
              Winner
            </button>
          </div>

          {/* COLUNA DE INPUTS (AGORA À DIREITA) */}
          <div className="flex-1">
            <label className="block text-sm mb-1">Guest Name</label>
            <input className="w-full bg-white text-black rounded p-1 mb-2" />

            <label className="block text-sm mb-1">Select Guest God</label>
            <input className="w-full bg-white text-black rounded p-1 mb-2" />

            <label className="block text-sm mb-1">Select Guest Color</label>
            <input className="w-full bg-white text-black rounded p-1 mb-2" />
          </div>
        </div>
      </div>
    </header>
  );
}

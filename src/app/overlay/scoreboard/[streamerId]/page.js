"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function ScoreboardOverlay() {
  const params = useParams();
  const streamerId = params?.streamerId;

  const [data, setData] = useState({
    hostName: "PLAYER 1",
    guestName: "PLAYER 2",
    hostScore: 0,
    guestScore: 0,
    mapName: "Mediterranean",
    tournamentName: "AoM Champions League",
  });

  useEffect(() => {
    // se ainda não temos streamerId, não faz nada
    if (!streamerId) return;

    // /live/{streamerId}/scoreboard/state
    const ref = doc(db, "live", streamerId, "scoreboard", "state");

    const unsub = onSnapshot(ref, (snap) => {
      if (snap.exists()) {
        const docData = snap.data();
        setData((prev) => ({
          ...prev,
          ...docData,
        }));
      } else {
        console.warn("scoreboard/state não existe para", streamerId);
      }
    });

    return () => unsub();
  }, [streamerId]);

  return (
    <div className="w-screen h-screen bg-black flex items-center justify-center">
      {/* Container 16:9 centralizado – 1920x1080 */}
      <div className="relative w-[1920px] h-[1080px] max-w-full max-h-full">
        {/* BACKGROUND FIXO */}
        <Image
          src="/overlays/aom/ingame-scoreboard.png"
          alt="AoM Overlay"
          fill
          priority
          className="object-cover"
        />

        {/* HEADER / SCOREBAR */}
        <div className="absolute top-8 left-0 right-0 flex items-center justify-between px-24">
          {/* LADO HOST */}
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-blue-700 text-white text-3xl font-bold shadow-lg">
              {data.hostScore ?? 0}
            </div>

            <div className="flex flex-col">
              <span className="text-xl font-semibold tracking-wide text-white drop-shadow">
                {data.hostName || "PLAYER 1"}
              </span>
              <span className="text-sm text-slate-200 drop-shadow">
                God: Zeus
              </span>
            </div>
          </div>

          {/* CENTRO – série/torneio */}
          <div className="flex flex-col items-center px-6 py-2 bg-black/40 rounded-xl border border-yellow-500/60">
            <span className="text-xs uppercase tracking-[0.2em] text-yellow-200">
              Série
            </span>
            <span className="text-lg font-semibold text-yellow-100 text-center">
              {data.tournamentName || "AoM Champions League"}
            </span>
          </div>

          {/* LADO GUEST */}
          <div className="flex items-center gap-4 flex-row-reverse">
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-red-700 text-white text-3xl font-bold shadow-lg">
              {data.guestScore ?? 0}
            </div>

            <div className="flex flex-col items-end">
              <span className="text-xl font-semibold tracking-wide text-white drop-shadow">
                {data.guestName || "PLAYER 2"}
              </span>
              <span className="text-sm text-slate-200 drop-shadow">
                God: Isis
              </span>
            </div>
          </div>
        </div>

        {/* BLOCO DO MAPA – inferior direito */}
        <div className="absolute bottom-16 right-24 flex flex-col items-end gap-2">
          <div className="px-4 py-2 rounded-lg bg-black/60 border border-yellow-500/70">
            <span className="text-xs uppercase tracking-[0.25em] text-yellow-200">
              Mapa
            </span>
            <span className="block text-lg font-semibold text-yellow-50">
              {data.mapName || "Mediterranean"}
            </span>
          </div>
        </div>

        {/* SLOT INFERIOR ESQUERDO – câmera/logo (mock) */}
        <div className="absolute bottom-16 left-24">
          <div className="w-64 h-96 bg-black/40 border border-yellow-500/70 flex items-center justify-center">
            <span className="text-sm text-yellow-100 text-center px-2">
              Slot para câmera / logo / chat
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

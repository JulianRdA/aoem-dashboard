"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function DashboardHome() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-b from-[#1a1a1a] to-[#0a0a0a] text-white">
      <h1 className="text-4xl mb-20 tracking-widest uppercase text-gray-200 drop-shadow-lg">
        Selecione o jogo
      </h1>

      <div className="flex gap-10 flex-wrap justify-center">
        {/* AoM */}
        <div
          className="relative w-[400px] h-[250px] rounded-xl overflow-hidden shadow-2xl cursor-pointer hover:scale-105 transition"
          onClick={() => router.push("/dashboard/aom")}
        >
          <Image
            src="/assets/aom.jpg"
            alt="AoM"
            fill
            className="object-cover brightness-75 hover:brightness-100 transition"
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/70 flex items-end justify-center p-4">
            <h2 className="text-xl uppercase font-semibold">
              Age of Mythology
            </h2>
          </div>
        </div>

        {/* AoE2 */}
        <div
          className="relative w-[400px] h-[250px] rounded-xl overflow-hidden shadow-2xl cursor-pointer hover:scale-105 transition"
          onClick={() => router.push("/dashboard/aoe2")}
        >
          <Image
            src="/assets/aoe2.jpg"
            alt="AoE2"
            fill
            className="object-cover brightness-75 hover:brightness-100 transition"
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/70 flex items-end justify-center p-4">
            <h2 className="text-xl uppercase font-semibold">
              Age of Empires II
            </h2>
          </div>
        </div>

        {/* AoE4 */}
        <div
          className="relative w-[400px] h-[250px] rounded-xl overflow-hidden shadow-2xl cursor-pointer hover:scale-105 transition"
          onClick={() => router.push("/dashboard/aoe4")}
        >
          <Image
            src="/assets/aoe4.jpg"
            alt="AoE4"
            fill
            className="object-cover brightness-75 hover:brightness-100 transition"
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/70 flex items-end justify-center p-4">
            <h2 className="text-xl uppercase font-semibold">
              Age of Empires IV
            </h2>
          </div>
        </div>
      </div>

      <footer className="absolute bottom-5 text-sm opacity-60">
        © 2025 HUD Manager — Desenvolvido por Julian
      </footer>
    </div>
  );
}

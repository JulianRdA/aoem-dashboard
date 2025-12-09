// src/app/dashboard/aom/page.js
import AomEditorHeader from "@/components/AomEditorHeader";

export const metadata = {
  title: "AoEM Dashboard - Editor",
};

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-950">
      <div className="min-h-screen">
        <div className="flex">
          {/* sidebar (já existe na sua árvore) - se quiser pode manter a Sidebar */}

          <div className="flex-1">
            <AomEditorHeader />

            {/* area principal abaixo do header (preview canvas / overlays) */}
            <section className="max-w-[1200px] mx-auto px-6 mt-6">
              <div className="bg-white rounded-xl shadow border border-gray-100 h-[520px] flex items-center justify-center">
                <p className="text-gray-400">
                  Preview / Canvas area (OBS overlay) — aqui entraremos com a
                  preview
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

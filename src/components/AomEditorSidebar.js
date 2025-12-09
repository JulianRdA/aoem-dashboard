export default function AomEditorSidebar() {
  return (
    <aside className="w-72 bg-stone-950 text-white min-h-screen p-6 space-y-6">
      <h2 className="text-xl font-bold">Painel AoM</h2>
      <p className="text-gray-50 text-sm">Edição da transmissão</p>

      <div className="space-y-4">
        <h3 className="text-gray-50 font-semibold">Informações da Série</h3>

        <input
          type="text"
          placeholder="Selecione Modo de Jogo"
          className="w-full p-2 rounded bg-stone-700"
        />

        <input
          type="text"
          placeholder="Selecione Formato da Série"
          className="w-full p-2 rounded bg-stone-700"
        />

        <input
          type="text"
          placeholder="Selecione Torneio"
          className="w-full p-2 rounded bg-stone-700"
        />

        <input
          type="text"
          placeholder="Nome da Fase Atual"
          className="w-full p-2 rounded bg-stone-700"
        />

        <input
          type="text"
          placeholder="Link do Draft de Gods"
          className="w-full p-2 rounded bg-stone-700"
        />

        <input
          type="text"
          placeholder="Link do Draft de Mapas"
          className="w-full p-2 rounded bg-stone-700"
        />

        <h3 className="text-gray-50 font-semibold mt-6">Ações</h3>

        <button className="w-full p-2 bg-teal-700 rounded hover:bg-teal-800">
          Draft
        </button>
        <button className="w-full p-2 bg-green-700 rounded hover:bg-green-800">
          Estatísticas dos Players
        </button>
        <button className="w-full p-2 bg-lime-700 rounded hover:bg-lime-800">
          Próxima Partida
        </button>
        <button className="w-full p-2 bg-lime-700 rounded hover:bg-lime-800">
          Tabela: Fase de Grupos
        </button>
        <button className="w-full p-2 bg-lime-700 rounded hover:bg-lime-800">
          Tabela: Playoffs
        </button>

        <h3 className="text-gray-50 font-semibold mt-6">Preview</h3>

        <button className="w-full p-2 bg-amber-700 rounded hover:bg-amber-800">
          Preview In-Game
        </button>
      </div>
    </aside>
  );
}

import Sidebar from "@/components/AomEditorSidebar";

export default function GameLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-stone-900 text-white">
      <Sidebar />
      <main className="flex-1 p-2">{children}</main>
    </div>
  );
}

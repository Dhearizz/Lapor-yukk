import Sidebar from "../components/Sidebar";

export default function UserLayout({
  children,
}) {
  return (
    <div className="flex bg-slate-100">

      <Sidebar role="user" />

      <main className="flex-1 min-h-screen p-8">
        {children}
      </main>

    </div>
  );
}
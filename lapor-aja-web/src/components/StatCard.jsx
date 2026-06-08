export default function StatCard({
  title,
  value,
  color,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <p className="text-slate-500">
        {title}
      </p>

      <h2
        className={`text-4xl font-bold mt-3 ${color}`}
      >
        {value}
      </h2>
    </div>
  );
}
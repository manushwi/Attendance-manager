export default function Filters({ filters, setFilters, clearFilters }) {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <input
        type="date"
        value={filters.date}
        onChange={(e) => setFilters({ ...filters, date: e.target.value })}
        className="border rounded-lg p-2 flex-1"
      />

      <select
        value={filters.status}
        onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        className="border rounded-lg p-2 flex-1"
      >
        <option value="">All Status</option>
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
      </select>

      <button
        onClick={clearFilters}
        className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
      >
        Clear
      </button>
    </div>
  );
}

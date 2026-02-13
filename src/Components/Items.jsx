export default function Items({ record, deleteRecord }) {
  function handleDelete() {
    if (window.confirm("Delete this record?")) {
      deleteRecord(record.id);
    }
  }

   const statusColor =
    record.status === "Present"
      ? "bg-green-100"
      : "bg-red-100";

  return (
     <div className={`flex justify-between items-center p-4 mb-3 rounded-lg ${statusColor}`}>
      <div>
        <h3 className="font-semibold">{record.name}</h3>
        <p className="text-sm text-gray-600">{record.date}</p>
      </div>

      <div className="flex items-center gap-3">
        <span className="font-medium">{record.status}</span>
        <button
          onClick={handleDelete}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

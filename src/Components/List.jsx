import AttendanceItem from "./Items";
import EmptyState from "./NoRecord";

export default function List({ records, deleteRecord, filters }) {

  const filteredRecords = records.filter((r) => {
    const matchDate = filters.date ? r.date === filters.date : true;
    const matchStatus = filters.status ? r.status === filters.status : true;
    return matchDate && matchStatus;
  });

  if (filteredRecords.length === 0) return <EmptyState />;

  return (
    <div>
      {filteredRecords.map((r) => (
        <AttendanceItem
          key={r.id}
          record={r}
          deleteRecord={deleteRecord}
        />
      ))}
    </div>
  );
}

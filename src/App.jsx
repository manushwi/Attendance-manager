import { useState, useEffect } from "react";
import AttendanceForm from "./Components/Form";
import AttendanceList from "./Components/List";
import Filters from "./Components/Filters";

export default function App() {
  const [records, setRecords] = useState([]);
  const [filters, setFilters] = useState({ date: "", status: "" });

  useEffect(() => {
    const stored = localStorage.getItem("attendance");
    if (stored) {
      setRecords(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("attendance", JSON.stringify(records));
  }, [records]);

  function addRecord(record) {
    setRecords((prev) => [...prev, record]);
  }

  function deleteRecord(id) {
    setRecords((prev) => prev.filter((r) => r.id !== id));
  }

  function clearFilters() {
    setFilters({ date: "", status: "" });
  }

  return (
    <div className="min-h-screen py-8 px-4">

      <div className="max-w-2xl mx-auto bg-white border-2 border-gray-400 rounded-xl p-6">
        <h1 className="text-3xl font-bold text-center mb-6">
          Attendance Manager
        </h1>

        <AttendanceForm addRecord={addRecord} />

        <Filters
          filters={filters}
          setFilters={setFilters}
          clearFilters={clearFilters}
        />

        <AttendanceList
          records={records}
          deleteRecord={deleteRecord}
          filters={filters}
        />
      </div>
    </div>
  );
}

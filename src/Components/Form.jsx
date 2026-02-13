import { useState } from "react";
import validateForm from "../utils/ValidateForm";
import { v4 as uuid } from "uuid";

export default function AttendanceForm({ addRecord }) {
  const [form, setForm] = useState({
    name: "",
    date: "",
    status: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    if (submitting) return;

    setSubmitting(true);

    addRecord({
      id: uuid(),
      ...form,
    });

    setForm({ name: "", date: "", status: "" });

    setTimeout(() => setSubmitting(false), 500);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 mb-6">
      <div>
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
          className="w-full border rounded-lg p-2 outline-none"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
      </div>

      <div>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="w-full border rounded-lg p-2 outline-none"
        />
        {errors.date && <p className="text-red-500 text-sm">{errors.date}</p>}
      </div>

      <div>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full border rounded-lg p-2 outline-none"
        >
          <option value="">Select Status</option>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>
        {errors.status && <p className="text-red-500 text-sm">{errors.status}</p>}
      </div>

      <button
        disabled={submitting}
        className="w-full bg-teal-500 text-white py-2 rounded-lg disabled:bg-gray-400"
      >
        Add Attendance
      </button>
    </form>
  );
}

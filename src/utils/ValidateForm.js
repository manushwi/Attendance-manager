export default function validateForm({ name, date, status }) {
  const errors = {};

  if (!name.trim()) errors.name = "Name is required";
  if (!date) errors.date = "Date is required";
  if (!status) errors.status = "Status is required";

  return errors;
}

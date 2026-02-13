# 📋 Attendance Manager

A responsive **Attendance Management System** built using **React (Vite)** and **TailwindCSS**. This application allows users to add, delete, and filter attendance records, while storing data in the browser using **localStorage**, so records remain even after refreshing the page.

---

## 🚀 Features

* Add attendance record (Name, Date, Status)
* All fields mandatory with inline validation
* Prevent duplicate submissions on rapid clicks
* Delete attendance record with confirmation
* Persistent storage using browser **localStorage**
* Data restored automatically after page reload
* Filter records by:
  * Date
  * Status (Present / Absent)
  * Combined filtering (date + status together)
* Empty state when no matching records found
* Responsive mobile-friendly UI
* Clear visual distinction:
  * 🟢 Present → Green
  * 🔴 Absent → Red

---

## 🛠️ Tech Stack

* **React.js (Vite)**
* **TailwindCSS**
* **JavaScript (ES6)**
* **HTML5**
* **localStorage**

---

## 📂 Project Structure

```
src/
│
├── Components/
│   ├── Form.jsx
│   ├── List.jsx
│   ├── Items.jsx
│   ├── Filters.jsx
│   └── NoRecord.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone <repository-url>
cd attendance-manager
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run the project

```bash
npm run dev
```

Open in browser:

```
http://localhost:5173
```

---

## 🧠 How the Application Works

### State Management

The attendance records are stored in **React state (`useState`)** inside `App.jsx`. React state acts as the **single source of truth** for the application.

---

### Data Persistence (localStorage)

Two `useEffect` hooks are used:

1. **On first load** → data is retrieved from localStorage and loaded into React state.
2. **Whenever records change** → localStorage is automatically updated.

This ensures records remain saved even after refreshing the browser.

---

### Filtering Logic

Filtering is implemented using JavaScript `filter()`:

* If date is selected → match date
* If status is selected → match status
* If both selected → match both conditions

This is called **combined filtering**.

---

## 🎯 Key React Concepts Used

* React Hooks (`useState`, `useEffect`)
* Controlled Components (form handling)
* Conditional Rendering
* Component Reusability
* Lifting State Up
* Immutability in state updates
* List rendering with unique keys
* Side effects and synchronization
* Tailwind utility-first styling

---

## 🧪 Edge Cases Handled

* Empty form submission blocked
* Duplicate button clicks prevented
* Page refresh does not erase data
* Filters working together correctly
* No matching records → empty state message displayed


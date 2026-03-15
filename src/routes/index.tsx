import { Routes, Route } from "react-router-dom";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<h1>Calory Hive UI Running ✅</h1>} />
    </Routes>
  );
}
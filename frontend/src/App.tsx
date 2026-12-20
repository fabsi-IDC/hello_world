import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { TableProvider } from "./contexts/TableContext";
import { extensionRoutes } from "./extensions.runtime";
import Appointment from "./pages/Appointment";
import Project from "./pages/Project";
import User from "./pages/User";

function App() {
  return (
    <TableProvider>
      <div className="app-container">
        <main className="app-main">
          <Routes>
            <Route path="/appointment" element={<Appointment />} />
            <Route path="/project" element={<Project />} />
            <Route path="/user" element={<User />} />
            {extensionRoutes()}
            <Route path="/" element={<Navigate to="/appointment" replace />} />
            <Route path="*" element={<Navigate to="/appointment" replace />} />
          </Routes>
        </main>
        <footer style={{ padding: "12px 16px", textAlign: "center", fontSize: "12px", opacity: 0.7 }}>
          <a href="https://github.com/BESSER-PEARL/BESSER" target="_blank" rel="noopener noreferrer" style={{ color: "inherit" }}>
            Built with BESSER
          </a>
        </footer>
      </div>
    </TableProvider>
  );
}
export default App;

"use client";

import { useState } from "react";
import { Settings, LogOut, Calendar } from "lucide-react";

export default function NavbarAdmin() {
  const [open, setOpen] = useState(false);

  const adminName = "Admin";

  const today = new Date().toLocaleDateString("es-AR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  });

  return (
    <header className="admin-header">

    
      <div style={{ fontWeight: 500 }}>
        {adminName}
      </div>

  
      <div className="admin-user" style={{ position: "relative" }}>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "14px",
          opacity: 0.8
        }}>
          <Calendar size={16} />
          <span style={{ textTransform: "capitalize" }}>
            {today}
          </span>
        </div>

        <button
          className="admin-btn"
          onClick={() => setOpen(!open)}
        >
          MI CUENTA▼
        </button>

   
        {open && (
          <div
            style={{
              position: "absolute",
              top: "40px",
              right: 0,
              background: "white",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              width: "180px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              overflow: "hidden",
              zIndex: 10,
            }}
          >
            <div style={dropdownItem}>
              <Settings size={16} />
              Configuración
            </div>

            <div style={{ ...dropdownItem, color: "red" }}>
              <LogOut size={16} />
              Cerrar sesión
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

const dropdownItem = {
  padding: "10px",
  display: "flex",
  alignItems: "center",
  gap: "8px",
  cursor: "pointer",
  fontSize: "14px",
};
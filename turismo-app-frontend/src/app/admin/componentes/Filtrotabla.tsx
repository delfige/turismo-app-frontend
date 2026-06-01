"use client";

import { Search, User, RotateCcw, CirclePlus } from "lucide-react";
import { useState } from "react";

type Props = {
  onStatusChange: (status: string) => void;
  onSearch: (value: string) => void;
  onRoleChange: (role: string) => void;
  onReset: () => void;
  onCreate: () => void;
};

export default function UsersFilters({
  onSearch,
  onRoleChange,
  onReset,
  onCreate,
  onStatusChange, 
}: Props) {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("active");

  function handleSearch(value: string) {
    setSearch(value);
    onSearch(value);
  }

  function handleRole(value: string) {
    setRole(value);
    onRoleChange(value);
  }

  function handleStatus(value: string) {
    setStatus(value);
    onStatusChange(value);
  }

  function handleReset() {
    setSearch("");
    setRole("all");
    setStatus("active"); 
    onReset();
  }

  return (
    <div className="filtersContainer">

   
      <div className="filtersLeft">

        <div className="searchBox">
          <Search size={18} className="icon" />
          <input
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Buscar usuario..."
          />
        </div>

        <div className="selectBox">
          <User size={18} className="icon" />

          <select value={role} onChange={(e) => handleRole(e.target.value)}>
            <option value="all">Todos</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
        </div>

        <div className="selectBox">
          <select value={status} onChange={(e) => handleStatus(e.target.value)}>
            <option value="active">Activos</option>
            <option value="inactive">Inactivos</option>
            <option value="all">Todos</option>
          </select>
        </div>

        <button className="resetBtn" onClick={handleReset}>
          <RotateCcw size={16} />
          Limpiar
        </button>
      </div>

 
      <button className="createBtn" onClick={onCreate}>
        <CirclePlus size={18} />
        Nuevo usuario
      </button>

    </div>
  );
}
"use client";

import { useState } from "react";

type User = {
  _id: string;
  nombre: string;
  apellido: string;
  email: string;
  rol: string;
};

type UserForm = {
  nombre: string;
  apellido: string;
  email: string;
  rol: string;
};

export default function EditUserModal({
  user,
  onClose,
  onUpdate,
}: {
  user: User;
  onClose: () => void;
  onUpdate: (data: UserForm) => void; 
}) {
  const [form, setForm] = useState<UserForm>({
    nombre: user?.nombre ?? "",
    apellido: user?.apellido ?? "",
    email: user?.email ?? "",
    rol: user?.rol ?? "user",
  });

  
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

 
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onUpdate(form);
  }

  return (
    <div className="modalOverlay">
      <div className="modal">

        <h3>Editar usuario</h3>

        <form className="modalForm" onSubmit={handleSubmit}>
          <input
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Nombre"
          />

          <input
            name="apellido"
            value={form.apellido}
            onChange={handleChange}
            placeholder="Apellido"
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
          />

          <select
            name="rol"
            value={form.rol}
            onChange={handleChange}
          >
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>

          <div className="modalActions">
            <button
              type="button"
              className="modalCancel"
              onClick={onClose}
            >
              Cancelar
            </button>

            <button type="submit" className="submitBtn">
              Guardar cambios
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
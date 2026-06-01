"use client";

import { useState } from "react";
import { X } from "lucide-react";

type UserForm = {
  nombre: string;
  apellido: string;
  email: string;
  password: string;
  rol: string;
};

type Props = {
  onClose: () => void;
  onCreate: (user: UserForm) => void;
};

export default function CreateUserModal({ onClose, onCreate }: Props) {
  const [form, setForm] = useState<UserForm>({
    nombre: "",
    apellido: "",
    email: "",
    password: "",
    rol: "user",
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

    // 🔥 debug clave
    console.log("FORM SUBMIT:", form);

    onCreate(form);
  }

  return (
    <div className="modalOverlay">
      <div className="modal">

        <div className="modalHeader">
          <h2>Crear usuario</h2>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modalForm">

          <input name="nombre" placeholder="Nombre" onChange={handleChange} />
          <input name="apellido" placeholder="Apellido" onChange={handleChange} />
          <input name="email" placeholder="Email" onChange={handleChange} />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} />

          <select name="rol" onChange={handleChange}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit" className="submitBtn">
            Crear usuario
          </button>

        </form>
      </div>
    </div>
  );
}
"use client";

import { useEffect, useMemo, useState } from "react";
import { Trash2, Pencil, } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import UsersFilters from "./Filtrotabla";
import CreateUserModal from "./Crearusuariomodal";
import EditUserModal from "./Editarusuario";

import { createUser, deleteUser , updateUser} from "../../lib/api";

type User = {
  _id: string;
  nombre: string;
  apellido: string;
  email: string;
  rol: string;
  isActive?: boolean;
};

export default function UsersTable({ users }: { users: User[] }) {


  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [open, setOpen] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState<string | null>(null);
  const [token, setToken] = useState("");
const [status, setStatus] = useState("active");
const [editUser, setEditUser] = useState<User | null>(null);
  const router = useRouter();


  useEffect(() => {
    const t = localStorage.getItem("token");
    if (t) setToken(t);
  }, []);

  
 const filteredUsers = useMemo(() => {
  return users.filter((u) => {
    const matchSearch =
      (u.nombre ?? "").toLowerCase().includes(search.toLowerCase()) ||
      (u.email ?? "").toLowerCase().includes(search.toLowerCase());

    const matchRole =
      role === "all" || u.rol === role;

    const matchStatus =
  status === "all" ||
  (status === "active" && u.isActive === true) ||
  (status === "inactive" && u.isActive === false);

    return matchSearch && matchRole && matchStatus;
  });
}, [users, search, role, status]);

 
  function handleSearch(value: string) {
    setSearch(value);
  }

  function handleRole(value: string) {
    setRole(value);
  }

  function handleReset() {
    setSearch("");
    setRole("all");
  }

  async function handleCreate(user: any) {
    try {
      await createUser(user, token);

      toast.success("Usuario creado 🚀");
      setOpen(false);

      router.refresh();
    } catch (err) {
      toast.error("Error al crear usuario");
    }
  }
  async function handleUpdate(data: any) {
  try {
    if (!editUser) return;

    await updateUser(editUser._id, data, token);

    toast.success("Usuario actualizado ✨");
    setEditUser(null);

    router.refresh();
  } catch (err) {
    toast.error("Error al actualizar usuario");
  }
}

async function handleReactivate(id: string) {
  try {
    await updateUser(id, { isActive: true }, token);

    toast.success("Usuario reactivado 🔄");
    router.refresh();
  } catch (err) {
    toast.error("Error al reactivar usuario");
  }
}


  async function handleDelete(id: string) {
  try {
    console.log("DELETE USER ID:", id);
    console.log("TOKEN:", token);

    await deleteUser(id, token);

    toast.success("Usuario desactivado 🚀");

    setDeleteUserId(null);
    router.refresh();
  } catch (err) {
    console.error(err);
    toast.error("Error al desactivar usuario");
  }
}


  return (
    <div>

    
      <UsersFilters
  onSearch={handleSearch}
  onRoleChange={handleRole}
  onStatusChange={setStatus}   
  onReset={handleReset}
  onCreate={() => setOpen(true)}
/>

    
      <table className="table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.map((u) => (
            <tr key={u._id}>
              <td>{u.nombre} {u.apellido}</td>
              <td>{u.email}</td>
              <td>{u.rol}</td>
              <td>
                    <span className={u.isActive ? "activeBadge" : "inactiveBadge"}>
                        {u.isActive ? "Activo" : "Inactivo"}
                    </span>
                    </td>

              <td>
                  <div className="actionsCell">
                    <Pencil
                      size={18}
                      style={{ cursor: "pointer" }}
                      onClick={() => setEditUser(u)}
                    />

                            {u.isActive ? (
                              <Trash2
                                size={18}
                                onClick={() => setDeleteUserId(u._id)}
                                style={{ cursor: "pointer", color: "red" }}
                              />
                            ) : (
                              <button
                                onClick={() => handleReactivate(u._id)}
                                style={{
                                  cursor: "pointer",
                                  color: "green",
                                  background: "none",
                                  border: "none",
                                  fontSize: "12px"
                                }}
                              >
                                Reactivar
                              </button>
                            )}
                  </div>
                </td>
            </tr>
          ))}
        </tbody>
      </table>

 
      {open && (
        <CreateUserModal
          onClose={() => setOpen(false)}
          onCreate={handleCreate}
        />
      )}

      {editUser && (
  <EditUserModal
    user={editUser}
    onClose={() => setEditUser(null)}
    onUpdate={handleUpdate}
  />
)}

      
 
{deleteUserId && (
  <div className="modalOverlay">
    <div className="modal">

      <h3>¿Desactivar usuario?</h3>
      <p>El usuario pasará a estado inactivo.</p>

      <div className="modalActions">
        <button
          className="modalCancel"
          onClick={() => setDeleteUserId(null)}
        >
          Cancelar
        </button>

        <button
          className="modalDelete"
          onClick={() => handleDelete(deleteUserId)}
        >
          Desactivar
        </button>
      </div>

    </div>
  </div>
)}

    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, X, ChevronRight ,Plus} from "lucide-react";
import { toast } from "sonner";


import {
  confirmReservation,
  cancelReservation,
} from "../../lib/reservations";
import { searchUsers } from "../../lib/api";

type Reservation = {
  _id: string;
  usuario: {
    nombre: string;
    email: string;
  };
  package: {
    title: string;
  };
  viajeros: any[];
  preciototal: number;
  estado: "pendiente" | "confirmado" | "cancelado";
  createdAt: string;
};

export default function ReservationsTable({
  reservations,
  packages = [],
  reload,
}: {
  reservations: Reservation[];
   packages?: any[]; 
   reload: () => void;

}) {
  const [status, setStatus] = useState("all");

  const [token, setToken] = useState("");

  const [selectedReservation, setSelectedReservation] =
    useState<Reservation | null>(null);

  const [cancelModal, setCancelModal] = useState(false);

  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [createDrawer, setCreateDrawer] = useState(false);

  const [newReservation, setNewReservation] = useState({
    nombre: "",
    email: "",
    packageId: "",
    viajeros: [
      {
        nombre: "",
        apellido: "",
        dni: "",
      },
    ],
  });

  const [userSearch, setUserSearch] = useState("");
  const [users, setUsers] = useState<any[]>([]);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [loadingUsers, setLoadingUsers] = useState(false);

useEffect(() => {
  if (!userSearch) {
    setUsers([]);
    return;
  }

  const timeout = setTimeout(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    setLoadingUsers(true);

    searchUsers(userSearch, token)
      .then(setUsers)
      .catch(console.error)
      .finally(() => setLoadingUsers(false));
  }, 400);

  return () => clearTimeout(timeout);
}, [userSearch]);
  useEffect(() => {
    const t = localStorage.getItem("token");
    if (t) setToken(t);
  }, []);

  const filteredReservations = useMemo(() => {
    return reservations.filter((r) => {
      if (status === "all") return true;
      return r.estado === status;
    });
  }, [reservations, status]);

  async function handleConfirm(id: string) {
    try {
      setLoadingId(id);

      await confirmReservation(id, token);

      toast.success("Reserva confirmada ✅");

      reload();
    } catch {
      toast.error("Error al confirmar");
    } finally {
      setLoadingId(null);
    }
  }
  function removeTraveler(index: number) {
  const updated = newReservation.viajeros.filter((_, i) => i !== index);

  setNewReservation({
    ...newReservation,
    viajeros: updated.length
      ? updated
      : [{ nombre: "", apellido: "", dni: "" }], 
  });
}

  async function handleCancel(id: string) {
    try {
      setLoadingId(id);

      await cancelReservation(id, token);

      toast.success("Reserva cancelada ❌");

      setCancelModal(false);
      setSelectedReservation(null);

      reload();
    } catch {
      toast.error("Error al cancelar");
    } finally {
      setLoadingId(null);
    }
  }

  function getStatusClass(status: string) {
    if (status === "pendiente") return "badgePending";

    if (status === "confirmado") return "badgeConfirmed";

    return "badgeCancelled";
  }

  function formatRelativeDate(date: string) {
    const now = new Date();

    const created = new Date(date);

    const diffMs = now.getTime() - created.getTime();

    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) return "Hace unos minutos";

    if (diffHours < 24) return `Hace ${diffHours}h`;

    if (diffDays === 1) return "Ayer";

    return `Hace ${diffDays} días`;
  }
  async function handleCreateReservation() {
  try {
    if (!token) {
      return toast.error("No hay token");
    }

    if (!selectedUser) {
      return toast.error("Debes seleccionar un usuario");
    }

    if (!newReservation.packageId) {
      return toast.error("Debes seleccionar un paquete");
    }

    const payload = {
      usuario: selectedUser._id,
      package: newReservation.packageId,
      viajeros: newReservation.viajeros,
    };

    const res = await fetch("http://localhost:5005/reservations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

   if (!res.ok) {
  console.log("ERROR BACKEND:", data);

 
  const msg = data.message || "Error creando reserva";

  toast.error(msg);

  return; 
}

    toast.success("Reserva creada ✅");

    setCreateDrawer(false);
    setSelectedUser(null);
    setUserSearch("");
    setUsers([]);

    setNewReservation({
      nombre: "",
      email: "",
      packageId: "",
      viajeros: [{ nombre: "", apellido: "", dni: "" }],
    });

    
  } catch (err) {
    console.error(err);
    toast.error("Error creando reserva");
  }
}


  return (
    <>
      <div className="reservationsContainer">

      
<div className="headerTop">

  <div>


    <p className="subtitle">
      Gestiona las reservas de tus clientes
    </p>

  </div>

  <button
    onClick={() => setCreateDrawer(true)}
    className="newReservationBtn"
  >
    <Plus size={18} />
    Nueva reserva
  </button>

</div>

      
        <div className="filtersRow">

          <button
            onClick={() => setStatus("all")}
            className={`filterBtn ${
              status === "all" ? "filterActive" : ""
            }`}
          >
            Todas
          </button>

          <button
            onClick={() => setStatus("pendiente")}
            className={`filterBtn ${
              status === "pendiente" ? "pendingActive" : ""
            }`}
          >
            Pendientes
          </button>

          <button
            onClick={() => setStatus("confirmado")}
            className={`filterBtn ${
              status === "confirmado" ? "confirmedActive" : ""
            }`}
          >
            Confirmadas
          </button>

          <button
            onClick={() => setStatus("cancelado")}
            className={`filterBtn ${
              status === "cancelado" ? "cancelledActive" : ""
            }`}
          >
            Canceladas
          </button>

        </div>

      
        <div className="tableContainer">

          <table className="table">

            <thead>

              <tr>

                <th>Cliente</th>

                <th>Paquete</th>

                <th>Estado</th>

                <th>Total</th>

                <th>Fecha</th>

                <th></th>

              </tr>

            </thead>

            <tbody>

              {filteredReservations.map((r) => (
                <tr
                  key={r._id}
                  onClick={() => setSelectedReservation(r)}
                  className="tableRow"
                >

              
                  <td>

                    <div className="clientInfo">

                      <span className="clientName">
                        {r.usuario?.nombre}
                      </span>

                      <span className="clientEmail">
                        {r.usuario?.email}
                      </span>

                    </div>

                  </td>

                
                  <td className="packageName">
                    {r.package?.title}
                  </td>

          
                  <td>

                    <span
                      className={`statusBadge ${getStatusClass(
                        r.estado
                      )}`}
                    >
                      {r.estado}
                    </span>

                  </td>

                 
                  <td className="price">
                    $
                    {Number(
                      r.preciototal || 0
                    ).toLocaleString()}
                  </td>

                 
                  <td className="dateText">
                    {formatRelativeDate(r.createdAt)}
                  </td>

              
                  <td>

                    <ChevronRight
                      size={18}
                      className="chevron"
                    />

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

      
          {filteredReservations.length === 0 && (
            <div className="emptyState">

              <p className="emptyTitle">
                No hay reservas
              </p>

              <span className="emptySubtitle">
                Las reservas aparecerán aquí
              </span>

            </div>
          )}

        </div>
      </div>

    
      {selectedReservation && (
        <div className="drawerOverlay">

          <div className="drawer">

         
            <div className="drawerTop">

              <div>

                <h2 className="drawerTitle">
                  Reserva
                </h2>

                <p className="drawerSubtitle">
                  Paquete: {selectedReservation.package.title}
                </p>

              </div>

              <button
                onClick={() => setSelectedReservation(null)}
                className="closeBtn"
              >
                <X size={20} />
              </button>

            </div>

         
            <div className="drawerContent">

            
              <div>

                <h3 className="sectionTitle">
                  Cliente
                </h3>

                <div className="card">

                  <p className="cardTitle">
                    {selectedReservation.usuario?.nombre}
                  </p>

                  <p className="cardText">
                    {selectedReservation.usuario?.email}
                  </p>

                </div>

              </div>

             
              <div>

                <h3 className="sectionTitle">
                  Viajeros
                </h3>

                <div className="travelersList">

                  {selectedReservation.viajeros.map((v, index) => (
                    <div
                      key={index}
                      className="travelerCard"
                    >

                      <p className="cardTitle">
                        {v.nombre} {v.apellido}
                      </p>

                      <p className="cardText">
                        DNI: {v.dni}
                      </p>

                    </div>
                  ))}

                </div>

              </div>

             
              <div className="infoGrid">

                <div className="card">

                  <p className="cardText">
                    Estado
                  </p>

                  <span
                    className={`statusBadge ${getStatusClass(
                      selectedReservation.estado
                    )}`}
                  >
                    {selectedReservation.estado}
                  </span>

                </div>

                <div className="card">

                  <p className="cardText">
                    Total
                  </p>

                  <p className="drawerPrice">
                    $
                    {Number(
                      selectedReservation.preciototal || 0
                    ).toLocaleString()}
                  </p>

                </div>

              </div>

           
              <div className="actionsRow">

                {selectedReservation.estado === "pendiente" && (
                  <button
                    disabled={
                      loadingId === selectedReservation._id
                    }
                    onClick={() =>
                      handleConfirm(selectedReservation._id)
                    }
                    className="confirmBtn"
                  >
                    <Check size={18} />
                    Confirmar
                  </button>
                )}

                {selectedReservation.estado !== "cancelado" && (
                  <button
                    disabled={
                      loadingId === selectedReservation._id
                    }
                    onClick={() => setCancelModal(true)}
                    className="cancelBtn"
                  >
                    <X size={18} />
                    Cancelar
                  </button>
                )}

              </div>

            </div>

          </div>

        </div>
      )}
    
{createDrawer && (
  <div className="drawerOverlay">

    <div className="drawer">

     
      <div className="drawerTop">

        <div>

          <h2 className="drawerTitle">
            Nueva reserva
          </h2>

          <p className="drawerSubtitle">
            Crea una reserva manualmente
          </p>

        </div>

        <button
          onClick={() => setCreateDrawer(false)}
          className="closeBtn"
        >
          <X size={20} />
        </button>

      </div>

    
      <div className="drawerContent">

        
<div>

  <h3 className="sectionTitle">
    Cliente
  </h3>

  {!selectedUser ? (
    <>
      <input
        type="text"
        placeholder="Buscar cliente por nombre o email"
        className="input-reservation"
        value={userSearch}
        onChange={(e) => setUserSearch(e.target.value)}
      />

    
      <div className="userResults">

        {loadingUsers && (
          <p className="loadingText">
            Buscando...
          </p>
        )}

        {users.map((u) => (
          <div
            key={u._id}
            className="userCard"
            onClick={() => {
              setSelectedUser(u);
              setUserSearch("");
              setUsers([]);
            }}
          >

            <p className="userName">
              {u.nombre}
            </p>

            <p className="userEmail">
              {u.email}
            </p>

          </div>
        ))}

      </div>
    </>
  ) : (
    <div className="selectedUserCard">

      <p className="userName">
        {selectedUser.nombre}
      </p>

      <p className="userEmail">
        {selectedUser.email}
      </p>

      <button
        className="resetBtn"
        onClick={() => setSelectedUser(null)}
      >
        Cambiar
      </button>

    </div>
  )}

</div>

      
        <div>

          <h3 className="sectionTitle">
            Paquete
          </h3>

         <select
            className="input-reservation"
            value={newReservation.packageId}
            onChange={(e) =>
              setNewReservation({
                ...newReservation,
                packageId: e.target.value,
              })
            }
          >

            <option value="">
              Seleccionar paquete
            </option>

            {packages?.map((pkg) => (
              <option
                key={pkg._id}
                value={pkg._id}
              >
                {pkg.title}
              </option>
            ))}

          </select>

        </div>

       
        <div>

          <div className="travelersHeader">

            <h3 className="sectionTitle">
              Viajeros
            </h3>

            <button
              className="addTravelerBtn"
              onClick={() =>
                setNewReservation({
                  ...newReservation,
                  viajeros: [
                    ...newReservation.viajeros,
                    {
                      nombre: "",
                      apellido: "",
                      dni: "",
                    },
                  ],
                })
              }
            >
              + Agregar
            </button>

          </div>

          <div className="travelersList">

            {newReservation.viajeros.map((v, index) => (
              <div
                key={index}
                className="travelerForm"
              >

                <input
                    type="text"
                    placeholder="Nombre"
                    className="input-reservation"
                    value={v.nombre}
                    onChange={(e) => {
                      const updated = [...newReservation.viajeros];
                      updated[index].nombre = e.target.value;

                      setNewReservation({
                        ...newReservation,
                        viajeros: updated,
                      });
                    }}
                  />

                <input
                    type="text"
                    placeholder="Apellido"
                    className="input-reservation"
                    value={v.apellido}
                    onChange={(e) => {
                      const updated = [...newReservation.viajeros];
                      updated[index].apellido = e.target.value;

                      setNewReservation({
                        ...newReservation,
                        viajeros: updated,
                      });
                    }}
                  />

                <input
                    type="text"
                    placeholder="DNI"
                    className="input-reservation"
                    value={v.dni}
                    onChange={(e) => {
                      const updated = [...newReservation.viajeros];
                      updated[index].dni = e.target.value;

                      setNewReservation({
                        ...newReservation,
                        viajeros: updated,
                      });
                    }}
                  />
                  <button
                  type="button"
                  onClick={() => removeTraveler(index)}
                  className="resetBtn"
                >
                  <X size={16} />
                </button>

              </div>
            ))}

          </div>

        </div>

       
        <div className="actionsRow">

          <button className="createReservationBtn "
          onClick={handleCreateReservation}>
            Crear reserva
          </button>

        </div>

      </div>

    </div>

  </div>
)}

    
      {cancelModal && selectedReservation && (
        <div className="modalOverlay-R">

          <div className="modal-R">

            <h3 className="modalTitle-R">
              ¿Cancelar reserva?
            </h3>

            <p className="modalText">
              Se liberarán los cupos del paquete.
            </p>

            <div className="modalActions-R">

              <button
                onClick={() => setCancelModal(false)}
                className="secondaryBtn"
              >
                Volver
              </button>

              <button
                onClick={() =>
                  handleCancel(selectedReservation._id)
                }
                className="dangerBtn"
              >
                Confirmar cancelación
              </button>

            </div>

          </div>

        </div>
      )}
    </>
  );
}
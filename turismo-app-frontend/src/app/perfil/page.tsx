"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getMe } from "@/app/lib/auth";
import { getReservationsByUser } from "@/app/lib/reservations";

import "./perfil.css";

export default function MiPerfil() {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [reservas, setReservas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const me = await getMe(token);
        setUser(me);

        const res = await getReservationsByUser(me._id || me.id, token);
        setReservas(res);

      } catch (err) {
        console.error(err);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) {
    return <div className="profileLoading">Cargando perfil...</div>;
  }

  if (!user) return null;

  return (
    <div className="profilePage">

      <div className="profileHeader">

        <div className="avatar">
          {user.nombre?.charAt(0)}{user.apellido?.charAt(0)}
        </div>

        <div>
          <h1>
            {user.nombre} {user.apellido}
          </h1>

          <p>{user.email}</p>
        </div>

      </div>

     
      <h2 className="sectionTitle">✈ Mis reservas</h2>

      {reservas.length === 0 ? (
        <div className="emptyState">
          No tenés reservas todavía
        </div>
      ) : (
        <div className="reservasGrid">

          {reservas.map((r) => (

            <div key={r._id} className="reservaCard">

              <div className="reservaTop">

                <h3>{r.package?.title}</h3>

                <span className={`estado ${r.estado}`}>
                  {r.estado}
                </span>

              </div>

              <p className="destino">
                📍 {r.package?.destination}
              </p>

              <p className="precio">
                💰 USD {r.preciototal}
              </p>

              <div className="viajeros">
                👥 {r.viajeros?.length} viajeros
              </div>

            </div>

          ))}

        </div>
      )}

    </div>
        

  );
}
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";
import ReservationsTable from "../componentes/Tablareserva";
import { getReservations } from "../../lib/reservations";
import { getPackages } from "../../lib/paquetes";
import "../admin.css";
 export default function ReservationsPage() {
  const [reservations, setReservations] = useState([]);
  const [packages, setPackages] = useState([]);

  const token = typeof window !== "undefined"
    ? localStorage.getItem("token")
    : null;

  const loadData = async () => {
    if (!token) return;

    const res = await getReservations(token);
    const pkgs = await getPackages();

    setReservations(res);
    setPackages(pkgs);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <ReservationsTable
      reservations={reservations}
      packages={packages}
      reload={loadData}  
    />
  );
}
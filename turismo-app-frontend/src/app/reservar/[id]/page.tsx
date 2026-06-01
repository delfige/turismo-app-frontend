/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { eliminarViaje } from "@/app/lib/carrito";
import { createReservation } from "@/app/lib/reservations";
import { getMe } from "@/app/lib/auth";
import "./reservar.css";
import Footer from "../../componentes/Footer";

import { toast } from "sonner";
type Paquete = {
  _id: string;
  title: string;
  destination: string;
  price: number;
  image: string;
};

type User = {
  id: string;
  email: string;
  nombre?: string;
  apellido?: string;
};

type Viajero = {
  nombre: string;
  apellido: string;
  dni: string;
};
type MetodoPago = "tarjeta" | "efectivo";


export default function ReservaPage() {
  const { id } = useParams();
  const router = useRouter();

  const [paquete, setPaquete] = useState<Paquete | null>(null);
const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

const [metodoPago, setMetodoPago] = useState<MetodoPago>("tarjeta");
const [cardError, setCardError] = useState("");

  const [viajeros, setViajeros] = useState<Viajero[]>([
  { nombre: "", apellido: "", dni: "" }
]);


  useEffect(() => {
    async function fetchPackage() {
      try {
        const res = await fetch(
          `http://localhost:5005/packages/${id}`
        );

        if (!res.ok) throw new Error("Paquete no encontrado");

        const data = await res.json();
        setPaquete(data);
      } catch (err) {
        console.error(err);
        router.push("/");
      }
    }

    fetchPackage();
  }, [id]);

  
  useEffect(() => {
    async function loadUser() {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          router.push("/login");
          return;
        }

        const me = await getMe(token);
        setUser(me);
      } catch (err) {
        console.error("Error auth:", err);
        router.push("/login");
      }
    }

    loadUser();
  }, []);

 
  function addViajero() {
    setViajeros([
      ...viajeros,
      { nombre: "", apellido: "", dni: "" }
    ]);
  }


  function handleChange(
  index: number,
  field: keyof Viajero,
  value: string
) {
  const copy = [...viajeros];

  copy[index][field] = value;

  setViajeros(copy);
}


  const total = paquete
    ? viajeros.length * paquete.price
    : 0;

 
    
  async function handleReserva() {
  try {
    setLoading(true);

    const token = localStorage.getItem("token");

    if (!token || !user) {
      router.push("/login");
      return;
    }

    const data = {
      package: id,
      viajeros,
      usuario: user.id,
    };

    await createReservation(data, token);
    eliminarViaje(id as string);
    
    toast.success("🎉 Reserva creada con éxito", {
      description: "La agencia te contactara para coordinar los detalles.",
    });

    window.dispatchEvent(new Event("carritoActualizado"));

    router.push("/");
    } catch (err: unknown) {

    toast.error(
      err instanceof Error
        ? err.message
        : "Error al crear la reserva"
    );

  } finally {
    setLoading(false);
  }
}

  if (!paquete || !user) {
    return <p style={{ padding: 20 }}>Cargando reserva...</p>;
  }

  function validateCard(value: string) {
  const cleaned = value.replace(/\s/g, "");


  if (!/^\d*$/.test(cleaned)) {
    setCardError("Solo números permitidos");
    return;
  }


  if (cleaned.length < 16) {
    setCardError("Tarjeta incompleta");
    return;
  }

  setCardError("");
}
return (
  <div className="checkoutContainer">


    <div className="checkoutLeft">

      <h1 className="title">
        Confirmar Reserva
      </h1>

      <p className="subtitle">
        Completá los datos de los viajeros para continuar
      </p>

     
      <div className="userBox">
        👤 Reservando como: <strong>{user.email}</strong>
      </div>

     
      <div className="section">

        <h2>Viajeros</h2>
        <p className="subtitle">
            
         ⚠️Agregá los datos de cada viajero que participará del viaje.Incluido vos si también vas a viajar.
      </p>
        {viajeros.map((v, i) => (
          <div key={i} className="travelerCard">

            <input
              placeholder="Nombre"
              value={v.nombre}
              onChange={(e) =>
                handleChange(i, "nombre", e.target.value)
              }
            />

            <input
              placeholder="Apellido"
              value={v.apellido}
              onChange={(e) =>
                handleChange(i, "apellido", e.target.value)
              }
            />

            <input
              placeholder="DNI"
              type="number"
              value={v.dni}
              onChange={(e) =>
                handleChange(i, "dni", e.target.value)
              }
            />

          </div>
        ))}

        <button className="addBtn" onClick={addViajero}>
          + Agregar viajero
        </button>
      </div>

    
    <div className="paymentBox">

      <h3>Método de pago</h3>

      <label>
        <input
          type="radio"
          name="payment"
          value="tarjeta"
          checked={metodoPago === "tarjeta"}
         onChange={(e) =>
  setMetodoPago(e.target.value as MetodoPago)
}
        />
        💳 Tarjeta
      </label>

      <label>
        <input
          type="radio"
          name="payment"
          value="efectivo"
          checked={metodoPago === "efectivo"}
          onChange={(e) => setMetodoPago(e.target.value)}
        />
        🏢 Efectivo / Agencia
      </label>

     
      {metodoPago === "tarjeta" && (
        <div className="cardForm">

          <input
            placeholder="Número de tarjeta"
            maxLength={19}
            onChange={(e) => validateCard(e.target.value)}
          />

          <input placeholder="Nombre en la tarjeta" />

          <div className="cardRow">

            <input
              placeholder="MM/AA"
              maxLength={5}
            />

            <input
              placeholder="CVC"
              maxLength={3}
            />

          </div>

          {cardError && (
            <p className="errorText">
              {cardError}
            </p>
          )}

          

        </div>
      )}

      {metodoPago === "efectivo" && (
        <div className="infoBoxSmall">
          💰 Pago en efectivo en agencia o con asesor.
        </div>
      )}

    </div>

    </div>

    {/* RIGHT */}
    <div className="checkoutRight">

  <div className="summaryCard">

    <h2>{paquete.title}</h2>
    <p>{paquete.destination}</p>

    <img
      src={`http://localhost:5005/uploads/${paquete.image}`}
    />

    <div className="priceLine">
      💰 USD {paquete.price} x persona
    </div>

    <div className="total">
      Total: USD {total}
    </div>

    
    <button
      className="confirmBtn"
      onClick={handleReserva}
      disabled={
  loading ||
  (metodoPago === "tarjeta" && cardError !== "")
}
    >
      {loading ? "Procesando..." : "Confirmar reserva"}
    </button>

    

  </div>

</div>
  </div>


);  
}
"use client";
import "../paquete.css";
import { Plane } from "lucide-react";
import { toast } from "sonner";

import {
  agregarViaje,
} from "@/app/lib/carrito";

type Props = {
  viaje: {
    _id: string;
    title: string;
    destination: string;
    price: number;
    image: string;
  };
};

export default function AgregarViajeButton({
  viaje,
}: Props) {
  const handleClick = () => {
    const agregado = agregarViaje(viaje);

    if (agregado) {
      window.dispatchEvent(
        new Event("carritoActualizado")
      );

      toast.success(
        "Viaje agregado a Mi Lista"
      );
    } else {
      toast.info(
        "Este viaje ya está guardado"
      );
    }
  };

  return (
    <button
      onClick={handleClick}
      className="guardarViajeButton"
    >
      <Plane size={18} />
      Guardar en Mi Lista
    </button>
  );
}
"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";

import { Plane, User, Trash2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { usePathname } from "next/navigation";
import {
  cantidadViajes,
  obtenerViajes,
  eliminarViaje,
  ViajeGuardado,
} from "../lib/carrito";

import "./Navbar.css";

export default function Navbar() {
  const router = useRouter();


  
  

  const [logueado, setLogueado] = useState(false);
  const [cantidad, setCantidad] = useState(0);

  const [openUserMenu, setOpenUserMenu] = useState(false);
  const [mostrarCarrito, setMostrarCarrito] = useState(false);

  const [viajes, setViajes] = useState<ViajeGuardado[]>([]);

  const menuRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    function actualizarEstado() {
      setViajes(obtenerViajes());
      setCantidad(cantidadViajes());

      const token = localStorage.getItem("token");
      setLogueado(!!token);
    }

    actualizarEstado();

    window.addEventListener("storage", actualizarEstado);
    window.addEventListener(
      "carritoActualizado",
      actualizarEstado as EventListener
    );

    return () => {
      window.removeEventListener("storage", actualizarEstado);
      window.removeEventListener(
        "carritoActualizado",
        actualizarEstado as EventListener
      );
    };
  }, []);

 
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node)
      ) {
        setOpenUserMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  function handleReservar(viajeId: string) {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Debes iniciar sesión para reservar");
      router.push("/login");
      return;
    }

    setMostrarCarrito(false);
    router.push(`/reservar/${viajeId}`);
  }

  function handleLogout() {
  localStorage.removeItem("token");

  
  localStorage.removeItem("carrito");
  localStorage.removeItem("viajes");
  localStorage.removeItem("cart");

  setViajes([]);
  setCantidad(0);

  setLogueado(false);
  setOpenUserMenu(false);

  toast.success("Sesión cerrada");

  router.push("/");
}
  const pathname = usePathname();


  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <nav className="navbar">
      
      <Link href="/" className="logoContainer">
        <div className="logo">SAKURA</div>
        <span className="logoSubtitle">Travel Experiences</span>
      </Link>

      <div className="navActions">
      
        {logueado ? (
          <div className="userMenuWrapper" ref={menuRef}>
            <button
              className="loginButton"
              onClick={() => setOpenUserMenu(!openUserMenu)}
            >
              <User size={18} />
              <span>Mi perfil</span>
            </button>

            {openUserMenu && (
              <div className="userDropdown">
                <Link
                  href="/perfil"
                  onClick={() => setOpenUserMenu(false)}
                >
                  👤 Mi perfil / Reservas
                </Link>

                <button
                  onClick={handleLogout}
                  className="logoutDropdownBtn"
                >
                  🚪 Cerrar sesión
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link href="/login" className="loginButton">
            <User size={18} />
            <span>Iniciar sesión</span>
          </Link>
        )}

        
        <button
          className="cartButton"
          onClick={() => setMostrarCarrito(!mostrarCarrito)}
        >
          <Plane size={20} />
          <span className="cartBadge">{cantidad}</span>
        </button>

        {mostrarCarrito && (
          <div className="carritoDropdown">
            <h4>✈ Mis Viajes</h4>

            {viajes.length === 0 ? (
              <div className="carritoVacio">
                <p>No tienes viajes guardados.</p>
              </div>
            ) : (
              <>
                {viajes.map((viaje) => (
                  <div key={viaje._id} className="carritoItem">
                    <img
                      src={`http://localhost:5005/uploads/${viaje.image}`}
                      alt={viaje.title}
                    />

                    <div className="carritoInfo">
                      <strong>{viaje.title}</strong>
                      <span>{viaje.destination}</span>
                      <p>USD {viaje.price}</p>

                      <div className="carritoAcciones">
                        <button
                          className="eliminarViajeBtn"
                          onClick={() => {
                            eliminarViaje(viaje._id);
                            toast.success("Eliminado del carrito");
                          }}
                        >
                          <Trash2 size={16} />
                        </button>

                        <button
                          className="reservarViajeBtn"
                          onClick={() => handleReservar(viaje._id)}
                        >
                          Reservar <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="carritoFooter">
                  <span>
                    {cantidad} viaje{cantidad !== 1 ? "s" : ""} guardado
                    {cantidad !== 1 ? "s" : ""}
                  </span>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
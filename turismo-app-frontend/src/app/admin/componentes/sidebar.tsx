"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, User2Icon, Calendar , Plane} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">

      <div>
        <h2 className="sidebar-title">Admin Panel</h2>

        <nav className="sidebar-nav">

          <Link
            href="/admin"
            className={`sidebar-item ${pathname === "/admin" ? "active" : ""}`}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </Link>

          <Link
            href="/admin/paquetes"
            className={`sidebar-item ${pathname === "/admin/paquetes" ? "active" : ""}`}
          >
            <Plane size={18} />
            Paquetes
          </Link>



          <Link
            href="/admin/usuarios"
            className={`sidebar-item ${pathname === "/admin/usuarios" ? "active" : ""}`}
          >
            <User2Icon size={18} />
            Usuarios
          </Link>

          <Link
            href="/admin/reservacion"
            className={`sidebar-item ${pathname === "/admin/reservacion" ? "active" : ""}`}
          >
            <Calendar size={18} />
            Reservas
          </Link>

        </nav>
      </div>

    </aside>
  );
}
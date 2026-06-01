import "../globals.css";
import Sidebar from "./componentes/sidebar";
import NavbarAdmin from "./componentes/navbar-admin";  

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="admin-layout">

      <Sidebar />

      <div className="admin-main">

        <NavbarAdmin />

        <main className="admin-content">
          {children}
        </main>

      </div>
    </div>
  );
}
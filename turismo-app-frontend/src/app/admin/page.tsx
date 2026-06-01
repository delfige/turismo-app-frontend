import "./admin.css"
import Image from "next/image";
export default function AdminDashboard() {

  return (
    <div className="adminHome">

      <div className="adminHero">

        <div className="adminText">
          <h1>Bienvenido 👋</h1>

          <h2>Administra tu plataforma desde aquí</h2>

          <p>
            Gestioná paquetes, usuarios y reservas de forma rápida y simple desde tu panel de control.
          </p>
        </div>

        <div className="adminImage">
          <Image
            src="/hero-admin.jpeg"
            alt="Admin panel"
            width={500}
            height={400}
            priority
          />
        </div>

      </div>

    </div>
  );
}
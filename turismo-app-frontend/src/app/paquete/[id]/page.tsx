import Link from "next/link";
import { getPackageById } from "../../lib/paquetes";
import AgregarViajeButton from "./componentes/AgregarViajeButton";
  import Footer from "../../componentes/Footer";
import {
  MapPin,
  CalendarDays,
  Clock3,
  Users,
  ArrowLeft
} from "lucide-react";

import "./paquete.css";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function PaginaPaquete({
  params,
}: Props) {

  const { id } = await params;

  const paquete = await getPackageById(id);

  return (
    <main className="detallePaquete">

 

      <section
        className="heroPaquete"
        style={{
          backgroundImage: `url(
            http://localhost:5005/uploads/${paquete.image}
          )`,
        }}
      >
        <div className="overlayHero" />

        <Link
          href="/"
          className="volverButton"
        >
          <ArrowLeft size={18} />
          Volver
        </Link>

        <div className="heroContenido">

          <span className="badgeDestino">
            DESTINO PREMIUM
          </span>

          <h1>
            {paquete.title}
          </h1>

          <div className="ubicacion">
            <MapPin size={18} />
            {paquete.destination}
          </div>

        </div>

      </section>

     

      <section className="contenidoPaquete">


        <div className="informacionViaje">

          <h2>
            Descubrí una experiencia única
          </h2>

          <p className="descripcion">
            {paquete.description}
          </p>

          <div className="datosViaje">

            <div className="dato">
              <CalendarDays size={22} />

              <div>
                <span>Salida</span>

                <strong>
                  {new Date(
                    paquete.startDate
                  ).toLocaleDateString()}
                </strong>
              </div>
            </div>

            <div className="dato">
              <Clock3 size={22} />

              <div>
                <span>Duración</span>

                <strong>
                  {paquete.duration} días
                </strong>
              </div>
            </div>

            <div className="dato">
              <Users size={22} />

              <div>
                <span>Cupos disponibles</span>

                <strong>
                  {paquete.availableSlots}
                </strong>
              </div>
            </div>

          </div>

          <div className="incluye">
            <h3>
              ¿Qué incluye esta experiencia?
            </h3>

            <ul>
              <li>✔ Hospedaje seleccionado</li>
              <li>✔ Asistencia durante el viaje</li>
              <li>✔ Actividades destacadas</li>
              <li>✔ Experiencias culturales</li>
              <li>✔ Soporte de Sakura Travel</li>
            </ul>
          </div>

        </div>


        <aside className="reservaCard">

          <span className="precioLabel">
    Desde
  </span>

  <h2>
    USD {paquete.price}
  </h2>

  <p>
    por persona
  </p>

  <AgregarViajeButton
   
  viaje={{
    _id: paquete._id,
    title: paquete.title,
    destination: paquete.destination,
    price: paquete.price,
    image: paquete.image,
  }}
/>

<p className="textoReserva">
  Agregá este viaje a tu lista para iniciar
  la reserva y completar los datos de los viajeros.
</p>

 

  <div className="infoExtra">

    <span>
      👥 Reservá para vos o para un grupo completo
    </span>

    <span>
      🔒 Reserva segura
    </span>

    <span>
      ✈ Atención personalizada
    </span>

    <span>
      ⭐ Experiencia Premium
    </span>

  </div>

</aside>

      </section>
    <Footer />
    </main>
  );
}
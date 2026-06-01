"use client";

import "./home.css";

import Link from "next/link";
import { useEffect, useState } from "react";
import Carousel from "./componentes/carousel";
import Footer from "./componentes/Footer";
import {

  Clock3,
  Users,
  ArrowRight,

} from "lucide-react";

import { getPackages } from "../app/lib/paquetes";

interface Package {
  _id: string;
  title: string;
  destination: string;
  description: string;
  price: number;
  duration: number;
  availableSlots: number;
  image: string;
}

export default function Home() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    async function loadPackages() {
      try {
        const data = await getPackages();

        setPackages(data);
      } catch (error) {
        console.error(
          "Error cargando paquetes:",
          error
        );
      } finally {
        setLoading(false);
      }
    }

    loadPackages();
  }, []);

  const scrollToPackages = () => {
    document
      .getElementById("packages")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <main>
     

      <section className="hero">
        <div className="overlay" />

        <div className="heroContent">
          <p className="subtitle">
            Viajes Premium
          </p>

          <h1>
            Descubrí Asia
          </h1>

          <p className="description">
            Viajes únicos a Japón, Corea,
            China y el Sudeste Asiático.
          </p>

          <button
            className="heroButton"
            onClick={scrollToPackages}
          >
            Explorar paquetes
          </button>
        </div>
      </section>

    

      <section
        id="packages"
        className="packagesSection"
      >
        <div className="sectionHeader">
          <span className="sectionTag">
            DESTINOS DESTACADOS
          </span>

          <h2>
            Explora Asia con Sakura
          </h2>

          <p>
            Selecciona tu próxima aventura y
            descubre experiencias inolvidables.
          </p>
        </div>

        {loading ? (
          <div className="loading">
            Cargando destinos...
          </div>
        ) : (
          <div className="packagesGrid">
            {packages.map((pkg) => (
              <div
                key={pkg._id}
                className="packageCard"
              >
                <img
                  src={
                    pkg.image
                      ? `http://localhost:5005/uploads/${pkg.image}`
                      : "/images/no-image.jpg"
                  }
                  alt={pkg.title}
                />

                <div className="cardContent">
                  <span className="destination">
                    {pkg.destination}
                  </span>

                  <h3>
                    {pkg.title}
                  </h3>

                  <p className="packageDescription">
                    {pkg.description}
                  </p>

                  <div className="cardInfo">
                    <div className="infoItem">
                      <Clock3 size={18} />

                      <span>
                        {pkg.duration} días
                      </span>
                    </div>

                    <div className="infoItem">
                      <Users size={18} />

                      <span>
                        {pkg.availableSlots} cupos
                      </span>
                    </div>
                  </div>

                  <div className="cardFooter">
                    <div className="priceSection">
                      <span className="priceLabel">
                        Desde
                      </span>

                      <div className="price">
                        USD {pkg.price}
                      </div>
                    </div>

                    <Link
                      href={`/paquete/${pkg._id}`}
                      className="detailsButton"
                    >
                      Descubrir viaje

                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <Carousel />
      
      <Footer />
    </main>
  );
}
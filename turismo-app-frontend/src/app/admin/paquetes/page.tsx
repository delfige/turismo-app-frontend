import { getPackages } from "../../lib/paquetes";
import PackagesCards from "../componentes/Cardspaquetes";
import "./paq.css"
import "../admin.css";
export default async function PaquetesPage() {
  const packages = await getPackages();

  return (
    <div>
      <h1 className="title">Paquetes</h1>
      <PackagesCards packages={packages} />
    </div>
  );
}
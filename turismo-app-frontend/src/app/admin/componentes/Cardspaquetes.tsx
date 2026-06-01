"use client";
import "../admin.css";

import { useEffect, useMemo, useState } from "react";
import {
  Pencil,
  MapPin,
  Calendar,
  X,
} from "lucide-react";

import {
  updatePackage,
  getPackagesWithStats,
} from "../../lib/paquetes";

type Package = {
  _id: string;
  title: string;
  destination: string;
  price: number;
  startDate: string;
  endDate: string;
  availableSlots: number;
  image?: string;
  duration?: number;
  category?: string;
  isActive: boolean;
};



export default function PackagesCards() {
  const [packages, setPackages] = useState<Package[]>([]);

  const [filter, setFilter] = useState<
    "all" | "active" | "inactive"
  >("all");

  const [selectedPackage, setSelectedPackage] =
    useState<Package | null>(null);

  const [formData, setFormData] =
    useState<Package | null>(null);

  const [openDrawer, setOpenDrawer] =
    useState(false);

  const [confirmModal, setConfirmModal] =
    useState(false);

  const [targetPackage, setTargetPackage] =
    useState<Package | null>(null);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [drawerMode, setDrawerMode] = useState<"edit" | "create" | null>(null);

  useEffect(() => {
    const load = async () => {
      const token = localStorage.getItem("token") || "";
      const data = await getPackagesWithStats(token);
      setPackages(data);
    };

    load();
  }, []);



  const filteredPackages = useMemo(() => {
    if (filter === "active") {
      return packages.filter((p) => p.isActive);
    }

    if (filter === "inactive") {
      return packages.filter((p) => !p.isActive);
    }

    return packages;
  }, [packages, filter]);



  useEffect(() => {
  setFormData(selectedPackage);
}, [selectedPackage]);

  const openEditDrawer = (pkg: Package) => {
  setDrawerMode("edit");
  setSelectedPackage(pkg);
  setImageFile(null);
  setOpenDrawer(true);
};

  const closeDrawer = () => {
    setOpenDrawer(false);
    setSelectedPackage(null);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!formData) return;

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.type === "number"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

const handleUpdate = async () => {
  if (!formData) return;

  const token = localStorage.getItem("token") || "";

  const data = new FormData();

  data.append("title", formData.title);
  data.append("destination", formData.destination);
  data.append("price", String(formData.price));
  data.append("availableSlots", String(formData.availableSlots));
  data.append("duration", String(formData.duration || 0));
data.append("category", formData.category || "");

  if (imageFile) {
    data.append("image", imageFile);
  }

  const res = await fetch(
    `http://localhost:5005/packages/${formData._id}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: data,
    }
  );

  const updated = await res.json();


  setPackages((prev) =>
    prev.map((p) =>
      p._id === updated._id ? updated : p
    )
  );

  setOpenDrawer(false);
  setSelectedPackage(null);
  setFormData(null);
  setImageFile(null);
};
 

  const askToggle = (pkg: Package) => {
    setTargetPackage(pkg);
    setConfirmModal(true);
  };

  const confirmToggle = async () => {
    if (!targetPackage) return;

    const token = localStorage.getItem("token") || "";

    const newState = !targetPackage.isActive;

    await updatePackage(
      targetPackage._id,
      { isActive: newState },
      token
    );

    setPackages((prev) =>
      prev.map((p) =>
        p._id === targetPackage._id
          ? { ...p, isActive: newState }
          : p
      )
    );

    setConfirmModal(false);
    setTargetPackage(null);
  };
  const handleSubmit = async () => {
  if (!formData) return;

  const token = localStorage.getItem("token") || "";

  const data = new FormData();

  data.append("title", formData.title);
  data.append("destination", formData.destination);
  data.append("price", String(formData.price));
  data.append("availableSlots", String(formData.availableSlots));
  data.append("startDate", formData.startDate);
  data.append("endDate", formData.endDate);
  data.append("duration", String(formData.duration || 0));
data.append("category", formData.category || "");

  if (imageFile) {
    data.append("image", imageFile);
  }

  if (drawerMode === "create") {
    const res = await fetch("http://localhost:5005/packages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: data,
    });

    const created = await res.json();

    setPackages((prev) => [created, ...prev]);
  }

  if (drawerMode === "edit") {
    const res = await fetch(
      `http://localhost:5005/packages/${formData._id}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: data,
      }
    );

    const updated = await res.json();

    setPackages((prev) =>
      prev.map((p) => (p._id === updated._id ? updated : p))
    );
  }

  setOpenDrawer(false);
  setFormData(null);
  setSelectedPackage(null);
  setImageFile(null);
  setDrawerMode(null);
};

return (
  <>
  
    <div className="filtersRow">
      <button className="filterBtn" onClick={() => setFilter("all")}>
        Todos
      </button>
      <button className="filterBtn" onClick={() => setFilter("active")}>
        Activos
      </button>
      <button className="filterBtn" onClick={() => setFilter("inactive")}>
        Inactivos
      </button>
          <button
      className="filterBtn"
      onClick={() => {
        setDrawerMode("create");
        setFormData({
          _id: "",
          title: "",
          destination: "",
          price: 0,
          startDate: "",
          endDate: "",
          availableSlots: 0,
          image: "",
          isActive: true,
        });
        setImageFile(null);
        setOpenDrawer(true);
      }}
    >
      + Nuevo paquete
    </button>
    </div>

 <div className="packagesGrid">
  {filteredPackages.map((p) => {
    const imageUrl = p.image
      ? `http://localhost:5005/uploads/${p.image}`
      : "https://images.unsplash.com/photo-1507525428034-b723cf961d3e";

    return (
      <div className="packageCard" key={p._id}>
        <div className="packageImage">
          <img src={imageUrl} />

          <span className={p.isActive ? "badge active" : "badge inactive"}>
            {p.isActive ? "Activo" : "Inactivo"}
          </span>
        </div>

        <div className="packageContent">
          <h3>{p.title}</h3>

          <div className="destinationRow">
            <MapPin size={14} />
            <span>{p.destination}</span>
          </div>

          <div className="packageInfo">
            <Calendar size={14} />
            <span>
              {new Date(p.startDate).toLocaleDateString("es-AR")} →{" "}
              {new Date(p.endDate).toLocaleDateString("es-AR")}
            </span>
          </div>

          <div className="packageInfo">
            <span>
              Quedan <b>{p.availableSlots}</b> cupos disponibles
            </span>
          </div>

          <div className="priceTag">
            ${Number(p.price ?? 0).toLocaleString()}
          </div>

          <div className="packageActions">
            <button className="editBtn" onClick={() => openEditDrawer(p)}>
              <Pencil size={16} />
            </button>

            <button
              className={p.isActive ? "deleteBtn" : "confirmBtn"}
              onClick={() => askToggle(p)}
            >
              {p.isActive ? "Desactivar" : "Activar"}
            </button>
          </div>
        </div>
      </div>
    );
  })}
</div>


    {openDrawer && formData && (
      <div className="drawerOverlay">
        <div className="drawer">
          <div className="drawerTop">
            <h2>
              {drawerMode === "create" ? "Crear paquete" : "Editar paquete"}
            </h2>
            <button className="closeBtn" onClick={closeDrawer}>
              <X />
            </button>
          </div>

          <div className="drawerContent">
            
            <h3 className="sectionTitle">Completa todos los campos</h3>
            <input className="input-reservation"
            placeholder="titulo"
              name="title"
              value={formData.title}
              onChange={handleChange}
            />
            <h3 className="sectionTitle">Imagen</h3>
            <input
            className="input-reservation"
              type="file"
              accept="image/*"
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  setImageFile(e.target.files[0]);
                }
              }}
            />

            {imageFile && (
              <img
                src={URL.createObjectURL(imageFile)}
                style={{
                  width: "100%",
                  borderRadius: 10,
                  marginTop: 10,
                }}
              />
            )}

            <input
            placeholder="Destino"
              name="destination"
              className="input-reservation"
              value={formData.destination}
              onChange={handleChange}
            />
              <h3 className="sectionTitle">Precio</h3>
            <input
              placeholder="Precio"
              type="number"
              name="price"
              className="input-reservation"
              value={formData.price}
              onChange={handleChange}
            />
             <h3 className="sectionTitle">Fechas de inicio y fin </h3>
            <input  
                placeholder="fecha de inicio"
                type="date"
                name="startDate"
                className="input-reservation"
                value={formData.startDate}
                onChange={handleChange}
              />

              <input
                placeholder="fecha de fin"
                type="date"
                name="endDate"
                className="input-reservation"
                value={formData.endDate}
                onChange={handleChange}
              />

              

              <input
                placeholder="Categoría"
                name="category"
                className="input-reservation"
                value={(formData as any).category || ""}
                onChange={handleChange}
              />
                <h3 className="sectionTitle">Cupos disponibles</h3>
            <input
              type="number"
              name="availableSlots"
              className="input-reservation"
              value={formData.availableSlots}
              onChange={handleChange}
            />

            <button className="confirmBtn" onClick={handleSubmit}>
              {drawerMode === "create" ? "Crear" : "Guardar cambios"}
            </button>
          </div>
        </div>
      </div>
    )}


    {confirmModal && (
      <div className="modalOverlay">
        <div className="modal">
          <h3>
            {targetPackage?.isActive
              ? "¿Desactivar paquete?"
              : "¿Activar paquete?"}
          </h3>

          <p>
            {targetPackage?.isActive
              ? "El paquete dejará de estar visible."
              : "El paquete volverá a estar activo."}
          </p>

          <div className="modalActions">
            <button
              className="modalCancel"
              onClick={() => setConfirmModal(false)}
            >
              Cancelar
            </button>

            <button  onClick={confirmToggle}>
              Confirmar
            </button>
          </div>
        </div>
      </div>
    )}
  </>
);
}
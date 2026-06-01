const API_URL = "http://localhost:5005";

export type Package = {
  _id: string;
  title: string;
  destination: string;

  description?: string;

  image?: string;

  price: number;

  startDate: string;
  endDate: string;

  duration: number;

  category?: string;

  availableSlots: number;

  isActive?: boolean;
};
export async function getPackages(params?: {
  destination?: string;
  date?: string;
}) {
  const query = new URLSearchParams();

  if (params?.destination) query.append("destination", params.destination);
  if (params?.date) query.append("date", params.date);

  const res = await fetch(`${API_URL}/packages?${query.toString()}`);

  if (!res.ok) throw new Error("Error obteniendo paquetes");

  return res.json();
}
export async function getPackageById(id: string) {
  const res = await fetch(`${API_URL}/packages/${id}`);

  if (!res.ok) throw new Error("Paquete no encontrado");

  return res.json();
}

export async function createPackage(data: Omit<Package, "_id">, token: string) {
  const res = await fetch(`${API_URL}/packages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Error creando paquete");

  return res.json();
}

export async function updatePackage(
  id: string,
  data: Partial<Package>,
  token: string
) {
  const res = await fetch(`${API_URL}/packages/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Error actualizando paquete");

  return res.json();
}

export async function deletePackage(id: string, token: string) {
  const res = await fetch(`${API_URL}/packages/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Error eliminando paquete");

  return res.json();
}
export async function getPackagesWithStats(token: string) {
  const res = await fetch(`${API_URL}/packages/estadisticas`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.log("ERROR BACKEND:", res.status, errorText);
    throw new Error("Error obteniendo estadísticas de paquetes");
  }

  return res.json();
}
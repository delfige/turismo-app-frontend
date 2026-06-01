const API_URL = "http://localhost:5005/reservations";

export type ReservationInput = {
  usuario: string;
  package: string;
  viajeros: {
    nombre: string;
    apellido: string;
    dni: string;
  }[];
};
export async function getReservations(token: string) {
  const res = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Error obteniendo reservas");
  }

  return res.json();
}


export async function getReservationsByUser(userId: string, token: string) {
  const res = await fetch(`${API_URL}/user/${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Error obteniendo reservas del usuario");
  }

  return res.json();
}


export async function createReservation(data: ReservationInput, token: string) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Error creando reserva");
  }

  return res.json();
}

export async function confirmReservation(id: string, token: string) {
  const res = await fetch(`${API_URL}/${id}/confirm`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Error confirmando reserva");
  }

  return res.json();
}


export async function cancelReservation(id: string, token: string) {
  const res = await fetch(`${API_URL}/${id}/cancel`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Error cancelando reserva");
  }

  return res.json();
}
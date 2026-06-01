const API_URL = "http://localhost:5005";

export async function getPackages() {
  const res = await fetch(`${API_URL}/packages`);
  return res.json();
}

export async function getReservations(token: string) {
  const res = await fetch(`${API_URL}/reservations`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return res.json();
}


export async function getUsers(token: string) {
  const res = await fetch("http://localhost:5005/users", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  return res.json();
}

export async function createUser(user: any, token: string) {
  const res = await fetch("http://localhost:5005/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(user),
  });

  if (!res.ok) {
    throw new Error("Error creando usuario");
  }

  return res.json();
}
export async function deleteUser(id: string, token: string) {
  const res = await fetch(`http://localhost:5005/users/${id}`, {
    method: "DELETE", // 👈 FIX ACÁ
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Error eliminando usuario");
  }

  return res.json();
}

export async function updateUser(id: string, data: any, token: string) {
  const res = await fetch(`http://localhost:5005/users/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Error actualizando usuario");
  }

  return res.json();
}
export async function searchUsers(query: string, token: string) {
  const res = await fetch(`${API_URL}/users?search=${query}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Error buscando usuarios");
  }

  return res.json();
}


export async function getMe(token: string) {
  const res = await fetch("http://localhost:5005/users/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("No auth");

  return res.json();
}
import { cookies } from "next/headers";
import { getUsers } from "../../lib/api";
import UsersTable from "../componentes/Tablausuarios";
import "../admin.css";
export default async function UsersPage() {
  const token = (await cookies()).get("token")?.value || "";
  const users = await getUsers(token);

  return (
    <div>
      <h1 className="title">Usuarios</h1>

      <UsersTable users={users} />
    </div>
  );
}
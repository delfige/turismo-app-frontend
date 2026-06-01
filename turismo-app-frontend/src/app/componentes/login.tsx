"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import "./login.css";

type LoginForm = {
  email: string;
  password: string;
};

type RegisterForm = {
  nombre: string;
  apellido: string;
  email: string;
  password: string;
};

export default function AuthPage() {
  const router = useRouter();

  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const [loginForm, setLoginForm] = useState<LoginForm>({
    email: "",
    password: ""
  });

  const [registerForm, setRegisterForm] = useState<RegisterForm>({
    nombre: "",
    apellido: "",
    email: "",
    password: ""
  });

 
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!loginForm.email || !loginForm.password) {
      toast.error("Completa todos los campos");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5005/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginForm),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Error al iniciar sesión");
        return;
      }

    
      localStorage.setItem("token", data.token);

      toast.success("Bienvenido 👋");

    
      if (data.user?.rol === "admin") {
        router.push("/admin");
      } else {
        router.push("/");
      }

    } catch {
      toast.error("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

 
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !registerForm.nombre ||
      !registerForm.apellido ||
      !registerForm.email ||
      !registerForm.password
    ) {
      toast.error("Completa todos los campos");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5005/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerForm),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Error al registrarse");
        return;
      }

      toast.success("Usuario creado 🎉");

      setIsLogin(true);

    } catch {
      toast.error("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="authContainer">
      <div className="authCard">

       
        <div className="authToggle">
          <button
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
            type="button"
          >
            Iniciar sesión
          </button>

          <button
            className={!isLogin ? "active" : ""}
            onClick={() => setIsLogin(false)}
            type="button"
          >
            Registrarse
          </button>
        </div>

       
        {isLogin ? (
          <form onSubmit={handleLogin} className="authForm">
            <h2>Bienvenido</h2>

            <input
              placeholder="Email"
              value={loginForm.email}
              onChange={(e) =>
                setLoginForm({ ...loginForm, email: e.target.value })
              }
            />

            <input
              placeholder="Contraseña"
              type="password"
              value={loginForm.password}
              onChange={(e) =>
                setLoginForm({ ...loginForm, password: e.target.value })
              }
            />

            <button disabled={loading}>
              {loading ? "Ingresando..." : "Entrar"}
            </button>
          </form>
        ) : (
        
          <form onSubmit={handleRegister} className="authForm">
            <h2>Crear cuenta</h2>

            <input
              placeholder="Nombre"
              value={registerForm.nombre}
              onChange={(e) =>
                setRegisterForm({ ...registerForm, nombre: e.target.value })
              }
            />

            <input
              placeholder="Apellido"
              value={registerForm.apellido}
              onChange={(e) =>
                setRegisterForm({ ...registerForm, apellido: e.target.value })
              }
            />

            <input
              placeholder="Email"
              value={registerForm.email}
              onChange={(e) =>
                setRegisterForm({ ...registerForm, email: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="Contraseña"
              value={registerForm.password}
              onChange={(e) =>
                setRegisterForm({ ...registerForm, password: e.target.value })
              }
            />

            <button disabled={loading}>
              {loading ? "Creando..." : "Registrarse"}
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
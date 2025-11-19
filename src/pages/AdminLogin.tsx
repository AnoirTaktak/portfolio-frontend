import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const nav = useNavigate();

  const handle = async (e: any) => {
    e.preventDefault();

    try {
      const res = await api.post("/api/auth/login", { email, password: pass });
      localStorage.setItem("token", res.data.token);
      nav("/admin/dashboard");
    } catch (err) {
      alert("Identifiants invalides");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <form onSubmit={handle} className="bg-slate-800 p-6 rounded w-80">
        <h2 className="text-lg font-bold text-white mb-4">Admin Login</h2>

        <input 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          placeholder="Email"
          type="email"
          className="w-full p-2 mb-2 rounded bg-slate-700 text-white"
        />

        <input 
          value={pass} 
          onChange={(e) => setPass(e.target.value)} 
          placeholder="Mot de passe" 
          type="password"
          className="w-full p-2 mb-4 rounded bg-slate-700 text-white"
        />

        <button className="w-full p-2 bg-blue-600 rounded text-white">
          Se connecter
        </button>
      </form>
    </div>
  );
}

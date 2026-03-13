import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveToken } from "../utils/auth";

function Login() {
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
    const [form, setForm] = useState({ username: "", password: "" });
    const [msg, setMsg] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMsg("");

        try {
            const response = await fetch(`${BASEURL}/api/token/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });
            const data = await response.json();

            if (response.ok) {
                saveToken(data);
                setMsg("Login successful! Redirecting...");
                setTimeout(() => {
                    navigate("/");
                }, 1000);
            }
            else {
                setMsg(data.detail || "Login failed");
            }
        } catch (error) {
            setMsg("An error occurred. Please try again.");
            console.error("Login error:", error);
        }
    }

    return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6">
          Login
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full p-3 border rounded"
            required
          />

          <input
            name="password"
            type="password"
            value={form.phone}
            onChange={handleChange}
            placeholder="Password"
            className="w-full p-3 border rounded"
            required
          />

          <button className="w-full bg-blue-500 text-white p-3 rounded hover:bg-blue-600 transition">
            Login
          </button>
        </form>
        {msg && <p className="text-red-500 mt-4 text-center">{msg}</p>}
        <div className="text-sm mt-4">
            Don't have an account?{" "}
            <a href="/signup" className="text-blue-500 hover:underline">
                Sign Up
            </a>    
        </div>
      </div>
    </div>
  );
}

export default Login;
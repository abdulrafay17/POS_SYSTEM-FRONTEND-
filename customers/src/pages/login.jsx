import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();
  const role = 'cashier';

  async function login(data) {
    try {
      const response = await axios.post(`https://pos-sys-backend.vercel.app/api/auth/login/${role}`, data);
      console.log("Login response:", response.data);

      // save token
      localStorage.setItem("token", response.data.token);

      alert("Login successful!");

      // redirect to home
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.error || "Login failed");
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    login(data);
    e.target.reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label>Email</label>
            <input type="email" name="email" required className="w-full border p-2 rounded" />
          </div>
          <div>
            <label>Password</label>
            <input type="password" name="password" required className="w-full border p-2 rounded" />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-600 hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

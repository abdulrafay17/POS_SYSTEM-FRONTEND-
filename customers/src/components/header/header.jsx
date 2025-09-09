import { FaCalendarAlt } from "react-icons/fa";
import { dateFormat } from "../../assets/utils/utils";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Header({ search, setSearch }) {
  const [time, setTime] = useState(dateFormat());
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(dateFormat());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token"); // clear JWT
    navigate("/login"); // redirect to login
  };

  return (
    <>
      <header className="w-full h-[12vh] flex justify-evenly gap-4 items-center">
        <div className="flex w-1/3 h-20 items-center justify-between">
          <h1 className="text-5xl">
            <span className="text-blue-800">P</span>
            <span className="text-orange-300">O</span>
            <span className="text-gray-600">S</span>
          </h1>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            className="bg-stone-300 w-70 pl-2 rounded-lg h-12"
            placeholder="Search product or any order"
          />
        </div>
        <div className="flex w-1/2 justify-end gap-6 items-center">
          <h3 className="text-xl font-extralight flex items-center gap-2">
            <FaCalendarAlt />
            {time}
          </h3>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      </header>
    </>
  );
}

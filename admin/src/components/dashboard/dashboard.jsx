import React, { useEffect, useState } from 'react';
import { BiSolidBarChartAlt2 } from "react-icons/bi";
import DonutChart from './donutChart.jsx';
import { IoWallet } from "react-icons/io5";
import Chart from './chart.jsx';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [response, setResponse] = useState([]);
  const [bestDishes, setBestDishes] = useState([]);
  const [perDaySale, setPerDaySale] = useState([]);
  const [totalIncome, setTotalIncome] = useState();
  const [totalExpense, setTotalExpense] = useState(0);
  const [show, setShow] = useState(false);
  const [filter, setFilter] = useState("today"); // 👈 added
  const API_BASE_URL = "https://pos-sys-backend.vercel.app";

  useEffect(() => {
    async function adminData() {
      const result = await axios.get(`${API_BASE_URL}/api/admin/fordashboard?range=${filter}`);
      setResponse(result.data);
    }

    async function bestDishes() {
      const result = await axios.get(`${API_BASE_URL}/api/admin/bestdishes?range=${filter}`);
      const mapped = result.data.map(item => ({
        name: item.name,
        totalOrders: item.total_orders,
        images: item.image,
        price: item.price
      }));
      setBestDishes(mapped);
    }

    async function daySale() {
      const result = await axios.get(`${API_BASE_URL}/api/admin/perdaysale?range=${filter}`);
      const mapped = result.data.map(item=> ({
        dayName: item.day_name,
        totalSales: item.total_sales,
        tips: item.total_tips
      }))
      setPerDaySale(mapped);
    }

    daySale();
    adminData();
    bestDishes();
  }, [filter]); 
    console.log(perDaySale)

  function handleChange() {
    localStorage.removeItem('token');
    navigate('/login');
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Manager Dashboard</h1>
        <div className="space-x-2">
          {["today", "week", "month", "year"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded cursor-pointer ${filter === f ? "bg-orange-500 text-white" : "text-gray-500"}`}
            >
              {f === "today" ? "Today" : f === "week" ? "This Week" : f === "month" ? "This Month" : "This Year"}
            </button>
          ))}
          <button onClick={handleChange} className='px-4 py-2 bg-red-500 rounded cursor-pointer hover:bg-red-300 duration-75'>Logout</button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Total Income */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold">Total Income</h2>
          <div className="flex justify-center items-center" style={{ height: 250 }}>
            <DonutChart response={response} setTotalIncome={setTotalIncome} />
          </div>
        </div>

        {/* Total Balance */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold">Total Balance</h2>
          <div className="text-4xl font-bold text-green-500 text-center mt-4">${totalIncome - totalExpense}</div>
          <div className="mt-4 space-y-2">
            <div className="flex justify-left ">
              <div className='flex flex-col'>
                <span className="w-10 h-10 bg-black rounded-full mr-2 overflow-hidden flex justify-center items-center"><BiSolidBarChartAlt2 color='white' size={30} /></span>
                <span className='font-bold'>Total Income</span>
                <span className="text-lg font-bold">${totalIncome - totalExpense}</span>
              </div>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex justify-left ">
              <div className='flex flex-col'>
                <span className="w-10 h-10 bg-black rounded-full mr-2 overflow-hidden flex justify-center items-center"><IoWallet color="#f97316" size={30} /></span>
                <span className='font-bold'>Total Expense</span>
                <div className='flex gap-4'><span className="text-lg font-bold">${totalExpense}</span><button onClick={() => setShow(prev => !prev)} className='bg-orange-500 cursor-pointer text-black px-4 mb-2 rounded'>{show ? 'Done' : 'Edit'}</button></div>
                {show ? <input type='number' min={0} className="text-lg w-20 text-orange-500 border-2 border-orange-600 rounded-2xl pl-2 font-bold" value={totalExpense} onChange={(e) => setTotalExpense(e.target.value)} /> : null}
              </div>
            </div>
          </div>
        </div>

        {/* Daily Selling */}
        <div className="bg-white flex flex-col gap-20 p-4 rounded shadow">
          <h2 className="text-lg font-semibold">Daily Selling</h2>
          <div className="h-40 flex items-center justify-center">
            <Chart perDaySale={perDaySale} />
            <div className="text-gray-500">Chart Placeholder</div>
          </div>
        </div>

        {/* Best Dishes */}
        <div className="bg-white  p-4 rounded shadow shadow-amber-500">
          <h2 className="text-lg font-semibold">Best Dishes:</h2>
          <div className="space-y-4 mt-4">
            <div className='flex w-full justify-between'><h1>Dishes:</h1> <h1>Orders</h1></div>
            {bestDishes.map((items, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex font-bold">
                  <img src={items.images} alt="Dish" className="w-12 rounded h-12 mr-2" />
                  <div className='flex flex-col justify-center'>
                    <span>{items.name}</span>
                    <span className="text-orange-500">${items.price}</span>
                  </div>
                </div>
                <span className='text-black'>{items.totalOrders}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

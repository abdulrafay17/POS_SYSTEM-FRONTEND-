import axios from 'axios'
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PendingOrdersWithSidebar = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [response, setResponse] = useState([]);
  const navigate = useNavigate();
  const API_BASE_URL = "https://pos-sys-backend.vercel.app";

  // fetch orders
  async function getOrders() {
    const result = await axios.get(`${API_BASE_URL}/api/chef/chef`);
    const pd = result.data.filter(items => !items.done);
    setResponse(pd);
  }

  useEffect(() => {
    getOrders();
  }, []);

  // mark order done and refresh list
  async function orderDone(id) {
    await axios.patch(`${API_BASE_URL}/api/chef/orderdone/${id}`);
    setSelectedOrder(null);
    getOrders();
  }

  const handleOrderClick = (orderId) => {
    setSelectedOrder(orderId);
  };

  function handleLogout() {
    localStorage.removeItem('token');
    navigate("/login");
  }

  return (
    <div className="flex h-screen bg-gray-300">
      {/* Sidebar */}
      <aside className="w-1/3 overflow-y-auto bg-gray-200 shadow-md p-4">
        <h2 className="font-bold text-5xl mb-4">Pending Order</h2>
        <div className='flex w-full justify-between mb-5'>
          <h3 className="text-3xl text-gray-600 mb-2">All Orders</h3>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>

        {response?.map((item, id) => (
          <div
            key={id}
            className={`flex justify-between items-center p-2 mb-2 rounded cursor-pointer ${
              selectedOrder === item.order_id ? 'bg-orange-400' : 'bg-gray-50'
            }`}
            onClick={() => handleOrderClick(item.order_id)}
          >
            <div>
              <p className='font-bold text-lg'>Order #{item.order_id}</p>
              <p className="text-md text-gray-500">
                Table: {item.table_no}, Guest: {item.persons}
              </p>
            </div>
            <div className="flex w-20 flex-col justify-center items-center">
              <span className="text-gray-700">{item.total_amount}</span>
            </div>
          </div>
        ))}
      </aside>

      {/* Main Content */}
      <div className="w-3/4 p-4">
        {selectedOrder ? (
          <div className="bg-white shadow-md p-4 rounded">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Order #{selectedOrder}</h2>
              <span
                className={`px-2 py-1 rounded ${
                  response.find(o => o.order_id === selectedOrder)?.payment_method === 'cash'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}
              >
                {response.find(o => o.order_id === selectedOrder)?.payment_method}
              </span>
            </div>

            <h2 className="text-lg font-semibold mb-5">Details:</h2>
            <div className="grid grid-cols-4 gap-4 mb-4">
              <div><strong>Table No:</strong> {response.find(o => o.order_id === selectedOrder)?.table_no}</div>
              <div><strong>Guest:</strong> {response.find(o => o.order_id === selectedOrder)?.persons}</div>
              <div><strong>Amount:</strong> {response.find(o => o.order_id === selectedOrder)?.total_amount}</div>
              <div><strong>Payment:</strong> {response.find(o => o.order_id === selectedOrder)?.payment_method}</div>
            </div>

            <h3 className="text-md font-semibold mb-2">Products</h3>
            {response.find(o => o.order_id === selectedOrder)?.products.map((item, index) => (
              <div key={index} className="flex justify-between items-center p-2 mb-2 bg-gray-50 rounded">
                <div className="flex items-center space-x-2">
                  <div className="w-auto h-auto bg-gray-200">
                    <img className='rounded h-15 w-20' src={item.images} alt="" />
                  </div>
                  <span className='font-black text-lg'>{item.name} x {item.quantity}</span>
                </div>
                <span className="text-orange-500 font-bold">${item.price * item.quantity}</span>
              </div>
            ))}

            <button
              onClick={() => orderDone(selectedOrder)}
              className="mt-4 cursor-pointer w-full py-2 bg-blue-500 text-white rounded"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="text-center text-gray-500 mt-10">Select an order to view details</div>
        )}
      </div>
    </div>
  );
};

export default PendingOrdersWithSidebar;

import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react';

export default function Menu({setOrder, search}) {
  const [filterBtn, setFilterBtn] = useState('all');
  const pressed = 'scale-[0.8] bg-green-800 text-white duration-300';
  const [responseData, setResponseData] = useState([]);
  
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem("token"); // grab token saved after login
        const response = await axios.get("https://pos-sys-backend.vercel.app/api/customer/getproducts", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("Received products:", response.data);
        setResponseData(response.data);
      } catch (err) {
        console.error("Error fetching products:", err.response?.data || err.message);
      }
    };

    fetchProducts();
  }, []);


  const filteredProducts = responseData.filter((items)=>
    filterBtn === 'all' ? true : (items.type || '' ).toLowerCase().replace(' ', '-') === filterBtn).filter((items)=> (items.name || '').toLowerCase().includes(search.toLowerCase()));
  const filterStock = filteredProducts.filter(item=> item.stock === 'In Stock');
  console.log(filterStock)

  return (
    <>
      <div className="h-auto w-full">
        <div className="w-full h-[85%] flex flex-col items-center overflow-y-auto">
          <div name={'row1'} className='pl-3 py-5 w-full flex flex-wrap gap-5' >
            {filterStock.map((item, i) => {
              return (
                <div key={i} className='flex items-center justify-center'>
                  <div onClick={()=> setOrder(prev=> prev.some(orderItem=> orderItem.name === item.name) ? prev : [...prev, {...item, quantity: 1}])} name={'card'} className="w-50 h-auto bg-white rounded-lg shadow-lg overflow-hidden relative group">
                    <div className="h-30 bg-gray-800 flex items-center justify-center">
                      <img src={item.images} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col items-center bg-gray-300">
                      <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                      <div className="flex items-center mt-2">
                        <span className="text-sm text-gray-600">CATEGORY:</span>
                        <span className="text-sm text-yellow-600 mx-1">{item.category}</span>
                        <span className="text-red-500">🌶️🌶️</span>
                      </div>
                    </div>
                    {/* Hover effect to show "add" */}
                    <div className="cursor-pointer absolute inset-0 flex items-center justify-center bg-black/50  bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-white text-lg font-black">ADD +</span>
                    </div>
                  </div>
                </div>
            )})}

          </div>
        </div>

      
        <div className="relative w-full h-[15%] flex justify-around items-center">
          
          <button onClick={() => setFilterBtn("all")} className={`relative ${filterBtn === 'all' && pressed } cursor-pointer bg-gray-300 z-10 py-2 px-6 rounded`}>ALL</button>
          <button onClick={() => setFilterBtn("starters")} className={`relative ${filterBtn === 'starters' && pressed } cursor-pointer z-10 bg-gray-300 text-gray-600 py-2 px-6 rounded`}>STARTER</button>
          <button onClick={() => setFilterBtn("main-course")} className={`relative ${filterBtn === 'main-course' && pressed } cursor-pointer z-10 bg-gray-300 text-gray-600 py-2 px-6 rounded`}>MAIN COURSE</button>
          <button onClick={() => setFilterBtn("drinks")} className={`relative ${filterBtn === 'drinks' && pressed } cursor-pointer z-10 bg-gray-300 text-gray-600 py-2 px-6 rounded`}>DRINKS</button>
          <button onClick={() => setFilterBtn("desserts")} className={`relative ${filterBtn === 'desserts' && pressed } cursor-pointer z-10 bg-gray-300 text-gray-600 py-2 px-6 rounded`}>DESSERTS</button>
        
        </div>
      </div>
    </>
  )
}

import { useEffect } from "react";
import { FaUserFriends } from "react-icons/fa";
import { MdTableRestaurant, MdFastfood } from "react-icons/md";
import { orderNumber, subTotal, serviceCharges, total } from "../../assets/utils/utils";

export default function RightSidebar({ order, setOrder, setMenuToggle,selectedTable, setTotals, totals, persons }) {
  
 
  useEffect(() => {
    const sub = subTotal(order);
    const service = serviceCharges(sub);
    const tot = total(sub, service);

    setTotals({
      subTotal: sub,
      serviceCharges: service,
      total: tot,
    });
  }, [order, setTotals]);

  

  return (
    <>
      {order.length > 0 ? (
        <>
          <div className="flex justify-between items-center">
            <span className="text-gray-600 text-2xl">ORDER #</span>
            <span className="font-semibold text-2xl">{orderNumber()}-1</span>
          </div>

          {/* Order Details */}
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-2">
              <FaUserFriends /> GUEST: <span className="text-orange-600 text-2xl font-bold">{persons}</span>
            </span>
            <span className="flex items-center gap-2 text-gray-600">
              <MdTableRestaurant /> TABLE: <span className="text-orange-600 text-2xl font-bold">{selectedTable}</span>
            </span>
          </div>

          <div className="border-t border-gray-800"></div>
          <div className="space-y-4">
            {order.map((items, index) => (
              <div key={index} className="flex justify-between items-center bg-gray-100 p-2 rounded">
                <div className="flex">
                  <img
                    src={items.images}
                    alt={items.name}
                    className="h-20 w-30 rounded-lg object-cover"
                  />
                  <div className="flex flex-col justify-around">
                    <span>{items.name}</span>
                    <span className="font-bold">${items.price}</span>
                  </div>
                </div>
                <div className="flex flex-col justify-around gap-5">
                  <span>QTY</span>
                  <input
                    type="number"
                    className="w-10 bg-stone-600 text-white rounded font-bold text-center"
                    defaultValue={1}
                    min={1}
                    onChange={e =>
                      setOrder(prev =>
                        prev.map((o, i) =>
                          i === index ? { ...o, quantity: +e.target.value } : o
                        )
                      )
                    }
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="border-t border-gray-200 flex justify-between h-full"></div>
          <div className="space-y-2 mt-3 border-dashed border-2 rounded-lg border-black">
            <div className="flex justify-between">
              <span className="pl-3">SUBTOTAL</span>
              <span className="pr-3">$ {totals.subTotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="pl-3">SERVICE CHARGE 10%</span>
              <span className="pr-3">$ {totals.serviceCharges}</span>
            </div>
            <div className="flex justify-between font-bold">
              <span className="pl-3">TOTAL</span>
              <span className="pr-3">${totals.total}</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-3">
            <button className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer">
              CANCEL ORDER
            </button>
            <button
              onClick={() => setMenuToggle("payment")}
              className="bg-green-500 text-white px-4 py-2 rounded cursor-pointer"
            >
              SEND ORDER
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <span className="text-gray-600 text-2xl">ORDER #</span>
            <span className="font-semibold text-2xl"></span>
          </div>
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-2">
              <FaUserFriends /> GUESS: <span className="text-orange-600 text-2xl font-bold">{persons}</span>
            </span>
            <span className="flex items-center gap-2 text-gray-600">
              <MdTableRestaurant /> TABLE:<span className="text-orange-600 text-2xl font-bold">{selectedTable}</span>
            </span>
          </div>
          <div className="h-full w-auto rounded-lg flex items-center justify-center">
            <MdFastfood size={102} />
          </div>
        </>
      )}
    </>
  );
}

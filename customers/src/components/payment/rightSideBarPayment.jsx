import { useEffect, useState } from "react";

export default function RightSidebarPayment({sendOrder, totals, selectedTable, setTotals, persons, setSelectedTable, setPersons, order, setPaymentMethod, paymentMethod, setVisible, setOrder }) {
  const [tip, setTip] = useState(0);
  const [cashReceived, setCashReceived] = useState(null);
  const pressed = 'scale-[0.8] bg-green-800 text-white duration-300';
  const canPay = selectedTable && persons && paymentMethod && order.length > 0;

  function ifs() {
    
    if (!selectedTable) {
      alert("Table is missing");
      return;
    }
    if (!persons) {
      alert("Guests count is missing");
      return;
    }
    if (!paymentMethod) {
      alert("Payment method is missing");
      return;
    }
    if (!order || order.length === 0) {
      alert("Order is missing");
      return;
    } 
  }

  const cashReturned = (Number(cashReceived) || 0) - totals.total;

  useEffect(() => {
  const subTotal = order.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const serviceCharges = subTotal * 0.1;
  const tips = tip;
  const totalPrice = Number(subTotal + serviceCharges + tips);
  

  setTotals({
    subTotal,
    serviceCharges,
    tips,
    total: totalPrice
  });
  }, [order, tip]);

  return (
    <div className="h-full rounded-lg shadow-md p-4">
      <div className="flex flex-col justify-between mb-4">
        <div className="flex">
          <h2 className="text-2xl font-semibold text-gray-700">
            PAYABLE AMOUNT
          </h2>
        </div>

        <div className="text-sm flex items-center border-b-2 justify-between text-gray-600">
          <p className="text-2xl font-light text-orange-500">${totals.total}</p>
          <h1>👥 GUESTS: {persons}</h1>
        </div>
      </div>

      <div className="mb-4 w-full flex justify-between items-center">
        <p className="text-sm text-gray-600 mb-2">ADD TIP</p>
        <div className="flex justify-center gap-1">
          <button onClick={()=> setTip(0)} value={0} className="bg-gray-200 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-300">
            $0
          </button>
          <button onClick={()=> setTip(5)}  value={5} className="bg-gray-200 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-300">
            $5
          </button>
          <button onClick={()=> setTip(10)}  value={10} className="bg-gray-200 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-300">
            $10
          </button>
          <button onClick={()=> setTip(15)}  value={15} className="bg-gray-200 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-300">
            $15
          </button>
        </div>
      </div>

      <div className="mb-4 flex justify-center space-x-2">
        <button onClick={()=> setPaymentMethod('cash')} className={`bg-gray-200 px-4 py-2 rounded-lg text-gray-700 ${paymentMethod === 'cash' ? pressed : ''} flex flex-col items-center`}>
          <span className="mr-2">💵</span> CASH
        </button>
        <button onClick={()=> setPaymentMethod('card')} className={`bg-gray-200 px-4 py-2 rounded-lg text-gray-700 ${paymentMethod === 'card' ? pressed : ''} flex flex-col items-center`}>
          <span className="mr-2">💳</span> CARD
        </button>
      </div>

      <div className="mb-4 border-y-2 border-dashed flex flex-col items-center justify-center">
        <div className="bg-teal-100 p-2 rounded-lg flex justify-between items-center">
          <span className="text-gray-700 text-md font-bold mr-2">
            ADD AMOUNT PAYED
          </span>
          <input
            type="number"
            className="w-1/3  text-center border-b font-black text-3xl border-gray-300 focus:outline-none "
            value={cashReceived === null ? 0 : cashReceived}
            onChange={(e) => setCashReceived(e.target.value)}
          />
        </div>
        <p className="text-right mt-2 text-lg font-bold text-gray-800">
          Cash Returned: ${cashReturned > 0 ? cashReturned : 0}
        </p>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-gray-700">
          <span>SUBTOTAL</span>
          <span>${totals.subTotal}</span>
        </div>
        <div className="flex justify-between text-gray-700">
          <span>TIPS</span>
          <span>${tip}</span>
        </div>
        <div className="flex justify-between text-gray-700">
          <span>SERVICE CHARGE 10%</span>
          <span>${totals.serviceCharges}</span>
        </div>
      </div>

      <div className="flex justify-between text-xl font-bold mb-4">
        <span>TOTAL</span>
        <span>${totals.total}</span>
      </div>

      <button onClick={async()=> { { ifs(); if(!canPay) return; setVisible(true); await sendOrder(); await new Promise(r => setTimeout(r, 1600)); setOrder([]); {!order ? setCashReceived(null) : null} ; setSelectedTable(''); setPersons(0); setTip(0)}}} className="w-full bg-teal-500 text-white py-3 rounded-lg font-bold hover:bg-teal-600 transition-colors">
        PAY NOW
      </button>
    </div>
  );
}

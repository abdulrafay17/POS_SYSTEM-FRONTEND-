

export default function Payment({order, setOrder, setMenuToggle}) {

    return(
        <>
            <div className="container flex flex-col h-full justify-between mx-auto p-4">
                <table className="w-full bg-gray-100 rounded-lg shadow-md">
                    <thead className="rounded-lg bg-gray-300">
                    <tr className=" text-gray-700">
                        <th className="p-2 rounded-tl-lg text-left">ITEM</th>
                        <th className="p-2 text-center">PRICE</th>
                        <th className="p-2 text-center">QTY</th>
                        <th className="p-2 rounded-tr-lg text-right">SUBTOTAL</th>
                    </tr>
                    </thead>
                    <tbody>
                    {order.map((items, index)=> (
                        <tr key={index} className={`${index === order.length - 1 ? 'border-none' : 'border-b'}`}>
                        <td className="p-2 text-gray-800">{items.name} ({items.type})</td>
                        <td className="p-2 text-center text-gray-800">${items.price}</td>
                        <td className="p-2 text-center text-gray-800">{items.quantity}</td>
                        <td className="p-2 text-right text-gray-800 flex justify-end items-center">
                        ${items.price * items.quantity}
                        <span onClick={()=> setOrder(prev=> prev.filter((_, i)=> i !== index))} className="text-red-500 ml-2 cursor-pointer">✖</span>
                        </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
                <button onClick={()=> {setOrder([]); setMenuToggle('menu')}} className="w-full bg-red-500 text-white py-3 rounded-lg mt-4 font-bold hover:bg-red-600 transition-colors">
                    CANCEL ORDER
                </button>
            </div>
        </>
    )
}
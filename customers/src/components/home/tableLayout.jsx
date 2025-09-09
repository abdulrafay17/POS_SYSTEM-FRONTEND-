import Table from "./table.jsx";
import { FaUserFriends } from "react-icons/fa";  // multiple guests
import { MdTableRestaurant } from "react-icons/md"; // dining-table style

export default function TableLayout({floor, setFloor,setPersons, persons, orderOpen, setMenuToggle, setOrder, order, setSelectedTable, selectedTable}) {

    return (
        <>
            <div className="h-auto w-full">
                    <header className="flex items-center mx-auto justify-between w-[80%] h-15">
                        <h1 className="text-2xl">TABLE LIST</h1>
                        <div className="relative flex w-auto h-auto gap-10 bg-orange-300 text-black py-1 px-3 rounded overflow-hidden">
                            <span className={`absolute top-1 bottom-1 w-[40%] bg-white rounded transition-transform duration-300`}style={{transform: floor === "floor1" ? "translateX(0%)" : "translateX(130%)",}}></span>
                            <button onClick={()=> setFloor('floor1')} className={`cursor-pointer ${floor === 'floor1' ? 'text-black z-10' : ''}  py-2 px-6 rounded`}>
                                First Floor
                            </button>
                            <button onClick={()=> setFloor('floor2')} className={`text-stone-600 ${floor === 'floor2' ? 'text-black z-10' : ''}  py-2 px-6 rounded cursor-pointer`}>
                                Second Floor
                            </button>
                        </div>
                    </header>
                    <div className="w-full h-[68vh] flex flex-col justify-between">
                        <Table selectedTable={selectedTable} setSelectedTable={setSelectedTable} persons={persons} setPersons={setPersons} setFloor={setFloor} floor={floor} order={order} setOrder={setOrder} />
                    </div>
                    <div className="w-full h-auto flex justify-between items-center">
                        <article className="flex gap-4">
                            <h3 className="flex items-center gap-2"><MdTableRestaurant /> TABLE: {selectedTable}</h3>
                            <h3 className="flex items-center gap-2"><FaUserFriends /> GUESS: {persons}</h3>
                        </article>
                        <button onClick={()=> setMenuToggle('menu')} className={`bg-green-800 cursor-pointer text-white py-2 px-6 rounded ${orderOpen === true ? 'mr-12' : 'mr-12'}`}>SELECT AND CONTINUE</button>
                    </div>
                </div>
        </>
    )
}
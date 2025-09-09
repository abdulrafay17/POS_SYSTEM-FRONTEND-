
    import { FaHamburger, FaTachometerAlt, FaUserCog } from "react-icons/fa";

    export default function LeftSidebar({ sections, setSections }) {

        return (
            <>
            <div className="w-[5%] h-auto bg-gray-800 flex flex-col items-center py-4">
                <a href="/"><div className="mb-6 text-orange-500">
                    <FaUserCog size={45} />
                </div></a>
                <div className="flex flex-col justify-evenly gap-10 h-full items-center space-y-6">
                    <button onClick={()=> setSections('dashboard')} className="text-gray-400 hover:text-white">
                    <FaTachometerAlt size={30} />
                    </button>
                    <button onClick={()=> setSections('products')} className="text-gray-400 hover:text-white ">
                    <FaHamburger size={30}/>
                    </button>
                </div>
            </div>
            </>
        )
    }
import { FaHome } from "react-icons/fa"
import { MdDescription } from "react-icons/md";
import { FaWallet } from "react-icons/fa";
import { BsGrid } from "react-icons/bs";    

export default function LeftSideBar({orderOpen, setOrderOpen, setMenuToggle, menuToggle}) {

    return (
        <>
            <aside className="h-auto w-36 flex flex-col justify-around">
                <h3><a href="#" onClick={()=> setMenuToggle('home')} className={`flex flex-col items-center ${menuToggle === 'home' ? 'text-orange-300' : ''}`}><FaHome className={`${menuToggle === 'home' ? 'text-blue-900' : '' } `}/>Home</a></h3>
                <h3><a href="#" onClick={()=> setMenuToggle('menu')} className={`flex flex-col items-center ${menuToggle === 'menu' ? 'text-orange-300' : ''}`}><MdDescription className={`${menuToggle === 'menu' ? 'text-blue-900' : '' } `} />MENU</a></h3>
                <h3><a href="#" onClick={()=> setMenuToggle('payment')} className={`flex flex-col items-center ${menuToggle === 'payment' ? 'text-orange-300' : ''}`}><FaWallet className={`${menuToggle === 'payment' ? 'text-blue-900' : '' } `} />PAYMENT</a></h3>
                <h3><a href="#" onClick={()=> setOrderOpen(prev=> !prev)} className={`flex flex-col items-center ${orderOpen ? 'text-orange-300' : ''}`}><BsGrid className={`text-2xl ${orderOpen ? 'text-blue-900' : '' } `} />ORDER</a></h3>
                <h3><a href="#" className="flex flex-col items-center"><FaHome />SETTINGS</a></h3>
            </aside>
        </>
    )
}
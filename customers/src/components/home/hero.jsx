
import TableLayout from "./tableLayout.jsx";
import { useEffect, useState } from "react";
import LeftSideBar from "./leftsidebar.jsx";
import RightSidebar from "./rightsidebar.jsx";
import Menu from "../Menu/menu.jsx";
import Payment from "../payment/payment.jsx";
import RightSidebarPayment from "../payment/rightSideBarPayment.jsx";
import { dateFormat } from "../../assets/utils/utils.js";
import axios from "axios";

export default function Hero({search, setVisible, onsendData}) {

    const [orderOpen, setOrderOpen] = useState(true);
    const [paymentMethod, setPaymentMethod] = useState('')
    const [floor, setFloor] = useState('floor1');
    const [menuToggle, setMenuToggle] = useState('home');
    const [order, setOrder] = useState([]);
    const [total, setTotal] = useState({
        subTotal: 0,
        tips: 0,
        serviceCharges: 0,
        total: 0
    })

    const [selectedTable, setSelectedTable] = useState('');
    const [persons, setPersons] = useState(0);

    let content;
    if (menuToggle === 'menu') {
        content = <Menu setOrder={setOrder} search={search} />;
    } else if (menuToggle === 'payment') {
        content = <Payment order={order} setOrder={setOrder} setMenuToggle={setMenuToggle} />
    } 
    else {
        content = (
            <TableLayout 
            floor={floor} 
            setFloor={setFloor} 
            setMenuToggle={setMenuToggle} 
            orderOpen={orderOpen} 
            setOrder={setOrder}
            order={order}
            setSelectedTable={setSelectedTable}
            selectedTable={selectedTable}
            setPersons={setPersons}
            persons={persons}
        />
        );
    }

    
        const data = {
        date: dateFormat(),
        table: selectedTable,
        persons: persons,
        paymentMethod: paymentMethod,
        tips: total.tips,
        servicecharges: total.serviceCharges,
        totalAmount: total.total,
        order: order,
    };


    async function sendOrder() {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.post("https://pos-sys-backend.vercel.app/api/customer/sendproduct", order.length > 0 ? data : null,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                }
            );
            
        console.log("Order response:", response.data);
        alert("Order placed successfully!");
        } catch (error) {
            console.error("Error sending order:", error.response?.data || error.message);
            alert(error.response?.data?.error || "Failed to send order");
        }
    }
        
    
    useEffect(() => {
    onsendData(total.total);
    }, [total.total]);


    return (
        <>
            <div className="flex justify-between h-[88vh] w-full overflow-x-hidden">
                <LeftSideBar menuToggle={menuToggle} orderOpen={orderOpen} setOrderOpen={setOrderOpen} setMenuToggle={setMenuToggle} />
                {content}

                <aside  className={`h-full rounded bg-stone-100 overflow-y-auto flex flex-col transition-all duration-400 mr-3 ${orderOpen ? "w-1/3" : "w-0 overflow-hidden"}`}>
                    {orderOpen ? 
                    <>  
                        { menuToggle === 'payment' ? <RightSidebarPayment setSelectedTable={setSelectedTable} setPersons={setPersons} sendOrder={sendOrder} setOrder={setOrder} setVisible={setVisible} setPaymentMethod={setPaymentMethod} paymentMethod={paymentMethod} persons={persons} selectedTable={selectedTable} setTotals={setTotal} totals={total} order={order} /> : <RightSidebar persons={persons} selectedTable={selectedTable} totals={total} setTotals={setTotal} setMenuToggle={setMenuToggle} order={order} setOrder={setOrder} />}
                    </> 
                    : ''}
                </aside>
            </div>
        </>
    )
}
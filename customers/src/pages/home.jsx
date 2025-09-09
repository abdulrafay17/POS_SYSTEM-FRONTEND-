import { useState } from "react";
import Header from "../components/header/header.jsx";
import Hero from "../components/home/hero";
import PaymentSuccess from "../components/paymentsuccess.jsx";

export default function Home() {
  const [search, setSearch] = useState("");
  const [visible, setVisible] = useState(false);
  const [amount, setamount] = useState(false);
  function total(value) {
      setamount(value);
  }  

  return (
    <>
      <div>
        <Header search={search} setSearch={setSearch} />
        <Hero search={search} setVisible={setVisible} onsendData={total}/>

        <PaymentSuccess
          visible={visible}
          setVisible={setVisible}
          amount={amount}
        />
      </div>
    </>
  );
}

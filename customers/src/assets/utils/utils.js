
export function dateFormat() {

    const date = new Date();
    const month = date.toLocaleString("en-US", { month: "long" });
    let day = date.getDate();
    if (day > 3) {
        day = day+'th'
    } else if (day === 1) {
        day = day+'st'
    } else if (day === 2) {
        day = day+'nd'
    } else if (day === 3) {
        day = day+'rd'
    }

    const year = date.getFullYear();

    let time = date.getHours();
    const ampm = time >= 12 ? "PM" : "AM";
    time = time % 12 || 12;

    let getminute = date.getMinutes();
    if (getminute < 10) {
        getminute = `0${date.getMinutes()}`
    }

    const seconds = date.getSeconds();
    
    return `${month} ${day} ${year}, ${time}:${getminute}:${seconds} ${ampm}`;
}

export function orderNumber() {

    const today = new Date();
    const formatted = today.toISOString().slice(0,10).replace(/-/g, '');

    return formatted;
}

export function subTotal(price) {

    const subTotal = price.reduce((oldPrice, item)=> oldPrice + (item.price * item.quantity) ,0);
    return subTotal;
}   

export function serviceCharges(price) {

    const service = price * 0.1;
    return service;
}

export function total(service, price) {

    const total = service + price;
    return total;
}
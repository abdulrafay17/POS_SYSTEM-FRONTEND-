
export function totalIncome(value) {

    const data = value.reduce((sum, amount)=> sum + Number(amount) ,0)
    return data;
}
function calcNetFee(months,monthlyFee,discountPersent){
    let totalFee=months*monthlyFee;
    let discount= totalFee * discountPersent/100;
    let netFee = totalFee-discount;
        return netFee;
}
console.log(calcNetFee(6,1800,10))
console.log(calcNetFee(3,2200,0))


const lateFee = function(days){
    if(days<=5){
        fee =days*50;
    }
    else{
        fee = (5*50) + (days-5)*100;
    }
    return fee;
}
console.log(lateFee(3));
console.log(lateFee(5));
console.log(lateFee(8));


const formatRupees =amount=>  "₹" + amount.toLocaleString("en-IN");
console.log(formatRupees(950))
console.log(formatRupees(9720))
console.log(formatRupees(125000))


function buildReceipt(name, months, monthlyFee, discountPercent, lateDays) {
    const fee = calcNetFee(months, monthlyFee, discountPercent);
    const late = lateFee(lateDays);
    const total = fee + late;
    return `${name} | Fee ${formatRupees(fee)} | Late ${formatRupees(late)} | Total ${formatRupees(total)}`;
}
console.log(buildReceipt("Aarav", 6, 1800, 10, 3));
console.log(buildReceipt("ashav", 3, 2200, 0, 0));
console.log(buildReceipt("sneha", 5, 2000, 5, 2));
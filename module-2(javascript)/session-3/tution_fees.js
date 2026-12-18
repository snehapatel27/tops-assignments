let monthlyFee = 1800;
let months = 6;

let totalFee = monthlyFee * months;

let discount = (totalFee * 10) / 100;


let lateDays = 4;
let lateFee = lateDays * 50;

let netPayable = totalFee - discount + lateFee;
console.log("Total Fee:", totalFee);
console.log("Discount:", discount);
console.log("Late Fee:", lateFee);
console.log("Net Payable:", netPayable);

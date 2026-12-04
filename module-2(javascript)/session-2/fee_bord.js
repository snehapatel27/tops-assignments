const institutename = "tops ";
let student_name = "sneha";
let batch_name = "morning";
let Monthly_Fee = 1800;
let paid = "true";
console.log("institute_name :", institutename);
console.log("student name : ", student_name);
console.log("A Monthly Fee is :", Monthly_Fee);
console.log("batch name : ", batch_name);
console.log("paid status :", paid);


//task-2

var batchCode = "M9";
let seatNo = 12;
let monthlyFee =2000;
let instituteName ="X";
console.log("batchCode is:",batchCode);
console.log(typeof(batchCode));
console.log("seatNo is:",seatNo);
console.log(typeof(seatNo));
console.log("monthlyFee is",monthlyFee);
console.log(typeof(monthlyFee));
console.log("instituteName is",instituteName);
console.log(typeof(instituteName));



//task-3

let feeB = monthlyFee;

feeB = 2500;

console.log("primitive copy");
console.log("monthlyFee:", monthlyFee);
console.log("feeB:", feeB);


// Reference Copy
const student1 = {
    name: "Aarav",
    fee: 1800
};

const student2 = student1;

student2.fee = 2200;

console.log("reference copy");
console.log("student1.fee:", student1.fee);
console.log("student2.fee:", student2.fee)


//task-4

let feeStatus = 1800;

console.log(feeStatus);
console.log(typeof feeStatus);

feeStatus = "1800";

console.log(feeStatus);
console.log(typeof feeStatus);

feeStatus = false;

console.log(feeStatus);
console.log(typeof feeStatus);
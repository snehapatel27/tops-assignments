let canWriteTest;
let attendancePercent;
let feePaid;
let hasPermission;

//student1
attendancePercent = 80;
feePaid = true;
hasPermission = false;
canWriteTest =
  (attendancePercent >= 75 && feePaid === true) || hasPermission === true;
console.log("student 1:", canWriteTest);

//student2
attendancePercent = 70;
feePaid = false;
hasPermission = true;
canWriteTest =
  (attendancePercent >= 75 && feePaid === true) || hasPermission === true;
console.log("Student 2:", canWriteTest);

// Student3
attendancePercent = 60;
feePaid = true;
hasPermission = false;
canWriteTest =
  (attendancePercent >= 75 && feePaid === true) || hasPermission === true;
console.log("Student 3:", canWriteTest);

//fee band label
let fee;
fee = 1200;
fee = 1800;
fee = 2500;
fee = 3000;
let feeBand;

if (fee < 1500) {
  feeBand = "Basic";
} else if (fee >= 1500 && fee <= 2500) {
  feeBand = "Standard";
} else {
  feeBand = "Premium";
}

let status = true;
let paymentStatus = status ? "Paid" : "Due";
console.log("Fee Band:", feeBand);
console.log("Payment Status:", paymentStatus);

//truthly falsy value

console.log(0 ? "truthy" : "falsy");
console.log("" ? "truthy" : "falsy");
console.log("0" ? "truthy" : "falsy");
console.log(null ? "truthy" : "falsy");
console.log(undefined ? "truthy" : "falsy");
console.log(NaN ? "truthy" : "falsy");
console.log([] ? "truthy" : "falsy");
console.log("Aarav" ? "truthy" : "falsy");

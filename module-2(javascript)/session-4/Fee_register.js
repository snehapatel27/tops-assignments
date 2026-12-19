let fees=[1800, 2200, 1500, 2500, 1800, 3000, 1200, 2000]
let total=0;
for(let i=0;i<fees.length;i++){
    console.log(`student${i+1}:${fees[i]}`);

    total=total+fees[i];
    console.log("Total Fees: " + total);
}

let due = 16000;

while (due > 0) {
    due = Math.max(due - 3000, 0);

    console.log(due);
}

let attempt=1;

do{
    if(attempt===3){
        console.log(`attempt${attempt}:paid`);
    }
    else{
         console.log(`attempt${attempt}:failed`);
    }
        attempt++;

}while(attempt<=5 && attempt<=3);



 attempt = 1;

do {
    if (attempt === 7) {
        console.log(`Attempt ${attempt}: paid`);
    } else {
        console.log(`Attempt ${attempt}: failed`);
    }

    attempt++;

} while (attempt <= 5 && attempt <= 7);



 fees = [1800, 2200, 1500, 2500, 1800, 3000, 1200, 2000];

// for...of loop

console.log("Using for...of");

let student = 1;

for (let fee of fees) {

    if (fee < 1500) {
        student++;
        continue;
    }

    console.log(`Student ${student}: ₹${fee}`);

    student++;
}


// forEach loop

console.log("Using forEach");

fees.forEach((fee, i) => {

    if (fee < 1500) {
        return;
    }

    console.log(`Student ${i + 1}: ₹${fee}`);

});
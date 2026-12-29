
console.log("Canteen Token Board Started");

// Get HTML elements
const status = document.getElementById("status");
const button = document.getElementById("orderBtn");

// Token number
let tokenNumber = 42;


// TASK 1: setTimeout()

status.innerText = "Preparing your Masala Dosa...";

console.log("Order placed");

setTimeout(function () {
    status.innerText = "Token 42: Masala Dosa is ready";
}, 2000);


// TASK 2: Callback

function prepareStage(stageName, callback) {

    setTimeout(function () {

        status.innerText = stageName;

        callback();

    }, 1000);
}

function runWithCallbacks() {

    prepareStage("Cooking", function () {

        prepareStage("Packing", function () {

            prepareStage("Ready", function () {

                console.log("Callback stages completed");

            });

        });

    });

}


// TASK 3: Promise

function wait(ms) {

    return new Promise(resolve => setTimeout(resolve, ms));

}

function runWithPromises() {

    wait(1000)

        .then(function () {

            status.innerText = "Cooking";

            return wait(1000);

        })

        .then(function () {

            status.innerText = "Packing";

            return wait(1000);

        })

        .then(function () {

            status.innerText = "Ready";

        });

}


// TASK 4: Async / Await

async function runOrder() {

    // Disable button
    button.disabled = true;

    // Current token
    let currentToken = tokenNumber;

    // First stage
    status.innerText = "Token " + currentToken + ": Cooking...";

    await wait(1000);

    // Second stage
    status.innerText = "Token " + currentToken + ": Packing...";

    await wait(1000);

    // Third stage
    status.innerText = "Token " + currentToken + ": Masala Dosa is ready";

    // Increase token number
    tokenNumber++;

    // Enable button
    button.disabled = false;

}


// Button click event
button.addEventListener("click", runOrder);

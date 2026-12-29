
console.log("JavaScript Connected Successfully");


// 1. Default Items

let defaultItems = [
    { name: "Rice", unit: "1 kg", price: 60, stock: 10 },
    { name: "Toor Dal", unit: "1 kg", price: 165, stock: 4 },
    { name: "Wheat", unit: "1 kg", price: 40, stock: 15 },
    { name: "Sugar", unit: "1 kg", price: 45, stock: 3 },
    { name: "Oil", unit: "1 L", price: 150, stock: 8 },
    { name: "Salt", unit: "1 kg", price: 25, stock: 2 }
];


// 2. Load Data from Local Storage

let savedItems = localStorage.getItem("kiranaItems");

let items = savedItems !== null
    ? JSON.parse(savedItems)
    : [...defaultItems];


// 3. Save Items

const saveItems = () => {

    localStorage.setItem("kiranaItems", JSON.stringify(items));

};


// 4. Show JSON Data

const showJSON = () => {

    document.getElementById("jsonView").textContent =
        JSON.stringify(items, null, 2);

};


// 5. Build Card using Destructuring

const buildCard = ({ name, unit, price, stock }) => {

    let stockTag = stock < 5
        ? `<span class="badge bg-danger">Low Stock</span>`
        : `<span class="badge bg-success">In Stock</span>`;

    let index = items.findIndex(item => item.name === name);

    return `
        <div class="col-md-6 col-lg-4">

            <div class="card shadow-sm h-100">

                <div class="card-body">

                    <h5 class="card-title">${name}</h5>

                    <p class="card-text">Unit: ${unit}</p>

                    <p class="card-text">Price: ₹${price}</p>

                    <p class="card-text">Stock: ${stock}</p>

                    ${stockTag}

                    <div class="mt-3">

                        <button class="btn btn-primary btn-sm"
                            onclick="updateStock(${index})">
                            Update Stock
                        </button>

                        <button class="btn btn-warning btn-sm"
                            onclick="updatePrice(${index})">
                            Update Price
                        </button>

                        <button class="btn btn-danger btn-sm"
                            onclick="removeItem(${index})">
                            Remove
                        </button>

                    </div>

                </div>

            </div>

        </div>
    `;
};


// 6. Render Items

const renderItems = () => {

    let itemList = document.getElementById("itemList");

    itemList.innerHTML = items.map(item => buildCard(item)).join("");

    showJSON();

    showBasketTotal();

};


// 7. Add Item using Default Parameters

const addItem = (name, price, unit = "1 kg", shelf = 10) => {

    let newItem = {
        name: name,
        unit: unit,
        price: price,
        stock: shelf
    };

    items = [...items, newItem];

    saveItems();

    renderItems();

};


// 8. Add Item using Form

document.getElementById("addBtn").addEventListener("click", () => {

    let name = document.getElementById("itemName").value.trim();

    let priceValue = document.getElementById("itemPrice").value;

    let unitValue = document.getElementById("itemUnit").value.trim();

    let stockValue = document.getElementById("itemStock").value;

    let price = Number(priceValue);

    let unit = unitValue === "" ? "1 kg" : unitValue;

    let stock = stockValue === "" ? 10 : Number(stockValue);

    if (
        name === "" ||
        priceValue === "" ||
        price <= 0 ||
        !Number.isInteger(stock) ||
        stock < 0
    ) {

        alert("Please enter valid details");

        return;
    }

    addItem(name, price, unit, stock);

    document.getElementById("itemName").value = "";
    document.getElementById("itemPrice").value = "";
    document.getElementById("itemUnit").value = "";
    document.getElementById("itemStock").value = "";

});


// 9. Remove Item

const removeItem = (index) => {

    items = items.filter((item, i) => i !== index);

    saveItems();

    renderItems();

};


// 10. Update Stock

const updateStock = (index) => {

    let newStock = prompt("Enter new stock:");

    if (newStock === null || newStock.trim() === "") {
        return;
    }

    let stock = Number(newStock);

    if (!Number.isInteger(stock) || stock < 0) {

        alert("Enter valid stock");

        return;
    }

    items = items.map((item, i) => {

        if (i === index) {

            return { ...item, stock: stock };

        }

        return item;

    });

    saveItems();

    renderItems();

};


// 11. Update Price using for...of

const updatePrice = (index) => {

    let newPrice = Number(prompt("Enter new price:"));

    if (!Number.isFinite(newPrice) || newPrice <= 0) {

        alert("Enter valid price");

        return;
    }

    let updatedItems = [];

    for (let item of items) {

        if (items.indexOf(item) === index) {

            updatedItems.push({
                ...item,
                price: newPrice
            });

        } else {

            updatedItems.push(item);

        }

    }

    items = updatedItems;

    saveItems();

    renderItems();

};


// 12. Basket Total using Rest Parameter

const basketTotal = (...prices) => {

    let total = 0;

    for (let price of prices) {

        total += price;

    }

    return total;

};


// 13. Show Basket Total using Spread Operator

const showBasketTotal = () => {

    let firstThreePrices = items
        .slice(0, 3)
        .map(item => item.price);

    let total = basketTotal(...firstThreePrices);

    document.getElementById("basketTotal").textContent =
        `Basket total: ₹${total}`;

};


// 14. Assignment Function Calls (Only Once)

if (savedItems === null) {

    addItem("Sugar", 48);

    addItem("Atta", 420, "5 kg", 3);

}


// 15. Reset Prices

document.getElementById("resetBtn").addEventListener("click", () => {

    let confirmReset = confirm("Are you sure you want to reset?");

    if (confirmReset) {

        localStorage.removeItem("kiranaItems");

        items = [...defaultItems];

        renderItems();

    }

});


// 16. Initial Display

renderItems();


// 17. Check Default Items

console.log("Default Items:", defaultItems);

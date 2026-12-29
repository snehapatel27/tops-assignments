
// Default Items
let defaultItems = [
    { name: "Rice", price: 60, stock: 10 },
    { name: "Toor Dal", price: 165, stock: 4 },
    { name: "Wheat", price: 40, stock: 15 },
    { name: "Sugar", price: 45, stock: 3 },
    { name: "Oil", price: 150, stock: 8 },
    { name: "Salt", price: 25, stock: 2 }
];

// Load Data from Local Storage
let savedItems = localStorage.getItem("kiranaItems");

let items = savedItems !== null
    ? JSON.parse(savedItems)
    : defaultItems;

// Save Data Function
function saveItems() {
    localStorage.setItem("kiranaItems", JSON.stringify(items));
}

// Show JSON Data
function showJSON() {
    document.getElementById("jsonView").textContent =
        JSON.stringify(items, null, 2);
}

// Display Items
function renderItems() {

    let itemList = document.getElementById("itemList");

    itemList.innerHTML = "";

    items.forEach(function(item, index) {

        let li = document.createElement("li");

        li.innerHTML = `
            <span>
                ${item.name} - ₹${item.price} - Stock: ${item.stock}
            </span>

            <div>
                <button onclick="updateStock(${index})">
                    Update Stock
                </button>

                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;

        itemList.appendChild(li);
    });

    showJSON();
}

// Add Item
document.getElementById("addBtn").addEventListener("click", function() {

    let name = document.getElementById("itemName").value.trim();
    let price = Number(document.getElementById("itemPrice").value);
    let stock = Number(document.getElementById("itemStock").value);

    if (name === "" ||
        document.getElementById("itemPrice").value === "" ||
        document.getElementById("itemStock").value === "" ||
        price <= 0 || stock < 0) {

        alert("Please enter valid item details");
        return;
    }

    let newItem = {
        name: name,
        price: price,
        stock: stock
    };

    items.push(newItem);

    saveItems();

    renderItems();

    document.getElementById("itemName").value = "";
    document.getElementById("itemPrice").value = "";
    document.getElementById("itemStock").value = "";
});

// Remove Item
function removeItem(index) {

    items.splice(index, 1);

    saveItems();

    renderItems();
}

// Update Stock
function updateStock(index) {

    let newStock = prompt("Enter new stock quantity:");

    if (newStock === null || newStock.trim() === "") {
        return;
    }

    let stock = Number(newStock);

    if (!Number.isInteger(stock) || stock < 0) {
        alert("Please enter a valid stock quantity");
        return;
    }

    items[index].stock = stock;

    saveItems();

    renderItems();
}

// Reset Prices
document.getElementById("resetBtn").addEventListener("click", function() {

    let confirmReset = confirm("Are you sure you want to reset prices?");

    if (confirmReset) {

        localStorage.removeItem("kiranaItems");

        items = [...defaultItems];

        renderItems();
    }
});

// Initial Display
renderItems();

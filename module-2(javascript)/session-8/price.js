let products = [
  {
    name: "Rice",
    unit: "1 kg",
    price: 60,
    stock: {
      shelf: 10,
      godown: 50,
    },
  },
  {
    name: "Toor Dal",
    unit: "1 kg",
    price: 165,
    stock: {
      shelf: 15,
      godown: 40,
    },
  },
  {
    name: "Wheat",
    unit: "1 kg",
    price: 40,
    stock: {
      shelf: 20,
      godown: 60,
    },
  },
  {
    name: "Sugar",
    unit: "1 kg",
    price: 45,
    stock: {
      shelf: 12,
      godown: 30,
    },
  },
  {
    name: "Oil",
    unit: "1 litre",
    price: 150,
    stock: {
      shelf: 10,
      godown: 35,
    },
  },
  {
    name: "Salt",
    unit: "1 kg",
    price: 25,
    stock: {
      shelf: 25,
      godown: 50,
    },
  },
];
let priceList = document.getElementById("priceList");

function displayProduct() {
  priceList.innerHTML = "";

  for (let item of products) {
    priceList.innerHTML += `
        <div>
            <h3>${item.name}</h3>
            <p>Unit: ${item.unit}</p>
            <p>Price: ₹${item.price}</p>
        </div>
    `;
  }
}

function push() {
  products.push({
    name: "Sunflower Oil",
    unit: "1l",
    price: 155,
  });
  displayProduct();
  //   console.log(products);
}

function pop() {
  products.pop();
  if (products.length === 0) {
    priceList.innerHTML = "No items left";
  } else {
    displayProduct();
  }
  //   console.log(products);
}

displayProduct();

let removeName = document.getElementById("removeName");
let message = document.getElementById("message");

function deleteItem() {
  let name = removeName.value;
  let index = -1;

  for (let i = 0; i < products.length; i++) {
     if (products[i].name === name) {
    index = i;
    break;
  }
}

   if (index !== -1) {
    products.splice(index, 1);
    message.innerHTML = "Item deleted successfully";
    displayProduct();
  }

  else{
      message.innerHTML = "Item not found";
    }

    removeName.value = "";
}
 
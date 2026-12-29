
// Get heading element
let heading = document.getElementById("boardTitle");

heading.innerHTML = "<span>Green Valley Society</span>";

// Get date
document.getElementById("boardDate").innerHTML =
    "Updated: 12 Nov";

// Select urgent notice
let urgentNotice = document.querySelector("li.urgent");

urgentNotice.style.color = "red";
urgentNotice.style.fontWeight = "bold";
urgentNotice.style.backgroundColor = "lightyellow";

// Get HTML elements
let noticeList = document.getElementById("noticeList");
let newNotice = document.getElementById("newNotice");
let noticeCount = document.getElementById("noticeCount");
let addBtn = document.getElementById("addBtn");
let category = document.getElementById("category");
let charCount = document.getElementById("charCount");
let clearBtn = document.getElementById("clearBtn");

// Initial count
let count = 3;

// Selected category
let selectedCategory = category.value;

// Category change
category.onchange = function () {
    selectedCategory = category.value;
};

// Add notice function
function addNotice() {

    let text = newNotice.value.trim();

    // Check empty input
    if (text === "") {
        alert("Write a notice first");
        return;
    }

    // Create new li
    let li = document.createElement("li");

    li.textContent = text;

    // Set category border color
    if (selectedCategory === "Maintenance") {
        li.style.borderLeft = "5px solid orange";
    }
    else if (selectedCategory === "Event") {
        li.style.borderLeft = "5px solid green";
    }
    else if (selectedCategory === "Security") {
        li.style.borderLeft = "5px solid red";
    }

    // Add li to noticeList
    noticeList.appendChild(li);

    // Increase count
    count++;

    // Update total notices
    noticeCount.innerHTML = count;

    // Change heading color
    if (count > 3) {
        heading.style.color = "red";
    }

    // Clear input
    newNotice.value = "";

    // Reset character count
    charCount.innerHTML = 0;
}

// Add button click event
addBtn.addEventListener("click", addNotice);

// Enter key and character count
newNotice.addEventListener("keyup", function (event) {

    if (event.key === "Enter") {
        addNotice();
    }
    else {
        charCount.innerHTML = event.target.value.length;
    }

});

// Clear All button
clearBtn.onclick = function () {

    noticeList.innerHTML = "";

    count = 0;

    noticeCount.innerHTML = count;

    heading.style.color = "";

};

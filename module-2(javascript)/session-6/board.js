
let heading = document.getElementById("boardTitle");

heading.innerHTML = "<span>Green Valley Society</span>";

document.getElementById("boardDate").innerHTML = "Updated: 12 Nov";

let urgentNotice = document.querySelector("li.urgent");

urgentNotice.style.color = "red";
urgentNotice.style.fontWeight = "bold";
urgentNotice.style.backgroundColor = "lightyellow";



let count = 3;

let text = document.getElementById("newNotice").value;
let noticeList = document.getElementById("noticeList");
noticeList.innerHTML += "<li>" + text + "</li>";
count++;
document.getElementById("noticeCount").innerHTML =
    "Total notices: " + count;
    
if (count > 3) {
    heading.style.color = "red";
}

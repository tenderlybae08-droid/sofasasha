document.addEventListener("DOMContentLoaded", () => {
    alert("Добро пожаловать!")
})

let openlist = document.getElementById("hidden");
let navmenu = document.getElementById("navmenu");
for (let i = 2; i <= 6; i++) {
        console.log(navmenu.querySelector("li:nth-child(" + i + ")"));
        navmenu.querySelector("li:nth-child(" + i + ")").classList.toggle("hidden");
}

openlist.addEventListener("click", () => {
    for (let i = 2; i <= 6; i++) {
        console.log(navmenu.querySelector("li:nth-child(" + i + ")"));
        navmenu.querySelector("li:nth-child(" + i + ")").classList.toggle("hidden");
    }
})
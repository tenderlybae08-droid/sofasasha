let sofa = {
    progresssofa1: document.getElementById("progress1sofa"),
    progresssofa2: document.getElementById("progress2sofa"),
    progresssofa3: document.getElementById("progress3sofa"),

    percentsofa1: document.getElementById("percent1sofa"),
    percentsofa2: document.getElementById("percent2sofa"),
    percentsofa3: document.getElementById("percent3sofa"),

    sofa1: 10,
    sofa2: 50,
    sofa3: 90
}
let sasha = {
    progresssasha1: document.getElementById("progress1sasha"),
    progresssasha2: document.getElementById("progress2sasha"),
    progresssasha3: document.getElementById("progress3sasha"),

    percentsasha1: document.getElementById("percent1sasha"),
    percentsasha2: document.getElementById("percent2sasha"),
    percentsasha3: document.getElementById("percent3sasha"),

    sasha1: 60,
    sasha2: 100,
    sasha3: 20
}
function load(name, word) {
    let color = "green";
    if (word == "sofa") {
        color = "pink"; 
    } else {
        color = "cyan";
    }
    for (let i = 1; i <= 3; i++) {
        name["progress" + word + i].style.background = "linear-gradient(to right, " + color + " " + name[word + i] + "%, #aaa " + (name[word + i]+1) + "%)";
        name["percent" + word + i].textContent = String(name[word + i]);
        if (window.innerWidth > 750) {
            name["percent" + word + i].style.transform = "translateX(" + (5 * name[word + i] - 30) + "px)";
        } else {
            name["percent" + word + i].style.transform = "translateX(" + (2.3 * name[word + i] - 15) + "px)";
        }
    }
}
setInterval(load, 100, sofa, "sofa");
setInterval(load, 100, sasha, "sasha");
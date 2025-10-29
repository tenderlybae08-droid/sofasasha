let nameField = document.getElementById("nameField");
let emailField = document.getElementById("emailField");
let textField = document.getElementById("textField");

let sendbtn = document.getElementById("send");

sendbtn.addEventListener("click", () => {
    if ((nameField.value == "") || (emailField.value == "") || (textField == "")) {
        alert("Что-то не введено");
    } else {
        alert("круто");
    }
})
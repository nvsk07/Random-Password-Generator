function goToMainPage() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    if (name !== "" && email !== "") {
        document.getElementById("sectionLogin").style.display = "none";
        document.getElementById("sectionMainpage").style.display = "block";
        alert("welcome to the website");
    } else {
        alert("Please enter your name and email.");
    }
}
const lengthSlider = document.getElementById("length-slider");
const lengthValue = document.getElementById("length-value");


let currentLength = 12;


lengthSlider.addEventListener("input", (event) => {
    currentLength = lengthSlider.value;
    lengthValue.textContent = currentLength;
});


const passwordBox = document.getElementById("password");
const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const symbols = "@#$%^&*()_=-~{}[]></";
const number = "0123456789";
const allChar = upperCase + lowerCase + symbols + number;

function creatPassword() {
    let password = "";
    password += upperCase[Math.floor(Math.random() * upperCase.length)];
    password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
    password += symbols[Math.floor(Math.random() * symbols.length)];
    password += number[Math.floor(Math.random() * number.length)];

    while (password.length < currentLength) {
        password += allChar[Math.floor(Math.random() * allChar.length)];

    }
    passwordBox.value = password;

}

function copyPassword() {
    const pop = document.getElementById("pop");
    passwordBox.select();
    document.execCommand("copy");
    pop.classList.add("show");
    setTimeout(() => {
        pop.classList.remove("show");
    }, 2000);
}
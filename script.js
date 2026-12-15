const red = document.getElementById("red");
const blue = document.getElementById("blue");
const green = document.getElementById("green");
const yellow = document.getElementById("yellow");
const box = document.getElementById("box");
const body = document.getElementById("body");
const selectedColor = document.getElementById("selectedColor");

red.addEventListener("click", () => {
    body.style.backgroundColor = "red";
    selectedColor.textContent = "selected color:red";

});

green.addEventListener("click", () => {
    body.style.backgroundColor = "green";
    selectedColor.textContent = "selected color:green";
});

blue.addEventListener("click", () => {

    body.style.backgroundColor = "blue";
    selectedColor.textContent = "selected color:blue";
});

yellow.addEventListener("click", () => {

    body.style.backgroundColor = "yellow";
    selectedColor.textContent = "selected color:yellow";
});


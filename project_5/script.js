var garden = document.querySelector("#garden");
var cloverOne = document.querySelector("#clover1");
var cloverTwo = document.querySelector("#clover2");
var cloverThree = document.querySelector("#clover3");


cloverOne.addEventListener("click", function () {
	var r = Math.floor(Math.random() * 256);
	var g = Math.floor(Math.random() * 256);
	var b = Math.floor(Math.random() * 256);
	document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
});

cloverTwo.addEventListener("click", function () {
    for (var counter = 0; counter < 50; counter++) {
        var div = document.createElement("div");
        var size = Math.floor(Math.random() * 8) + 2;
        div.style.position = "absolute";
        div.style.left = Math.random() * 500 + "px";
        div.style.top = Math.random() * 500 + "px";
        div.style.width = size + "px";
        div.style.height = size + "px";
        div.style.borderRadius = "50%";
        div.style.backgroundColor = "white";
        container.appendChild(div);
    }
});

var luck = 
[
    "bad luck",
    "good luck", 
    "be careful"
]

function displayLuck() {
    var randomLuckIndex = Math.floor(Math.random() * luck.length)
    var randomLuck = luck[randomLuckIndex]
    garden.textContent = randomLuck + " is your fortune";
}

cloverThree.addEventListener("click", displayLuck)
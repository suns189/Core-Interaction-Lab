var garden = document.querySelector("#garden");
var cloverOne = document.querySelector("#clover1");
var cloverTwo = document.querySelector("#clover2");
var cloverThree = document.querySelector("#clover3");
var cloverFour = document.querySelector("#clover4");
var cloverFive = document.querySelector("#clover5");


cloverOne.addEventListener("mouseenter", function () {
	var r = Math.floor(Math.random() * 256);
	var g = Math.floor(Math.random() * 256);
	var b = Math.floor(Math.random() * 256);
	document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
});


cloverOne.addEventListener("click", function() {
   let glittering = new Audio("Audios/" + 'glittering.mp3');
    glittering.play(); 
});

cloverOne.addEventListener("mouseleave", function(){
    document.body.style.backgroundColor = 'rgb(221, 253, 172)';
});

cloverTwo.addEventListener("mouseenter", function () {
	var r = Math.floor(Math.random() * 256);
	var g = Math.floor(Math.random() * 256);
	var b = Math.floor(Math.random() * 256);
	document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
});

cloverTwo.addEventListener("click", function() {
   let twinkle = new Audio("Audios/" + 'Audio2.m4a');
    twinkle.play(); 
});

cloverTwo.addEventListener("mouseleave", function(){
    document.body.style.backgroundColor = 'rgb(221, 253, 172)';
});

cloverThree.addEventListener("mouseenter", function () {
	var r = Math.floor(Math.random() * 256);
	var g = Math.floor(Math.random() * 256);
	var b = Math.floor(Math.random() * 256);
	document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
});

cloverThree.addEventListener("click", function() {
   let weird = new Audio("Audios/" + 'Audio3.m4a');
    weird.play(); 
});

cloverThree.addEventListener("mouseleave", function(){
    document.body.style.backgroundColor = 'rgb(221, 253, 172)';
});

cloverFour.addEventListener("mouseenter", function () {
	var r = Math.floor(Math.random() * 256);
	var g = Math.floor(Math.random() * 256);
	var b = Math.floor(Math.random() * 256);
	document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
});

cloverFour.addEventListener("click", function() {
   let weirder = new Audio("Audios/" + 'Audio4.m4a');
    weirder.play(); 
});

// cloverFour.addEventListener("click", function() {
//    let weirder = new Audio("Audios/" + 'Audio4.m4a');
//     weirder.pause(); 
// }); 

cloverFour.addEventListener("mouseleave", function(){
    document.body.style.backgroundColor = 'rgb(221, 253, 172)';
});

cloverFive.addEventListener("mouseenter", function () {
	var r = Math.floor(Math.random() * 256);
	var g = Math.floor(Math.random() * 256);
	var b = Math.floor(Math.random() * 256);
	document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
});

cloverFive.addEventListener("click", function() {
   let weirdest = new Audio("Audios/" + 'Audio5.m4a');
    weirdest.play(); 
});

cloverFive.addEventListener("mouseleave", function(){
    document.body.style.backgroundColor = 'rgb(221, 253, 172)';
});


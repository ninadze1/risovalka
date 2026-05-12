let canvas = document.querySelector("#game")
let draw = canvas.getContext("2d")
function colorpick() {
let red = Math.random()*255
let green = Math.random()*255
let blue = Math.random()*255
let color1 = "rgb(" + red + "," + green + "," + blue + ")"
let color2 = "rgb(" + green + "," + red + "," + blue + ")"
let color3 = "rgb(" + blue + "," + red + "," + green + ")"
draw.fillStyle = color1;
draw.fillRect(20, 49, 100, 88);
draw.fillStyle = color2;
draw.fillRect(120, 49, 100, 88);
draw.fillStyle = color3;
draw.fillRect(220, 49, 100, 88);
}
setTimeout( colorpick, 1000)
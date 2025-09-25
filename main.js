var image = document.querySelector("img");


document.addEventListener("mousemove" , function(event){
var clientX = event.clientX;
var clientY = event.clientY;

image.style.cssText = `
top : ${clientY}px;
left : ${clientX}px;
`




})

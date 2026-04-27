
let di = document.getElementById("Div");
let ik = document.getElementById("won")
let botn=document.getElementById("bot")
let bott=document.getElementById("bo")
let botton=document.getElementById("b")

let p = document.createElement("p");

p.textContent = "Ceci est un paragraphe";

di.appendChild(p);

botn.addEventListener("click", function() {
p.textContent = "Le texte a été modifié";
p.style.backgroundColor=" rgb(238, 241, 20)"
})
p.style.backgroundColor = "rgb(16, 194, 248)";
p.style.textAlign = "center";
botn.style.backgroundColor="rgb(38, 221, 32)"
bott.style.backgroundColor="rgb(38, 221, 32)"
botton.style.backgroundColor="rgb(255, 137, 69)"

bott.addEventListener("click", function() {
    p.textContent = "Un clic a été détecté";
    p.style.backgroundColor=" rgb(199, 20, 50)"
});
botton.addEventListener("click", function() {
p.textContent = "Ceci est un paragraphe";
p.style.backgroundColor = "rgb(16, 194, 248)";

})

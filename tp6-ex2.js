let f = document.getElementById("Form");
let input= document.getElementById("put");
let lis = document.getElementById("List");
f.addEventListener("submit", function(lo) {
    lo.preventDefault();
    let Text = input.value;
    let li = document.createElement("li");
    li.textContent = Text;
    let selbtn = document.createElement("button");
    selbtn.textContent = "selec";
    selbtn.addEventListener("click", function() {
        li.classList.toggle("completed");
    });
    let supbtn = document.createElement("button");
    supbtn.textContent = "supprim";
    supbtn.addEventListener("click", function() {
        lis.removeChild(li);
    });
    li.appendChild(selbtn);
    li.appendChild(supbtn);
    lis.appendChild(li);
    input.value = "";
});

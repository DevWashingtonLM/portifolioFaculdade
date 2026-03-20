let botao = document.getElementById("botao");
let dark = false;
botao.addEventListener("click", function(){
    if(dark){
        document.documentElement.style.setProperty("--cor-primaria", "black");
        document.documentElement.style.setProperty("--cor-secundaria", "white");
        document.documentElement.style.setProperty("--cor-tercearia", "white");
        dark = false;
        
    }else{
        document.documentElement.style.setProperty("--cor-primaria", "white");
        document.documentElement.style.setProperty("--cor-secundaria", "black");
        document.documentElement.style.setProperty("--cor-tercearia", "black");
        dark = true;
    }
});

let form = document.getElementById("formulario");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.querySelector("input").value;

    if (nome === "") {
        alert("Preencha o nome!");
    } else {
        alert("Formulário enviado com sucesso!");
    }
});
let btn = document.getElementById("menuBtn");
let menu = document.getElementById("menu");

btn.addEventListener("click", function () {
    menu.classList.toggle("ativo");
});
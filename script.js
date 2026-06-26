// Mostrar data atual
const hoje = new Date();

document.getElementById("data").textContent =
hoje.toLocaleDateString("pt-BR");

// Sistema de curtidas
let curtidas = 0;

function curtir(){
    curtidas++;

    document.getElementById("curtidas").textContent =
    "Curtidas: " + curtidas;

    if(curtidas === 10){
        alert("Obrigado! Esta notícia já recebeu 10 curtidas!");
    }
}

// Mensagem ao abrir o site
window.onload = function(){
    console.log("Página carregada com sucesso.");
}
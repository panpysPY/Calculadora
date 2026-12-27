let resultado = document.querySelector(".resultado");

//adiciona os valores no visor
function insert(num) {
    resultado.textContent += num;
}

//apaga tudo do visor
function limpar(){
    resultado.textContent = null;
}

//apaga o último valor do visor
function backspace(){
    resultado.textContent = resultado.textContent.slice(0, -1);
}

// calcula as operações
function calcular(){
    resultado.textContent = eval(resultado.textContent);
}
function calcularIMC() {
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    if (!peso || !altura) {
        alert("Por favor, preencha peso e altura!");
        return; 
    }

    let resultado = peso / (altura * altura);
//Peguei no chat GPT para ficar completinho o código... Mas a estrutura eu fiz de ponta a ponta, é só a parte "estética" digamos assim
    let resultadoEl = document.getElementById("resultado");
    let mensagemEl = document.getElementById("mensagem");

    resultadoEl.style.display = "block";
    mensagemEl.style.display = "block";

    resultadoEl.textContent = "Seu IMC: " + resultado.toFixed(2);

    let mensagem = "";

    if (resultado <= 18.5) {
        mensagem = "Você está abaixo do peso.";
    } else if (resultado < 25) {
        mensagem = "Parabéns! O seu peso é ideal";
    } else {
        mensagem = "Você está acima do peso.";
    }

    mensagemEl.textContent = mensagem;
}





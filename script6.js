let peso = parseFloat(prompt("Digite seu peso (kg):"));
let altura = parseFloat(prompt("Digite sua altura (m):"));

let imc = peso / (altura * altura);

if (imc < 18.5) {
    alert("IMC: " + imc.toFixed(2) + "\nClassificação: Abaixo do peso");
} else if (imc <= 24.9) {
    alert("IMC: " + imc.toFixed(2) + "\nClassificação: Peso normal");
} else if (imc <= 29.9) {
    alert("IMC: " + imc.toFixed(2) + "\nClassificação: Sobrepeso");
} else {
    alert("IMC: " + imc.toFixed(2) + "\nClassificação: Obesidade");
}
let numero1 = parseFloat(prompt("Digite o primeiro número:"));
let numero2 = parseFloat(prompt("Digite o segundo número:"));
let operacao = prompt("Digite a operação (+, -, * ou /):");

switch (operacao) {
    case "+":
        alert("Resultado: " + (numero1 + numero2));
        break;

    case "-":
        alert("Resultado: " + (numero1 - numero2));
        break;

    case "*":
        alert("Resultado: " + (numero1 * numero2));
        break;

    case "/":
        if (numero2 == 0) {
            alert("Erro: divisão por zero.");
        } else {
            alert("Resultado: " + (numero1 / numero2));
        }
        break;

    default:
        alert("Operação inválida.");
}
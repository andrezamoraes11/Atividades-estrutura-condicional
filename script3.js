let nota1 = parseFloat(prompt("Digite a primeira nota:"));
let nota2 = parseFloat(prompt("Digite a segunda nota:"));

let media = (nota1 + nota2) / 2;

if (media >= 7) {
    alert("Média: " + media.toFixed(1) + "\nAprovado");
} else if (media >= 5) {
    alert("Média: " + media.toFixed(1) + "\nEm Recuperação");
} else {
    alert("Média: " + media.toFixed(1) + "\nReprovado");
}
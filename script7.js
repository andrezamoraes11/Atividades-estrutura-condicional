let lado1 = parseFloat(prompt("Digite o primeiro lado:"));
let lado2 = parseFloat(prompt("Digite o segundo lado:"));
let lado3 = parseFloat(prompt("Digite o terceiro lado:"));

if (lado1 + lado2 > lado3 &&
    lado1 + lado3 > lado2 &&
    lado2 + lado3 > lado1) {

    if (lado1 == lado2 && lado2 == lado3) {
        alert("As retas formam um triângulo EQUILÁTERO.");
    } else if (lado1 == lado2 || lado1 == lado3 || lado2 == lado3) {
        alert("As retas formam um triângulo ISÓSCELES.");
    } else {
        alert("As retas formam um triângulo ESCALENO.");
    }

} else {
    alert("As medidas informadas NÃO formam um triângulo.");
}
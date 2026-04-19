let hora = parseInt(prompt("Digite que horas são (0 a 23):"));

if (hora >= 0 && hora <= 11) {
    alert("Bom dia!");
} else if (hora >= 12 && hora <= 17) {
    alert("Boa tarde!");
} else if (hora >= 18 && hora <= 23) {
    alert("Boa noite!");
} else {
    alert("Hora inválida.");
}
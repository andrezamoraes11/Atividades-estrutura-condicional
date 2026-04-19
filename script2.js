let dataNascimento = prompt("Digite sua data de nascimento (dd/mm/aaaa):");

let partes = dataNascimento.split("/");

let dia = parseInt(partes[0]);
let mes = parseInt(partes[1]);
let ano = parseInt(partes[2]);

let hoje = new Date();

let diaAtual = hoje.getDate();
let mesAtual = hoje.getMonth() + 1;
let anoAtual = hoje.getFullYear();

let idade = anoAtual - ano;

if (mes > mesAtual || (mes == mesAtual && dia > diaAtual)) {
    idade--;
}

if (idade >= 18) {
    alert("Você tem " + idade + " anos e já pode tirar a CNH.");
} else {
    alert("Você tem " + idade + " anos e ainda não pode tirar a CNH.");
}
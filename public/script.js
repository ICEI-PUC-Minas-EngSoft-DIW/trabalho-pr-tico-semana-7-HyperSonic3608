let nome = prompt("Digite seu nome: ");

let renda = parseInt(prompt("Digite sua renda mensal: "));
while (isNaN(renda) && !Number(renda)) {
    console.error("Valor digitado para renda não é um número!")
    renda = parseInt(prompt("Não é um número!\nDigite sua renda mensal: "));
}

let quantidade = parseInt(prompt("Digite a quantidade de despesas: "));
while (isNaN(quantidade) && !Number(quantidade)) {
    console.error("Valor dgitado para quantidade não é um número!")
    quantidade = parseInt(prompt("Não é um número!\nDigite a quantidade de despesas: "));
}
quantidade = (quantidade < 1) ? 1 : ((quantidade > 5) ? 5 : quantidade);

let despesas = 0;
for (let i = 0; i < quantidade; i++) {
    let despesa = parseInt(prompt("Digite a despesa " + (i + 1) + ": "));
    while (isNaN(despesa) && !Number(despesa)) {
        console.error("Valor digitado para despesa não é um número!")
        despesa = parseInt(prompt("Não é um número!\nDigite a despesa " + (i + 1) + ": "));
    }
    despesas += despesa;
}

let orcamento = "";
let sobra = 0;
if (despesas > renda) {
    orcamento = "⚠️ Atenção: você gastou mais do que ganhou.";
} else {
    sobra = renda - despesas;
    if (sobra >= renda * 0.3) {
        orcamento = "✅ Ótimo: boa margem de sobra.";
    } else {
        orcamento = "🙂 Ok: dá para melhorar a sobra.";
    }
}

let saida = "Nome do usuário: " + nome +
            "\nRenda: " + renda.toFixed(2) +
            "\nTotal de despesas: " + despesas.toFixed(2) +
            "\nSobra: " + sobra.toFixed(2) +
            "\n" + orcamento;

alert(saida);
console.log(saida);
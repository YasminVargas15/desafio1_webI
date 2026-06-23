function minhaFuncao() {
    document.write("Olá, São Lucas!");
    document.write("<br> <a href= 'index.html'> Voltar </a>");
    alert("Fim!");
}
function pergunta() {
    let nome= prompt("Qual é o seu nome?");
    document.getElementById("res1").innerHTML="seu nome é " + nome;
}
function mostraTexto() {
    let texto = document.getElementById("entrada").value;
    document.getElementById("res2").innerHTML="você escreveu: " + texto;
}
function somar() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    if (isNaN(num1) || isNaN(num2)) {
        alert("Por favor, insira números válidos.");
    } else {
        let resultado = num1 + num2;
        document.getElementById("res3").innerHTML=num1+"+"+num2+"="+resultado;
    }
}   

//6 Média Escolar 
// Peça 3 notas e exiba a média.
// Se a média for superior a 7.0, escreva: Sua nota é [valor] - APROVADO!.
// Caso contrário: Sua nota é [valor] - REPROVADO!.
function calcularMedia() {
    let nota1 = parseFloat(document.getElementById("nota1").value);
    let nota2 = parseFloat(document.getElementById("nota2").value);
    let nota3 = parseFloat(document.getElementById("nota3").value);

    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
        alert("Por favor, insira notas válidas.");
        return;
    }

    let media = (nota1 + nota2 + nota3) / 3;
    let resultado = document.getElementById("resultadoMedia");

    if (media >= 7.0) {
        resultado.innerHTML = `<br>Sua nota é ${media.toFixed(2)} - APROVADO!`;
    } else {
        resultado.innerHTML = `<br>Sua nota é ${media.toFixed(2)} - REPROVADO!`;
    }
}



//7 Conversão de Dólar
// Peça o valor em Reais e a cotação do dia.
// Em seguida, mostre o valor em Dólar.
function converterDolar() {
    let reais = parseFloat(document.getElementById("reais").value);
    let cotacao = parseFloat(document.getElementById("cotacao").value);

    if (isNaN(reais) || isNaN(cotacao)) {
        alert("Valores inválidos");
        return;
    }

    let dolar = reais / cotacao;
    document.getElementById("resDolar").innerHTML =
    `Valor em dólar: $${dolar.toFixed(2)}`;
}


// 8 Cálculo de Área
//Peça para o usuário informar a altura e a largura de um terreno e mostre a área
//total.
function calcularArea() {
    let a = parseFloat(document.getElementById("altura").value);
    let l = parseFloat(document.getElementById("largura").value);

    if (isNaN(a) || isNaN(l)) {
        alert("Valores inválidos");
        return;
    }

    let area = a * l;
    document.getElementById("resArea").innerHTML = `Área: ${area}`;
}


// 9 Antecessor e Sucessor
// Peça para o usuário informar um número e mostre os vizinhos dele.
// Exemplo: Usuário digita 4, o sistema mostra 3 4 5.
function antecessorSucessor() {
    let num = parseInt(document.getElementById("numero").value);

    if (isNaN(num)) {
        alert("Valor inválido");
        return;
    }

    document.getElementById("resVizinho").innerHTML =
    `${num - 1} ${num} ${num + 1}`;
}


// 10 Par ou Ímpar
// Usuário informa um número e o sistema verifica se o número é PAR ou
// ÍMPAR.
// Com certeza, Jeferson! Vamos manter o padrão que você usou no quadro para que a
// lista fique uniforme. Vou numerar como 11, 12 e 13 para dar sequência à sua aula.
// Aqui estão os novos enunciados organizados:
function parOuImpar() {
    let num = parseInt(document.getElementById("numPar").value);

    if (isNaN(num)) {
        alert("Valor inválido");
        return;
    }

    if (num % 2 === 0) {
        document.getElementById("resPar").innerHTML = "PAR";
    } else {
        document.getElementById("resPar").innerHTML = "ÍMPAR";
    }
}


// 11 Radar de Velocidade
// Peça para o usuário informar a velocidade de um veículo.
// Se a velocidade for superior a 80, exiba: MULTADO!.
// Se a velocidade for superior a 120, exiba: INFRAÇÃO GRAVÍSSIMA!.
// Caso contrário, exiba: Velocidade dentro do limite.
function radar() {
    let v = parseFloat(document.getElementById("velocidade").value);

    if (isNaN(v)) {
        alert("Valor inválido");
        return;
    }

    if (v > 120) {
        document.getElementById("resRadar").innerHTML = "INFRAÇÃO GRAVÍSSIMA!";
    } else if (v > 80) {
        document.getElementById("resRadar").innerHTML = "MULTADO!";
    } else {
        document.getElementById("resRadar").innerHTML = "Dentro do limite";
    }
}


// 12 Maior de Idade (Habilitação)
// Peça o ano de nascimento do usuário e o ano atual.
// Calcule a idade.
// Se a idade for 18 ou mais, exiba: Você já pode dirigir!.
// Caso contrário, exiba: Você ainda não tem idade para dirigir.
function verificarIdade() {
    let nasc = parseInt(document.getElementById("nascimento").value);
    let atual = parseInt(document.getElementById("anoAtual").value);

    if (isNaN(nasc) || isNaN(atual)) {
        alert("Valores inválidos");
        return;
    }

    let idade = atual - nasc;

    if (idade >= 18) {
        document.getElementById("resIdade").innerHTML = "Pode dirigir";
    } else {
        document.getElementById("resIdade").innerHTML = "Não pode dirigir";
    }
}

// 13 Calculadora de IMC
//Peça o peso (kg) e a altura (m) do usuário.
//Calcule o IMC através da fórmula: $IMC = \frac{peso}{altura^2}$
//Se o resultado for menor que 25, exiba: Você está no peso ideal.
//Se for 25 ou mais, exiba: Atenção: Você está acima do peso ideal.
function calcularIMC() {
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("alturaIMC").value);

    if (isNaN(peso) || isNaN(altura)) {
        alert("Valores inválidos");
        return;
    }

    let imc = peso / (altura * altura);

    if (imc < 25) {
        document.getElementById("resIMC").innerHTML =
        `IMC: ${imc.toFixed(2)} - Ideal`;
    } else {
        document.getElementById("resIMC").innerHTML =
        `IMC: ${imc.toFixed(2)} - Acima do peso`;
    }
}


// 14 Simulador de Desconto Progressivo
//Peça o valor total de uma compra.
//Se o valor for acima de R$ 500,00, aplique um desconto de 15%.
//Caso contrário, aplique apenas 5% de desconto.
//Mostre na tela: O valor final da sua compra é R$ [valor].
function calcularDesconto() {
    let valor = parseFloat(document.getElementById("valorCompra").value);

    if (isNaN(valor)) {
        alert("Valor inválido");
        return;
    }

    let final;

    if (valor > 500) {
        final = valor * 0.85;
    } else {
        final = valor * 0.95;
    }

    document.getElementById("resDesconto").innerHTML =
    `Total: R$ ${final.toFixed(2)}`;
}


// 15 Comparador de Números (Qual é o maior?)
//Peça para o usuário informar dois números diferentes.
//O sistema deve comparar os dois e exibir uma mensagem dizendo qual deles é o
//maior.
//Exemplo: O número [X] é maior que o número [Y].
function compararNumeros() {
    let n1 = parseFloat(document.getElementById("n1").value);
    let n2 = parseFloat(document.getElementById("n2").value);

    if (isNaN(n1) || isNaN(n2)) {
        alert("Valores inválidos");
        return;
    }

    if (n1 > n2) {
        document.getElementById("resComparar").innerHTML =
        `${n1} é maior que ${n2}`;
    } else {
        document.getElementById("resComparar").innerHTML =
        `${n2} é maior que ${n1}`;
    }
}
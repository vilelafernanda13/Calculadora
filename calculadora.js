
function classificarIMC(imc) {
    let classificacao = "";
    let classeCSS = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        classeCSS = "atencao";
    } else if (imc >= 18.5 && imc <= 24.9) {
        classificacao = "Peso normal";
        classeCSS = "normal";
    } else if (imc >= 25 && imc <= 29.9) {
        classificacao = "Sobrepeso";
        classeCSS = "atencao";
    } else if (imc >= 30 && imc <= 34.9) {
        classificacao = "Obesidade Grau I";
        classeCSS = "risco";
    } else if (imc >= 35 && imc <= 39.9) {
        classificacao = "Obesidade Grau II (Severa)";
        classeCSS = "risco";
    } else {
        classificacao = "Obesidade Grau III (Mórbida)";
        classeCSS = "risco";
    }
    
    return { classificacao, classeCSS };
}


function calcularIMC() {
    
    const pesoInput = document.getElementById('peso').value;
    const alturaInput = document.getElementById('altura').value;

    
    const peso = parseFloat(pesoInput);
    const altura = parseFloat(alturaInput);

    const resultadoIMC = document.getElementById('valorIMC');
    const resultadoClassificacao = document.getElementById('classificacaoIMC');

    
    resultadoClassificacao.className = '';
    resultadoIMC.style.color = '#333'; 

    
    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultadoIMC.textContent = "IMC: Erro";
        resultadoClassificacao.textContent = "Classificação: Por favor, insira valores positivos e válidos.";
        resultadoClassificacao.className = 'risco'; 
        return; 
    }

    
    const imc = peso / (altura * altura);

    
    const imcFormatado = imc.toFixed(2);

    
    const { classificacao, classeCSS } = classificarIMC(imc);

    
    resultadoIMC.textContent = `IMC: ${imcFormatado}`;
    resultadoClassificacao.textContent = `Classificação: ${classificacao}`;

    
    resultadoClassificacao.classList.add(classeCSS);

    
    resultadoIMC.classList.remove('normal', 'atencao', 'risco');
    resultadoIMC.classList.add(classeCSS);
}
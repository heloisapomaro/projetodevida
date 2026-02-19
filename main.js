const botoes = document.querySelectorAll(".botao");
const textos = document.querySelectorAll(".aba-conteudo");

// Alternar abas
for (let i = 0; i < botoes.length; i++) {
    botoes[i].onclick = function () {
        for (let j = 0; j < botoes.length; j++) {
            botoes[j].classList.remove("ativo");
            textos[j].classList.remove("ativo");
        }
        botoes[i].classList.add("ativo");
        textos[i].classList.add("ativo");
    }
}

// Datas finais reais para cada objetivo
const datasObjetivos = [
    new Date("2026-12-18T23:59:59"), // Terminar o Ensino Médio
    new Date("2027-01-31T23:59:59"), // Passar na Faculdade
    new Date("2030-12-15T23:59:59"), // Primeiro trabalho (1777 dias)
    new Date("2034-12-31T23:59:59")  // Independência financeira (3238 dias)
];

// Função para calcular o tempo restante
function calculaTempo(tempoObjetivo) {
    const agora = new Date();
    let tempo = tempoObjetivo - agora;

    if (tempo <= 0) return [0,0,0,0]; // já passou

    let segundos = Math.floor(tempo / 1000);
    let minutos = Math.floor(segundos / 60);
    let horas = Math.floor(minutos / 60);
    let dias = Math.floor(horas / 24);

    segundos %= 60;
    minutos %= 60;
    horas %= 24;

    return [dias, horas, minutos, segundos];
}

// Atualiza todos os cronômetros
function atualizaCronometro() {
    for (let i = 0; i < datasObjetivos.length; i++) {
        const [dias, horas, minutos, segundos] = calculaTempo(datasObjetivos[i]);
        document.getElementById(`dias${i}`).textContent = dias;
        document.getElementById(`horas${i}`).textContent = horas;
        document.getElementById(`min${i}`).textContent = minutos;
        document.getElementById(`seg${i}`).textContent = segundos;
    }
}

// Inicia o cronômetro
function comecaCronometro() {
    atualizaCronometro();
    setInterval(atualizaCronometro, 1000);
}

comecaCronometro();


// QUIZ INTERATIVO

const perguntasQuiz = [
    {
        pergunta: "Qual é o maior oceano do planeta?",
        alternativas: ["Atlântico", "Pacífico", "Índico", "Ártico"],
        correta: 1
    },
    {
        pergunta: "Qual é o maior animal do planeta?",
        alternativas: ["Orca", "Tubarão-baleia", "Baleia-azul", "Lula-gigante"],
        correta: 2
    },
    {
        pergunta: "Quantos corações possui um polvo?",
        alternativas: ["Um", "Dois", "Três", "Quatro"],
        correta: 2
    },
    {
        pergunta: "Em qual animal o macho carrega os embriões?",
        alternativas: ["Cavalo-marinho", "Golfinho", "Tubarão", "Tartaruga"],
        correta: 0
    },
    {
        pergunta: "Qual fenômeno é influenciado pela gravidade da Lua e do Sol?",
        alternativas: ["Tsunamis", "Marés", "Bioluminescência", "Erupções vulcânicas"],
        correta: 1
    },
    {
        pergunta: "O que são microplásticos?",
        alternativas: ["Algas", "Bactérias", "Minerais", "Pequenas partículas de plástico"],
        correta: 3
    },
    {
        pergunta: "Qual é a zona mais profunda dos oceanos?",
        alternativas: ["Epipelágica", "Mesopelágica", "Hadopelágica", "Batipelágica"],
        correta: 2
    },
    {
        pergunta: "O que é bioluminescência?",
        alternativas: ["Produção de luz por organismos vivos", "Movimento das ondas", "Reflexo solar", "Mudança de temperatura"],
        correta: 0
    },
    {
        pergunta: "Qual destes animais é um mamífero?",
        alternativas: ["Tubarão", "Golfinho", "Polvo", "Raia"],
        correta: 1
    },
    {
        pergunta: "Como podemos ajudar a preservar os oceanos?",
        alternativas: ["Descartar lixo no mar", "Aumentar a pesca predatória", "Destruir recifes", "Reduzir o uso de descartáveis"],
        correta: 3
    }
];

// FUNCIONAMENTO DO QUIZ

let perguntaAtual = 0;
let pontuacao = 0;

// ELEMENTOS DO HTML

const pergunta = document.getElementById("pergunta");
const alternativas = document.getElementById("alternativas");
const contador = document.getElementById("contador-perguntas");
const feedback = document.getElementById("feedback");
const botaoProximo = document.getElementById("proxima-pergunta");
const botaoReiniciar = document.getElementById("reiniciar-quiz");
const quizJogo = document.getElementById("quiz-jogo");
const quizResultado = document.getElementById("quiz-resultado");
const pontuacaoFinal = document.getElementById("pontuacao-final");

// EXIBIR PERGUNTA

function mostrarPergunta() {

    const atual = perguntasQuiz[perguntaAtual];

    contador.textContent =
        `Pergunta ${perguntaAtual + 1} de ${perguntasQuiz.length}`;

    pergunta.textContent = atual.pergunta;

    alternativas.innerHTML = "";
    feedback.textContent = "";

    botaoProximo.disabled = true;

    atual.alternativas.forEach((texto, indice) => {

        const botao = document.createElement("button");

        botao.textContent = texto;
        botao.classList.add("alternativa");

        botao.addEventListener("click", () => {
            verificarResposta(indice);
        });

        alternativas.appendChild(botao);

    });

    if (perguntaAtual === perguntasQuiz.length - 1) {

        botaoProximo.textContent = "Ver resultado";

    } else {

        botaoProximo.textContent = "Próxima pergunta";

    }

}

// VERIFICAR RESPOSTA

function verificarResposta(indice) {

    const correta = perguntasQuiz[perguntaAtual].correta;

    const botoes = alternativas.querySelectorAll(".alternativa");

    botoes.forEach(botao => {
        botao.disabled = true;
    });

    botoes[correta].classList.add("correta");

    if (indice === correta) {

        pontuacao++;

        feedback.textContent = "Resposta correta!";
        feedback.style.color = "#82d8aa";

    } else {

        botoes[indice].classList.add("incorreta");

        feedback.textContent = "Resposta incorreta!";
        feedback.style.color = "#ffaaaa";

    }

    botaoProximo.disabled = false;

}

// AVANÇAR PERGUNTA

botaoProximo.addEventListener("click", () => {

    perguntaAtual++;

    if (perguntaAtual < perguntasQuiz.length) {

        mostrarPergunta();

    } else {

        mostrarResultado();

    }

});

// EXIBIR RESULTADO FINAL

function mostrarResultado() {

    quizJogo.hidden = true;
    quizResultado.hidden = false;

    pontuacaoFinal.textContent =
        `Você acertou ${pontuacao} de ${perguntasQuiz.length} perguntas!`;

}

// REINICIAR QUIZ

botaoReiniciar.addEventListener("click", () => {

    perguntaAtual = 0;
    pontuacao = 0;

    quizResultado.hidden = true;
    quizJogo.hidden = false;

    mostrarPergunta();

});

// INICIAR QUIZ

mostrarPergunta();

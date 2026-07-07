const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "O Chapéu Seletor analisa não apenas suas habilidades, mas o que você mais valoriza em seu âmago. Se você estivesse diante dele no Grande Salão, qual sussurro em sua mente ditaria o seu destino?",
        alternativas: [
            {
                texto: "O desejo inabalável de provar seu valor através da coragem, da lealdade aos amigos e do pioneirismo em frentes de batalha.",
                afirmacao: "Guiado pelo ímpeto corajoso e pela lealdade inabalável que definem os verdadeiros heróis,"
            },
            {
                texto: "A busca estratégica pelo conhecimento profundo, pelo refinamento da ambição e pelo domínio de segredos antigos.",
                afirmacao: "Conectado à busca incessante por sabedoria e ao refinamento estratégico das mentes ambiciosas,"
            }
        ]
    },
    {
        enunciado: "O Ministério da Magia possui diversos departamentos, e Hogwarts oferece ramificações complexas. Qual área das artes mágicas faz seus olhos brilharem mais intensamente?",
        alternativas: [
            {
                texto: "Os feitiços de Defesa Contra as Artes das Trevas e os duelos, focando na proteção do mundo bruxo e na ação prática.",
                afirmacao: "você demonstra profunda aptidão para a magia combativa e para a defesa ativa contra as forças ocultas,"
            },
            {
                texto: "O estudo silencioso de Poções complexas, Alquimia e a decifração de runas antigas nos confins da biblioteca.",
                afirmacao: "você valoriza a precisão milimétrica da alquimia teórica e a imersão nos mistérios acadêmicos do mundo bruxo,"
            }
        ]
    },
    {
        enunciado: "Quando o Ministério da Magia se nega a ver a verdade e tenta controlar Hogwarts com burocracia, qual é a sua reação natural de resistência?",
        alternativas: [
            {
                texto: "Unir-se a uma organização clandestina de estudantes (como a Armada de Dumbledore) para aprender a lutar pelas próprias mãos e desafiar as regras vigentes.",
                afirmacao: "ao mesmo tempo em que apoia a rebeldia legítima das alianças clandestinas contra a opressão institucional,"
            },
            {
                texto: "Agir pelas sombras da lei, utilizando a diplomacia, a influência de famílias influentes e o sistema político para mudar as engrenagens por dentro.",
                afirmacao: "ao mesmo tempo em que defende a sutil diplomacia de bastidores e o uso inteligente da influência política,"
            }
        ]
    },
    {
        enunciado: "O Conto dos Três Irmãos apresenta as Relíquias da Morte. Se você pudesse herdar e dominar apenas um desses artefatos lendários, qual seria a sua escolha?",
        alternativas: [
            {
                texto: "A Capa da Invisibilidade, valorizando a prudência, a sobrevivência e a habilidade de passar despercebido pelo perigo.",
                afirmacao: "revelando uma forte identificação com a prudência estratégica e com a arte de agir sob o manto do segredo,"
            },
            {
                texto: "A Varinha das Varinhas ou a Pedra da Ressurreição, abraçando o peso do poder absoluto ou a conexão emocional com o passado.",
                afirmacao: "revelando um alinhamento claro com o desejo de transcendência e com o domínio sobre as forças da vida e da morte,"
            }
        ]
    },
    {
        enunciado: "Décadas após a Segunda Guerra Bruxa, o mundo mágico enfrenta a integração com a tecnologia trouxa e o surgimento de novas correntes de pensamento. Como você enxerga o futuro da comunidade mágica?",
        alternativas: [
            {
                texto: "A magia deve evoluir, quebrando o Estatuto de Sigilo gradativamente e se modernizando ao abraçar o novo século.",
                afirmacao: "o que te consagra como um bruxo visionário da nova era, pronto para liderar a união e a evolução da sociedade mágica no mundo contemporâneo."
            },
            {
                texto: "As antigas tradições bruxas e o isolamento do mundo trouxa devem ser rigidamente preservados para manter a pureza e a segurança da nossa história.",
                afirmacao: "o que te define como um guardião imortal das tradições ancestrais, encarregado de proteger os segredos sagrados de Hogwarts contra as influências do mundo exterior."
            }
        ]
    }
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2049...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
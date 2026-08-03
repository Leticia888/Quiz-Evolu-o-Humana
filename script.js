const perguntas = [

    {
    pergunta:"Qual espécie é considerada a única sobrevivente do gênero Homo atualmente?",
    alternativas:[
    "Homo habilis",
    "Homo erectus",
    "Homo sapiens",
    "Homo neanderthalensis"
    ],
    correta:2
    },
    
    {
    pergunta:"A teoria da evolução por seleção natural foi proposta por:",
    alternativas:[
    "Gregor Mendel",
    "Charles Darwin",
    "Louis Pasteur",
    "Isaac Newton"
    ],
    correta:1
    },
    
    {
    pergunta:"Qual espécie humana viveu na Europa e coexistiu com os primeiros Homo sapiens?",
    alternativas:[
    "Homo habilis",
    "Homo erectus",
    "Homo neanderthalensis",
    "Australopithecus afarensis"
    ],
    correta:2
    },
    
    {
    pergunta:"Os primeiros hominídeos apresentaram como importante adaptação:",
    alternativas:[
    "Respiração branquial",
    "Postura bípede",
    "Asas",
    "Produção de clorofila"
    ],
    correta:1
    },
    
    {
    pergunta:"Qual continente é considerado o berço da humanidade?",
    alternativas:[
    "Europa",
    "Ásia",
    "África",
    "América"
    ],
    correta:2
    }
    
    ];
    
    let indice = 0;
    let pontos = 0;
    let respondeu = false;
    
    const pergunta = document.getElementById("pergunta");
    const alternativas = document.getElementById("alternativas");
    const resultado = document.getElementById("resultado");
    const proxima = document.getElementById("proxima");
    
    function carregarPergunta(){
    
        respondeu = false;
        resultado.textContent = "";
    
        pergunta.textContent = (indice+1) + ". " + perguntas[indice].pergunta;
    
        alternativas.innerHTML = "";
    
        perguntas[indice].alternativas.forEach((texto,posicao)=>{
    
            const botao = document.createElement("button");
    
            botao.classList.add("alternativa");
    
            botao.textContent = texto;
    
            botao.onclick = () => responder(botao,posicao);
    
            alternativas.appendChild(botao);
    
        });
    
    }
    
    function responder(botao,escolha){
    
        if(respondeu) return;
    
        respondeu = true;
    
        const correta = perguntas[indice].correta;
    
        const botoes = document.querySelectorAll(".alternativa");
    
        botoes[correta].classList.add("correta");
    
        if(escolha === correta){
    
            pontos++;
    
            resultado.textContent = "✅ Resposta correta!";
    
        }else{
    
            botao.classList.add("errada");
    
            resultado.textContent = "❌ Resposta incorreta.";
    
        }
    
    }
    
    proxima.addEventListener("click",()=>{
    
        if(!respondeu){
            alert("Selecione uma alternativa.");
            return;
        }
    
        indice++;
    
        if(indice < perguntas.length){
    
            carregarPergunta();
    
        }else{
    
            document.querySelector(".container").innerHTML = `
                <h2>🎉 Quiz Finalizado!</h2>
                <p>Você acertou</p>
                <h1>${pontos} de ${perguntas.length}</h1>
                <button onclick="location.reload()">Refazer Quiz</button>
            `;
    
        }
    
    });
    
    carregarPergunta();
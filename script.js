
document.addEventListener("DOMContentLoaded", function () {
    const btnQuiz = document.getElementById("btn-quiz");
    const resultadoDiv = document.getElementById("quiz-resultado");

    btnQuiz.addEventListener("click", function () {
        const respostasCorretas = {
            q1: "c",
            q2: "c",
            q3: "b",
            q4: "b",
            q5: "b"
        };

        let pontos = 0;
        let total = Object.keys(respostasCorretas).length;
        let naoRespondidas = [];

        for (let pergunta in respostasCorretas) {
            const selecionada = document.querySelector(`input[name="${pergunta}"]:checked`);
            if (!selecionada) {
                naoRespondidas.push(pergunta);
                continue;
            }
            if (selecionada.value === respostasCorretas[pergunta]) {
                pontos++;
            }
        }

        resultadoDiv.classList.remove("quiz__resultado--bom", "quiz__resultado--medio", "quiz__resultado--ruim");
        resultadoDiv.classList.remove("escondido");

        if (naoRespondidas.length > 0) {
            resultadoDiv.textContent = "Responda todas as perguntas antes de ver o resultado.";
            resultadoDiv.classList.add("quiz__resultado--ruim");
            return;
        }

        const percentual = Math.round((pontos / total) * 100);
        let mensagem = `Você acertou ${pontos} de ${total} perguntas (${percentual}%). `;

        if (percentual >= 80) {
            mensagem += "Ótimo! Seu nível de atenção à segurança digital está muito bom. Continue aplicando essas práticas no seu negócio.";
            resultadoDiv.classList.add("quiz__resultado--bom");
        } else if (percentual >= 50) {
            mensagem += "Você está no caminho certo, mas ainda há pontos importantes para melhorar. Reveja as dicas e veja o que pode reforçar na rotina do seu negócio.";
            resultadoDiv.classList.add("quiz__resultado--medio");
        } else {
            mensagem += "Atenção! Seu conhecimento sobre segurança digital ainda está baixo. Recomendo ler com calma todas as dicas deste site.";
            resultadoDiv.classList.add("quiz__resultado--ruim");
        }

        resultadoDiv.textContent = mensagem;
    });
});

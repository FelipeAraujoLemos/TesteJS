// PASSO 1 — mudar título
let titulo = document.getElementById("titulo");
titulo.innerText = "Lista Dinâmica com JavaScript";

// PASSO 5 — array (estado da aplicação)
// tenta recuperar do navegador
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

// função para salvar no navegador
function salvarDados() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// PASSO 6 — renderizar lista
function renderizarLista() {
    let lista = document.getElementById("listaTarefa");
    lista.innerHTML = "";

    for (let i = 0; i < tarefas.length; i++) {

        let item = document.createElement("li");

        // texto da tarefa
        let texto = document.createElement("span");
        texto.innerText = tarefas[i].nome;

        // se estiver concluída
        if (tarefas[i].concluida) {
            texto.style.textDecoration = "line-through";
        }

        // clicar para concluir/desconcluir
        texto.onclick = function () {
            tarefas[i].concluida = !tarefas[i].concluida;
            salvarDados();
            renderizarLista();
        };

        // botão excluir
        let botao = document.createElement("button");
        botao.innerText = "❌";

        botao.onclick = function () {
            tarefas.splice(i, 1);
            salvarDados();
            renderizarLista();
        };

        // estilo básico
        item.style.marginBottom = "8px";
        texto.style.cursor = "pointer";
        botao.style.marginLeft = "10px";

        item.appendChild(texto);
        item.appendChild(botao);

        lista.appendChild(item);
    }
}

// função principal
function adicionarTarefa() {
    let input = document.querySelector("#inputTarefa");

    // PASSO 4 — validação
    if (input.value.trim() === "") {
        alert("Digite uma tarefa válida");
        return;
    }

    // PASSO 3 — adicionar tarefa (agora como objeto)
    tarefas.push({
        nome: input.value.trim(),
        concluida: false
    });

    input.value = "";
    input.focus();

    salvarDados();
    renderizarLista();
}

// renderiza ao carregar a página
renderizarLista();
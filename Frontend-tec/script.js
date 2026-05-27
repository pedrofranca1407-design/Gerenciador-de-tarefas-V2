
function adicionarTarefa(event) {
    event.preventDefault();
    const nomeTarefa = document.querySelector('input[name="nome_tarefa"]').value;
    const prioridade = document.querySelector('select[name="prioridade"]').value;
    const status = document.querySelector('select[name="status"]').value;
    const descricao = document.querySelector('textarea[name="descricao"]').value;
    const responsavel = document.querySelector('input[name="campo_responsavel"]').value;
    const tarefa = {
        nome: nomeTarefa,
        prioridade: prioridade,
        status: status,
        descricao: descricao,   
        responsavel: responsavel
    };
    let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

    // adicionar tarefa nova//
    tarefas.push(tarefa);
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
    alert('Tarefa adicionada com sucesso!');    
}

//mostrar tarefas//
function exibirTarefas() {
    const tabela = document.getElementById('tabela-tarefas');
    if (!tabela) return;

    tabela.innerHTML = `
      <tr>
          <th>Nome</th>
          <th>Responsável</th>  
          <th>Prioridade</th>
          <th>Status</th>
          <th>Descrição</th>
            <th>Ações</th>
      </tr>
    `;
    const tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

    tarefas.forEach((tarefa, index) => {
        const linha = tabela.insertRow();

        linha.insertCell(0).innerText = tarefa.nome;
        linha.insertCell(1).innerText = tarefa.responsavel;
        linha.insertCell(2).innerText = tarefa.prioridade;
        linha.insertCell(3).innerText = tarefa.status;
        linha.insertCell(4).innerText = tarefa.descricao;

        // coluna ações
        const acoes = linha.insertCell(5);

        acoes.innerHTML = `
          <button onclick="editarTarefa(${index})"> Editar</button>
          <button onclick="apagarTarefa(${index})"> Apagar</button>
        `;
    });
}

// contar tarefas 
function Contadores() {

    const tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

    document.getElementById('total').innerText = tarefas.length;

    document.getElementById('pendentes').innerText =
        tarefas.filter(t => t.status === 'pendente').length;

    document.getElementById('andamento').innerText =
        tarefas.filter(t => t.status === 'em-andamento').length;

    document.getElementById('concluidas').innerText =
        tarefas.filter(t => t.status === 'concluida').length;
}
window.onload = function () {
    exibirTarefas();
    Contadores();
};


//Filtros
document.getElementById('filtro-status').addEventListener('change', function () {
    const status = this.value;
    const linhas = document.querySelectorAll('#tabela-tarefas tr:not(:first-child)');

    linhas.forEach(linha => {

        // coluna STATUS = índice 3
        if (status === '' || linha.cells[3].textContent === status) {
            linha.style.display = '';
        } else {
            linha.style.display = 'none';
        }
    });
});


// editar tarefa 
function editarTarefa(index) {
    let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

    let tarefa = tarefas[index];

    const novoNome = prompt('Editar nome:', tarefa.nome);
    const novaPrioridade = prompt('Editar prioridade:', tarefa.prioridade);
    const novoStatus = prompt('Editar status:', tarefa.status);
    const novaDescricao = prompt('Editar descrição:', tarefa.descricao);

    if (novoNome !== null) {
        tarefa.nome = novoNome;
        tarefa.prioridade = novaPrioridade;
        tarefa.status = novoStatus;
        tarefa.descricao = novaDescricao;

        localStorage.setItem('tarefas', JSON.stringify(tarefas));

        location.reload();
    }
}
// apagar tarefa
function apagarTarefa(index) {
    let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

    tarefas.splice(index, 1);

    localStorage.setItem('tarefas', JSON.stringify(tarefas));

    location.reload();
}


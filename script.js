const inp     = document.getElementById('inp');
const btnAdd  = document.getElementById('btnAdd');
const lista   = document.getElementById('lista');
const counter = document.getElementById('counter');
const pills   = document.querySelectorAll('.pill');

// Carrega tarefas do localStorage (array de objetos {texto, done})
let tarefas = JSON.parse(localStorage.getItem('tarefas_v2') || '[]');
let filtro  = 'todas';

function salvar() {
    localStorage.setItem('tarefas_v2', JSON.stringify(tarefas));
}

function render() {
    // Aplica filtro
    const filtradas = tarefas.filter(t => {
        if (filtro === 'pendentes')  return !t.done;
        if (filtro === 'concluidas') return  t.done;
        return true;
    });

    // Estado vazio
    if (filtradas.length === 0) {
        const msg = filtro === 'todas' ? 'Nenhuma tarefa ainda' : 'Nenhuma tarefa aqui';
        lista.innerHTML = `
            <div class="empty">
                <i class="ti ti-clipboard-list"></i>
                ${msg}
            </div>`;
    } else {
        lista.innerHTML = '';
        filtradas.forEach(t => {
            const idx = tarefas.indexOf(t); // índice real no array principal

            const div = document.createElement('div');
            div.className = 'task-item' + (t.done ? ' done' : '');

            div.innerHTML = `
                <button class="check-btn" data-idx="${idx}" title="${t.done ? 'Desmarcar' : 'Concluir'}">
                    <i class="ti ti-check"></i>
                </button>
                <span class="task-text">${t.texto}</span>
                <div class="task-actions">
                    <button class="icon-btn" data-edit="${idx}" title="Editar">
                        <i class="ti ti-edit"></i>
                    </button>
                    <button class="icon-btn del" data-del="${idx}" title="Excluir">
                        <i class="ti ti-trash"></i>
                    </button>
                </div>`;

            lista.appendChild(div);
        });
    }

    // Atualiza contador
    const total = tarefas.length;
    const feitas = tarefas.filter(t => t.done).length;
    counter.textContent = total
        ? `${feitas} de ${total} concluída${total !== 1 ? 's' : ''}`
        : '';
}

function adicionar() {
    const txt = inp.value.trim();
    if (!txt) {
        inp.focus();
        return;
    }
    tarefas.push({ texto: txt, done: false });
    salvar();
    render();
    inp.value = '';
    inp.focus();
}

// Delegação de eventos na lista (check, editar, excluir)
lista.addEventListener('click', e => {
    const check = e.target.closest('[data-idx]');
    const edit  = e.target.closest('[data-edit]');
    const del   = e.target.closest('[data-del]');

    if (check) {
        const i = +check.dataset.idx;
        tarefas[i].done = !tarefas[i].done;
        salvar();
        render();
    }

    if (edit) {
        const i = +edit.dataset.edit;
        const novo = prompt('Editar tarefa:', tarefas[i].texto);
        if (novo !== null && novo.trim()) {
            tarefas[i].texto = novo.trim();
            salvar();
            render();
        }
    }

    if (del) {
        tarefas.splice(+del.dataset.del, 1);
        salvar();
        render();
    }
});

// Filtros
pills.forEach(p => {
    p.addEventListener('click', () => {
        filtro = p.dataset.filter;
        pills.forEach(x => x.classList.remove('active'));
        p.classList.add('active');
        render();
    });
});

// Adicionar com botão ou Enter
btnAdd.addEventListener('click', adicionar);
inp.addEventListener('keydown', e => {
    if (e.key === 'Enter') adicionar();
});

// Renderiza ao carregar
render();
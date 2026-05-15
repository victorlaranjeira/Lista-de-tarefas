# ✅ Lista de Tarefas

Aplicação web simples de lista de tarefas (To-Do List) feita com HTML, CSS e JavaScript puro — sem frameworks, sem dependências, sem servidor.

---

## 📸 Funcionalidades

- ➕ Adicionar tarefas
- ✏️ Editar tarefas existentes
- ✅ Marcar tarefas como concluídas
- 🗑️ Excluir tarefas
- 🔍 Filtrar por: **Todas**, **Pendentes** e **Concluídas**
- 💾 Dados salvos no `localStorage` (persistem ao fechar o navegador)
- ⌨️ Suporte a tecla **Enter** para adicionar tarefa

---

## 🚀 Como usar

Não precisa instalar nada. Basta:

1. Clonar o repositório:
```bash
git clone https://github.com/seu-usuario/lista-tarefas.git
```

2. Abrir o arquivo `index.html` no navegador:
```bash
cd lista-tarefas
# abra o index.html no seu navegador favorito
```

Pronto!

---

## 📁 Estrutura do projeto

```
crud/
├── reset.css #reseta o css da página
├── index.html   # estrutura da página
├── style.css    # estilos e layout
└── script.js    # lógica da aplicação
```

---

## 🛠️ Tecnologias

- HTML5
- CSS3
- JavaScript (ES6+)
- `localStorage` para persistência dos dados

---

## 💡 O que aprendi / conceitos usados

- Manipulação do DOM com `createElement`, `appendChild`, `innerHTML`
- Delegação de eventos com `addEventListener` no elemento pai
- Persistência com `localStorage` + `JSON.parse` / `JSON.stringify`
- Filtros de array com `.filter()`
- Renderização reativa: sempre que os dados mudam, a lista é re-renderizada

---

## 📄 Licença

Este projeto está sob a licença MIT. Sinta-se livre para usar, modificar e distribuir.
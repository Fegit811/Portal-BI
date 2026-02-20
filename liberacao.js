const STORAGE_KEY = "portal_users";

const tbody = document.getElementById("tbodyUsuarios");
const msg = document.getElementById("msg");

const btnLiberar = document.getElementById("btnLiberar");
const btnExcluir = document.getElementById("btnExcluir");
const btnAlterar = document.getElementById("btnAlterar");

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function render() {
  const users = getUsers();
  tbody.innerHTML = "";

  if (users.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" class="empty">Nenhum usuário cadastrado.</td>
      </tr>
    `;
    return;
  }

  users.forEach((u, idx) => {
    const statusClass = u.status === "LIBERADO" ? "status-liberado" : "status-pendente";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="col-check">
        <input type="checkbox" class="row-check" data-index="${idx}">
      </td>
      <td>${u.email}</td>
      <td>${u.password}</td>
      <td><span class="status ${statusClass}">${u.status}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

function getSelectedIndexes() {
  return Array.from(document.querySelectorAll(".row-check:checked"))
    .map(cb => Number(cb.dataset.index));
}

btnLiberar.addEventListener("click", () => {
  const users = getUsers();
  const selected = getSelectedIndexes();

  if (selected.length === 0) {
    msg.textContent = "Selecione pelo menos 1 usuário para liberar.";
    return;
  }

  selected.forEach(i => {
    users[i].status = "LIBERADO";
  });

  saveUsers(users);
  msg.textContent = `Usuário(s) liberado(s): ${selected.length}`;
  render();
});

btnExcluir.addEventListener("click", () => {
  const users = getUsers();
  const selected = getSelectedIndexes();

  if (selected.length === 0) {
    msg.textContent = "Selecione pelo menos 1 usuário para excluir.";
    return;
  }

  // remove do maior índice pro menor pra não bagunçar
  selected.sort((a, b) => b - a).forEach(i => users.splice(i, 1));

  saveUsers(users);
  msg.textContent = `Usuário(s) excluído(s): ${selected.length}`;
  render();
});

btnAlterar.addEventListener("click", () => {
  const users = getUsers();
  const selected = getSelectedIndexes();

  if (selected.length !== 1) {
    msg.textContent = "Para alterar, selecione exatamente 1 usuário.";
    return;
  }

  const i = selected[0];
  const novoEmail = prompt("Novo e-mail:", users[i].email);
  if (!novoEmail) return;

  const novaSenha = prompt("Nova senha:", users[i].password);
  if (novaSenha === null) return;

  users[i].email = novoEmail.trim();
  users[i].password = novaSenha;
  saveUsers(users);

  msg.textContent = "Usuário alterado com sucesso.";
  render();
});

render();
const STORAGE_KEY = "portal_users";

const form = document.getElementById("cadastroForm");
const msg = document.getElementById("msg");
const btnVoltar = document.getElementById("btnVoltar");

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

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("senha").value;

  const users = getUsers();

  const jaExiste = users.some(u => u.email === email);
  if (jaExiste) {
    msg.textContent = "Este e-mail já está cadastrado.";
    return;
  }

  users.push({
    email,
    password,
    status: "PENDENTE"
  });

  saveUsers(users);

  msg.textContent = "Cadastro salvo! Status: PENDENTE.";
  // Envia direto pra página de liberação (admin)
  window.location.href = "./liberacao.html";
});

btnVoltar.addEventListener("click", () => {
  window.location.href = "index.html";
});
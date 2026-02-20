const form = document.getElementById("loginForm");
const msg = document.getElementById("msg");
const btnCadastrar = document.getElementById("btnCadastrar");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    if (msg) msg.textContent = `Tentando entrar com: ${email}`;
  });
}

if (btnCadastrar) {
  btnCadastrar.addEventListener("click", () => {
    window.location.href = "./cadastro.html";
  });
}
// ======================
//     BOTÕES DO MENU
// ======================
document.querySelectorAll(".btn-container").forEach(botao => {
    botao.addEventListener("click", () => {
        const texto = botao.textContent.trim();

        switch (texto) {
            case "Inicio":
                window.location.href = "index.html";
                break;
            case "Perfil":
                window.location.href = "login.html";
                break;
            case "Catálogo":
                window.location.href = "catalogo.html";
                break;
            case "Recomendados":
                window.location.href = "recomendados.html";
                break;
        }
    });
});


// ======================
//     FORMULÁRIO LOGIN
// ======================
const form = document.getElementById('login-form');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Login realizado com sucesso!');
        window.location.href = "index.html";
    });
}


// ======================
//     BOTÃO VISITANTE
// ======================
const visitante = document.getElementById("visitor");
if (visitante) {
    visitante.addEventListener("click", () => {
        window.location.href = "index.html";
    });
}


// ======================
//     CRIAR CONTA
// ======================
const criarConta = document.getElementById("create");
if (criarConta) {
    criarConta.addEventListener("click", () => {
        window.location.href = "criar-conta.html";
    });
}


// ======================
//     ESQUECI A SENHA
// ======================
const esqueciSenha = document.getElementById("forgot");
if (esqueciSenha) {
    esqueciSenha.addEventListener("click", () => {
        window.location.href = "recuperar.html";
    });
}

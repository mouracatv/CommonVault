// --------------------------------------------------------
// PEGAR O FORMULÁRIO

const formulario = document.querySelector("#formCadastro");

const nome = document.querySelector("#nome");
const telefone = document.querySelector("#telefone");
const login = document.querySelector("#login");
const senha = document.querySelector("#senha");
const confirma = document.querySelector("#confirma");

formulario.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log(nome.value, telefone.value, login.value, senha.value, confirma.checked)
});

// --------------------------------------------------------
// TROCA DA SENHA DE VER E OCULTAR

const botaoSenha = document.querySelector("#botaoSenha");

botaoSenha.addEventListener("click", () => {
    if (senha.type === "password") {
        senha.type = "text";
        botaoSenha.textContent = "Ocultar";
    } else {
        senha.type = "password";
        botaoSenha.textContent = "Ver";
    }
});

// --------------------------------------------------------
// TROCA DO PREVIEW DA FOTO

const inputFoto = document.querySelector("#fotoPerfil");
const previewFoto = document.querySelector("#previewFoto");

inputFoto.addEventListener("change", () => {
    const arquivo = inputFoto.files[0];

    if (arquivo) {
        previewFoto.src = URL.createObjectURL(arquivo);
    }
});

// --------------------------------------------------------
// MARCAR O CAPTCHA

const respostaCaptcha = grecaptcha.getResponse();

if (respostaCaptcha === "") {
    alert("Por favor, marque a caixa 'Não sou um robô'.");
    return;
}
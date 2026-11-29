// --------------------------------------------------------
// PEGAR O FORMULÁRIO

const formulario = document.querySelector("#formLogin");

const login = document.querySelector("#login");
const senha = document.querySelector("#senha");

formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const respostaCaptcha = grecaptcha.getResponse();

    if (respostaCaptcha === "") {
        alert("Por favor, marque a caixa 'Não sou um robô'.");
        return;
    }

    console.log(login.value, senha.value, respostaCaptcha)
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
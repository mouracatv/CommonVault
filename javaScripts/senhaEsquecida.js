// --------------------------------------------------------
// PEGAR O FORMULÁRIO

const formulario = document.querySelector("#formSenhaEsquecida");

const login = document.querySelector("#login");
const confirma = document.querySelector("#confirma");

formulario.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log(login.value, confirma.checked)
});

// --------------------------------------------------------
// MARCAR O CAPTCHA

const respostaCaptcha = grecaptcha.getResponse();

if (respostaCaptcha === "") {
    alert("Por favor, marque a caixa 'Não sou um robô'.");
    return;
}
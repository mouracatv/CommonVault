// --------------------------------------------------------
// PEGAR O FORMULÁRIO

const formulario = document.querySelector("#formSenhaEsquecida");

const login = document.querySelector("#login");

formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const respostaCaptcha = grecaptcha.getResponse();

    if (respostaCaptcha === "") {
        alert("Por favor, marque a caixa 'Não sou um robô'.");
        return;
    }

    console.log(login.value, respostaCaptcha)
});
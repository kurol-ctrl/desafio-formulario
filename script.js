const formulario = document.getElementById("formulario");
const nome = document.getElementById("nome");
const cpf = document.getElementById("cpf");
const email = document.getElementById("email");
const telefone = document.getElementById("telefone");

// =================================
// FORMATAÇÃO DO CPF
// =================================

cpf.addEventListener("input", function () {

    let valor = cpf.value.replace(/\D/g, "");

    valor = valor.slice(0, 11);

    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    cpf.value = valor;

});

// =================================
// FORMATAÇÃO DO TELEFONE
// =================================

telefone.addEventListener("input", function () {

    let valor = telefone.value.replace(/\D/g, "");

    valor = valor.slice(0, 11);

    if (valor.length >= 11) {

        valor = valor.replace(
            /^(\d{2})(\d{5})(\d{4})$/,
            "($1) $2-$3"
        );

    } else if (valor.length >= 10) {

        valor = valor.replace(
            /^(\d{2})(\d{4})(\d{4})$/,
            "($1) $2-$3"
        );

    } else if (valor.length >= 6) {

        valor = valor.replace(
            /^(\d{2})(\d{4})(\d+)$/,
            "($1) $2-$3"
        );

    } else if (valor.length >= 2) {

        valor = valor.replace(
            /^(\d{2})(\d+)$/,
            "($1) $2"
        );

    }

    telefone.value = valor;

});

// =================================
// VALIDAR CPF
// =================================

function validarCPF(cpfDigitado) {

    const numeros = cpfDigitado.replace(/\D/g, "");

    if (numeros.length !== 11) {
        return false;
    }

    if (/^(\d)\1{10}$/.test(numeros)) {
        return false;
    }

    let soma = 0;
    let resto;

    // Primeiro dígito
    for (let i = 0; i < 9; i++) {

        soma += Number(numeros[i]) * (10 - i);

    }

    resto = (soma * 10) % 11;

    if (resto === 10) {
        resto = 0;
    }

    if (resto !== Number(numeros[9])) {
        return false;
    }

    // Segundo dígito
    soma = 0;

    for (let i = 0; i < 10; i++) {

        soma += Number(numeros[i]) * (11 - i);

    }

    resto = (soma * 10) % 11;

    if (resto === 10) {
        resto = 0;
    }

    return resto === Number(numeros[10]);

}

// =================================
// ENVIAR FORMULÁRIO
// =================================

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    let formularioValido = true;

    // VALIDAÇÃO DO NOME

    const nomeCompleto = nome.value.trim();
    const partesNome = nomeCompleto.split(/\s+/);

    if (
        nomeCompleto === "" ||
        partesNome.length < 2
    ) {

        document.getElementById("erro-nome").textContent =
            "Digite seu nome completo.";

        formularioValido = false;

    } else {

        document.getElementById("erro-nome").textContent = "";

    }

    // VALIDAÇÃO DO CPF

    if (!validarCPF(cpf.value)) {

        document.getElementById("erro-cpf").textContent =
            "Insira um CPF válido.";

        formularioValido = false;

    } else {

        document.getElementById("erro-cpf").textContent = "";

    }

    // VALIDAÇÃO DO E-MAIL

    const emailValido =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

    if (!emailValido) {

        document.getElementById("erro-email").textContent =
            "Insira um e-mail válido.";

        formularioValido = false;

    } else {

        document.getElementById("erro-email").textContent = "";

    }

    // VALIDAÇÃO DO TELEFONE

    const telefoneNumeros = telefone.value.replace(/\D/g, "");

    if (
        telefoneNumeros.length !== 10 &&
        telefoneNumeros.length !== 11
    ) {

        document.getElementById("erro-telefone").textContent =
            "Insira um número de telefone válido.";

        formularioValido = false;

    } else {

        document.getElementById("erro-telefone").textContent = "";

    }

    // RESULTADO

    if (formularioValido) {

        alert("Inscrição realizada com sucesso!");

        formulario.reset();

    }

});

// =================================
// BOTÃO CANCELAR
// =================================

document.getElementById("btn-cancelar").addEventListener("click", function () {
""
    formulario.reset();

    document.getElementById("erro-nome").textContent = "";
    document.getElementById("erro-cpf").textContent = "";
    document.getElementById("erro-email").textContent = "";
    document.getElementById("erro-telefone").textContent = "";

});
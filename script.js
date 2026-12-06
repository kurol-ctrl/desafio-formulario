const form = document.getElementById("formulario");
const nome = document.getElementById("nome");
const nascimento = document.getElementById("nascimento");
const cpf = document.getElementById("cpf");
const sexo = document.getElementById("sexo");
const email = document.getElementById("email");
const telefone = document.getElementById("telefone");


//CHAMANDO EVENTOS
form.addEventListener("submit", (event) => {
    event.preventDefault();

    checkInputUsename();
    checkInputNascimento();
    checkInputCPF();
    checkInputSexo();
    checkInputEmail();
    checkInputTelefone();
})

//VALIDAÇÃO DO NOME
function checkInputUsename() {
    const nomeValue = nome.value;
    if(nomeValue === "") {
        errorInput(nome, "Insira um nome válido")
    }

    else{
        const formItem = nome.parentElement;
        formItem.className = "campo" 
    }

}


//VALIDAÇÃO DA DATA DE NASCIMENTO
function checkInputNascimento() {
    const nascimentoValue = nascimento.value;

    if (nascimentoValue === "") {
        errorInput(nascimento, "Selecione uma data válida");
    }

    else {
        const partes = nascimentoValue.split("-");

        const ano = Number(partes[0]);
        const mes = Number(partes[1]);
        const dia = Number(partes[2]);

        const data = new Date(ano, mes - 1, dia);

        if (
            data.getFullYear() !== ano ||
            data.getMonth() !== mes - 1 ||
            data.getDate() !== dia
        ) {
            errorInput(nascimento, "Essa data não existe");
        }

        else {
            const hoje = new Date();
            hoje.setHours(0, 0, 0, 0);

            if (data > hoje) {
                errorInput(nascimento, "A data não pode ser futura");
            }

            else {
                const formItem = nascimento.parentElement;
                formItem.className = "campo";
            }
        }
    }
}


//VALIDAÇÃO DO CPF
function checkInputCPF() {
    const cpfValue = cpf.value.replace(/\D/g, "");

    if (cpfValue.length !== 11) {
        errorInput(cpf, "O CPF deve ter 11 números");
        return false;
    }

    if (/^(\d)\1{10}$/.test(cpfValue)) {
        errorInput(cpf, "Insira um CPF válido");
        return false;
    }

    let soma = 0;
    let resto;

    for (let i = 0; i < 9; i++) {
        soma += Number(cpfValue[i]) * (10 - i);
    }

    resto = (soma * 10) % 11;

    if (resto === 10) {
        resto = 0;
    }

    if (resto !== Number(cpfValue[9])) {
        errorInput(cpf, "CPF inválido");
        return false;
    }

    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(cpfValue[i]) * (11 - i);
    }

    resto = (soma * 10) % 11;

    if (resto === 10) {
        resto = 0;
    }

    if (resto !== Number(cpfValue[10])) {
        errorInput(cpf, "CPF inválido");
        return false;
    }

    const formItem = cpf.parentElement;
    formItem.className = "campo";

    return true;
}


//VALIDAÇÃO DO SEXO
function checkInputSexo() {
    const sexoValue = sexo.value;
    if(sexoValue === "") {
        errorInput(sexo, "Selecione um sexo válido")
    }

    else{
        const formItem = sexo.parentElement;
        formItem.className = "campo" 
    }    
}


//VALIDAÇÃO DO EMAIL
function checkInputEmail() {
    const emailValue = email.value.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        errorInput(email, "Insira um e-mail válido");
    }

    else {
        const formItem = email.parentElement;
        formItem.className = "campo";
    }
}


//VALIDAÇÃO DO NÚMERO DE TELEFONE
function checkInputTelefone() {
    const telefoneValue = telefone.value.replace(/[\s()-]/g, "");

    if(telefoneValue === "") {
        errorInput(telefone, "Insira um número de telefone válido")
    }

    else if (!/^\d{10,11}$/.test(telefoneValue)) {
        errorInput(telefone, "O número de telefone deve ter obrigatoriamente 11 números")    
    }

    else{
        const formItem = telefone.parentElement;
        formItem.className = "campo" 
    }    
}


//MENSAGEM DE ERRO
function errorInput(input, message) {
    const formItem = input.parentElement;
    const textMessage = formItem.querySelector("a");

    textMessage.innerText = message

    formItem.className = "campo error"

}